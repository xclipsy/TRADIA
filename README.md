# TRADIA - Trading & Snowflake Intelligence Platform

TRADIA es una plataforma web institucional de analítica cuantitativa, exploración de datos en Snowflake AI Data Cloud e inteligencia artificial conversacional para microestructura de mercados, liquidez y ejecución de órdenes.

El sistema implementa una arquitectura híbrida:
- **Hot Path (Tiempo Real)**: Ingesta continua en micro-lotes de cotizaciones contemporáneas hacia Snowflake (`TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS`) y difusión a la interfaz web con ticker animado y enlaces interactivos a Google Finance.
- **Cold Path (Analítica Histórica Institucional)**: Integración con datasets institucionales de Snowflake Marketplace (BMLL Technologies para renta variable y LMAX Group para divisas y criptoactivos).
- **Capa Agéntica MCP**: Herramientas nativas del Model Context Protocol para consulta dinámica de catálogos, esquemas, muestras de datos y grafos de linaje.

---

## Arquitectura y Componentes del Sistema

```
                      +------------------------------------------+
                      |         TRADIA Web Application           |
                      |  Next.js 16 (Turbopack) + Tailwind CSS   |
                      |   Three.js Dither Shader + Lucide Icons  |
                      +--------------------+---------------------+
                                           |
                              HTTP / REST & SSE Proxy
                                           |
                      +--------------------+---------------------+
                      |         FastAPI Intelligence Core        |
                      |  - Multi-LLM Copilot (Gemini/OpenAI/Claude)
                      |  - Snowflake Service Layer               |
                      |  - Market Feed Live Producer             |
                      |  - RAG Engine (SEC/FINRA/CME/BIS Docs)   |
                      +--------------------+---------------------+
                                           |
               +---------------------------+---------------------------+
               |                           |                           |
    +----------v----------+     +----------v----------+     +----------v----------+
    | TRADIA_DB (Hot Path)|     |   BMLL Data Share   |     |   LMAX Trade Data   |
    | REALTIME_MARKET_TICKS|     | CLASSIFIED_TRADES   |     | TRADE_DATA_AGGREGATE|
    | Micro-batch Ingest  |     | L3 Equities Flow    |     | FX / Crypto Depth   |
    +---------------------+     +---------------------+     +---------------------+
```

---

## Estructura de Vistas

1. **Agente IA (TRADIA Copilot)**:
   - Chat conversacional multi-proveedor (Google Gemini, OpenAI, Anthropic Claude).
   - Generación dinámica de gráficos Recharts (barras, tortas, series temporales, dispersión).
   - ThoughtLine para seguimiento del razonamiento cuantitativo y PromptBar con soporte multimodal (análisis de capturas de gráficos hasta 4 imágenes).
   - Modo de credenciales por sesión sin persistencia en disco o almacenamiento local.

2. **Market Live Screener**:
   - Visualización y filtrado multiactivo (Cripto, Renta Variable, Divisas, Materias Primas).
   - Tarjetas con efecto Spotlight y métricas de microestructura (spreads bps, taker buy ratio, volumen estimado).
   - Acción directa para transferir el contexto de cualquier activo al Agente IA.

3. **Institutional Radar**:
   - KPIs de microestructura institucional (Dark Pool Index, Closing Auction Share, Institutional Flow, Tightest Spread).
   - Gráficos comparativos multiactivo con normalización de rendimiento porcentual.
   - Distribución de volumen por sede de ejecución (XNYS, XNAS, Dark Pools), cuota de mecanismos de subasta y dinámica horaria de liquidez.

4. **Consultas Manuales y Catalog Explorer**:
   - Árbol jerárquico reactivo de Snowflake: bases de datos (`TRADIA_DB`, `BMLL_DAILY_CLASSIFIED_TRADES`, `TRADE_DATA`), esquemas y tablas.
   - Pestaña **Overview**: Metadatos de almacenamiento, particionamiento y esquema de columnas tipadas.
   - Pestaña **Data Preview**: Muestra de las primeras 25 filas en vivo directamente desde Snowflake.
   - Pestaña **Lineage**: Grafo de linaje reactivo (Upstream Sources -> Current Table -> Downstream Consumers). El grafo se actualiza de forma automática con cada selección de tabla y cada ejecución en la consola.
   - **Terminal SQL Flotante**: Consola de ejecución de consultas `SELECT`, `SHOW` y `DESCRIBE` con accesos rápidos preconfigurados y visor de resultados tabular.

