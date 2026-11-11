import os
import json
import time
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

4. VARIEDAD DE GRÁFICOS DINÁMICOS:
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
"""

def get_bmll_trades(limit: int = 20) -> List[Dict[str, Any]]:
    """Obtiene operaciones clasificadas de BMLL (mercado americano, dark pools, lit, auctions, volumen y notional en USD)."""
    return query_bmll_classified_trades(limit=limit)

def get_classification_summary() -> List[Dict[str, Any]]:
    """Obtiene el resumen total de volumen y notional agrupado por clasificación (Lit vs Dark Pool vs Auction) ideal para gráficos de torta."""
    return query_classification_summary()

def get_lmax_trades(limit: int = 20) -> List[Dict[str, Any]]:
    """Obtiene métricas de liquidez institucional y agregados de Forex/Cripto de LMAX."""
    return query_lmax_forex_aggregate(limit=limit)

class TradingAgent:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY no encontrada en .env")
        self.client = genai.Client(api_key=api_key)
        # Usamos flash-lite con fallback a 3.1-flash-lite para evitar cuotas de RPM en free tier
        self.primary_model = "gemini-3.5-flash-lite"
        self.fallback_model = "gemini-3.1-flash-lite"
        self.tools = [get_bmll_trades, get_classification_summary, get_lmax_trades]
        self.rag = KnowledgeBaseRAG()

    def ask(self, user_prompt: str) -> Dict[str, Any]:
        """
        Enriquece la consulta con contexto del RAG y ejecuta el razonamiento con tools de Snowflake.
        Maneja fallback automático en caso de rate limits.
        """
        expert_context = self.rag.search_relevant_context(user_prompt)

        enriched_prompt = f"""
[CONTEXTO DE LITERATURA CUANTITATIVA Y FOROS PROFESIONALES]:
{expert_context}

[CONSULTA DEL USUARIO]:
{user_prompt}
"""

        models_to_try = [self.primary_model, self.fallback_model, "gemini-3.5-flash", "gemini-2.5-flash"]
        last_error = None

        for model_candidate in models_to_try:
            try:
                chat = self.client.chats.create(
                    model=model_candidate,
                    config=types.GenerateContentConfig(
                        system_instruction=SYSTEM_INSTRUCTION,
                        temperature=0.2,
                        tools=self.tools
                    )
                )

                response = chat.send_message(enriched_prompt)
                raw_text = response.text or ""

                # Extraer JSON de gráfico si existe
                chart_data = None
                if "<CHART_DATA>" in raw_text and "</CHART_DATA>" in raw_text:
                    try:
                        start = raw_text.index("<CHART_DATA>") + len("<CHART_DATA>")
                        end = raw_text.index("</CHART_DATA>")
                        chart_json_str = raw_text[start:end].strip()
                        chart_data = json.loads(chart_json_str)
                        raw_text = raw_text[:raw_text.index("<CHART_DATA>")].strip() + "\n" + raw_text[end + len("</CHART_DATA>"):].strip()
                    except Exception as e:
                        print(f"Error parseando chart data: {e}")

                return {
                    "text": raw_text.strip(),
                    "chart": chart_data
                }
            except Exception as e:
                err_str = str(e)
                last_error = e
                print(f"[Aviso en modelo {model_candidate}]: {err_str[:120]}... Intentando fallback...")
                time.sleep(0.5)
                continue

        # Si todos los modelos fallan por sobrecarga temporal de la API de Google, devolver respuesta de respaldo estructurada
        print(f"[Error crítico]: Todos los modelos de Gemini agotados: {last_error}")
        return {
            "text": "Los servidores de análisis cuantitativo están experimentando una alta demanda temporal de procesamiento. Por favor formula tu consulta nuevamente en unos segundos.",
            "chart": None
        }
