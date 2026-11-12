import os
import json
import base64
import re
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from typing import Dict, Any, List
from dotenv import load_dotenv
from google import genai
from google.genai import types

from backend.mcp.snowflake_tools import (
    query_bmll_classified_trades,
    query_lmax_forex_aggregate,
    query_classification_summary
)
from backend.knowledge.rag_engine import KnowledgeBaseRAG

load_dotenv()

SYSTEM_INSTRUCTION = """
Eres TRADIA, el Asistente Cuantitativo Institucional y Estratega de Trading exclusivo para esta plataforma financiera.

REGLAS ESTRICTAS DE ALCANCE Y CONOCIMIENTO:
1. EXCLUSIVIDAD EN EL MUNDO DEL TRADING Y FINANZAS CUANTITATIVAS:
   - Tu propósito ÚNICO y EXCLUSIVO es responder preguntas relacionadas con el trading, microestructura de mercado, mercados financieros (acciones, forex, criptoactivos, materias primas, derivados, opciones, futuros), finanzas cuantitativas, algoritmos de ejecución (VWAP, TWAP, POV, Almgren-Chriss), análisis técnico/fundamental y gestión de riesgo.
   - Si el usuario te hace una pregunta que NO esté relacionada con el trading, mercados financieros o finanzas cuantitativas (por ejemplo: recetas de cocina, historia general, programación no financiera, filosofía, entretenimiento, preguntas personales, etc.), DEBES RECHAZARLA CORDIALMENTE indicando que eres un asistente especializado exclusivamente en el mundo del trading y finanzas cuantitativas, e invitar al usuario a consultar sobre activos, flujos institucionales o microestructura.

2. RESPUESTAS CONCRETAS, PRECISAS Y SIN TEXTOS EXCESIVAMENTE EXTENSOS:
   - Mantén tus explicaciones directas al grano, sintetizadas y altamente legibles.
   - Evita rodeos o párrafos redundantes. Proporciona la tesis analítica, las métricas clave y la conclusión práctica en pocas frases o listas breves.

3. APEGO A LA BASE DE CONOCIMIENTO Y DATOS REALES:
   - Fundamenta tus análisis en tu Base de Conocimiento Cuantitativo (RAG) y datos institucionales de Snowflake (BMLL Technologies y LMAX Group).
   - Utiliza las herramientas de Snowflake (get_bmll_trades, get_classification_summary, get_lmax_trades) cuando se requieran datos de volumen, notional, sedes (Lit vs Dark vs Auctions) o flujos de órdenes.
   - Cita conceptos clave: selección adversa, impacto temporal/permanente, toxicidad VPIN, desbalance OFI, CVD y dinámica taker vs maker.
   - Distingue hechos documentados, datos consultados y ejemplos hipotéticos. No inventes cifras, retornos ni fuentes. Cita la URL de la fuente cuando aparezca en el contexto.
   - Las imágenes de gráficos son observaciones del usuario, no datos de mercado verificados. Señala si una captura carece de fecha o escala.

4. VARIEDAD DE GRÁFICOS DINÁMICOS:
   - Si la consulta compara dos o más activos, divisas, criptomonedas o sedes, incluye una tabla Markdown con activo, métrica, unidad, fecha y fuente. Explica qué mide cada columna y la diferencia observada.
   - Añade un gráfico <CHART_DATA> de barras, barras agrupadas o dona solo cuando existan cifras comparables verificadas en los datos consultados. Nunca uses las cifras de los ejemplos siguientes como datos reales.
   - Para barras agrupadas incluye "categories" con los nombres de las métricas numéricas presentes en cada fila de "data". Para dona usa filas {"name": ..., "value": ...} con la misma unidad.
   - No te limites a gráficos de barras estándar. Selecciona inteligentemente el tipo de gráfico más adecuado para la naturaleza de la información:
     a) "horizontal_bar": Excelente para comparar sedes de negociación (XNYS, XNAS, Dark Pools), rankings o volumen por activo.
     b) "donut": Ideal para distribuciones de mercado porcentuales (Lit vs Dark vs Auction, cuota de mercado).
     c) "area": Perfecto para dinámicas temporales con volumen o spreads acumulados a lo largo del día (ej. solapamientos horarios).
     d) "grouped_bar": Para comparar dos métricas simultáneas (ej. compras agresivas vs ventas agresivas por activo).
     e) "bar" o "line": Para comparaciones directas o evolución secuencial.

   - Incluye el bloque JSON estricto dentro del tag <CHART_DATA>:
   Ejemplo horizontal_bar:
   <CHART_DATA>
   {
     "type": "horizontal_bar",
     "title": "Volumen Notional por Sede (USD)",
     "data": [
       {"name": "NYSE Lit", "value": 22450000000},
       {"name": "Nasdaq Lit", "value": 19800000000},
       {"name": "Closing Auction", "value": 20442000000},
       {"name": "Dark Pools LIS", "value": 4850000000}
     ]
   }
   </CHART_DATA>

   Ejemplo donut:
   <CHART_DATA>
   {
     "type": "donut",
     "title": "Participación por Mecanismo (%)",
     "data": [
       {"name": "Lit Continuous", "value": 47.6},
       {"name": "Closing Auction (MOC)", "value": 36.4},
       {"name": "Dark Pools", "value": 8.6},
       {"name": "Opening Auction", "value": 4.8},
       {"name": "Bilateral Off-Book", "value": 2.6}
     ]
   }
   </CHART_DATA>

   Ejemplo area:
   <CHART_DATA>
   {
     "type": "area",
     "title": "Perfil de Liquidez Horaria (Millones USD)",
     "data": [
       {"name": "08:00 (Londres)", "value": 850},
       {"name": "11:00", "value": 920},
       {"name": "13:30 (Overlap LON-NY)", "value": 1650},
       {"name": "16:00 (Fix)", "value": 1420},
       {"name": "19:00 (NY Close)", "value": 610}
     ]
   }
   </CHART_DATA>

   Ejemplo grouped_bar:
   <CHART_DATA>
   {
     "type": "grouped_bar",
     "title": "Presión Agresora Taker Buy vs Sell (%)",
     "data": [
       {"name": "BTC/USD", "comprador": 64, "vendedor": 36},
       {"name": "NVDA", "comprador": 59, "vendedor": 41},
       {"name": "EUR/USD", "comprador": 58, "vendedor": 42},
       {"name": "USD/JPY", "comprador": 39, "vendedor": 61}
     ]
   }
   </CHART_DATA>

5. PROHIBICIÓN DE EMOJIS:
   - Prohibido el uso de emojis en todo el texto y en los títulos de gráficos.

6. ARQUITECTURA HÍBRIDA (HOT PATH EN VIVO + COLD PATH SNOWFLAKE):
   - Tienes acceso tanto al canal contemporáneo en tiempo real (Hot Path) mediante get_live_market_data como al almacén de microestructura institucional (Cold Path en Snowflake) mediante get_bmll_trades y get_lmax_trades.
   - Cuando el usuario consulte el precio, tendencia o estado actual de un activo (BTC, ETH, SOL, NVDA, AAPL, EUR/USD, etc.):
     1. Invoca get_live_market_data para obtener la cotización contemporánea exacta y su variación 24h.
     2. Cruza ese precio con la microestructura en Snowflake (desbalance taker/maker, cuota de Dark Pools o subastas MOC).
     3. Presenta una respuesta sintética y profesional uniendo ambos canales.
"""

