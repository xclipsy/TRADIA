"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, ArrowUpRight, Sparkles, Filter } from "lucide-react";
import { ShinyText } from "./ShinyText";
import { MoodyCarousel } from "./MoodyCarousel";
import { SpotlightCard } from "./SpotlightCard";

export interface Asset {
  symbol: string;
  name: string;
  category: "CRYPTO" | "EQUITY" | "FOREX" | "COMMODITY";
  currency: string;
  price: number;
  change24h: number;
  volume: string;
  spreadBps: string;
  takerBuyRatio: number;
  bgImage: string;
  insight: string;
}

export const SAMPLE_ASSETS: Asset[] = [
  {
    symbol: "BTC/USD",
    name: "Bitcoin",
    category: "CRYPTO",
    currency: "USD ($)",
    price: 89450.2,
    change24h: 3.42,
    volume: "42.8B",
    spreadBps: "0.15 bps",
    takerBuyRatio: 64,
    bgImage: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=800&auto=format&fit=crop",
    insight: "Presión agresora compradora dominante en LMAX con fuerte soporte en el nivel de $88,000.",
  },
  {
    symbol: "ETH/EUR",
    name: "Ethereum",
    category: "CRYPTO",
    currency: "EUR (€)",
    price: 3150.8,
    change24h: -1.18,
    volume: "18.4B",
    spreadBps: "0.22 bps",
    takerBuyRatio: 51,
    bgImage: "https://images.unsplash.com/photo-1622979135240-caa6648190b6?q=80&w=800&auto=format&fit=crop",
    insight: "Consolidación en rango con equilibrio estricto entre takers y creadores de mercado.",
  },
  {
    symbol: "SOL/USD",
    name: "Solana",
    category: "CRYPTO",
    currency: "USD ($)",
    price: 215.8,
    change24h: 6.84,
    volume: "8.2B",
    spreadBps: "0.45 bps",
    takerBuyRatio: 68,
    bgImage: "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=800&auto=format&fit=crop",
    insight: "Líder en volumen relativo intradía y rotación institucional de alta frecuencia.",
  },
  {
    symbol: "NVDA/USD",
    name: "NVIDIA Corp.",
    category: "EQUITY",
    currency: "USD ($)",
    price: 148.9,
    change24h: 4.12,
    volume: "24.1B",
    spreadBps: "0.05 bps",
    takerBuyRatio: 59,
    bgImage: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop",
    insight: "Máxima concentración en mercados abiertos (Nasdaq Lit) con 42% del notional en subasta MOC.",
  },
  {
    symbol: "AAPL/USD",
    name: "Apple Inc.",
    category: "EQUITY",
    currency: "USD ($)",
    price: 232.5,
    change24h: 1.25,
    volume: "12.5B",
    spreadBps: "0.04 bps",
    takerBuyRatio: 53,
    bgImage: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop",
    insight: "Flujo balanceado y bajo costo de impacto Almgren-Chriss por liquidez ultra densa.",
  },
  {
    symbol: "TSLA/USD",
    name: "Tesla Inc.",
    category: "EQUITY",
    currency: "USD ($)",
    price: 320.4,
    change24h: -2.35,
    volume: "16.7B",
    spreadBps: "0.08 bps",
    takerBuyRatio: 44,
    bgImage: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=800&auto=format&fit=crop",
    insight: "Elevada actividad en Dark Pools institucionales previo a la subasta de cierre.",
  },
  {
    symbol: "EUR/USD",
    name: "Euro vs Dólar",
    category: "FOREX",
    currency: "USD ($)",
    price: 1.0542,
    change24h: 0.28,
    volume: "85.2B",
    spreadBps: "0.18 bps",
    takerBuyRatio: 58,
    bgImage: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=800&auto=format&fit=crop",
    insight: "Volumen líder en el overlap Londres-NY con compresión de spreads institucionales a 0.18 pips.",
  },
  {
    symbol: "USD/JPY",
    name: "Dólar vs Yen",
    category: "FOREX",
    currency: "JPY (¥)",
    price: 154.2,
    change24h: -0.65,
    volume: "31.0B",
    spreadBps: "0.25 bps",
    takerBuyRatio: 39,
    bgImage: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=800&auto=format&fit=crop",
    insight: "Presión vendedora institucional sostenida con sesgo hacia carry trade unwinding.",
  },
  {
    symbol: "GBP/USD",
    name: "Libra vs Dólar",
    category: "FOREX",
    currency: "USD ($)",
    price: 1.264,
    change24h: -0.32,
    volume: "28.5B",
    spreadBps: "0.22 bps",
    takerBuyRatio: 46,
    bgImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop",
    insight: "Liquidez estable en LMAX con fuerte actividad en la fijación del London 4 PM Fix.",
  },
  {
    symbol: "XAU/USD",
    name: "Oro Spot",
    category: "COMMODITY",
    currency: "USD ($)",
    price: 2684.5,
    change24h: 1.15,
    volume: "34.0B",
    spreadBps: "0.30 bps",
    takerBuyRatio: 62,
    bgImage: "https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop",
    insight: "Entradas institucionales consistentes en metales físicos con correlación inversa al dólar.",
  },
  {
    symbol: "XAG/USD",
    name: "Plata Spot",
    category: "COMMODITY",
    currency: "USD ($)",
    price: 31.85,
    change24h: 2.45,
    volume: "9.4B",
    spreadBps: "0.60 bps",
    takerBuyRatio: 65,
    bgImage: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
    insight: "Aceleración de compras taker institucionales y aumento de profundidad en el libro.",
  },
  {
    symbol: "EUR/GBP",
    name: "Euro vs Libra",
    category: "FOREX",
    currency: "GBP (£)",
    price: 0.834,
    change24h: 0.45,
    volume: "14.2B",
    spreadBps: "0.28 bps",
    takerBuyRatio: 52,
    bgImage: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=800&auto=format&fit=crop",
    insight: "Comportamiento lateral con dispersión mínima de precios entre centros de ejecución.",
  },
];

