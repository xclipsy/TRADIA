"use client";

import React, { useState } from "react";
import { Bot, LineChart as ChartIcon, Radar, Terminal, BookOpen, Activity } from "lucide-react";
import { ChatCopilot, type ApiKeys } from "@/components/ChatCopilot";
import { MarketWatch } from "@/components/MarketWatch";
import { InstitutionalRadar } from "@/components/InstitutionalRadar";
import { ManualQueriesView } from "@/components/ManualQueriesView";
import { KnowledgeView } from "@/components/KnowledgeView";
import { Dither } from "@/components/Dither";
import { MarketTicker } from "@/components/MarketTicker";
import { FlipLink } from "@/components/FlipLink";

export default function Home() {
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [activeTab, setActiveTab] = useState<"copilot" | "market" | "radar" | "manual" | "knowledge">("copilot");
  const [selectedAssetForCopilot, setSelectedAssetForCopilot] = useState<string>("");
  const [provider, setProvider] = useState("gemini");
  const [apiKeys, setApiKeys] = useState<ApiKeys>({ gemini: "", openai: "", claude: "" });

  const handleSelectForCopilot = (symbol: string) => {
    setSelectedAssetForCopilot(symbol);
    setActiveTab("copilot");
  };

  return (
    <div className="app-shell relative h-dvh w-full bg-slate-950/10 text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Dither colorNum={4} pixelSize={2} waveSpeed={0.035} waveColor={[0.18, 0.35, 0.78]} />
      </div>

      {/* HEADER: FlipLink con TRADIA a la izquierda, divisor vertical y Ticker a la derecha */}
      <header className="relative z-50 h-16 border-b border-white/10 bg-slate-950/10 backdrop-blur-sm flex items-center px-4 sm:px-6 overflow-hidden shrink-0">
        <div className="flex items-center gap-3 pr-6 sm:pr-8 border-r border-white/10 shrink-0 z-20">
          <div className="w-28 sm:w-32">
            <FlipLink
              fontSize="text-xl sm:text-2xl"
              hoverColor="hover:text-blue-400"
              className="text-white drop-shadow-md font-black tracking-tight"
            >
              TRADIA
            </FlipLink>
          </div>
        </div>
        <div className="flex-1 overflow-hidden relative">
          <MarketTicker />
        </div>
      </header>

      {/* CUERPO PRINCIPAL */}
      <div className="relative z-10 flex-1 flex w-full overflow-hidden">
        {/* DASHBOARD LATERAL A LA IZQUIERDA: Se expande con hover y se minimiza al salir */}
        <aside
          onMouseEnter={() => setIsSidebarHovered(true)}
          onMouseLeave={() => setIsSidebarHovered(false)}
          className={`hidden md:flex h-full bg-slate-950/15 backdrop-blur-sm border-r border-white/10 transition-[width] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] flex-col justify-between shrink-0 z-40 p-2 overflow-hidden ${
            isSidebarHovered ? "w-64 shadow-2xl" : "w-16 shadow-md"
          }`}
        >
          <div className="pt-2">
            <nav className="space-y-1.5">
              <button
                onClick={() => setActiveTab("copilot")}
                title="Agente IA (TRADIA)"
                className={`w-full h-11 flex items-center rounded-xl text-xs font-semibold transition ${
                  activeTab === "copilot"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="w-12 h-11 shrink-0 flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <span
                  className={`whitespace-nowrap transition-all duration-200 overflow-hidden ${
                    isSidebarHovered ? "opacity-100 max-w-xs pr-3" : "opacity-0 max-w-0 pointer-events-none"
                  }`}
                >
                  Agente IA (TRADIA)
                </span>
              </button>

              <button
                onClick={() => setActiveTab("market")}
                title="Market Live Screener"
                className={`w-full h-11 flex items-center rounded-xl text-xs font-semibold transition ${
                  activeTab === "market"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="w-12 h-11 shrink-0 flex items-center justify-center">
                  <ChartIcon size={18} />
                </div>
                <span
                  className={`whitespace-nowrap transition-all duration-200 overflow-hidden ${
                    isSidebarHovered ? "opacity-100 max-w-xs pr-3" : "opacity-0 max-w-0 pointer-events-none"
                  }`}
                >
                  Market Live
                </span>
              </button>

              <button
                onClick={() => setActiveTab("radar")}
                title="Institutional Radar"
                className={`w-full h-11 flex items-center rounded-xl text-xs font-semibold transition ${
                  activeTab === "radar"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="w-12 h-11 shrink-0 flex items-center justify-center">
                  <Radar size={18} />
                </div>
                <span
                  className={`whitespace-nowrap transition-all duration-200 overflow-hidden ${
                    isSidebarHovered ? "opacity-100 max-w-xs pr-3" : "opacity-0 max-w-0 pointer-events-none"
                  }`}
                >
                  Institutional Radar
                </span>
              </button>

              <button
                onClick={() => setActiveTab("manual")}
                title="Consultas Manuales (Snowflake)"
                className={`w-full h-11 flex items-center rounded-xl text-xs font-semibold transition ${
                  activeTab === "manual"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="w-12 h-11 shrink-0 flex items-center justify-center">
                  <Terminal size={18} />
                </div>
                <span
                  className={`whitespace-nowrap transition-all duration-200 overflow-hidden ${
                    isSidebarHovered ? "opacity-100 max-w-xs pr-3" : "opacity-0 max-w-0 pointer-events-none"
                  }`}
                >
                  Consultas Manuales
                </span>
              </button>
              <button onClick={() => setActiveTab("knowledge")} title="Knowledge y fuentes" aria-label="Knowledge y fuentes" className={`w-full h-11 flex items-center rounded-xl text-xs font-semibold transition ${activeTab === "knowledge" ? "bg-blue-600/20 text-blue-200" : "text-slate-400 hover:text-white hover:bg-white/5"}`}><div className="w-12 h-11 shrink-0 flex items-center justify-center"><BookOpen size={18}/></div><span className={`whitespace-nowrap transition-all duration-200 overflow-hidden ${isSidebarHovered ? "opacity-100 max-w-xs pr-3" : "opacity-0 max-w-0 pointer-events-none"}`}>Knowledge y fuentes</span></button>
            </nav>
          </div>
        </aside>

        {/* CONTENEDOR DE CONTENIDO */}
        <main
          className={`flex-1 w-full h-full overflow-hidden ${
            activeTab === "copilot" || activeTab === "manual" || activeTab === "knowledge"
              ? "p-0"
              : "p-4 sm:p-6 overflow-y-auto max-w-7xl mx-auto"
          }`}
        >
          {/* VISTA 1: Agente IA */}
          {activeTab === "copilot" && (
            <div className="w-full h-full">
              <ChatCopilot
                initialQuery={selectedAssetForCopilot}
                provider={provider}
                setProvider={setProvider}
                apiKeys={apiKeys}
                setApiKeys={setApiKeys}
              />
            </div>
          )}

          {/* VISTA 2: Market Live Screener */}
          {activeTab === "market" && (
            <div className="backdrop-blur-sm bg-slate-950/[0.08] p-4 sm:p-6 rounded-3xl border border-white/10 shadow-2xl">
              <p className="mb-4 rounded-xl border border-blue-500/20 bg-blue-500/[0.06] px-4 py-3 text-xs text-blue-100 flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>Cotizaciones contemporáneas en tiempo real (Hot Path) combinadas con análisis institucional de Snowflake (Cold Path).</span>
              </p>
              <MarketWatch onSelectForCopilot={handleSelectForCopilot} />
            </div>
          )}

          {/* VISTA 3: Institutional Radar */}
          {activeTab === "radar" && (
            <div className="backdrop-blur-sm bg-slate-950/[0.08] p-4 sm:p-6 rounded-3xl border border-white/10 shadow-2xl">
              <p className="mb-4 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs text-amber-100">Visualización de demostración. Consulta Snowflake para analizar datos conectados.</p>
              <InstitutionalRadar />
            </div>
          )}

          {/* VISTA 4: Consultas Manuales & Catalog Explorer a Pantalla Completa */}
          {activeTab === "manual" && (
            <div className="w-full h-full">
              <ManualQueriesView />
            </div>
          )}
          {activeTab === "knowledge" && <KnowledgeView />}
        </main>
      </div>
      <nav className="relative z-40 grid grid-cols-5 shrink-0 border-t border-white/10 bg-[#0b1220] pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Navegación móvil">{([ ["copilot", "Copilot", Bot], ["market", "Mercados", ChartIcon], ["radar", "Radar", Radar], ["manual", "Datos", Terminal], ["knowledge", "Fuentes", BookOpen] ] as const).map(([tab, label, Icon]) => <button key={tab} type="button" onClick={() => setActiveTab(tab)} aria-current={activeTab === tab ? "page" : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[10px] ${activeTab === tab ? "text-blue-300" : "text-slate-500"}`}><Icon size={18}/>{label}</button>)}</nav>
    </div>
  );
}
