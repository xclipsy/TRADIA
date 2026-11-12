"use client";

import React, { useState, useEffect, useRef } from "react";
import { Sparkles, ChevronDown, Check } from "lucide-react";

export interface ThoughtLineProps {
  label?: string;
  doneLabel?: string;
  glyph?: "sparkle" | "dot" | "none";
  steps?: string[];
  collapsible?: boolean;
  collapseOnSettle?: boolean;
  color?: string;
  glyphColor?: string;
  fontSize?: number;
  breathPeriod?: number;
  breathDepth?: number;
  shimmer?: boolean;
  shimmerDuration?: number;
  settleDuration?: number;
  settleBlur?: number;
  working?: boolean;
  settleAfter?: number;
  elapsed?: number;
  showTimer?: boolean;
  onSettle?: (seconds: number) => void;
  className?: string;
}

const fmt = (ds: number) =>
  ds < 600
    ? `${(ds / 10).toFixed(1)}s`
    : `${Math.floor(ds / 600)}m ${((ds % 600) / 10).toFixed(1)}s`;

export const ThoughtLine: React.FC<ThoughtLineProps> = ({
  label = "Pensando…",
  doneLabel = "",
  glyph = "sparkle",
  steps = ["Consultando literatura cuantitativa", "Rastreando datos en Snowflake", "Sintetizando estructura analítica"],
  collapsible = true,
  collapseOnSettle = false,
  color = "#F5EFE9",
  glyphColor = "#60a5fa",
  fontSize = 13,
  shimmer = true,
  settleDuration = 350,
  working = true,
  showTimer = true,
  onSettle,
  className = "",
}) => {
  const [open, setOpen] = useState(true);
  const [ds, setDs] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const prevWorking = useRef(working);

  useEffect(() => {
    if (!working) {
      if (collapseOnSettle) setOpen(false);
      if (prevWorking.current && onSettle) {
        onSettle(ds / 10);
      }
      return;
    }

    setOpen(true);
    const start = performance.now();
    const interval = setInterval(() => {
      const elapsedDs = Math.floor((performance.now() - start) / 100);
      setDs(elapsedDs);
      if (steps.length > 0) {
        const stepPeriod = Math.max(12, Math.floor(40 / steps.length));
        const nextIdx = Math.min(steps.length - 1, Math.floor(elapsedDs / stepPeriod));
        setCurrentStepIndex(nextIdx);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [working, collapseOnSettle, onSettle, steps.length]);

  useEffect(() => {
    prevWorking.current = working;
  }, [working]);

  const doneText = doneLabel || (showTimer ? "Pensado durante" : "Razonamiento completado");
  const hasTrace = steps.length > 0;
  const toggle = hasTrace && collapsible;

  return (
    <div
      className={`inline-flex flex-col items-start leading-[1.3] font-medium transition-all ${className}`}
      style={{
        fontSize: `${fontSize}px`,
        color: color,
      }}
    >
      <button
        type="button"
        disabled={!toggle}
        onClick={() => toggle && setOpen(!open)}
        className="relative inline-flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0 text-left text-inherit outline-none select-none hover:opacity-90"
      >
        {glyph === "sparkle" && (
          <span
            className="inline-flex shrink-0 animate-pulse"
            style={{ color: glyphColor || color }}
          >
            <Sparkles size={fontSize + 2} />
          </span>
        )}
        {glyph === "dot" && (
          <span
            className="w-2 h-2 rounded-full shrink-0 animate-ping"
            style={{ backgroundColor: glyphColor || color }}
          />
        )}

        <span className="font-semibold text-slate-200">
          {working ? (
            <span
              className={
                shimmer
                  ? "bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-white to-blue-200 animate-pulse"
                  : ""
              }
            >
              {label}
            </span>
          ) : (
            <span className="text-slate-400">{doneText}</span>
          )}
        </span>

        {showTimer && (
          <span className="font-mono text-xs tabular-nums text-blue-400/80 px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
            {fmt(ds)}
          </span>
        )}

        {toggle && (
          <span
            className={`transition-transform duration-200 text-slate-400 ml-0.5 ${
              open ? "rotate-180" : ""
            }`}
          >
            <ChevronDown size={14} />
          </span>
        )}
      </button>

      {/* Traza de pasos (Steps) */}
      {hasTrace && open && (
        <div className="flex flex-col gap-1.5 pt-2.5 pb-1 pl-5 text-xs text-slate-400">
          {steps.map((stepText, idx) => {
            const isDone = !working || idx < currentStepIndex;
            const isCurrent = working && idx === currentStepIndex;
            return (
              <div
                key={idx}
                className="flex items-center gap-2 transition-all duration-200"
              >
                <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0">
                  {isDone ? (
                    <Check size={11} className="text-emerald-400" />
                  ) : isCurrent ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                  )}
                </span>
                <span
                  className={`${
                    isCurrent
                      ? "text-blue-300 font-semibold"
                      : isDone
                      ? "text-slate-400 line-through/opacity-70 text-slate-400"
                      : "text-slate-500"
                  }`}
                >
                  {stepText}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ThoughtLine;
