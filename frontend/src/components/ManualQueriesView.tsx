"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Table as TableIcon,
  Search,
  Layers,
  Code2,
  RefreshCw,
  Loader2,
  Eye,
  GitFork,
  ArrowRight,
  ShieldCheck,
  Server,
  Cpu,
  Terminal,
  Play,
  X,
  Maximize2,
  Minimize2,
  Sparkles,
  ChevronDown,
} from "lucide-react";

interface SchemaNode {
  name: string;
  tables: string[];
}

interface DatabaseNode {
  name: string;
  schemas: SchemaNode[];
}

export const ManualQueriesView: React.FC = () => {
  const [catalog, setCatalog] = useState<DatabaseNode[]>([]);
  const [selectedTable, setSelectedTable] = useState<string>(
    "BMLL_DAILY_CLASSIFIED_TRADES.PUBLIC.DAILY_CLASSIFIED_TRADES_AMERICAS"
  );
  const [columns, setColumns] = useState<any[]>([]);
  const [isLoadingTable, setIsLoadingTable] = useState(false);
  // Tabs principales: Overview, Preview, Lineage
  const [activeTab, setActiveTab] = useState<"overview" | "preview" | "lineage">("overview");

  // Data Preview State
  const [previewData, setPreviewData] = useState<{ columns: string[]; rows: any[][] } | null>(null);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);

  // Lineage State
  const [lineageData, setLineageData] = useState<any | null>(null);
  const [isLoadingLineage, setIsLoadingLineage] = useState(false);
  const [lastExecutedQuery, setLastExecutedQuery] = useState<{
    sql: string;
    timestamp: string;
    rowsCount: number;
    table: string;
  } | null>(null);

  // Terminal Flotante State
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isTerminalMaximized, setIsTerminalMaximized] = useState(false);
  const [sqlQuery, setSqlQuery] = useState<string>(
    "SELECT TRADE_DATE, EXECUTION_VENUE, CLASSIFICATION_NAME, TRADE_VOLUME, TRADE_NOTIONAL_USD\nFROM BMLL_DAILY_CLASSIFIED_TRADES.PUBLIC.DAILY_CLASSIFIED_TRADES_AMERICAS\nORDER BY TRADE_DATE DESC LIMIT 15;"
  );
  const [queryResults, setQueryResults] = useState<{ columns: string[]; rows: any[][] } | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Cargar catálogo de bases de datos
  useEffect(() => {
    fetch("/backend/api/snowflake/catalog")
      .then((res) => res.json())
      .then((data) => {
        if (data.catalog) {
          setCatalog(data.catalog);
        }
      })
      .catch((err) => console.error("Error al cargar catalog:", err))
      .finally(() => setIsLoadingCatalog(false));
  }, []);

  // Cargar detalles de la tabla seleccionada (Columns)
  useEffect(() => {
    if (!selectedTable) return;
    setIsLoadingTable(true);
    fetch(`/backend/api/snowflake/table-details?table_path=${encodeURIComponent(selectedTable)}`).then((res) => res.json())
      .then((data) => {
        if (data.columns) {
          setColumns(data.columns);
        }
      })
      .catch((err) => console.error("Error al cargar detalles de tabla:", err))
      .finally(() => {
        setIsLoadingTable(false);
      });

    if (activeTab === "preview") {
      loadPreview(selectedTable);
    } else if (activeTab === "lineage") {
      loadLineage(selectedTable);
    }
  }, [selectedTable, activeTab]);

  const loadPreview = (tablePath: string) => {
    setIsLoadingPreview(true);
    fetch(`/backend/api/snowflake/table-preview?table_path=${encodeURIComponent(tablePath)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.columns) {
          setPreviewData({ columns: data.columns, rows: data.rows });
        }
      })
      .catch((err) => console.error("Error al cargar preview:", err))
      .finally(() => setIsLoadingPreview(false));
  };

  const loadLineage = (tablePath: string) => {
    setIsLoadingLineage(true);
    fetch(`/backend/api/snowflake/table-lineage?table_path=${encodeURIComponent(tablePath)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.lineage) {
          const lineage = data.lineage;
          setLineageData({
            ...lineage,
            upstream: Array.isArray(lineage.upstream) ? lineage.upstream : lineage.upstream ? [lineage.upstream] : [],
            downstream: Array.isArray(lineage.downstream) ? lineage.downstream : lineage.downstream ? [lineage.downstream] : [],
          });
        }
      })
      .catch((err) => console.error("Error al cargar lineage:", err))
      .finally(() => setIsLoadingLineage(false));
  };

  const handleSelectTable = (dbName: string, schemaName: string, tableName: string) => {
    const fullPath = `${dbName}.${schemaName}.${tableName}`;
    if (fullPath === selectedTable && !isLoadingTable) return;
    setIsLoadingTable(true);
    setSelectedTable(fullPath);
    setPreviewData(null);
    setLineageData(null);
  };

  const handleExecuteSql = async () => {
    if (!sqlQuery.trim() || isExecuting) return;
    setIsExecuting(true);
    setQueryError(null);

    try {
      const res = await fetch("/backend/api/snowflake/execute-sql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql: sqlQuery }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || `Error del servidor (${res.status})`);
      }

      setQueryResults({
        columns: data.columns || [],
        rows: data.rows || [],
      });
      const match = sqlQuery.match(/FROM\s+([A-Za-z0-9_.]+)/i);
      const queryTable = match ? match[1].trim() : selectedTable;
      setLastExecutedQuery({
        sql: sqlQuery.trim(),
        timestamp: new Date().toLocaleTimeString(),
        rowsCount: data.rows?.length || 0,
        table: queryTable,
      });
      if (activeTab === "lineage") {
        loadLineage(selectedTable);
      }
    } catch (err: any) {
      setQueryError(err.message || "Error al ejecutar consulta");
    } finally {
      setIsExecuting(false);
    }
  };

  const quickQueries = [
    {
      title: "Streaming en Vivo (TRADIA_DB)",
      sql: "SELECT EVENT_TIME, SYMBOL, PRICE, QUANTITY, SIDE, NOTIONAL_USD\nFROM TRADIA_DB.MARKET_DATA.REALTIME_MARKET_TICKS\nORDER BY EVENT_TIME DESC LIMIT 20;",
    },
    {
      title: "Top 15 Volumen BMLL",
      sql: "SELECT TRADE_DATE, EXECUTION_VENUE, CLASSIFICATION_NAME, TRADE_VOLUME, TRADE_NOTIONAL_USD\nFROM BMLL_DAILY_CLASSIFIED_TRADES.PUBLIC.DAILY_CLASSIFIED_TRADES_AMERICAS\nORDER BY TRADE_VOLUME DESC LIMIT 15;",
    },
    {
      title: "LMAX Transacciones Recientes",
      sql: "SELECT DATETIME, SYMBOL, VENUE, SIDE, QUANTITY, TRADE_PRICE, NOTIONAL_VALUE_USD\nFROM TRADE_DATA.MARKET_DATA.TRADE_DATA_AGGREGATE\nORDER BY DATETIME DESC LIMIT 15;",
    },
    {
      title: "Subastas vs Dark Pools",
      sql: "SELECT CLASSIFICATION_NAME, SUM(TRADE_VOLUME) as TOTAL_VOL, SUM(TRADE_NOTIONAL_USD) as TOTAL_NOTIONAL\nFROM BMLL_DAILY_CLASSIFIED_TRADES.PUBLIC.DAILY_CLASSIFIED_TRADES_AMERICAS\nGROUP BY CLASSIFICATION_NAME\nORDER BY TOTAL_VOL DESC;",
    },
  ];

  return (
    <div className="relative w-full h-full flex overflow-hidden font-sans bg-transparent">
      {/* 1. Panel Izquierdo: Catálogo de Objetos Snowflake (Árbol de Bases de Datos) */}
      <div className="relative w-72 sm:w-80 border-r border-white/10 bg-slate-950/20 backdrop-blur-sm flex flex-col shrink-0 select-none">
        {/* Loading Blur & Modal Emergente para Catalog Explorer */}
        <AnimatePresence>
          {isLoadingTable && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 text-center select-none"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-[220px] p-4 rounded-2xl bg-slate-900/90 border border-blue-500/30 shadow-2xl flex flex-col items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/10">
                  <Loader2 size={20} className="animate-spin" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-tight">Cargando Tabla</h4>
                  <p className="text-[10px] text-blue-300 font-mono mt-0.5 truncate max-w-[190px]">
                    {selectedTable.split(".").pop()}
                  </p>
                  <span className="text-[9px] text-slate-400 block mt-1">Conectando a Snowflake...</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-3.5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database size={15} className="text-blue-400" />
            <span className="font-bold text-white text-xs tracking-tight">CATALOG EXPLORER</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
            Snowflake Live
          </span>
        </div>

        {/* Buscador de Tablas */}
        <div className="p-3 border-b border-white/5">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar objetos..."
              className="w-full bg-[#0b0f1d] border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1 text-xs">
          <div className="text-[10px] font-semibold text-slate-500 px-2 py-1 uppercase tracking-wider font-mono">
            Bases de Datos ({catalog.length})
          </div>

          {isLoadingCatalog ? (
            <div className="flex items-center gap-2 px-3 py-3 text-slate-400">
              <Loader2 size={13} className="animate-spin text-blue-400" />
              <span>Cargando esquema...</span>
            </div>
          ) : (
            catalog.map((db) => (
              <div key={db.name} className="space-y-0.5">
                <div className="flex items-center gap-1.5 px-2 py-1.5 text-slate-300 font-semibold hover:bg-white/5 rounded-md cursor-pointer">
                  <Database size={13} className="text-blue-400 shrink-0" />
                  <span className="truncate">{db.name}</span>
                </div>

                <div className="pl-3.5 space-y-0.5">
                  {db.schemas.map((sch) => (
                    <div key={sch.name} className="space-y-0.5">
                      <div className="flex items-center gap-1.5 px-2 py-1 text-slate-400 font-medium">
                        <Layers size={11} className="text-slate-500 shrink-0" />
                        <span className="truncate">{sch.name}</span>
                      </div>

                      <div className="pl-3 space-y-0.5">
                        {sch.tables
                          .filter((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
                          .map((tbl) => {
                            const isSelected = selectedTable === `${db.name}.${sch.name}.${tbl}`;
                            const isThisLoading = isLoadingTable && isSelected;
                            return (
                              <button
                                key={tbl}
                                onClick={() => handleSelectTable(db.name, sch.name, tbl)}
                                className={`w-full flex items-center justify-between gap-1.5 px-2 py-1.5 rounded text-left truncate transition ${
                                  isSelected
                                    ? "bg-blue-600/20 text-blue-300 font-semibold border-l-2 border-blue-500"
                                    : "text-slate-400 hover:text-white hover:bg-white/5"
                                }`}
                              >
                                <div className="flex items-center gap-1.5 truncate">
                                  {isThisLoading ? (
                                    <Loader2 size={11} className="animate-spin text-blue-400 shrink-0" />
                                  ) : (
                                    <TableIcon size={11} className={isSelected ? "text-blue-400 shrink-0" : "text-slate-500 shrink-0"} />
                                  )}
                                  <span className="truncate">{tbl}</span>
                                </div>
                                {isThisLoading && (
                                  <span className="text-[9px] font-mono text-blue-400 animate-pulse uppercase tracking-wider shrink-0">
                                    Cargando...
                                  </span>
                                )}
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 2. Panel Derecho Principal: Información de la Tabla y Tabs (Overview, Preview, Lineage) */}
      <div className="flex-1 flex flex-col overflow-hidden bg-transparent relative">
        {/* Cabecera de la Tabla seleccionada */}
        <div className="px-6 py-4 border-b border-white/10 bg-slate-950/15 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1 font-mono">
            <Database size={12} className="text-blue-400" />
            <span>{selectedTable.split(".")[0]}</span>
            <span>&gt;</span>
            <span>{selectedTable.split(".")[1]}</span>
            <span>&gt;</span>
            <span className="text-blue-400 font-bold">{selectedTable.split(".")[2]}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-black text-white flex items-center gap-2 tracking-tight">
              <TableIcon size={18} className="text-blue-400" />
              <span>{selectedTable.split(".")[2]}</span>
            </h2>

            {/* Pestañas de la Tabla */}
            <div className="flex bg-slate-950/25 border border-white/10 rounded-xl p-1 text-xs font-semibold backdrop-blur-sm">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
                  activeTab === "overview"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Layers size={13} />
                <span>Overview ({columns.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("preview")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
                  activeTab === "preview"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Eye size={13} />
                <span>Data Preview</span>
              </button>

              <button
                onClick={() => setActiveTab("lineage")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
                  activeTab === "lineage"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <GitFork size={13} />
                <span>Lineage</span>
              </button>
            </div>
          </div>
        </div>

        {/* Contenido de la Pestaña con Animación Suave de Estiramiento Vertical */}
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="tab-overview"
              initial={{ opacity: 0, scaleY: 0.95, transformOrigin: "top" }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.98 }}
              transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
              className="flex-1 overflow-y-auto p-6 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-950/20 border border-white/10 rounded-2xl p-4 shadow-xl backdrop-blur-sm">
                  <span className="text-xs text-slate-400 block mb-1">Total Columnas</span>
                  <span className="text-2xl font-black text-white">{columns.length}</span>
                  <span className="text-[11px] text-slate-500 block mt-1 font-mono">Definición de Esquema</span>
                </div>
                <div className="bg-slate-950/20 border border-white/10 rounded-2xl p-4 shadow-xl backdrop-blur-sm">
                  <span className="text-xs text-slate-400 block mb-1">Data Source</span>
                  <span className="text-lg font-bold text-white truncate block">
                    {selectedTable.startsWith("TRADIA") ? "TRADIA Streaming Pipeline" : selectedTable.startsWith("BMLL") ? "BMLL Technologies" : "LMAX Institutional"}
                  </span>
                  <span className="text-[11px] text-emerald-400 block mt-1 font-mono">
                    {selectedTable.startsWith("TRADIA") ? "Hot Path Real-Time Ingestion" : "Live Snowflake Marketplace"}
                  </span>
                </div>
                <div className="bg-slate-950/20 border border-white/10 rounded-2xl p-4 shadow-xl backdrop-blur-sm">
                  <span className="text-xs text-slate-400 block mb-1">Cluster Key & Partition</span>
                  <span className="text-lg font-bold text-slate-300">Automatic / Managed</span>
                  <span className="text-[11px] text-slate-500 block mt-1 font-mono">Micro-partitioned</span>
                </div>
              </div>

              {/* Tabla de Columnas */}
              <div className="border border-white/10 rounded-2xl overflow-hidden bg-slate-950/20 shadow-xl backdrop-blur-sm">
                <div className="bg-[#0e1424] px-4 py-3 border-b border-white/10 flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Estructura de Columnas ({columns.length})</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#0e1424]/60 text-slate-400 text-[10px] uppercase border-b border-white/10">
                      <tr>
                        <th className="py-2.5 px-4">#</th>
                        <th className="py-2.5 px-4">Column Name</th>
                        <th className="py-2.5 px-4">Data Type</th>
                        <th className="py-2.5 px-4">Nullable</th>
                        <th className="py-2.5 px-4">Default</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      {columns.map((col, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.03] transition">
                          <td className="py-2 px-4 text-slate-500">{idx + 1}</td>
                          <td className="py-2 px-4 font-bold text-white flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                            {col.name}
                          </td>
                          <td className="py-2 px-4 text-indigo-300">{col.type}</td>
                          <td className="py-2 px-4">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] ${col.nullable === "YES" ? "bg-slate-800 text-slate-400" : "bg-emerald-500/10 text-emerald-400"}`}>
                              {col.nullable}
                            </span>
                          </td>
                          <td className="py-2 px-4 text-slate-500">{col.default || "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "preview" && (
            <motion.div
              key="tab-preview"
              initial={{ opacity: 0, scaleY: 0.95, transformOrigin: "top" }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.98 }}
              transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
              className="flex-1 overflow-auto p-6"
            >
              <div className="border border-white/10 rounded-2xl overflow-hidden bg-slate-950/20 backdrop-blur-sm shadow-2xl flex flex-col h-full max-h-[calc(100vh-220px)]">
                <div className="bg-slate-950/30 px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 font-semibold text-white">
                    <Eye size={13} className="text-cyan-400" />
                    <span>Primeras 25 filas en vivo desde Snowflake</span>
                  </span>
                  <button
                    onClick={() => loadPreview(selectedTable)}
                    disabled={isLoadingPreview}
                    className="p-1 hover:text-white transition"
                    title="Recargar"
                  >
                    <RefreshCw size={12} className={isLoadingPreview ? "animate-spin" : ""} />
                  </button>
                </div>

                <div className="flex-1 overflow-auto">
                  {isLoadingPreview ? (
                    <div className="h-64 flex flex-col items-center justify-center gap-2 text-slate-400 text-xs">
                      <Loader2 size={20} className="animate-spin text-blue-400" />
                      <span>Extrayendo filas de muestra...</span>
                    </div>
                  ) : previewData && previewData.rows.length > 0 ? (
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-slate-950/40 text-slate-400 text-[10px] uppercase border-b border-white/10 sticky top-0">
                        <tr>
                          {previewData.columns.map((col, idx) => (
                            <th key={idx} className="py-2.5 px-3.5 whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {previewData.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/[0.03] transition">
                            {row.map((val, cIdx) => (
                              <td key={cIdx} className="py-2 px-3.5 whitespace-nowrap text-slate-300">
                                {typeof val === "number" ? val.toLocaleString() : String(val ?? "NULL")}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="h-64 flex items-center justify-center text-xs text-slate-500">
                      No hay filas disponibles en la vista previa.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "lineage" && (
            <motion.div
              key="tab-lineage"
              initial={{ opacity: 0, scaleY: 0.95, transformOrigin: "top" }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.98 }}
              transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
              className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center pb-28"
            >
              {isLoadingLineage ? (
                <div className="flex flex-col items-center gap-2 text-slate-400 text-xs mx-auto">
                  <Loader2 size={20} className="animate-spin text-blue-400" />
                  <span>Construyendo topología de linaje...</span>
                </div>
              ) : lineageData ? (
                <div className="w-full max-w-5xl rounded-2xl bg-slate-950/20 backdrop-blur-sm border border-white/10 shadow-2xl p-6 lg:p-8 overflow-hidden">
                  <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-6">
                    {/* Upstream Sources */}
                    <div className="w-full lg:w-64 shrink-0 space-y-2.5">
                      <div className="text-xs font-bold text-blue-400 flex items-center gap-1.5 font-mono">
                        <Server size={14} />
                        <span>UPSTREAM SOURCES</span>
                      </div>
                      {(Array.isArray(lineageData.upstream) ? lineageData.upstream : lineageData.upstream ? [lineageData.upstream] : []).map((item: any, idx: number) => (
                        <div key={idx} className="rounded-xl bg-slate-950/30 border border-white/10 p-3 shadow-md backdrop-blur-sm">
                          <h5 className="font-bold text-white text-xs truncate" title={item.name}>{item.name}</h5>
                          <span className="text-[10px] text-slate-400 block font-mono mt-0.5 truncate">{item.type}</span>
                          <span className="text-[10px] text-emerald-400 block mt-1 font-mono">{item.status}</span>
                        </div>
                      ))}
                    </div>

                    <ArrowRight size={20} className="text-blue-400/60 shrink-0 hidden lg:block" />

                    {/* Current Table */}
                    <div className="w-full lg:w-72 shrink-0 rounded-2xl bg-gradient-to-b from-blue-950/30 to-slate-950/30 backdrop-blur-sm border-2 border-blue-500/40 p-5 shadow-2xl text-center">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/50 flex items-center justify-center text-blue-300 mx-auto mb-2">
                        <TableIcon size={20} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300 font-mono">Current Table</span>
                      <h4
                        className="font-black text-white text-xs sm:text-sm mt-1 break-words leading-snug px-1"
                        title={lineageData.current.name || lineageData.current.table}
                      >
                        {lineageData.current.name || lineageData.current.table}
                      </h4>
                      <div className="mt-3 pt-3 border-t border-white/10 text-[11px] text-slate-300 font-mono space-y-1">
                        <div>Storage: <span className="text-indigo-300">{lineageData.current.type}</span></div>
                        <div>Retention: <span className="text-slate-200">{lineageData.current.retention}</span></div>
                        {lastExecutedQuery && (
                          <div className="text-[10px] text-emerald-400 pt-1 font-mono">
                            Última query: {lastExecutedQuery.timestamp}
                          </div>
                        )}
                      </div>
                    </div>

                    <ArrowRight size={20} className="text-blue-400/60 shrink-0 hidden lg:block" />

                    {/* Downstream Consumers */}
                    <div className="w-full lg:w-64 shrink-0 space-y-2.5">
                      <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 font-mono">
                        <Cpu size={14} />
                        <span>DOWNSTREAM CONSUMERS</span>
                      </div>
                      {(Array.isArray(lineageData.downstream) ? lineageData.downstream : lineageData.downstream ? [lineageData.downstream] : []).map((item: any, idx: number) => {
                        const isTerminalSession = item.name === "TERMINAL_SQL_QUERY_SESSION";
                        return (
                          <div key={idx} className="rounded-xl bg-slate-950/30 border border-white/10 p-3 shadow-md backdrop-blur-sm">
                            <div className="flex items-center justify-between">
                              <h5 className="font-bold text-white text-xs truncate" title={item.name}>{item.name}</h5>
                              {isTerminalSession && lastExecutedQuery && (
                                <span className="inline-block size-2 rounded-full bg-emerald-400 animate-pulse" title="Ejecución activa" />
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 block font-mono mt-0.5 truncate">{item.type}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 inline-block mt-1 font-mono truncate max-w-full">
                              {isTerminalSession && lastExecutedQuery
                                ? `Última: ${lastExecutedQuery.timestamp} (${lastExecutedQuery.rowsCount} filas)`
                                : `Target: ${item.target}`}
                            </span>
                            {isTerminalSession && lastExecutedQuery && (
                              <div className="mt-2 pt-2 border-t border-white/5 text-[9px] font-mono text-cyan-300">
                                <span className="text-slate-500 block text-[8px] uppercase">Query en sesión:</span>
                                <div className="truncate text-slate-300 mt-0.5">{lastExecutedQuery.sql.replace(/\n/g, " ")}</div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. WIDGET FLOTANTE EN ESQUINA INFERIOR DERECHA: BOTÓN Y TERMINAL SQL ANIMADA */}
      <div className="fixed bottom-6 right-6 z-50 font-sans">
        {/* Botón flotante para abrir/cerrar Terminal */}
        {!isTerminalOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsTerminalOpen(true)}
            style={{ backgroundColor: "#4b98ef" }}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl text-white font-bold text-xs shadow-2xl shadow-blue-500/40 hover:brightness-110 transition border border-white/20"
          >
            <Terminal size={16} />
            <span>Terminal SQL</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </motion.button>
        )}

        {/* Panel Modal Flotante de Terminal SQL con Animación de Estiramiento Vertical */}
        <AnimatePresence>
          {isTerminalOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0, scaleY: 0.3, transformOrigin: "bottom right" }}
              animate={{
                height: isTerminalMaximized ? "75vh" : "480px",
                width: isTerminalMaximized ? "80vw" : "600px",
                opacity: 1,
                scaleY: 1,
              }}
              exit={{ height: 0, opacity: 0, scaleY: 0.3 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="bg-[#080d1a]/90 border border-blue-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl max-w-[95vw]"
            >
              {/* Barra superior de la Terminal Flotante */}
              <div className="px-4 py-2.5 bg-[#0e1529] border-b border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-white font-bold">
                  <Terminal size={14} className="text-emerald-400" />
                  <span>Snowflake SQL Worksheet (Read-only)</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setIsTerminalMaximized(!isTerminalMaximized)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition"
                    title={isTerminalMaximized ? "Minimizar" : "Maximizar"}
                  >
                    {isTerminalMaximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                  </button>
                  <button
                    onClick={() => setIsTerminalOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                    title="Cerrar Terminal"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* Barra de Accesos Rápidos */}
              <div className="px-3 py-1.5 bg-[#0a0f1e] border-b border-white/5 flex items-center gap-1.5 overflow-x-auto text-[11px]">
                <span className="text-slate-500 font-mono text-[10px] uppercase shrink-0">Accesos Rápidos:</span>
                {quickQueries.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSqlQuery(q.sql)}
                    className="px-2 py-0.5 rounded-md bg-white/5 hover:bg-blue-600/20 text-slate-300 hover:text-blue-300 border border-white/5 hover:border-blue-500/30 transition shrink-0 font-mono"
                  >
                    {q.title}
                  </button>
                ))}
              </div>

              {/* Editor SQL & Botón Run */}
              <div className="p-3 bg-[#060a14] border-b border-white/10 flex flex-col gap-2">
                <textarea
                  value={sqlQuery}
                  onChange={(e) => setSqlQuery(e.target.value)}
                  rows={3}
                  className="w-full bg-[#090e1f] border border-white/10 rounded-xl p-2.5 font-mono text-xs text-emerald-300 focus:outline-none focus:border-blue-500/80 resize-none leading-relaxed"
                  placeholder="Escribe tu consulta SELECT..."
                />

                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">
                    Permitidas consultas SELECT, SHOW, DESCRIBE
                  </span>
                  <button
                    onClick={handleExecuteSql}
                    disabled={isExecuting}
                    style={{ backgroundColor: "#4b98ef" }}
                    className="text-white font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition text-xs shadow-md shadow-blue-500/30 hover:brightness-110 active:brightness-95 disabled:opacity-40"
                  >
                    {isExecuting ? <Loader2 size={13} className="animate-spin" /> : <Play size={13} />}
                    <span>Ejecutar SQL</span>
                  </button>
                </div>
              </div>

              {queryError && (
                <div className="p-2.5 bg-rose-500/10 border-b border-rose-500/20 text-rose-300 text-xs font-mono">
                  {queryError}
                </div>
              )}

              {/* Tabla de Resultados SQL */}
              <div className="flex-1 overflow-auto bg-[#070b16] p-2">
                {queryResults && queryResults.rows.length > 0 ? (
                  <table className="w-full text-left text-xs text-slate-300 font-mono">
                    <thead className="bg-[#0e1529] text-slate-400 text-[10px] uppercase border-b border-white/10 sticky top-0">
                      <tr>
                        {queryResults.columns.map((col, idx) => (
                          <th key={idx} className="py-2 px-3 whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {queryResults.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/[0.04] transition">
                          {row.map((val, cIdx) => (
                            <td key={cIdx} className="py-1.5 px-3 whitespace-nowrap text-slate-300">
                              {typeof val === "number" ? val.toLocaleString() : String(val ?? "NULL")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-500 p-4">
                    Presiona &quot;Ejecutar SQL&quot; para consultar directamente los datasets en Snowflake.
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ManualQueriesView;
