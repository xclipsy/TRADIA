"use client";

import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  User,
  Bot,
  Copy,
  Check,
  RotateCcw,
  Settings2,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { DynamicChart } from "./DynamicChart";
import { FlipLink } from "./FlipLink";
import { ThoughtLine } from "./ThoughtLine";
import { PromptBar, type PromptBarSendDetail, type PromptBarAttachment } from "./PromptBar";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  chart?: {
    type: "pie" | "bar" | "horizontal_bar" | "donut" | "area" | "grouped_bar" | "line";
    title?: string;
    categories?: string[];
    data: Array<Record<string, string | number>>;
  };
  timestamp: string;
  images?: string[];
}

interface ChatCopilotProps {
  initialQuery?: string;
  provider: string;
  setProvider: (provider: string) => void;
  apiKeys: ApiKeys;
  setApiKeys: React.Dispatch<React.SetStateAction<ApiKeys>>;
}

export type ApiKeys = { gemini: string; openai: string; claude: string };

export const ChatCopilot: React.FC<ChatCopilotProps> = ({
  initialQuery = "",
  provider,
  setProvider,
  apiKeys,
  setApiKeys,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [serverKeys, setServerKeys] = useState<Record<string, boolean>>({});
  const [settingsOpen, setSettingsOpen] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch("/backend/api/providers").then((response) => response.json()).then(setServerKeys).catch(() => {});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSend = async (customPrompt?: string, detail?: PromptBarSendDetail) => {
    const textToSend = customPrompt ?? "";
    const images = detail?.attachments ?? [];
    if ((!textToSend.trim() && images.length === 0) || isLoading) return;
    const selectedProvider = detail?.model?.key ?? provider;
    const selectedKey = apiKeys[selectedProvider as keyof typeof apiKeys];
    const controller = new AbortController();
    abortRef.current = controller;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend || "Analiza estas imágenes de trading.",
      images: images.map((image) => `data:${image.mime_type};base64,${image.data}`),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch("/backend/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, provider: selectedProvider, api_keys: selectedKey ? { [selectedProvider]: selectedKey } : {}, images: images.map(({ mime_type, data }: PromptBarAttachment) => ({ mime_type, data })) }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `Error en el servidor: ${response.status}`);
      }

      const data = await response.json();

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.text,
        chart: data.chart,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      if (controller.signal.aborted) return;
      const message = err instanceof Error ? err.message : "Error inesperado";
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `No se pudo completar la consulta: ${message}.`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      if (abortRef.current === controller) {
        setIsLoading(false);
        abortRef.current = null;
      }
    }
  };

  const stop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsLoading(false);
  };

  const quickPills = [
    {
      label: "Tipos de órdenes · SEC",
      prompt: "Según Investor.gov, ¿qué cambia entre una orden de mercado y una orden límite al ejecutar? Cita la fuente.",
      dotColor: "bg-amber-400",
      buttonBg: "bg-amber-950/30 hover:bg-amber-900/40 border-amber-500/20 hover:border-amber-400/40 text-amber-100",
    },
    {
      label: "Liquidez y spread · CME",
      prompt: "Explica cómo afectan el spread y la profundidad al coste de ejecución según CME Group. Cita la fuente.",
      dotColor: "bg-orange-400",
      buttonBg: "bg-orange-950/30 hover:bg-orange-900/40 border-orange-500/20 hover:border-orange-400/40 text-orange-100",
    },
    {
      label: "Last look en FX · BIS",
      prompt: "¿Qué dice el FX Global Code sobre last look y qué implica para evaluar la calidad de ejecución? Cita la fuente.",
      dotColor: "bg-cyan-400",
      buttonBg: "bg-cyan-950/30 hover:bg-cyan-900/40 border-cyan-500/20 hover:border-cyan-400/40 text-cyan-100",
    },
    {
      label: "Consultar BMLL · Snowflake",
      prompt: "Consulta BMLL en Snowflake y resume la muestra disponible por centro de ejecución. Indica las fechas y límites de los datos.",
      dotColor: "bg-blue-400",
      buttonBg: "bg-blue-950/30 hover:bg-blue-900/40 border-blue-500/20 hover:border-blue-400/40 text-blue-100",
    },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden font-sans">
      <div className="absolute top-4 left-4 z-30 flex items-center gap-2">
        <button type="button" onClick={() => setSettingsOpen(true)} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/90 px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-blue-400" aria-label="Configurar proveedores de IA"><Settings2 size={14} /> Configurar IA</button>
        <span className="hidden sm:inline text-[11px] text-slate-400 rounded-lg border border-white/10 bg-slate-950/70 px-2 py-1.5">{provider === "openai" ? "OpenAI" : provider === "claude" ? "Claude" : "Gemini"}</span>
      </div>
      {settingsOpen && <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="settings-title" className="w-full max-w-md rounded-2xl border border-white/15 bg-[#101827] p-5 shadow-2xl">
          <div className="flex items-start justify-between gap-4"><div><h2 id="settings-title" className="text-lg font-semibold text-white">Proveedores de IA</h2><p className="mt-1 text-xs text-slate-400">Introduce tus claves para esta sesión. No se guardan en el navegador.</p></div><button type="button" onClick={() => setSettingsOpen(false)} aria-label="Cerrar configuración" className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"><X size={18}/></button></div>
          <div className="mt-5 space-y-4">{([ ["gemini", "Google Gemini"], ["openai", "OpenAI"], ["claude", "Anthropic Claude"] ] as const).map(([id, label]) => <label key={id} className="block text-xs font-medium text-slate-200"><span className="flex items-center justify-between"><span>{label}</span><span className="text-[10px] text-slate-400">{serverKeys[id] ? "Configurada en servidor" : apiKeys[id] ? "Clave de sesión" : "Sin clave"}</span></span><input type="password" autoComplete="off" spellCheck={false} value={apiKeys[id]} onChange={(event) => setApiKeys((current) => ({ ...current, [id]: event.target.value }))} placeholder={serverKeys[id] ? "Usar clave del servidor" : "Pega tu API key"} className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-blue-400" /></label>)}</div>
          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">La clave se envía al backend al consultar el proveedor elegido. Usa HTTPS fuera de localhost.</p>
          <button type="button" onClick={() => setSettingsOpen(false)} className="mt-5 w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500">Listo</button>
        </section>
      </div>}
      {/* Boton flotante Reset si hay mensajes */}
      {messages.length > 0 && (
        <div className="absolute top-4 right-6 z-20">
          <button
            onClick={() => { stop(); setMessages([]); }}
            className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-400 hover:text-white transition text-xs flex items-center gap-1.5 backdrop-blur-md shadow-lg"
          >
            <RotateCcw size={12} />
            <span>Nueva Consulta</span>
          </button>
        </div>
      )}

      {/* Area Central de Conversacion estilo Scira.ai */}
      <div className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto w-full py-8">
            {/* Titulo TRADIA */}
            <div className="mb-3">
              <FlipLink
                fontSize="text-6xl sm:text-7xl md:text-8xl"
                hoverColor="hover:text-blue-400"
                className="text-white drop-shadow-2xl font-black tracking-tight"
              >
                TRADIA
              </FlipLink>
            </div>

            {/* Subtitulo */}
            <p className="text-xs sm:text-sm text-slate-200 font-medium tracking-wide mb-8 max-w-md">
              tu asistente para consultas relacionadas al mundo del Trading
            </p>

            {/* Caja de entrada estilo PromptBar en el centro antes de conversar */}
            <div className="w-full mb-8 flex justify-center">
              <PromptBar
                placeholder="Pregunta a TRADIA sobre microestructura o análisis cuantitativo..."
                initialDraft={initialQuery ? `Analiza el flujo de volumen y distribución institucional de ${initialQuery} en Snowflake y muéstramelo en un gráfico.` : ""}
                busy={isLoading}
                defaultModel={provider}
                onModelChange={(model) => setProvider(model.key)}
                commands={[]}
                efforts={[]}
                onSend={(text, detail) => handleSend(text, detail)}
                onStop={stop}
                sparkColor="#4b98ef"
              />
            </div>

            {/* Accesos rápidos a tendencias de BTC estilo Scira */}
            <div className="w-full text-left">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2 px-1">
                Consultas sugeridas
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
                {quickPills.map((pill, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(pill.prompt)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition duration-300 group backdrop-blur-md shadow-md ${pill.buttonBg}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${pill.dotColor}`} />
                      <span className="text-xs font-medium">
                        {pill.label}
                      </span>
                    </div>
                    <ArrowUpRight size={13} className="opacity-60 group-hover:opacity-100 transition shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6 pb-4">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{
                    opacity: 0,
                    x: m.role === "user" ? 50 : -50,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className={`flex gap-3 sm:gap-4 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {/* Avatar del Asistente */}
                  {m.role === "assistant" && (
                    <div className="w-8 h-8 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-blue-400 shrink-0 mt-0.5 shadow-md">
                      <Bot size={16} />
                    </div>
                  )}

                  {/* Contenedor del Mensaje */}
                  <div className={`max-w-[88%] ${m.role === "user" ? "order-1" : "order-2"}`}>
                    <div
                      className={`p-4 sm:p-5 rounded-2xl text-sm leading-relaxed backdrop-blur-md shadow-lg ${
                        m.role === "user"
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none"
                          : "bg-slate-900/60 border border-white/10 text-slate-100 rounded-tl-none"
                      }`}
                    >
                      <div className="prose prose-invert max-w-none text-xs sm:text-sm leading-relaxed space-y-3 prose-p:leading-relaxed prose-headings:font-bold prose-headings:text-white prose-headings:tracking-tight prose-strong:text-white prose-strong:font-semibold prose-code:bg-slate-950 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-indigo-300 prose-ul:list-disc prose-ul:pl-4 prose-ol:list-decimal prose-ol:pl-4">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {m.content}
                        </ReactMarkdown>
                      </div>
                      {m.images && m.images.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{m.images.map((source, index) => <a key={index} href={source} target="_blank" rel="noreferrer" aria-label={`Abrir imagen ${index + 1}`} className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-2 py-1 text-xs text-white hover:bg-white/10"><span role="img" aria-label={`Vista previa ${index + 1}`} className="size-8 rounded bg-cover bg-center" style={{ backgroundImage: `url(${source})` }} /><ImageIcon size={13}/> Imagen {index + 1}</a>)}</div>}

                      {/* Grafico Dinamico */}
                      {m.chart && <DynamicChart chart={m.chart} />}

                      {/* Accion de copiar */}
                      {m.role === "assistant" && (
                        <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                          <span className="font-mono">{m.timestamp}</span>
                          <button
                            onClick={() => handleCopy(m.id, m.content)}
                            className="flex items-center gap-1 hover:text-white transition px-2 py-1 rounded hover:bg-white/5"
                          >
                            {copiedId === m.id ? (
                              <>
                                <Check size={11} className="text-emerald-400" />
                                <span className="text-emerald-400">Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy size={11} />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Avatar del Usuario */}
                  {m.role === "user" && (
                    <div className="w-8 h-8 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-slate-200 shrink-0 mt-0.5 order-2">
                      <User size={15} />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl mx-auto py-2 px-1"
          >
            <div className="bg-[#0b0f1d]/60 border border-blue-500/30 p-4 rounded-2xl shadow-2xl backdrop-blur-md w-fit max-w-xl">
              <ThoughtLine
                label="Razonando consulta cuantitativa..."
                glyph="sparkle"
                glyphColor="#60a5fa"
                color="#f8fafc"
                fontSize={13}
                working={true}
                showTimer={true}
                steps={[
                  "Extrayendo fundamentos de microestructura de mercado",
                  "Contrastando el contexto documental disponible",
                  "Estructurando visualización de datos y respuesta concreta",
                ]}
              />
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Bottom Bar flotante sin fondo opaco */}
      {messages.length > 0 && (
        <div className="relative z-10 p-3 sm:p-4 shrink-0 flex justify-center w-full">
          <PromptBar
            placeholder="Formula otra pregunta sobre trading o solicita un gráfico..."
            busy={isLoading}
            defaultModel={provider}
            onModelChange={(model) => setProvider(model.key)}
            commands={[]}
            efforts={[]}
            onSend={(text, detail) => handleSend(text, detail)}
            onStop={stop}
            sparkColor="#4b98ef"
          />
        </div>
      )}
    </div>
  );
};

export default ChatCopilot;