interface MarketWatchProps {
  onSelectForCopilot: (symbol: string) => void;
}

export const MarketWatch: React.FC<MarketWatchProps> = ({ onSelectForCopilot }) => {
  const [filter, setFilter] = useState<"ALL" | "CRYPTO" | "EQUITY" | "FOREX" | "COMMODITY">("ALL");
  const [assets, setAssets] = useState<Asset[]>(SAMPLE_ASSETS);
  const [isLiveStream, setIsLiveStream] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchLive = async () => {
      try {
        const res = await fetch("/backend/api/market/live-screener");
        if (res.ok) {
          const data = await res.json();
          if (mounted && Array.isArray(data.assets) && data.assets.length > 0) {
            setAssets(data.assets);
            setIsLiveStream(true);
          }
        }
      } catch {}
    };
    void fetchLive();
    const interval = setInterval(fetchLive, 15000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  const filteredAssets = assets.filter((a) => (filter === "ALL" ? true : a.category === filter));

  return (
    <div className="space-y-8 font-sans pb-10">
      {/* 1. HERO CON MOODY CAROUSEL DESTACANDO LOS TOP MOVERS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span>Market Momentum Spotlight</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-mono flex items-center gap-1 ${
                isLiveStream
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                  : "bg-blue-500/10 text-blue-400 border-blue-500/20"
              }`}>
                {isLiveStream && <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                {isLiveStream ? "Live Feed Contemporáneo" : "BMLL & LMAX Multi-Feed"}
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              {isLiveStream
                ? "Cotizaciones contemporáneas actualizadas en tiempo real vía Hot Path"
                : "Escenario con métricas de liquidez y desbalance institucional"}
            </p>
          </div>
        </div>

        <MoodyCarousel onSelectAsset={onSelectForCopilot} />
      </div>

      {/* 2. BARRA DE FILTROS Y CONTADOR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">
            Institutional Screener
          </h3>
          <p className="text-xs text-slate-400">
            {filteredAssets.length} activos rastreados con métricas de liquidez y enlaces directos de tendencia
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#0b0f19] border border-white/10 rounded-xl p-1 text-xs self-start sm:self-auto overflow-x-auto max-w-full">
          {(["ALL", "CRYPTO", "EQUITY", "FOREX", "COMMODITY"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium transition whitespace-nowrap ${
                filter === cat
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {cat === "ALL" ? "Todos" : cat === "CRYPTO" ? "Cripto" : cat === "EQUITY" ? "Acciones" : cat === "FOREX" ? "Forex" : "Commodities"}
            </button>
          ))}
        </div>
      </div>

      {/* 3. LISTADO DE CARDS ESTILO IMAGEN 2 (SCIRA BLOG STYLE - TARJETAS VERTICALES MODERNAS CON SPOTLIGHT) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredAssets.map((asset) => (
          <SpotlightCard
            key={asset.symbol}
            spotlightColor="rgba(96, 165, 250, 0.16)"
            className="group hover:border-blue-500/40 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between"
          >
            {/* Visual Header con Aspect Ratio y Badges Flotantes */}
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
              <img
                src={asset.bgImage}
                alt={asset.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c101c] via-black/25 to-transparent" />

              {/* Tag Superior Izquierdo: Categoría y Moneda */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                  {asset.category}
                </span>
                <span className="text-[10px] font-mono text-slate-300 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                  {asset.currency}
                </span>
              </div>

              {/* Badge de Variación porcentual flotante en la imagen */}
              <div className="absolute top-3 right-3 z-10">
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 backdrop-blur-md border ${
                    asset.change24h >= 0
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                      : "bg-rose-500/20 text-rose-300 border-rose-500/40"
                  }`}
                >
                  {asset.change24h >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {asset.change24h >= 0 ? "+" : ""}
                  {asset.change24h}%
                </span>
              </div>
            </div>

            {/* Contenido de la Card Estilo Scira Blog */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <h4 className="text-xl font-black text-white tracking-tight">
                    <ShinyText
                      text={asset.symbol}
                      color="#f1f5f9"
                      shineColor="#60a5fa"
                      speed={4}
                      className="text-white"
                    />
                  </h4>
                  <span className="text-lg font-black text-white font-mono">
                    ${typeof asset.price === "number" && asset.price < 10 ? asset.price.toFixed(4) : asset.price.toLocaleString()}
                  </span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {asset.insight}
                </p>
              </div>

              {/* Métricas institucionales de microestructura */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-[11px] font-mono text-slate-400">
                <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2 text-center">
                  <span className="text-slate-500 block text-[9px] uppercase">Vol 24h</span>
                  <span className="text-slate-200 font-semibold">{asset.volume}</span>
                </div>
                <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2 text-center">
                  <span className="text-slate-500 block text-[9px] uppercase">Spread</span>
                  <span className="text-cyan-400 font-semibold">{asset.spreadBps}</span>
                </div>
                <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2 text-center">
                  <span className="text-slate-500 block text-[9px] uppercase">Taker</span>
                  <span className="text-emerald-400 font-semibold">{asset.takerBuyRatio}%</span>
                </div>
              </div>

              {/* Enlace rápido de tendencia directo al Agente IA */}
              <button
                onClick={() => onSelectForCopilot(asset.symbol)}
                style={{ backgroundColor: "#4b98ef" }}
                className="w-full py-2.5 px-3 rounded-xl text-white hover:brightness-110 active:brightness-95 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-blue-500/20"
              >
                <span>Ver Tendencia en TRADIA</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};

export default MarketWatch;
