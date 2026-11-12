import json
import logging
import threading
import time
import urllib.request
from datetime import datetime
from typing import Any, Dict, List, Optional

logger = logging.getLogger("live_feed")

# Mapeo de activos y metadatos
ASSETS_CONFIG = [
    {
        "symbol": "BTC/USD",
        "name": "Bitcoin",
        "category": "CRYPTO",
        "currency": "USD ($)",
        "source_type": "binance",
        "query_symbol": "BTCUSDT",
        "spreadBps": "0.15 bps",
        "takerBuyRatio": 64,
        "bgImage": "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=800&auto=format&fit=crop",
        "insight": "Presión compradora contemporánea en vivo con fuerte soporte institucional en el libro de órdenes.",
        "fallback_price": 74000.0,
        "fallback_change": 0.35,
        "fallback_volume": "42.8B",
    },
    {
        "symbol": "ETH/EUR",
        "name": "Ethereum",
        "category": "CRYPTO",
        "currency": "EUR (€)",
        "source_type": "binance",
        "query_symbol": "ETHEUR",
        "spreadBps": "0.22 bps",
        "takerBuyRatio": 51,
        "bgImage": "https://images.unsplash.com/photo-1622979135240-caa6648190b6?q=80&w=800&auto=format&fit=crop",
        "insight": "Consolidación en rango contemporánea con equilibrio estricto entre takers y creadores de mercado.",
        "fallback_price": 1950.0,
        "fallback_change": 0.25,
        "fallback_volume": "18.4B",
    },
    {
        "symbol": "SOL/USD",
        "name": "Solana",
        "category": "CRYPTO",
        "currency": "USD ($)",
        "source_type": "binance",
        "query_symbol": "SOLUSDT",
        "spreadBps": "0.45 bps",
        "takerBuyRatio": 68,
        "bgImage": "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=800&auto=format&fit=crop",
        "insight": "Aceleración de transacciones DeFi de alta frecuencia con ratio taker marcadamente agresivo.",
        "fallback_price": 83.2,
        "fallback_change": -0.20,
        "fallback_volume": "8.2B",
    },
    {
        "symbol": "NVDA",
        "name": "NVIDIA Corp.",
        "category": "EQUITY",
        "currency": "USD ($)",
        "source_type": "yahoo",
        "query_symbol": "NVDA",
        "spreadBps": "0.08 bps",
        "takerBuyRatio": 59,
        "bgImage": "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop",
        "insight": "Flujo sostenido en sedes Lit americanas con alta concentración en la subasta de cierre (MOC).",
        "fallback_price": 173.7,
        "fallback_change": 2.92,
        "fallback_volume": "54.2B",
    },
    {
        "symbol": "AAPL",
        "name": "Apple Inc.",
        "category": "EQUITY",
        "currency": "USD ($)",
        "source_type": "yahoo",
        "query_symbol": "AAPL",
        "spreadBps": "0.06 bps",
        "takerBuyRatio": 54,
        "bgImage": "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop",
        "insight": "Mínima dispersión de precios entre lit y dark pools con ejecución pasiva predominante.",
        "fallback_price": 355.6,
        "fallback_change": 2.04,
        "fallback_volume": "41.6B",
    },
    {
        "symbol": "MSFT",
        "name": "Microsoft Corp.",
        "category": "EQUITY",
        "currency": "USD ($)",
        "source_type": "yahoo",
        "query_symbol": "MSFT",
        "spreadBps": "0.07 bps",
        "takerBuyRatio": 52,
        "bgImage": "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=800&auto=format&fit=crop",
        "insight": "Equilibrio entre subasta de apertura y negociación continua con baja selección adversa.",
        "fallback_price": 420.5,
        "fallback_change": 1.15,
        "fallback_volume": "36.8B",
    },
    {
        "symbol": "EUR/USD",
        "name": "Euro vs Dólar",
        "category": "FOREX",
        "currency": "USD ($)",
        "source_type": "yahoo",
        "query_symbol": "EURUSD=X",
        "spreadBps": "0.18 bps",
        "takerBuyRatio": 58,
        "bgImage": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=800&auto=format&fit=crop",
        "insight": "Presión compradora institucional en horario de solapamiento Londres y Nueva York.",
        "fallback_price": 1.11,
        "fallback_change": -0.61,
        "fallback_volume": "112.5B",
    },
    {
        "symbol": "USD/JPY",
        "name": "Dólar vs Yen",
        "category": "FOREX",
        "currency": "JPY (¥)",
        "source_type": "yahoo",
        "query_symbol": "JPY=X",
        "spreadBps": "0.25 bps",
        "takerBuyRatio": 39,
        "bgImage": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=800&auto=format&fit=crop",
        "insight": "Presión vendedora institucional sostenida con sesgo hacia carry trade unwinding.",
        "fallback_price": 159.7,
        "fallback_change": 0.63,
        "fallback_volume": "31.0B",
    },
    {
        "symbol": "GBP/USD",
        "name": "Libra vs Dólar",
        "category": "FOREX",
        "currency": "USD ($)",
        "source_type": "yahoo",
        "query_symbol": "GBPUSD=X",
        "spreadBps": "0.22 bps",
        "takerBuyRatio": 46,
        "bgImage": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop",
        "insight": "Liquidez estable en LMAX con fuerte actividad en la fijación del London 4 PM Fix.",
        "fallback_price": 1.328,
        "fallback_change": -0.49,
        "fallback_volume": "28.5B",
    },
    {
        "symbol": "XAU/USD",
        "name": "Oro Spot",
        "category": "COMMODITY",
        "currency": "USD ($)",
        "source_type": "yahoo",
        "query_symbol": "GC=F",
        "spreadBps": "0.30 bps",
        "takerBuyRatio": 62,
        "bgImage": "https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop",
        "insight": "Entradas institucionales consistentes en metales físicos con correlación inversa al dólar.",
        "fallback_price": 3986.5,
        "fallback_change": -0.35,
        "fallback_volume": "34.0B",
    },
    {
        "symbol": "XAG/USD",
        "name": "Plata Spot",
        "category": "COMMODITY",
        "currency": "USD ($)",
        "source_type": "yahoo",
        "query_symbol": "SI=F",
        "spreadBps": "0.60 bps",
        "takerBuyRatio": 65,
        "bgImage": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
        "insight": "Aceleración de compras taker institucionales y aumento de profundidad en el libro.",
        "fallback_price": 51.29,
        "fallback_change": -1.37,
        "fallback_volume": "9.4B",
    },
    {
        "symbol": "EUR/GBP",
        "name": "Euro vs Libra",
        "category": "FOREX",
        "currency": "GBP (£)",
        "source_type": "yahoo",
        "query_symbol": "EURGBP=X",
        "spreadBps": "0.28 bps",
        "takerBuyRatio": 52,
        "bgImage": "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=800&auto=format&fit=crop",
        "insight": "Comportamiento lateral con dispersión mínima de precios entre centros de ejecución.",
        "fallback_price": 0.835,
        "fallback_change": 0.12,
        "fallback_volume": "14.2B",
    },
]

