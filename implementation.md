# Plan de Implementación por Fases (Sprint de 5 Días)
## Proyecto: Plataforma Web de Trading con IA Copilot & Snowflake MCP

Este documento detalla la hoja de ruta técnica dividida en fases secuenciales para completar y validar el entregable en un plazo máximo de 5 días.

---

## Cronograma General de Fases

| Día / Fase | Enfoque Principal | Entregables Clave |
| :--- | :--- | :--- |
| **Fase 1 (Día 1)** | Entorno de Datos y Marketplace en Snowflake | Datasets montados, External Stage S3 configurado y credenciales validadas. |
| **Fase 2 (Día 2)** | Capa MCP y Lógica del Agente | Servidor MCP operativo, tools parametrizadas y conexión con LLM API. |
| **Fase 3 (Día 3)** | Base de Conocimiento RAG y Prompts | Dataset curado de foros/papers, embeddings generados y recuperación semántica. |
| **Fase 4 (Día 4)** | Desarrollo Frontend (Vistas 1, 2 y 3) | Chat Copilot con gráficos dinámicos (Recharts), Market Watch y Dark Mode. |
| **Fase 5 (Día 5)** | Integración End-to-End, Pruebas y Pulido | Flujo completo probado, validación de latencias y preparación de la demo. |

---

## Desglose Detallado de Fases

### Fase 1: Configuración de Datos en Snowflake (Día 1)

* **Objetivo**: Garantizar que los datos institucionales y de mercado estén disponibles para consulta SQL instantánea.
* **Tareas a ejecutar**:
  1. **Activación en Snowflake Marketplace**:
     * Suscribirse a la prueba de **BMLL Daily Classified Trades**.
     * Suscribirse a la prueba de **LMAX Group Trade Data**.
     * Probar queries de validación en worksheets de Snowsight:
       ```sql
       -- Validación de BMLL Daily
       SELECT symbol, trade_date, buyer_initiated_volume, seller_initiated_volume, dark_pool_volume
       FROM BMLL_DAILY_CLASSIFIED_TRADES_SAMPLE
       WHERE symbol = 'AAPL'
       ORDER BY trade_date DESC LIMIT 10;
       ```
  2. **Configuración de External Stage S3**:
     * Crear el Storage Integration o External Stage en Snowflake apuntando a bucket S3 público/privado con datos de precios recientes en formato Parquet/CSV.
     * Crear vistas o tablas externas sobre el Stage para unificar la consulta.
  3. **Configuración de Usuario y Roles**:
     * Crear un usuario/rol de servicio con permisos de sólo lectura para las bases de datos de Marketplace y Stage (`TRADING_APP_ROLE`).

---

### Fase 2: Servidor MCP y Conexión con Modelo de IA (Día 2)

* **Objetivo**: Permitir que el agente de IA interactúe directamente con Snowflake a través de herramientas estándar MCP.
* **Tareas a ejecutar**:
  1. **Construcción del Servidor MCP**:
     * Implementar servidor MCP en Python (FastAPI/MCP SDK) o TypeScript.
     * Conexión a Snowflake mediante `snowflake-connector-python` o `snowflake-sdk`.
  2. **Definición de Herramientas (MCP Tools)**:
     * `get_daily_classified_trades(symbol: str, days: int)`: Devuelve compras/ventas y volúmenes dark pools.
     * `get_asset_performance(symbol: str)`: Consulta histórico reciente en el Stage de S3.
     * `get_forex_orderflow(pair: str)`: Devuelve la distribución de volumen y spreads de LMAX.
  3. **Integración con LLM**:
     * Conectar la API del LLM (Gemini / Anthropic / OpenAI) con function calling/tool calling enlazado a las herramientas del MCP.
     * Definir el formato de salida estructurada: el modelo debe responder con texto explicativo + bloque JSON de visualización.

---

### Fase 3: Base de Conocimiento RAG de Expertos (Día 3)

* **Objetivo**: Dotar al agente de conocimiento especializado basado en foros de trading cuantitativo y literatura académica.
* **Tareas a ejecutar**:
  1. **Recolección y Curación de Información**:
     * Consolidar un set curado de documentos/extractos de calidad:
       * Discusiones de *QuantConnect* y *Quantopian* sobre microestructura, slippage y gestión de riesgo.
       * Hilos técnicos de *Elite Trader* sobre comportamiento en Dark Pools y arbitraje.
       * Papers de finanzas cuantitativas sobre volumen de agresores y flujo de órdenes.
  2. **Indexación Vectorial**:
     * Generar embeddings de los fragmentos de texto.
     * Configurar el almacenamiento vectorial (mediante Snowflake Cortex Search o una base local ligera como Chroma/FAISS).
  3. **Alineación del System Prompt**:
     * Configurar las directivas del agente para que actúe como un analista cuantitativo institucional, priorizando la gestión de riesgo y el respaldo con datos reales de Snowflake.

---

### Fase 4: Frontend y Visualizaciones Interactivas (Día 4)

* **Objetivo**: Construir una interfaz moderna, oscura y profesional con tres vistas integradas.
* **Tareas a ejecutar**:
  1. **Inicialización del Proyecto Frontend**:
     * Next.js 14 + Tailwind CSS + Lucide Icons + componentes `shadcn/ui`.
     * Tema visual oscuro (*Dark Mode*) estilo estación de trading.
  2. **Vista 1: Panel AI Copilot (Chat Interactivo)**:
     * Interfaz de mensajes tipo chat con streaming.
     * Parser dinámico de gráficos: componente que detecta bloques JSON del modelo y renderiza:
       * **Gráfico de Barras (Recharts)**: Volumen comprador vs. vendedor.
       * **Gráfico de Torta (Recharts)**: Proporción Dark Pools vs. Mercado Abierto vs. Bloques.
  3. **Vista 2: Market Watch & Cripto**:
     * Ticker horizontal animado con precios en tiempo real.
     * Grid de tarjetas con criptos (BTC, ETH, SOL) y acciones líderes (AAPL, NVDA, TSLA) usando API de mercado (CoinGecko / Finnhub / Google Finance feed).
     * Botón rápido para consultar el activo directamente en el AI Copilot.
  4. **Vista 3: Institutional Radar**:
     * Dashboard con métricas agregadas fijas obtenidas de las consultas de Snowflake.

---

### Fase 5: Integración, Pruebas y Preparación de la Demo (Día 5)

* **Objetivo**: Asegurar la robustez del sistema, tiempos de respuesta ágiles y experiencia de usuario fluida para la entrega.
* **Tareas a ejecutar**:
  1. **Pruebas End-to-End**:
     * Validar el flujo completo: Pregunta del usuario $\rightarrow$ Inferencia LLM $\rightarrow$ Consulta MCP Snowflake $\rightarrow$ Recuperación RAG $\rightarrow$ Respuesta con gráfico renderizado.
  2. **Optimización de Latencias**:
     * Implementar caching de queries recurrentes para que los gráficos carguen de forma inmediata durante la demo.
  3. **Preparación de Escenarios de Demostración**:
     * Diseñar 3 o 4 casos de uso estrella para la presentación:
       * *Caso 1*: "Analiza el flujo institucional de AAPL en los últimos 5 días y muéstrame el balance comprador vs vendedor en un gráfico de barras".
       * *Caso 2*: "¿Qué porcentaje del volumen reciente de NVDA se operó en Dark Pools? Genera un gráfico de torta".
       * *Caso 3*: "Explicación cuantitativa del impacto de los bloques institucionales según la literatura de foros profesionales".
