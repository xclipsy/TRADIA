# TRADIA - Asistente Cuantitativo de Trading con Snowflake & Gemini

Plataforma analítica e interactiva de trading institucional impulsada por **Snowflake AI Data Cloud**, **Model Context Protocol (MCP)**, **Google Gemini API** y una arquitectura **RAG especializada** en literatura cuantitativa y microestructura de mercado.

---

## Caracteristicas Principales

1. **Agente Cuantitativo IA (TRADIA Copilot)**:
   * Conectado directamente a **Snowflake** mediante herramientas MCP para consultar métricas de microestructura en tiempo real.
   * Renderizado dinámico de visualizaciones (**Recharts**): Gráficos de torta, barras y series temporales insertados orgánicamente dentro del flujo de la conversación.
   * Fondo interactivo con shader WebGL/Three.js (**Dither**).
   * UI inspirada en diseños modernos de asistentes de IA en modo oscuro con efectos **FlipLink**.

2. **Datasets Institucionales en Snowflake**:
   * **BMLL Daily Classified Trades**: Análisis de compras/ventas agresivas, subastas de cierre (*Market-on-Close*) y volumen en *Dark Pools* (órdenes *Large in Scale* - LIS).
   * **LMAX Group Trade Data**: Métricas de liquidez institucional, libros de órdenes en firme y spreads para divisas (Forex) y criptoactivos principales.

3. **Base de Conocimientos RAG Cuantitativa**:
   * Curada con consensos de foros profesionales (*QuantConnect, Quantopian, Elite Trader*) y literatura académica de microestructura de mercado (*arXiv*).

4. **Market Live Screener**:
   * Tarjetas interactivas con imágenes de fondo representativas de cada divisa/activo y efecto de brillo **ShinyText**.
   * Ticker superior estilo Google Financials con animación continua hacia la derecha.

5. **Institutional Radar**:
   * Cuadro de mando multigráfico (distribución por centros de ejecución, cuota de notional, spreads horarios y flujos agresores).

6. **Consultas Manuales & Catalog Explorer**:
   * Explorador jerárquico de bases de datos, esquemas y tablas idéntico a Snowflake Snowsight.
   * Terminal SQL de lectura para ejecutar consultas en vivo sobre los datasets.

---

## Requisitos Previos

* **Python**: Versión 3.10 o superior (recomendado 3.11 - 3.14).
* **Node.js**: Versión 18 o superior y **npm**.
* **Cuenta de Snowflake**: Con los datasets de Marketplace montados (`BMLL_DAILY_CLASSIFIED_TRADES` y `TRADE_DATA`) y el rol de servicio `TRADING_APP_ROLE`.
* **Google Gemini API Key**: Obtenida de forma gratuita en [Google AI Studio](https://aistudio.google.com/).

---

## Configuracion del Entorno (.env)

Crea o verifica el archivo `.env` en la raíz del proyecto con la siguiente configuración:

```env
# Conexión a Snowflake
SNOWFLAKE_ACCOUNT=bnc54799.us-east-1
SNOWFLAKE_USER=MCP_SERVICE_USER
SNOWFLAKE_PASSWORD=TuPasswordSeguro123!
SNOWFLAKE_ROLE=TRADING_APP_ROLE
SNOWFLAKE_WAREHOUSE=COMPUTE_WH
SNOWFLAKE_DB_BMLL=BMLL_DAILY_CLASSIFIED_TRADES
SNOWFLAKE_DB_LMAX=TRADE_DATA

# API de Google Gemini
GEMINI_API_KEY=tu_api_key_de_gemini
```

---

## Instalacion

### 1. Backend (Python Virtual Environment)

Desde la raíz del proyecto:

```bash
# Crear el entorno virtual
python3 -m venv venv

# Activar el entorno virtual
source venv/bin/activate

# Instalar dependencias
pip install -r <(cat <<EOF
snowflake-connector-python
python-dotenv
google-genai
fastapi
uvicorn
EOF
)
```

### 2. Frontend (Next.js & React)

```bash
cd frontend
npm install
cd ..
```

---

## Ejecucion de la Plataforma

### Opcion 1: Inicio Rapido con un Solo Comando (Recomendado)

Se incluye el script automatizado [`start_all.sh`](./start_all.sh) que arranca el backend de FastAPI y el frontend de Next.js concurrentemente:

```bash
./start_all.sh
```

Una vez iniciado, abre tu navegador en:
* **Frontend Web**: [http://localhost:3000](http://localhost:3000)
* **Documentación API (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

### Opcion 2: Inicio Manual por Terminales Separadas

#### Terminal 1 — Backend (FastAPI):
```bash
# Asegurarse de tener el PYTHONPATH en la raíz
PYTHONPATH=. ./venv/bin/uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```

#### Terminal 2 — Frontend (Next.js):
```bash
cd frontend
npm run dev
```

---

## Estructura del Proyecto

```
TraddingSnowFlake/
├── backend/
│   ├── agent/
│   │   └── copilot.py          # Lógica del Agente con Gemini y Tool Calling
│   ├── knowledge/
│   │   ├── docs/               # Literatura de microestructura y casos de foros
│   │   └── rag_engine.py       # Motor RAG semántico y recuperación de contexto
│   ├── mcp/
│   │   └── snowflake_tools.py  # Conexión a Snowflake y consultas parametrizadas
│   └── main.py                 # API REST FastAPI (Endpoints de chat, catálogo y SQL)
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── globals.css     # Estilos globales y animación de ticker hacia la derecha
│   │   │   └── page.tsx        # Página principal y orquestación de vistas
│   │   └── components/
│   │       ├── ChatCopilot.tsx      # Chat interactivo estilo Dribbble
│   │       ├── Dither.tsx           # Shader interactivo Three.js
│   │       ├── DynamicChart.tsx     # Renderizador de gráficos Recharts
│   │       ├── FlipLink.tsx         # Efecto hover cinético para TRADIA
│   │       ├── InstitutionalRadar.tsx# Dashboard multigráfico de liquidez
│   │       ├── ManualQueriesView.tsx # Catalog Explorer y Terminal SQL
│   │       ├── MarketWatch.tsx      # Screener de mercado con imágenes de divisas
│   │       ├── MoodyCarousel.tsx    # Carrusel temático de producto
│   │       └── ShinyText.tsx        # Texto con efecto de brillo metálico
├── implementation.md           # Plan de fases del sprint de entrega
├── technical_specification.md  # Especificación técnica y arquitectura
├── start_all.sh                # Script de inicio global
└── README.md                   # Esta guía
```

---

## Consideraciones de Seguridad
* El rol configurado en Snowflake (`TRADING_APP_ROLE`) posee exclusivamente permisos de lectura (`SELECT / IMPORTED PRIVILEGES`), protegiendo la base de datos contra alteraciones involuntarias.
* El ejecutor SQL de la terminal manual restringe estrictamente cualquier sentencia que no sea de consulta (`SELECT`, `SHOW`, `DESCRIBE`).