class LiveMarketFeed:
    _instance = None
    _lock = threading.Lock()

    def __new__(cls):
        with cls._lock:
            if cls._instance is None:
                cls._instance = super().__new__(cls)
                cls._instance._init_service()
            return cls._instance

    def _init_service(self):
        self.prices_cache: Dict[str, Dict[str, Any]] = {}
        self.last_updated: Optional[datetime] = None
        self._running = False
        self._thread: Optional[threading.Thread] = None
        # Inicializar con valores de configuración por defecto
        for asset in ASSETS_CONFIG:
            self.prices_cache[asset["symbol"]] = {
                "symbol": asset["symbol"],
                "price": asset["fallback_price"],
                "change24h": asset["fallback_change"],
                "volume": asset["fallback_volume"],
                "as_of": datetime.utcnow().isoformat(),
                "status": "cached",
            }
        self.start()

    def start(self):
        if self._running:
            return
        self._running = True
        self._thread = threading.Thread(target=self._update_loop, daemon=True)
        self._thread.start()

    def _update_loop(self):
        # Primera actualización inmediata
        self.refresh_all()
        while self._running:
            time.sleep(15)  # Refrescar cada 15 segundos
            try:
                self.refresh_all()
            except Exception as e:
                logger.error(f"Error en bucle de actualización: {e}")

    def refresh_all(self):
        # 1. Refrescar Cripto vía Binance
        try:
            import urllib.parse
            crypto_symbols = [a["query_symbol"] for a in ASSETS_CONFIG if a["source_type"] == "binance"]
            symbols_param = json.dumps(crypto_symbols, separators=(',', ':'))
            url = f"https://api.binance.com/api/v3/ticker/24hr?symbols={urllib.parse.quote(symbols_param)}"
            req = urllib.request.Request(url, headers={"User-Agent": "TRADIA/2.0"})
            with urllib.request.urlopen(req, timeout=4) as response:
                binance_data = json.loads(response.read().decode("utf-8"))
                for item in binance_data:
                    q_sym = item["symbol"]
                    # Buscar el config
                    match = next((a for a in ASSETS_CONFIG if a["query_symbol"] == q_sym), None)
                    if match:
                        price = float(item["lastPrice"])
                        change = round(float(item["priceChangePercent"]), 2)
                        q_vol = float(item.get("quoteVolume", 0))
                        vol_str = f"{q_vol / 1e9:.1f}B" if q_vol >= 1e9 else f"{q_vol / 1e6:.1f}M"
                        self.prices_cache[match["symbol"]] = {
                            "symbol": match["symbol"],
                            "price": price,
                            "change24h": change,
                            "volume": vol_str,
                            "as_of": datetime.utcnow().isoformat(),
                            "status": "LIVE",
                        }
        except Exception as e:
            logger.warning(f"Error actualizando cripto: {e}")

        # 2. Refrescar Equities, Forex y Metales vía Yahoo Finance
        yahoo_assets = [a for a in ASSETS_CONFIG if a["source_type"] == "yahoo"]
        for asset in yahoo_assets:
            try:
                q_sym = asset["query_symbol"]
                url = f"https://query1.finance.yahoo.com/v8/finance/chart/{q_sym}?interval=1d&range=1d"
                req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (TRADIA Market Stream)"})
                with urllib.request.urlopen(req, timeout=3) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                    meta = data["chart"]["result"][0]["meta"]
                    price = meta.get("regularMarketPrice")
                    prev = meta.get("chartPreviousClose") or price
                    if price is not None:
                        change = round(((price - prev) / prev) * 100, 2) if prev else 0.0
                        self.prices_cache[asset["symbol"]] = {
                            "symbol": asset["symbol"],
                            "price": round(price, 4 if price < 10 else 2),
                            "change24h": change,
                            "volume": asset["fallback_volume"],
                            "as_of": datetime.utcnow().isoformat(),
                            "status": "LIVE",
                        }
            except Exception as e:
                pass

        self.last_updated = datetime.utcnow()
        # Intentar persistir en Snowflake de forma asíncrona si la tabla TRADIA_DB está disponible
        threading.Thread(target=self._persist_to_snowflake, daemon=True).start()

    def _persist_to_snowflake(self):
        try:
            from backend.mcp.snowflake_tools import insert_realtime_ticks
            insert_realtime_ticks(list(self.prices_cache.values()))
        except Exception:
            pass

    def get_ticker_items(self) -> List[Dict[str, Any]]:
        """Retorna la lista de cotizaciones para el MarketTicker superior."""
        selected_symbols = ["BTC/USD", "ETH/EUR", "SOL/USD", "NVDA", "AAPL", "EUR/USD", "GBP/USD", "XAU/USD"]
        items = []
        for sym in selected_symbols:
            item = self.prices_cache.get(sym)
            if item:
                items.append({
                    "symbol": item["symbol"],
                    "price": item["price"],
                    "change24h": item["change24h"],
                    "as_of": item["as_of"],
                    "status": item["status"],
                })
        return items

    def get_screener_assets(self) -> List[Dict[str, Any]]:
        """Retorna todos los activos configurados con los precios y variaciones contemporáneas."""
        result = []
        for cfg in ASSETS_CONFIG:
            cached = self.prices_cache.get(cfg["symbol"], {})
            price = cached.get("price", cfg["fallback_price"])
            change = cached.get("change24h", cfg["fallback_change"])
            volume = cached.get("volume", cfg["fallback_volume"])
            status = cached.get("status", "LIVE")

            result.append({
                "symbol": cfg["symbol"],
                "name": cfg["name"],
                "category": cfg["category"],
                "currency": cfg["currency"],
                "price": price,
                "change24h": change,
                "volume": volume,
                "spreadBps": cfg["spreadBps"],
                "takerBuyRatio": cfg["takerBuyRatio"],
                "bgImage": cfg["bgImage"],
                "insight": cfg["insight"],
                "status": status,
            })
        return result

    def get_quote_for_agent(self, symbol: str) -> Optional[Dict[str, Any]]:
        """Retorna cotización contemporánea para TRADIA Copilot."""
        sym_clean = symbol.upper().replace(" ", "").replace("-", "/").replace("USDT", "/USD")
        for k, v in self.prices_cache.items():
            if k.upper() == sym_clean or k.split("/")[0] == sym_clean:
                return v
        return None

# Instancia global singleton
live_market_feed = LiveMarketFeed()
