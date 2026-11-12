"use client";

import { useState } from "react";
import { Activity, Check, Copy, Radio, Waves } from "lucide-react";
import { GlowCard } from "@/components/GlowCard";

const IMPORT_SNIPPET = 'import { GlowCard } from "@/components/GlowCard";';

const ACCENTS = [
  {
    id: "blue",
    label: "Azul TRADIA",
    glow: "rgba(96, 165, 250, 0.28)",
    border: "rgba(147, 197, 253, 0.55)",
    className: "text-blue-300",
    dot: "bg-blue-400",
  },
  {
    id: "emerald",
    label: "Esmeralda",
    glow: "rgba(52, 211, 153, 0.26)",
    border: "rgba(110, 231, 183, 0.55)",
    className: "text-emerald-300",
    dot: "bg-emerald-400",
  },
  {
    id: "violet",
    label: "Violeta",
    glow: "rgba(167, 139, 250, 0.26)",
    border: "rgba(196, 181, 253, 0.55)",
    className: "text-violet-300",
    dot: "bg-violet-400",
  },
] as const;

type AccentId = (typeof ACCENTS)[number]["id"];

export function GlowCardPlayground() {
  const [accentId, setAccentId] = useState<AccentId>("blue");
  const [radius, setRadius] = useState(24);
  const [copied, setCopied] = useState(false);

  const accent = ACCENTS.find((item) => item.id === accentId) ?? ACCENTS[0];
  const borderRadius = `${radius}px`;

  function cycleAccent() {
    const index = ACCENTS.findIndex((item) => item.id === accentId);
    setAccentId(ACCENTS[(index + 1) % ACCENTS.length].id);
  }

  async function copyImport() {
    try {
      await navigator.clipboard.writeText(IMPORT_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <section
        aria-label="Controles del componente"
        className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs uppercase tracking-[0.2em] text-zinc-500">Acento</span>
          {ACCENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAccentId(item.id)}
              aria-pressed={accentId === item.id}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070e] ${
                accentId === item.id
                  ? "border-white/20 bg-white/10 text-white"
                  : "border-white/10 bg-transparent text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${item.dot}`} aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
          Radio
          <input
            type="range"
            min={8}
            max={36}
            step={2}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
            className="h-1 w-32 cursor-pointer accent-blue-400"
          />
          <output className="w-10 text-right text-zinc-300">{radius}px</output>
        </label>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <GlowCard
          maxWidth="100%"
          borderRadius={borderRadius}
          glowColor={accent.glow}
          borderGlowColor={accent.border}
        >
          <div className="flex items-center gap-3">
            <span className={`grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 ${accent.className}`}>
              <Radio className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-zinc-400">
              enlace real
            </span>
          </div>

          <h2 className="mt-5 text-lg font-semibold tracking-tight text-zinc-50">
            Halo por defecto
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            El botón abre la documentación original de Olova UI en una pestaña nueva.
          </p>

          <a
            href="https://olovaui.olova.dev/docs/glow-card/"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-zinc-200 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c101c]"
          >
            Ver documentación
            <span aria-hidden="true">↗</span>
          </a>
        </GlowCard>

        <GlowCard
          maxWidth="100%"
          borderRadius={borderRadius}
          glowColor={accent.glow}
          borderGlowColor={accent.border}
        >
          <div className="flex items-center gap-3">
            <span className={`grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 ${accent.className}`}>
              <Activity className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-zinc-400">
              estado
            </span>
          </div>

          <h2 className="mt-5 text-lg font-semibold tracking-tight text-zinc-50">
            Acento dinámico
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Cambia entre azul, esmeralda y violeta en caliente mediante las props{" "}
            <code className="text-zinc-300">glowColor</code> y{" "}
            <code className="text-zinc-300">borderGlowColor</code>.
          </p>

          <button
            type="button"
            onClick={cycleAccent}
            className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-zinc-200 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c101c]"
          >
            <span className={`h-2 w-2 rounded-full ${accent.dot}`} aria-hidden="true" />
            Cambiar acento
          </button>
        </GlowCard>

        <GlowCard
          maxWidth="100%"
          borderRadius={borderRadius}
          glowColor={accent.glow}
          borderGlowColor={accent.border}
        >
          <div className="flex items-center gap-3">
            <span className={`grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 ${accent.className}`}>
              <Waves className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-zinc-400">
              utilidad
            </span>
          </div>

          <h2 className="mt-5 text-lg font-semibold tracking-tight text-zinc-50">
            Copiar import
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Copia la línea de importación al portapapeles. Si el navegador lo bloquea, el snippet
            queda visible debajo.
          </p>

          <button
            type="button"
            onClick={copyImport}
            aria-live="polite"
            className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-zinc-200 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c101c]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copiar import
              </>
            )}
          </button>

          <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-black/40 p-3 text-[11px] leading-relaxed text-zinc-400">
            <code>{IMPORT_SNIPPET}</code>
          </pre>
        </GlowCard>
      </div>
    </>
  );
}
