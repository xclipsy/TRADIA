# Documento Técnico de Arquitectura y Especificaciones
## Plataforma TRADIA: Inteligencia Artificial Cuantitativa, Snowflake AI Data Cloud & Market Analytics

---

## 1. Visión General del Proyecto

TRADIA es una plataforma unificada de analítica financiera cuantitativa e investigación institucional. La solución combina:
1. **Agente Inteligente (AI Copilot)**: Asistente conversacional con soporte multi-proveedor (Google Gemini, OpenAI, Anthropic Claude) capaz de emitir respuestas analíticas y construir gráficos visuales interactivos bajo demanda.
2. **Capa de Conectividad con Snowflake (MCP)**: Conexión mediante el Model Context Protocol para ejecutar consultas SQL, inspeccionar catálogos jerárquicos y proyectar grafos de linaje de datos de extremo a extremo.
3. **Pipeline Dual de Datos (Hot Path / Cold Path)**:
   - *Hot Path*: Ingesta automatizada de micro-lotes de cotizaciones financieras contemporáneas hacia la tabla interna `TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS` y streaming al header web.
   - *Cold Path*: Acceso directo por compartición segura de datos a los marketplaces institucionales de BMLL Technologies (ejecución L3 en renta variable estadounidense) y LMAX Group (profundidad de órdenes institucionales en FX y Cripto).
4. **Base de Conocimiento Verificada (RAG)**: Motor de recuperación fundamentado en publicaciones y documentos oficiales de organismos reguladores y bolsas (SEC, FINRA, CFTC, CME Group, BIS), excluyendo afirmaciones especulativas de foros sin sustento.
5. **Interfaz Web de Alto Rendimiento**: Arquitectura en Next.js (App Router y Turbopack) con renderizado acelerado por GPU vía Three.js (`Dither` wave shader), componentes translúcidos con `backdrop-blur` y animaciones fluidas con Framer Motion.

---

## 2. Arquitectura Global del Sistema

```mermaid
flowchart TD
    subgraph Client["Frontend Layer (Next.js 16 + React + Tailwind CSS)"]
        UI_Header["Header con Ticker Suave a Derecha (Google Finance links)"]
        UI_Copilot["Vista Agente IA (ThoughtLine + Dynamic Charts + Multi-modal)"]
        UI_Market["Market Live Screener (Hot/Cold Path Asset Cards)"]
        UI_Radar["Institutional Radar (Microestructura BMLL & LMAX)"]
        UI_Manual["Manual Queries (Catalog Explorer, Preview, Lineage, Terminal SQL)"]
        UI_Knowledge["Knowledge Base (Fuentes Primarias Reguladas)"]
    end

    subgraph Backend["Core de Servicios (FastAPI / Uvicorn)"]
        Router_Chat["/api/chat - Orquestador Multi-LLM"]
        Router_Snowflake["/api/snowflake - Catalog, Preview, Lineage, Execute SQL"]
        Router_Market["/api/market - Live Feed Cache & Polling"]
        Ingestion_Engine["Live Feed Daemon (Binance CLOB & Financial Ingestion)"]
        RAG_Engine["Motor RAG Vectorial (verified_*.md Docs)"]
    end

    subgraph DataCloud["Snowflake AI Data Cloud"]
        DB_Tradia["TRADIA_DB.MARKET_DATA (Hot Path Ingestion)"]
        DB_BMLL["BMLL_DAILY_CLASSIFIED_TRADES (Lit vs Dark Pools, Auctions)"]
        DB_LMAX["TRADE_DATA (LMAX Flow Profile, Spreads, Taker Buy/Sell)"]
    end

    UI_Header <--> Router_Market
    UI_Copilot <--> Router_Chat
    UI_Market <--> Router_Market
    UI_Radar <--> Router_Chat
    UI_Manual <--> Router_Snowflake
    UI_Knowledge <--> Router_Chat

    Router_Chat <--> RAG_Engine
    Router_Chat <--> Router_Snowflake
    Ingestion_Engine --> DB_Tradia
    Router_Snowflake <--> DB_Tradia
    Router_Snowflake <--> DB_BMLL
    Router_Snowflake <--> DB_LMAX
```

