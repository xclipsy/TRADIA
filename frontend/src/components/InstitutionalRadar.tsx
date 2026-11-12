"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  Layers,
  Activity,
  Globe,
  PieChart as PieIcon,
  CheckSquare,
  Square,
  BarChart2,
  TrendingUp,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend,
  AreaChart,
  Area,
  LineChart,
  Line,
} from "recharts";

// 1. Desglose de Sedes de Negociación (BMLL Americas)
const VENUE_BREAKDOWN = [
  { venue: "NYSE Lit (XNYS)", volume: 485000000, notional: 22450000000 },
  { venue: "NASDAQ Lit (XNAS)", volume: 412000000, notional: 19800000000 },
  { venue: "Dark Pools LIS", volume: 148380000, notional: 4850742517 },
  { venue: "Closing Auction (MOC)", volume: 185000000, notional: 20442170000 },
  { venue: "Bilateral Off-Book", volume: 51200000, notional: 1443600733 },
  { venue: "Cboe BZX", volume: 120500000, notional: 5600000000 },
];

// 2. Clasificación de Órdenes y Mecánica de Ejecución (BMLL)
const ORDER_TYPES_PIE = [
  { name: "Lit Continuous", value: 47.6, color: "#3b82f6" },
  { name: "Closing Auction (MOC)", value: 36.4, color: "#06b6d4" },
  { name: "Dark Pools (Above LIS)", value: 8.6, color: "#8b5cf6" },
  { name: "Opening Auction", value: 4.8, color: "#10b981" },
  { name: "Off-Book Bilateral", value: 2.6, color: "#f59e0b" },
];

// 3. Distribución Horaria de Liquidez y Spreads (LMAX Global)
const LIQUIDITY_HOURLY = [
  { hour: "02:00 (Tokio)", spread: 0.85, volume: 180 },
  { hour: "05:00", spread: 0.72, volume: 220 },
  { hour: "08:00 (Londres Open)", spread: 0.38, volume: 850 },
  { hour: "11:00", spread: 0.32, volume: 920 },
  { hour: "13:30 (Overlap LON-NY)", spread: 0.18, volume: 1650 },
  { hour: "16:00 (London Fix)", spread: 0.22, volume: 1420 },
  { hour: "19:00 (NY Close)", spread: 0.45, volume: 610 },
  { hour: "22:00", spread: 0.88, volume: 190 },
];

// 4. Agresor vs Pasivo en Cripto/Forex Institucional
const AGGRESSOR_FLOW_DATA = [
  { asset: "EUR/USD", buyerAggressor: 58, sellerAggressor: 42 },
  { asset: "GBP/USD", buyerAggressor: 46, sellerAggressor: 54 },
  { asset: "BTC/USD", buyerAggressor: 64, sellerAggressor: 36 },
  { asset: "ETH/USD", buyerAggressor: 51, sellerAggressor: 49 },
  { asset: "USD/JPY", buyerAggressor: 39, sellerAggressor: 61 },
  { asset: "NVDA", buyerAggressor: 59, sellerAggressor: 41 },
  { asset: "TSLA", buyerAggressor: 44, sellerAggressor: 56 },
  { asset: "XAU/USD", buyerAggressor: 62, sellerAggressor: 38 },
];

// Activos disponibles para comparar en el panel lateral
const AVAILABLE_COMPARISON_ASSETS = [
  { symbol: "BTC/USD", name: "Bitcoin", type: "crypto", color: "#f59e0b" },
  { symbol: "ETH/EUR", name: "Ethereum", type: "crypto", color: "#8b5cf6" },
  { symbol: "SOL/USD", name: "Solana", type: "crypto", color: "#14f195" },
  { symbol: "NVDA/USD", name: "NVIDIA Corp.", type: "equity", color: "#10b981" },
  { symbol: "AAPL/USD", name: "Apple Inc.", type: "equity", color: "#38bdf8" },
  { symbol: "TSLA/USD", name: "Tesla Inc.", type: "equity", color: "#ef4444" },
  { symbol: "EUR/USD", name: "Euro vs Dólar", type: "forex", color: "#3b82f6" },
  { symbol: "XAU/USD", name: "Oro Spot", type: "commodity", color: "#eab308" },
];

