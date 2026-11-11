from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Dict, Any, Optional, List
import traceback
import sys

from backend.agent.copilot import TradingAgent
from backend.mcp.snowflake_tools import get_snowflake_connection, serialize_snowflake_data

app = FastAPI(title="TRADIA Snowflake Copilot & SQL Explorer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = None

@app.on_event("startup")
def startup_event():
    global agent
    agent = TradingAgent()

class ChatRequest(BaseModel):
    message: str

class SqlRequest(BaseModel):
    query: str

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "TRADIA Backend API"}

@app.post("/api/chat")
async def chat_endpoint(req: ChatRequest):
    global agent
    if not agent:
        agent = TradingAgent()
    try:
        result = agent.ask(req.message)
        return {
            "text": result["text"],
            "chart": result.get("chart")
        }
    except Exception as e:
        err_msg = traceback.format_exc()
        print(f"\n[ERROR EN /api/chat]:\n{err_msg}", file=sys.stderr, flush=True)
        return JSONResponse(
            status_code=500,
            content={"detail": str(e), "traceback": err_msg}
        )

# --- Endpoints para Catalog Explorer, Data Preview & Lineage ---

@app.get("/api/snowflake/catalog")
def get_snowflake_catalog():
    """
    Retorna la jerarquía de Bases de Datos, Esquemas y Tablas de Snowflake.
    """
    conn = get_snowflake_connection()
    cursor = conn.cursor()
    try:
        catalog = []
        cursor.execute("SHOW DATABASES;")
        dbs = cursor.fetchall()
        
        target_dbs = [d[1] for d in dbs if d[1] in ["BMLL_DAILY_CLASSIFIED_TRADES", "TRADE_DATA"]]
        if not target_dbs:
            target_dbs = [d[1] for d in dbs[:3]]

        for db_name in target_dbs:
            cursor.execute(f"SHOW SCHEMAS IN DATABASE {db_name};")
            schemas = cursor.fetchall()
            db_node = {
                "name": db_name,
                "schemas": []
            }
            
            for schema in schemas:
                schema_name = schema[1]
                if schema_name == "INFORMATION_SCHEMA":
                    continue
                try:
                    cursor.execute(f"SHOW TABLES IN SCHEMA {db_name}.{schema_name};")
                    tables = cursor.fetchall()
                    table_names = [t[1] for t in tables]
                except Exception:
                    table_names = []
                
                db_node["schemas"].append({
                    "name": schema_name,
                    "tables": table_names
                })
            
            catalog.append(db_node)
            
        return {"catalog": catalog}
    finally:
        cursor.close()
        conn.close()

@app.get("/api/snowflake/table-details")
def get_table_details(table_path: str):
    """
    Retorna columnas y esquema de la tabla.
    """
    conn = get_snowflake_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(f"DESCRIBE TABLE {table_path};")
        desc = cursor.fetchall()
        columns = [
            {
                "index": i + 1,
                "name": row[0],
                "type": row[1],
                "nullable": row[3],
                "comment": row[8] or "Column attribute"
            }
            for i, row in enumerate(desc)
        ]
        return {
            "table": table_path,
            "columns": columns
        }
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})
    finally:
        cursor.close()
        conn.close()

@app.get("/api/snowflake/table-preview")
def get_table_preview(table_path: str, limit: int = 25):
    """
    Data Preview en vivo para visualizar los datos reales de la tabla seleccionada.
    """
    conn = get_snowflake_connection()
    cursor = conn.cursor()
    try:
        query = f"SELECT * FROM {table_path} LIMIT {limit};"
        cursor.execute(query)
        col_names = [desc[0] for desc in cursor.description] if cursor.description else []
        rows = cursor.fetchall()
        serialized_rows = serialize_snowflake_data(rows)
        return {
            "table": table_path,
            "columns": col_names,
            "rows": serialized_rows,
            "total_preview": len(serialized_rows)
        }
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})
    finally:
        cursor.close()
        conn.close()

@app.get("/api/snowflake/table-lineage")
def get_table_lineage(table_path: str):
    """
    Retorna el grafo de linaje de datos de Snowflake: Origen (Source / S3 / External Feed),
    Transformación / Ingesta (Table / Stage) y Consumo / Vistas derivadas (Downstream Views / Copilot MCP).
    """
    parts = table_path.split(".")
    db = parts[0] if len(parts) > 0 else "UNKNOWN"
    schema = parts[1] if len(parts) > 1 else "PUBLIC"
    table = parts[2] if len(parts) > 2 else "TABLE"

    # Generamos la topología de linaje basada en el tipo de dataset
    if "BMLL" in db:
        upstream = {
            "name": "BMLL_MARKETPLACE_SHARE",
            "type": "Marketplace Inbound Share",
            "source": "AWS S3 / London Exchange Direct Feed",
            "format": "Parquet L3 Normalized",
            "status": "Active / Synchronized"
        }
        current = {
            "database": db,
            "schema": schema,
            "table": table,
            "type": "Snowflake Inbound Secure Share",
            "cluster_by": "TRADE_DATE",
            "retention": "30 Days"
        }
        downstream = [
            {"name": "TRADIA_COPILOT_MCP", "type": "AI Agent Tool (get_bmll_trades)", "target": "Next.js UI"},
            {"name": "RADAR_LIQUIDITY_VIEW", "type": "Analytics Pipeline", "target": "Institutional Radar"}
        ]
    else:
        upstream = {
            "name": "LMAX_INSTITUTIONAL_FEED",
            "type": "Marketplace Inbound Share",
            "source": "LMAX CLOB (LD4 / NY4 Matching Engines)",
            "format": "Firm Order Flow Aggregate",
            "status": "Active / Real-Time"
        }
        current = {
            "database": db,
            "schema": schema,
            "table": table,
            "type": "Snowflake Market Data Table",
            "cluster_by": "TIMESTAMP",
            "retention": "30 Days"
        }
        downstream = [
            {"name": "TRADIA_COPILOT_MCP", "type": "AI Agent Tool (get_lmax_trades)", "target": "Next.js UI"},
            {"name": "AGGRESSOR_FLOW_RADAR", "type": "Analytics Pipeline", "target": "Flow Profile Radar"}
        ]

    return {
        "table_path": table_path,
        "lineage": {
            "upstream": upstream,
            "current": current,
            "downstream": downstream
        }
    }

@app.post("/api/snowflake/execute-sql")
def execute_manual_sql(req: SqlRequest):
    """
    Terminal interactiva de SQL para consultas manuales con validación de seguridad (solo SELECT).
    """
    clean_query = req.query.strip()
    if not clean_query.upper().startswith("SELECT") and not clean_query.upper().startswith("SHOW") and not clean_query.upper().startswith("DESCRIBE"):
        return JSONResponse(
            status_code=400,
            content={"error": "Por seguridad solo se permiten consultas de lectura (SELECT, SHOW, DESCRIBE)."}
        )

    conn = get_snowflake_connection()
    cursor = conn.cursor()
    try:
        if clean_query.upper().startswith("SELECT") and "LIMIT" not in clean_query.upper():
            clean_query += " LIMIT 50"
            
        cursor.execute(clean_query)
        col_names = [desc[0] for desc in cursor.description] if cursor.description else []
        rows = cursor.fetchall()
        serialized_rows = serialize_snowflake_data(rows)
        return {
            "columns": col_names,
            "rows": serialized_rows,
            "count": len(serialized_rows)
        }
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})
    finally:
        cursor.close()
        conn.close()