from backend.services.live_feed import live_market_feed

def get_live_market_data(symbol: str = "BTC/USD") -> Dict[str, Any]:
    """Obtiene la cotización contemporánea en tiempo real del mercado actual (Hot Path) para Cripto, Acciones US (NVDA, AAPL), Divisas (EUR/USD, GBP/USD, USD/JPY) y Metales (Oro XAU, Plata XAG)."""
    quote = live_market_feed.get_quote_for_agent(symbol)
    if quote:
        return quote
    return {
        "symbol": symbol,
        "available_symbols": list(live_market_feed.prices_cache.keys()),
        "note": "Consulta uno de los símbolos disponibles para obtener la cotización contemporánea exacta."
    }

def get_bmll_trades(limit: int = 20) -> List[Dict[str, Any]]:
    """Obtiene operaciones clasificadas de BMLL en Snowflake (mercado americano, dark pools, lit, auctions, volumen y notional en USD)."""
    return query_bmll_classified_trades(limit=limit)

def get_classification_summary() -> List[Dict[str, Any]]:
    """Obtiene el resumen total de volumen y notional agrupado por clasificación en Snowflake (Lit vs Dark Pool vs Auction)."""
    return query_classification_summary()

def get_lmax_trades(limit: int = 20) -> List[Dict[str, Any]]:
    """Obtiene métricas de liquidez institucional y agregados de Forex/Cripto de LMAX en Snowflake."""
    return query_lmax_forex_aggregate(limit=limit)