// Datos multidimensionales normalizados para la comparativa seleccionada (09:30 a 16:00 ET)
const COMPARISON_TIMELINE = [
  { time: "09:30", "BTC/USD": 100.0, "NVDA/USD": 100.0, "AAPL/USD": 100.0, "EUR/USD": 100.0, "XAU/USD": 100.0, "ETH/EUR": 100.0, "SOL/USD": 100.0, "TSLA/USD": 100.0 },
  { time: "10:30", "BTC/USD": 101.4, "NVDA/USD": 102.1, "AAPL/USD": 100.4, "EUR/USD": 100.1, "XAU/USD": 100.5, "ETH/EUR": 100.6, "SOL/USD": 103.2, "TSLA/USD": 98.8 },
  { time: "11:30", "BTC/USD": 102.2, "NVDA/USD": 103.5, "AAPL/USD": 100.8, "EUR/USD": 100.2, "XAU/USD": 100.8, "ETH/EUR": 99.8, "SOL/USD": 104.5, "TSLA/USD": 97.9 },
  { time: "13:30", "BTC/USD": 102.8, "NVDA/USD": 104.2, "AAPL/USD": 101.1, "EUR/USD": 100.3, "XAU/USD": 101.2, "ETH/EUR": 99.4, "SOL/USD": 105.8, "TSLA/USD": 97.2 },
  { time: "15:00", "BTC/USD": 103.1, "NVDA/USD": 103.8, "AAPL/USD": 101.2, "EUR/USD": 100.2, "XAU/USD": 101.0, "ETH/EUR": 99.1, "SOL/USD": 106.2, "TSLA/USD": 97.5 },
  { time: "16:00", "BTC/USD": 103.4, "NVDA/USD": 104.1, "AAPL/USD": 101.2, "EUR/USD": 100.3, "XAU/USD": 101.1, "ETH/EUR": 98.8, "SOL/USD": 106.8, "TSLA/USD": 97.6 },
];

const COLORS = ["#3b82f6", "#06b6d4", "#8b5cf6", "#10b981", "#f59e0b", "#ec4899"];

