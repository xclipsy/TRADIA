# TRADIA Frontend Web Application

Aplicación web desarrollada con Next.js 16 (Turbopack), React 19 y Tailwind CSS para la plataforma de analítica cuantitativa e inteligencia de trading TRADIA.

## Estructura de Componentes Clave

- **`src/app/page.tsx`**: Shell principal de la aplicación, control de pestañas (`copilot`, `market`, `radar`, `manual`, `knowledge`) e integración del fondo interactivo Three.js (`Dither.tsx`).
- **`src/components/MarketTicker.tsx`**: Ticker financiero del header con desplazamiento continuo hacia la derecha (`@keyframes header-marquee-right`), enlaces directos a Google Finance y pausa en hover.
- **`src/components/ManualQueriesView.tsx`**: Explorador jerárquico de catálogos Snowflake, previsualizador de datos, grafo dinámico de linaje (Upstream -> Table -> Downstream) y Terminal SQL flotante.
- **`src/components/ChatCopilot.tsx`**: Interfaz de conversación con soporte multi-proveedor (Gemini, OpenAI, Claude), ThoughtLine y gráficos dinámicos interactivos (`DynamicChart.tsx`).
- **`src/components/InstitutionalRadar.tsx`**: Panel analítico de microestructura con métricas agregadas de BMLL Technologies y LMAX Group.
- **`src/components/MarketWatch.tsx`**: Screener interactivo de activos con tarjetas Spotlight y transferencia contextual de prompts al agente.

## Ejecución en Desarrollo

```bash
npm install
npm run dev
```

El servidor local estará disponible en [http://localhost:3000](http://localhost:3000).

## Variables de Entorno

El frontend se comunica con el backend de FastAPI a través de reescrituras de ruta en Next.js (`/backend/:path*` -> `http://localhost:8000/:path*`). Para configurar una URL distinta en entornos remotos o contenedores:

```ini
BACKEND_URL=http://localhost:8000
```
