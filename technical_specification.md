# Documento Técnico de Arquitectura y Especificaciones
## Plataforma de Trading Cuantitativo con Inteligencia Artificial, Snowflake MCP y Market Analytics

---

## 1. Visión General del Proyecto

El objetivo del proyecto es construir una plataforma web de analítica de trading y finanzas cuantitativas. La plataforma integra:
1. **Un Agente Inteligente (AI Copilot)** que se comunica mediante el protocolo **MCP (Model Context Protocol)** con **Snowflake** para extraer y sintetizar métricas de microestructura de mercado, flujos institucionales y datos de ejecución.
2. **Una Base de Conocimientos Especializada (RAG)** alimentada de literatura cuantitativa, foros y comunidades de operadores profesionales e investigadores universitarios (QuantConnect, Quantopian, Elite Trader, arXiv).
3. **Dashboards de Mercado en Tiempo Real**: Seguimiento de cotizaciones, criptomonedas y acciones mediante APIs financieras (Google Finance / Finnhub / CoinGecko).
4. **Visualización Dinámica e Interactiva**: Generación de gráficos (barras, tortas, series de tiempo) renderizados en tiempo real dentro del chat o en paneles dedicados.

---

## 2. Arquitectura del Sistema

```mermaid
flowchart TD
    subgraph Frontend["Frontend Web (Next.js / React + Tailwind CSS)"]
        UI_Chat["Panel Chat AI Copilot (Recharts/Chart.js)"]
        UI_Market["Market Watch / Tickers (Google Finance API)"]
        UI_Radar["Institutional Radar (BMLL / LMAX Views)"]
    end

    subgraph Backend_Agent["Capa de Inteligencia & Agente (FastAPI / Node.js)"]
        Orchestrator["Orquestador de Agente / LLM API"]
        RAG_Engine["Motor RAG (Cortex Search / Vector Store)"]
        MCP_Client["Cliente MCP (Model Context Protocol)"]
    end

    subgraph MCP_Layer["Servidor MCP Snowflake"]
        Tools_Def["Herramientas MCP (Consultas Parametrizadas SQL)"]
    end

    subgraph Data_Layer["Snowflake AI Data Cloud"]
        Marketplace_BMLL["BMLL Daily Classified Trades (Equities)"]
        Marketplace_LMAX["LMAX Group Trade Data (FX / Cripto)"]
        External_Stage["External Stage S3 (Archivos Parquet / Precios)"]
        Knowledge_Store["Vectores de Foros y Papers Cuantitativos"]
    end

    UI_Chat <--> Orchestrator
    UI_Market <--> External_Stage
    UI_Radar <--> Orchestrator

    Orchestrator <--> RAG_Engine
    RAG_Engine <--> Knowledge_Store
    Orchestrator <--> MCP_Client
    MCP_Client <--> Tools_Def
    Tools_Def <--> Marketplace_BMLL
    Tools_Def <--> Marketplace_LMAX
    Tools_Def <--> External_Stage
```

---

## 3. Componentes Principales

### 3.1. Frontend (Experiencia de Usuario)
* **Framework**: Next.js 14+ (App Router), React, TypeScript.
* **Estilos**: Tailwind CSS con paleta oscura institucional (*Dark Mode* tipo Bloomberg Terminal / TradingView) utilizando componentes de `shadcn/ui`.
* **Motor de Gráficos**: Recharts o Chart.js para renderizado responsivo de gráficos de torta (distribución de flujos), barras (volumen comprador vs. vendedor) y líneas (tendencias/precios).

### 3.2. Capa del Agente & MCP (Model Context Protocol)
* **Protocolo MCP**: El agente interactúa con Snowflake a través de herramientas estándar MCP expuestas por un servidor local/contenedor.
* **Herramientas MCP Clave**:
  * `get_daily_classified_trades(ticker, start_date, end_date)`: Recupera métricas agregadas de compras agresivas, ventas agresivas, operaciones en dark pools y lotes impares de BMLL.
  * `get_lmax_execution_summary(symbol, interval)`: Recupera volúmenes institucionales y spreads de pares FX/Cripto de LMAX.
  * `get_stage_market_data(ticker, days)`: Consulta datos crudos ingestados en S3 vía Snowflake External Tables.