---

## 3. Especificación de Módulos

### 3.1. Hot Path Ingestion Engine (`backend/services/live_feed.py`)
- **Frecuencia**: Micro-lotes cada 10 segundos.
- **Activos cubiertos**: Criptomonedas mayores (`BTC/USD`, `ETH/EUR`, `SOL/USD`), renta variable de alta capitalización (`NVDA`, `AAPL`, `MSFT`), pares de divisas G10 (`EUR/USD`, `GBP/USD`, `USD/JPY`) y metales (`XAU/USD`, `XAG/USD`).
- **Almacenamiento**: Inserción parametrizada en `TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS` con `UUID_STRING()`, marcas temporales ISO y notional en USD.

### 3.2. Linaje Dinámico de Datos (`/api/snowflake/table-lineage`)
El grafo de linaje se adapta a la topología del dataset seleccionado:
1. **TRADIA_DB**:
   - *Upstream*: `LIVE_MARKET_STREAM_INGESTION` (WebSocket / REST Producer de feeds en tiempo real).
   - *Current Table*: `REALTIME_MARKET_TICKS` (Hot Path Internal Table particionada por `SYMBOL, EVENT_TIME`).
   - *Downstream*: `TRADIA_COPILOT_MCP`, `MARKET_LIVE_SCREENER` y `TERMINAL_SQL_QUERY_SESSION`.
2. **BMLL**:
   - *Upstream*: `BMLL_INGESTION_FEED` (Marketplace Share) y `SNOWPIPE_STREAM`.
   - *Current Table*: Tablas analíticas clasificadas (partición por `TRADE_DATE`).
   - *Downstream*: `TRADIA_COPILOT_MCP`, `RADAR_LIQUIDITY_VIEW` y `TERMINAL_SQL_QUERY_SESSION`.
3. **LMAX Trade Data**:
   - *Upstream*: `LMAX_MARKET_DATA_FEED` (Order Flow Aggregate) y `TICK_AGGREGATOR`.
   - *Current Table*: Agregados de volumen y spreads.
   - *Downstream*: `TRADIA_COPILOT_MCP`, `AGGRESSOR_FLOW_RADAR` y `TERMINAL_SQL_QUERY_SESSION`.

### 3.3. Interfaz de Usuario y Experiencia Visual (Next.js 16)
- **Header Financiero Continuo**: Componente `MarketTicker.tsx` con animación `@keyframes header-marquee-right` (30-32s en ciclo infinito), enlaces directos a Google Finance y pausa reactiva al interactuar con el cursor.
- **Transparencia Institucional**: Estilo glassmorphism sobre el lienzo interactivo Three.js (`Dither`), permitiendo visibilidad del patrón de ondas procedurales a través de paneles con opacidad reducida (`bg-slate-950/20` y `backdrop-blur-sm`).
- **Terminal SQL Reactiva**: Consola emergente flotante con validación de sentencias de sólo lectura y accesos rápidos de un clic para consultas de muestra.

---

## 4. Requisitos de Seguridad y Gobernanza

1. **Gestión de Credenciales**:
   - Las claves de API de los modelos LLM introducidas en tiempo de ejecución permanecen en el estado volátil del navegador y nunca se almacenan en `localStorage`, cookies ni base de datos.
2. **Principio de Mínimo Privilegio en Snowflake**:
   - Rol `TRADING_APP_ROLE` con permisos limitados a `USAGE` en Warehouse (`COMPUTE_WH`), bases de datos (`TRADIA_DB`, `BMLL_DAILY_CLASSIFIED_TRADES`, `TRADE_DATA`) y esquemas correspondientes.
3. **Validación de Sentencias SQL**:
   - El endpoint `/api/snowflake/execute-sql` restringe las operaciones exclusivamente a instrucciones de lectura (`SELECT`, `SHOW`, `DESCRIBE`).