export const InstitutionalRadar: React.FC = () => {
  // Estado de los activos seleccionados para comparar (mínimo 2)
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([
    "BTC/USD",
    "NVDA/USD",
  ]);

  const toggleAsset = (symbol: string) => {
    if (selectedSymbols.includes(symbol)) {
      if (selectedSymbols.length > 1) {
        setSelectedSymbols(selectedSymbols.filter((s) => s !== symbol));
      }
    } else {
      setSelectedSymbols([...selectedSymbols, symbol]);
    }
  };

  const getAssetColor = (symbol: string) => {
    const found = AVAILABLE_COMPARISON_ASSETS.find((a) => a.symbol === symbol);
    return found ? found.color : "#3b82f6";
  };

  return (
    <div className="space-y-6 font-sans pb-10">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <span>Institutional Liquidity & Microstructure Radar</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
            Snowflake Multi-View
          </span>
        </h2>
        <p className="text-xs text-slate-400">
          Análisis multidimensional de microestructura provisto por BMLL Technologies & LMAX Group
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Dark Pool Index</span>
            <ShieldAlert size={14} className="text-amber-400" />
          </div>
          <span className="text-2xl font-black text-white">12.4%</span>
          <p className="text-[11px] text-slate-400 mt-1">Volumen institucional fuera de libro visible</p>
        </div>

        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Closing Auction Share</span>
            <Layers size={14} className="text-cyan-400" />
          </div>
          <span className="text-2xl font-black text-white">36.4%</span>
          <p className="text-[11px] text-slate-400 mt-1">Concentración en subasta de cierre (MOC)</p>
        </div>

        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Institutional Flow (LMAX)</span>
            <Activity size={14} className="text-emerald-400" />
          </div>
          <span className="text-2xl font-black text-white">64.0%</span>
          <p className="text-[11px] text-slate-400 mt-1">Presión compradora en BTC y Cripto</p>
        </div>

        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Tightest Spread</span>
            <Globe size={14} className="text-blue-400" />
          </div>
          <span className="text-2xl font-black text-white">0.18 bps</span>
          <p className="text-[11px] text-slate-400 mt-1">Registrado en EUR/USD horario Londres-NY</p>
        </div>
      </div>

      {/* SECCIÓN PRINCIPAL: GRÁFICO COMPARADOR INTERACTIVO CON PANEL LATERAL DERECHO */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* GRÁFICO COMPARATIVO EN VIVO (3 COLUMNAS) */}
        <div className="lg:col-span-3 bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <BarChart2 size={18} className="text-blue-400" />
                <span>Comparativa Multiactivo: Rendimiento Normalizado (%)</span>
              </h3>
              <p className="text-xs text-slate-400">
                Comparación directa entre criptoactivos y acciones institucionales (Base 100 = Apertura)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300 font-mono">
                {selectedSymbols.length} Activos seleccionados
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={COMPARISON_TIMELINE} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis domain={["dataMin - 1", "dataMax + 1"]} stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", color: "#f8fafc" }}
                  itemStyle={{ color: "#f8fafc" }}
                  labelStyle={{ color: "#94a3b8" }}
                  formatter={(val: any, name: any) => [`${(Number(val) - 100).toFixed(2)}%`, name]}
                />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                {selectedSymbols.map((sym) => (
                  <Line
                    key={sym}
                    type="monotone"
                    dataKey={sym}
                    stroke={getAssetColor(sym)}
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PANEL LATERAL DERECHO: SELECTOR DE ACTIVOS PARA COMPARAR */}
        <div className="bg-[#0b0f19] border border-white/10 rounded-2xl p-4 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Selector Comparativo
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Min 2</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-3">
              Selecciona dos o más activos para comparar dinámica de precios y microestructura:
            </p>

            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {AVAILABLE_COMPARISON_ASSETS.map((asset) => {
                const isSelected = selectedSymbols.includes(asset.symbol);
                return (
                  <button
                    key={asset.symbol}
                    onClick={() => toggleAsset(asset.symbol)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition ${
                      isSelected
                        ? "bg-blue-600/10 border-blue-500/40 text-white"
                        : "bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: asset.color }} />
                      <div>
                        <span className="text-xs font-bold block">{asset.symbol}</span>
                        <span className="text-[10px] text-slate-400 block">{asset.name}</span>
                      </div>
                    </div>
                    {isSelected ? (
                      <CheckSquare size={16} className="text-blue-400 shrink-0" />
                    ) : (
                      <Square size={16} className="text-slate-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-white/5 text-[10px] text-slate-500 font-mono">
            Datasets: BMLL Daily & LMAX Group Aggregate
          </div>
        </div>
      </div>

      {/* 4 GRÁFICOS COMPLEMENTARIOS DE MICROESTRUCTURA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico 1: Desglose por Sede (BMLL) */}
        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <BarChart2 size={16} className="text-blue-400" />
              <span>Volumen por Sede de Ejecución (BMLL Equities)</span>
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">XNYS, XNAS, DARK</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={VENUE_BREAKDOWN} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} fontSize={10} />
                <YAxis dataKey="venue" type="category" stroke="#94a3b8" fontSize={11} width={130} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", color: "#f8fafc" }}
                  itemStyle={{ color: "#f8fafc" }}
                  labelStyle={{ color: "#94a3b8" }}
                  formatter={(val: any) => [`${(Number(val) / 1_000_000).toFixed(1)}M acciones`, "Volumen"]}
                />
                <Bar dataKey="volume" radius={[0, 4, 4, 0]}>
                  {VENUE_BREAKDOWN.map((_, i) => (
                    <Cell key={`bar-${i}`} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 2: Torta de Mecanismos de Ejecución (BMLL) */}
        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <PieIcon size={16} className="text-cyan-400" />
              <span>Participación de Mercado por Mecanismo (%)</span>
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">Notional Share</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ORDER_TYPES_PIE} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {ORDER_TYPES_PIE.map((entry, index) => (
                    <Cell key={`pie-cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", color: "#f8fafc" }}
                  itemStyle={{ color: "#f8fafc" }}
                  labelStyle={{ color: "#94a3b8" }}
                  formatter={(val: any) => [`${val}%`, "Participación"]}
                />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "5px" }} formatter={(value) => <span className="text-slate-300">{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 3: Área de Spreads y Liquidez Horaria (LMAX Global) */}
        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Globe size={16} className="text-indigo-400" />
              <span>Dinámica Horaria de Spreads y Liquidez (LMAX)</span>
            </h3>
            <span className="text-[10px] text-emerald-400 font-mono">Solapamiento 13:30</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={LIQUIDITY_HOURLY} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="hour" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", color: "#f8fafc" }}
                  itemStyle={{ color: "#f8fafc" }}
                  labelStyle={{ color: "#94a3b8" }}
                  formatter={(val: any, name: any) => [name === "volume" ? `${val}M USD` : `${val} bps`, name === "volume" ? "Volumen" : "Spread"]}
                />
                <Area type="monotone" dataKey="volume" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVol)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 4: Balance Agresor Comprador vs Vendedor (LMAX Flow Profile) */}
        <div className="bg-slate-950/20 backdrop-blur-sm border border-white/10 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Activity size={16} className="text-emerald-400" />
              <span>Presión Agresora Institucional (Taker Buy vs Sell %)</span>
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">Cripto & Equities</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={AGGRESSOR_FLOW_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="asset" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", color: "#f8fafc" }}
                  itemStyle={{ color: "#f8fafc" }}
                  labelStyle={{ color: "#94a3b8" }}
                  formatter={(val: any, name: any) => [`${val}%`, name === "buyerAggressor" ? "Compras Agresivas" : "Ventas Agresivas"]}
                />
                <Legend wrapperStyle={{ fontSize: "11px" }} />
                <Bar dataKey="buyerAggressor" name="Compras Agresivas" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sellerAggressor" name="Ventas Agresivas" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstitutionalRadar;
