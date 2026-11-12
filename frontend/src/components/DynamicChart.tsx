"use client";

import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
  LineChart,
  Line,
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#14b8a6"];

interface ChartProps {
  chart: {
    type: "pie" | "bar" | "horizontal_bar" | "donut" | "area" | "grouped_bar" | "line";
    title?: string;
    categories?: string[]; // Para grouped_bar
    data: Array<any>;
  };
}

export const DynamicChart: React.FC<ChartProps> = ({ chart }) => {
  if (!chart || !chart.data || chart.data.length === 0) return null;
  const columns = Array.from(new Set(chart.data.flatMap((row) => Object.keys(row))));

  const formatNumber = (val: number) => {
    if (val >= 1_000_000_000) return `${(val / 1_000_000_000).toFixed(2)}B`;
    if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(2)}M`;
    if (val >= 1_000) return `${(val / 1_000).toFixed(1)}k`;
    return val.toLocaleString();
  };

  // Normalizar el tipo
  const chartType = chart.type || "bar";

  return (
    <div className="my-4 p-4 rounded-2xl bg-[#090d19]/95 border border-white/10 shadow-2xl w-full">
      {chart.title && (
        <h4 className="text-xs sm:text-sm font-bold text-white mb-3 flex items-center gap-2 tracking-tight">
          <span className="w-2 h-2 rounded-full bg-blue-400"></span>
          {chart.title}
        </h4>
      )}

      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          {/* 1. GRÁFICO DE DONA (O ANILLO) */}
          {chartType === "donut" || chartType === "pie" ? (
            <PieChart>
              <Pie
                data={chart.data}
                cx="50%"
                cy="50%"
                innerRadius={chartType === "donut" ? 50 : 0}
                outerRadius={80}
                paddingAngle={chartType === "donut" ? 4 : 2}
                dataKey="value"
              >
                {chart.data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#f8fafc",
                }}
                itemStyle={{ color: "#f8fafc" }}
                labelStyle={{ color: "#94a3b8" }}
                formatter={(val: any) => [formatNumber(Number(val)), "Valor"]}
              />
              <Legend
                wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                formatter={(value) => <span className="text-slate-300">{value}</span>}
              />
            </PieChart>
          ) : /* 2. GRÁFICO DE BARRAS HORIZONTALES */
          chartType === "horizontal_bar" ? (
            <BarChart
              data={chart.data}
              layout="vertical"
              margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" stroke="#64748b" fontSize={10} tickFormatter={formatNumber} />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#f8fafc",
                }}
                itemStyle={{ color: "#f8fafc" }}
                labelStyle={{ color: "#94a3b8" }}
                formatter={(val: any) => [formatNumber(Number(val)), "Total"]}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {chart.data.map((_, index) => (
                  <Cell key={`cell-hbar-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          ) : /* 3. GRÁFICO DE ÁREA SUAVIZADA (SPLINE) */
          chartType === "area" ? (
            <AreaChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} tickFormatter={formatNumber} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#f8fafc",
                }}
                itemStyle={{ color: "#f8fafc" }}
                labelStyle={{ color: "#94a3b8" }}
                formatter={(val: any) => [formatNumber(Number(val)), "Volumen / Nivel"]}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#areaGradient)"
              />
            </AreaChart>
          ) : /* 4. GRÁFICO DE BARRAS AGRUPADAS (O COLUMNAS) */
          chartType === "grouped_bar" ? (
            <BarChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} tickFormatter={formatNumber} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#f8fafc",
                }}
                itemStyle={{ color: "#f8fafc" }}
                labelStyle={{ color: "#94a3b8" }}
              />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "5px" }} />
              {/* Si se proveen categorías se renderizan múltiples barras, sino compradora / vendedora */}
              {chart.categories && chart.categories.length > 0 ? (
                chart.categories.map((cat, idx) => (
                  <Bar
                    key={cat}
                    dataKey={cat}
                    name={cat}
                    fill={COLORS[idx % COLORS.length]}
                    radius={[4, 4, 0, 0]}
                  />
                ))
              ) : (
                <>
                  <Bar dataKey="comprador" name="Comprador (Taker Buy)" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="vendedor" name="Vendedor (Taker Sell)" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </>
              )}
            </BarChart>
          ) : /* 5. GRÁFICO DE BARRAS VERTICALES POR DEFECTO */
          chartType === "bar" ? (
            <BarChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} interval={0} angle={-15} textAnchor="end" />
              <YAxis stroke="#64748b" fontSize={11} tickFormatter={formatNumber} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#f8fafc",
                }}
                itemStyle={{ color: "#f8fafc" }}
                labelStyle={{ color: "#94a3b8" }}
                formatter={(val: any) => [formatNumber(Number(val)), "Total"]}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {chart.data.map((_, index) => (
                  <Cell key={`cell-bar-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          ) : (
            /* 6. LÍNEA CONTINUA */
            <LineChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} tickFormatter={formatNumber} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#f8fafc",
                }}
                itemStyle={{ color: "#f8fafc" }}
                labelStyle={{ color: "#94a3b8" }}
              />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="mt-4 max-h-52 overflow-auto rounded-xl border border-white/10" aria-label="Datos del gráfico">
        <table className="w-full min-w-max text-left text-[11px]"><thead className="sticky top-0 bg-slate-900 text-slate-300"><tr>{columns.map((column) => <th key={column} className="px-3 py-2 font-semibold">{column}</th>)}</tr></thead><tbody className="divide-y divide-white/5 text-slate-300">{chart.data.map((row, index) => <tr key={index}>{columns.map((column) => <td key={column} className="px-3 py-2">{row[column] ?? "—"}</td>)}</tr>)}</tbody></table>
      </div>
    </div>
  );
};

export default DynamicChart;