5. **Knowledge y Fuentes Verificadas**:
   - RAG alimentado con publicaciones originales y marcos normativos de entidades reguladoras (SEC, FINRA, CFTC, CME Group, BIS).
   - Enlaces directos a fuentes primarias verificables para mitigar alucinaciones de mercado.

---

## Requisitos Previos

- **Python**: 3.11 o superior.
- **Node.js**: 20.x o superior con npm.
- **Cuenta de Snowflake**: Con rol y almacén configurados (`COMPUTE_WH`).

---

## Configuración y Variables de Entorno

Copia el archivo de plantilla y completa tus credenciales:

```bash
cp ".env example" .env
```

Parámetros clave en `.env`:

```ini
# Configuración del servidor
PORT=8000
HOST=0.0.0.0

# Proveedores de Inteligencia Artificial (al menos una requerida)
GEMINI_API_KEY=tu_api_key_de_gemini
OPENAI_API_KEY=tu_api_key_de_openai
ANTHROPIC_API_KEY=tu_api_key_de_claude

# Credenciales de Snowflake
SNOWFLAKE_ACCOUNT=bnc54799.us-east-1
SNOWFLAKE_USER=MCP_SERVICE_USER
SNOWFLAKE_PASSWORD=tu_contraseña
SNOWFLAKE_ROLE=TRADING_APP_ROLE
SNOWFLAKE_WAREHOUSE=COMPUTE_WH
SNOWFLAKE_DATABASE=TRADIA_DB
SNOWFLAKE_SCHEMA=MARKET_DATA

# Datasets institucionales
SNOWFLAKE_BMLL_DB=BMLL_DAILY_CLASSIFIED_TRADES
SNOWFLAKE_LMAX_DB=TRADE_DATA
```

---

## Despliegue y Ejecución Local

### Opción 1: Script de Inicio Unificado

Inicia tanto el backend en FastAPI como el frontend en Next.js con un único comando:

```bash
chmod +x start_all.sh
./start_all.sh
```

La plataforma estará accesible en:
- Frontend: `http://localhost:3000`
- API Backend & Swagger Docs: `http://localhost:8000/docs`

### Opción 2: Ejecución Separada de Servicios

**1. Backend (FastAPI):**
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
PYTHONPATH=. uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```

**2. Frontend (Next.js):**
```bash
cd frontend
npm install
npm run dev
```

---

## Pipeline de Streaming en Vivo (TRADIA_DB)

Para inicializar la tabla de ticks en tiempo real en Snowflake, ejecuta la siguiente sentencia DDL en tu worksheet con rol `ACCOUNTADMIN` o propietario:

```sql
CREATE DATABASE IF NOT EXISTS TRADIA_DB;
CREATE SCHEMA IF NOT EXISTS TRADIA_DB.MARKET_DATA;

CREATE TABLE IF NOT EXISTS TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS (
    TICK_ID VARCHAR(64) DEFAULT UUID_STRING(),
    EVENT_TIME TIMESTAMP_NTZ NOT NULL,
    SYMBOL VARCHAR(20) NOT NULL,
    EXCHANGE VARCHAR(20) NOT NULL,
    PRICE NUMBER(18, 6) NOT NULL,
    QUANTITY NUMBER(18, 6) NOT NULL,
    SIDE VARCHAR(4) NOT NULL,
    NOTIONAL_USD NUMBER(18, 2)
);

GRANT USAGE ON DATABASE TRADIA_DB TO ROLE TRADING_APP_ROLE;
GRANT USAGE ON SCHEMA TRADIA_DB.MARKET_DATA TO ROLE TRADING_APP_ROLE;
GRANT ALL ON TABLE TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS TO ROLE TRADING_APP_ROLE;
```

El servicio en segundo plano `backend/services/live_feed.py` ingesta cotizaciones cada 10 segundos para los pares representativos (`BTC/USD`, `ETH/EUR`, `SOL/USD`, `NVDA`, `AAPL`, `MSFT`, `EUR/USD`, `GBP/USD`, `XAU/USD`, `XAG/USD`).

---

## Estándares de Código y Diseño

- **Estética Visual**: Dark Mode institucional de alta fidelidad (`#05070e`, `#070a14`) con fondo Three.js procedural (`Dither`), tarjetas translúcidas con `backdrop-blur` y acentos azul institucional (`#4b98ef`).
- **Seguridad**: Tratamiento estricto de claves API en memoria de sesión, consultas SQL de sólo lectura (`SELECT`, `SHOW`, `DESCRIBE`) y exclusión de almacenamiento no volátil para tokens.