* **Salida Estructurada**: El modelo responde tanto con explicaciones en lenguaje natural como con especificaciones en JSON (`{ type: "pie" | "bar", data: [...] }`) que el frontend interpreta para pintar los gráficos automáticamente.

### 3.3. Base de Conocimiento y RAG Cuantitativo
* **Propósito**: Garantizar respuestas con rigor institucional, evitando consejos genéricos o respuestas sin fundamento.
* **Fuentes Seleccionadas**:
  * Foros de trading cuantitativo e institucional: *QuantConnect Community*, *Quantopian Archives*, *Elite Trader*.
  * Literatura académica: Secciones de Finanzas Cuantitativas de *arXiv* y *SSRN*.
* **Almacenamiento e Inferencia**:
  * Textos segmentados (*chunking*) semánticamente conservando la estructura `[Problema/Hipótesis] -> [Metodología/Solución/Riesgo]`.
  * Indexación mediante embeddings vectoriales (Snowflake Cortex Search o base vectorial Chroma/Pinecone).

### 3.4. Datasets y Almacenamiento en Snowflake
1. **BMLL Daily Classified Trades (Snowflake Marketplace)**:
   * Acceso inmediato a métricas pre-agregadas por día y por símbolo.
   * Proporciona: `Aggressor Flag`, `Dark Pool Volume`, `Block Trades`, `Odd-lot Counts`.
   * Rendimiento óptimo: Consultas SQL en milisegundos sin coste de procesamiento de terabytes tick-by-tick.
2. **LMAX Group Trade Data (Snowflake Marketplace)**:
   * Datos institucionales de libros y trades en divisas mayores (EUR/USD, GBP/USD) y criptoactivos institucionales.
3. **Snowflake External Stage (AWS S3)**:
   * Permite consultar archivos Parquet/CSV actualizados de forma periódica para alimentar la vista de precios y tickers en tiempo real.

---

## 4. Estructura de Vistas de la Aplicación

### Vista 1: AI Copilot (Chat Cuantitativo e Interactivo)
* **Interfaz de Chat conversacional**: Área de mensajes con streaming y soporte de markdown, fórmulas matemáticas (LaTeX) y bloques de código SQL.
* **Widgets Gráficos Embebidos**:
  * Gráfico de Torta: Proporción de volumen por tipo de ejecución (Dark Pool vs. Lit Exchanges vs. Bloques).
  * Gráfico de Barras: Comparación de presión compradora vs. vendedora en los últimos 7/30 días.
  * Tarjetas de KPI: Métricas clave como Slippage promedio, VWAP vs. Precio de Cierre.

### Vista 2: Market Watch & Live Crypto/Equities
* **Ticker Tape Superior**: Cinta continua con cotizaciones en vivo de los principales índices (S&P 500, NASDAQ) y criptomonedas (BTC, ETH, SOL).
* **Grid de Activos**:
  * Tarjetas con precio actual, variación porcentual 24h (colores semánticos verde/rojo) y mini sparklines.
  * Filtro por categorías: Acciones de alta capitalización, Criptomonedas, Divisas.
  * Botón de acción contextual: *"Analizar con AI Copilot"*, que transfiere el activo al chat con un prompt pre-armado.

### Vista 3: Institutional Radar (Dashboard Snowflake)
* **Panel de Métricas Institucionales**:
  * Indicador de Participación en Mercados Oscuros (*Dark Pool Index*).
  * Heatmap de correlación entre activos institucionales y dispersión de volatilidad.
  * Resumen del flujo de órdenes de LMAX por zonas horarias (Londres, Nueva York, Tokio).

---

## 5. Requisitos No Funcionales y Seguridad
* **Latencia de Respuesta**: Consultas del agente resueltas en < 3 segundos gracias a la agregación previa en las tablas Daily de BMLL.
* **Seguridad de Credenciales**: Uso de variables de entorno (`.env`) para claves de API de LLM y credenciales de acceso a Snowflake (Role, Warehouse, Database).
* **Compatibilidad Multiplataforma**: Diseño responsivo adaptable a monitores ultra-wide (estaciones de trading) y laptops estándar.