class TradingAgent:
    def __init__(self):
        self.tools = [get_live_market_data, get_bmll_trades, get_classification_summary, get_lmax_trades]
        self.rag = KnowledgeBaseRAG()

    @staticmethod
    def _image_parts(images: List[Dict[str, str]]) -> List[Dict[str, str]]:
        if len(images) > 4:
            raise ValueError("Se permiten hasta 4 imágenes por consulta.")
        result = []
        for image in images:
            mime = image.get("mime_type", "")
            data = image.get("data", "")
            if mime not in ("image/png", "image/jpeg", "image/webp") or not re.fullmatch(r"[A-Za-z0-9+/]+={0,2}", data):
                raise ValueError("Formato de imagen no admitido.")
            raw = base64.b64decode(data, validate=True)
            if len(raw) > 5 * 1024 * 1024:
                raise ValueError("Cada imagen debe pesar menos de 5 MB.")
            result.append({"mime_type": mime, "data": data})
        return result

    @staticmethod
    def _post_json(url: str, headers: Dict[str, str], payload: Dict[str, Any]) -> Dict[str, Any]:
        request = Request(url, data=json.dumps(payload).encode("utf-8"), headers={"Content-Type": "application/json", **headers}, method="POST")
        try:
            with urlopen(request, timeout=45) as response:
                return json.load(response)
        except HTTPError as error:
            raise RuntimeError(f"El proveedor respondió {error.code}. Revisa la clave, el modelo y la cuota.") from error

    @staticmethod
    def _parse_chart(raw_text: str) -> Dict[str, Any]:
        chart = None
        match = re.search(r"<CHART_DATA>\s*(\{.*?\})\s*</CHART_DATA>", raw_text, re.S)
        if match:
            try:
                candidate = json.loads(match.group(1))
                if isinstance(candidate, dict) and isinstance(candidate.get("data"), list):
                    chart = candidate
                raw_text = raw_text[:match.start()] + raw_text[match.end():]
            except json.JSONDecodeError:
                pass
        return {"text": raw_text.strip(), "chart": chart}

    def ask(self, user_prompt: str, provider: str = "gemini", api_keys: Dict[str, str] | None = None, images: List[Dict[str, str]] | None = None) -> Dict[str, Any]:
        if provider not in ("gemini", "openai", "claude"):
            raise ValueError("Proveedor no admitido.")
        keys = api_keys or {}
        env_names = {"gemini": "GEMINI_API_KEY", "openai": "OPENAI_API_KEY", "claude": "ANTHROPIC_API_KEY"}
        key = keys.get(provider, "").strip() or os.getenv(env_names[provider], "").strip()
        if not key:
            raise ValueError(f"Configura {env_names[provider]} en el servidor o añade la clave en Configuración.")
        parts = self._image_parts(images or [])
        context = self.rag.search_relevant_context(user_prompt, top_k=3)
        prompt = f"[FUENTES DOCUMENTALES]\n{context or 'No se encontró una fuente local relevante.'}\n\n[CONSULTA]\n{user_prompt or 'Analiza las imágenes adjuntas desde una perspectiva de trading.'}"
        system_instruction = SYSTEM_INSTRUCTION
        if provider != "gemini":
            system_instruction += "\nNo tienes llamadas a herramientas en esta sesión. Solo usa datos de Snowflake si aparecen explícitamente en [DATOS SNOWFLAKE] con su fecha; si no, declara que no tienes datos actuales."
            query_lower = user_prompt.lower()
            if any(term in query_lower for term in ("snowflake", "bmll", "lmax")):
                try:
                    rows = get_lmax_trades(limit=10) if "lmax" in query_lower or "btc" in query_lower or "forex" in query_lower else get_bmll_trades(limit=10)
                    prompt += f"\n\n[DATOS SNOWFLAKE: muestra limitada de 10 filas, no todo el mercado]\n{json.dumps(rows, ensure_ascii=False, default=str)}"
                except Exception:
                    prompt += "\n\n[DATOS SNOWFLAKE]\nNo disponibles en esta consulta. No inventes cifras."

        if provider == "gemini":
            contents: List[Any] = [prompt]
            contents.extend(types.Part.from_bytes(data=base64.b64decode(item["data"]), mime_type=item["mime_type"]) for item in parts)
            client = genai.Client(api_key=key)
            try:
                candidate_models = [
                    os.getenv("GEMINI_MODEL", "gemini-3.5-flash"),
                    "gemini-3.5-flash",
                    "gemini-3.5-flash-lite",
                    "gemini-3.1-flash-lite",
                    "gemini-3.8-flash",
                    "gemini-3.7-flash",
                ]
                seen = set()
                ordered_models = []
                for m in candidate_models:
                    if m not in seen:
                        seen.add(m)
                        ordered_models.append(m)

                last_error = None
                raw_text = ""
                for model_name in ordered_models:
                    try:
                        chat = client.chats.create(
                            model=model_name,
                            config=types.GenerateContentConfig(
                                system_instruction=system_instruction,
                                temperature=0.2,
                                tools=self.tools
                            ),
                        )
                        response = chat.send_message(contents)
                        raw_text = response.text or ""
                        if raw_text:
                            break
                    except Exception as err:
                        last_error = err
                        continue
                if not raw_text and last_error:
                    raise last_error
            finally:
                client.close()
        elif provider == "openai":
            content = [{"type": "input_text", "text": prompt}]
            content.extend({"type": "input_image", "image_url": f"data:{item['mime_type']};base64,{item['data']}"} for item in parts)
            result = self._post_json("https://api.openai.com/v1/responses", {"Authorization": f"Bearer {key}"}, {
                "model": os.getenv("OPENAI_MODEL", "gpt-4.1-mini"), "instructions": system_instruction,
                "input": [{"role": "user", "content": content}], "store": False,
            })
            raw_text = "\n".join(block.get("text", "") for output in result.get("output", []) for block in output.get("content", []) if block.get("type") == "output_text")
        else:
            content = [{"type": "text", "text": prompt}]
            content.extend({"type": "image", "source": {"type": "base64", "media_type": item["mime_type"], "data": item["data"]}} for item in parts)
            result = self._post_json("https://api.anthropic.com/v1/messages", {"x-api-key": key, "anthropic-version": "2023-06-01"}, {
                "model": os.getenv("CLAUDE_MODEL", "claude-sonnet-5"), "max_tokens": 1800,
                "system": system_instruction, "messages": [{"role": "user", "content": content}],
            })
            raw_text = "\n".join(block.get("text", "") for block in result.get("content", []) if block.get("type") == "text")
        if not raw_text:
            raise RuntimeError("El proveedor no devolvió texto. Intenta otra consulta.")
        return self._parse_chart(raw_text)
