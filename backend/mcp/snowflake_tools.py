import os
from decimal import Decimal
import datetime
from typing import Dict, Any, List
from dotenv import load_dotenv
import snowflake.connector

load_dotenv()

def serialize_snowflake_data(obj: Any) -> Any:
    """Convierte tipos no serializables de Snowflake (Decimal, Date, Datetime) a float, int o str."""
    if isinstance(obj, list):
        return [serialize_snowflake_data(item) for item in obj]
    elif isinstance(obj, dict):
        return {k: serialize_snowflake_data(v) for k, v in obj.items()}
    elif isinstance(obj, Decimal):
        return float(obj) if "." in str(obj) else int(obj)
    elif isinstance(obj, (datetime.date, datetime.datetime)):
        return obj.isoformat()
    return obj

def get_snowflake_connection():
    return snowflake.connector.connect(
        account=os.getenv("SNOWFLAKE_ACCOUNT"),
        user=os.getenv("SNOWFLAKE_USER"),
        password=os.getenv("SNOWFLAKE_PASSWORD"),
        role=os.getenv("SNOWFLAKE_ROLE"),
        warehouse=os.getenv("SNOWFLAKE_WAREHOUSE")
    )

def query_bmll_classified_trades(days_limit: int = 10, limit: int = 100) -> List[Dict[str, Any]]:
    """
    Obtiene la distribucion de operaciones clasificadas de BMLL (LIT_CONTINUOUS, DARK_POOL, AUCTIONS, etc.)
    junto con el volumen y notional en USD.
    """
    conn = get_snowflake_connection()
    cursor = conn.cursor(snowflake.connector.DictCursor)
    try:
        query = f"""
        SELECT 
            TRADE_DATE,
            EXECUTION_VENUE,
            CLASSIFICATION_NAME,
            SUM(TRADE_VOLUME) AS TOTAL_VOLUME,
            SUM(TRADE_COUNT) AS TOTAL_COUNT,
            ROUND(SUM(TRADE_NOTIONAL_USD), 2) AS TOTAL_USD
        FROM BMLL_DAILY_CLASSIFIED_TRADES.PUBLIC.DAILY_CLASSIFIED_TRADES_AMERICAS
        GROUP BY TRADE_DATE, EXECUTION_VENUE, CLASSIFICATION_NAME
        ORDER BY TRADE_DATE DESC, TOTAL_USD DESC
        LIMIT {limit};
        """
        cursor.execute(query)
        rows = cursor.fetchall()
        return serialize_snowflake_data(rows)
    finally:
        cursor.close()
        conn.close()

def query_lmax_forex_aggregate(limit: int = 50) -> List[Dict[str, Any]]:
    """
    Obtiene métricas agregadas de liquidez y trades de Forex y Cripto institucional de LMAX.
    """
    conn = get_snowflake_connection()
    cursor = conn.cursor(snowflake.connector.DictCursor)
    try:
        query = f"""
        SELECT *
        FROM TRADE_DATA.MARKET_DATA.TRADE_DATA_AGGREGATE
        ORDER BY DATETIME DESC
        LIMIT {limit};
        """
        cursor.execute(query)
        rows = cursor.fetchall()
        return serialize_snowflake_data(rows)
    finally:
        cursor.close()
        conn.close()

def insert_realtime_ticks(ticks: List[Dict[str, Any]]) -> bool:
    """
    Inserta un lote de ticks contemporáneos en TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS si la tabla está disponible.
    """
    if not ticks:
        return False
    try:
        conn = get_snowflake_connection()
        cursor = conn.cursor()
        sql = """
        INSERT INTO TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS
        (EVENT_TIME, SYMBOL, EXCHANGE, PRICE, QUANTITY, SIDE, NOTIONAL_USD)
        VALUES (%s, %s, %s, %s, %s, %s, %s);
        """
        rows = [
            (
                t.get("as_of") or datetime.datetime.utcnow().isoformat(),
                t.get("symbol"),
                t.get("exchange", "LIVE_STREAM"),
                t.get("price"),
                t.get("quantity", 1.0),
                t.get("side", "BUY"),
                round(float(t.get("price", 0)) * float(t.get("quantity", 1.0)), 2)
            )
            for t in ticks
            if t.get("price") is not None and t.get("symbol")
        ]
        if not rows:
            return False
        cursor.executemany(sql, rows)
        conn.commit()
        cursor.close()
        conn.close()
        return True
    except Exception:
        return False

def query_classification_summary() -> List[Dict[str, Any]]:
    """
    Retorna el resumen agrupado por tipo de clasificacion (Dark Pools vs Lit vs Bloques)
    ideal para graficos de torta (Pie Charts).
    """
    conn = get_snowflake_connection()
    cursor = conn.cursor(snowflake.connector.DictCursor)
    try:
        query = """
        SELECT 
            CLASSIFICATION_NAME,
            SUM(TRADE_VOLUME) AS TOTAL_VOLUME,
            ROUND(SUM(TRADE_NOTIONAL_USD), 2) AS TOTAL_USD
        FROM BMLL_DAILY_CLASSIFIED_TRADES.PUBLIC.DAILY_CLASSIFIED_TRADES_AMERICAS
        GROUP BY CLASSIFICATION_NAME
        ORDER BY TOTAL_USD DESC;
        """
        cursor.execute(query)
        rows = cursor.fetchall()
        return serialize_snowflake_data(rows)
    finally:
        cursor.close()
        conn.close()
