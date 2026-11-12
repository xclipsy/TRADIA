"use client";

import React, { useState, useEffect } from "react";

export type LatticeStatus = "working" | "done" | "error";
export type LatticePatternName = "arrow" | "dots" | "orbit" | "ripple" | "snake" | "spiral" | "sweep" | "spin" | "rain" | "pulse";

export interface LatticeLoaderProps {
  label?: string;
  doneLabel?: string;
  errorLabel?: string;
  status?: LatticeStatus;
  pattern?: LatticePatternName;
  grid?: 3 | 4;
  shape?: "square" | "round";
  color?: string;
  doneColor?: string;
  errorColor?: string;
  cellSize?: number;
  gap?: number;
  fontSize?: number;
  step?: number;
  idleOpacity?: number;
  glow?: boolean;
  glowColor?: string;
  showTimer?: boolean;
  elapsed?: number;
  className?: string;
}

const PATTERNS: Record<string, Record<number, number[]>> = {
  orbit: {
    3: [0, 1, 2, 7, 0, 3, 6, 5, 4],
    4: [0, 1, 2, 3, 11, 0, 0, 4, 10, 0, 0, 5, 9, 8, 7, 6],
  },
  pulse: {
    3: [2, 1, 2, 1, 0, 1, 2, 1, 2],
    4: [2, 1, 1, 2, 1, 0, 0, 1, 1, 0, 0, 1, 2, 1, 1, 2],
  },
  ripple: {
    3: [2, 1, 2, 1, 0, 1, 2, 1, 2],
  },
};

const MARKS: Record<number, Record<"done" | "error", number[]>> = {
  3: { done: [2, 3, 5, 7], error: [0, 2, 4, 6, 8] },
  4: { done: [7, 8, 10, 13], error: [0, 3, 5, 6, 9, 10, 12, 15] },
};

const fmt = (ds: number) =>
  ds < 600
    ? `${(ds / 10).toFixed(1)}s`
    : `${Math.floor(ds / 600)}m ${((ds % 600) / 10).toFixed(1)}s`;

export const LatticeLoader: React.FC<LatticeLoaderProps> = ({
  label = "Cargando tabla...",
  doneLabel = "Listo en",
  errorLabel = "Error tras",
  status = "working",
  pattern = "orbit",
  grid = 3,
  shape = "round",
  color = "#60a5fa",
  doneColor = "#22c55e",
  errorColor = "#ef4444",
  cellSize = 6,
  gap = 2.5,
  fontSize = 14,
  step = 90,
  idleOpacity = 0.2,
  glow = true,
  glowColor = "#3b82f6",
  showTimer = true,
  className = "",
}) => {
  const [ds, setDs] = useState(0);

  useEffect(() => {
    if (status !== "working") return;
    const start = performance.now();
    const interval = setInterval(() => {
      setDs(Math.floor((performance.now() - start) / 100));
    }, 100);
    return () => clearInterval(interval);
  }, [status]);

  const cells = PATTERNS[pattern]?.[grid] || PATTERNS.orbit[3];
  const marks = MARKS[grid] || MARKS[3];
  const activeMark = status === "error" ? marks.error : marks.done;

  return (
    <div
      className={`inline-flex items-center gap-3 font-sans leading-none select-none ${className}`}
      style={{ fontSize: `${fontSize}px` }}
    >
      {/* Retícula (Lattice) */}
      <div
        className="grid shrink-0 relative"
        style={{
          gridTemplateColumns: `repeat(${grid}, ${cellSize}px)`,
          gap: `${gap}px`,
        }}
      >
        {cells.map((unit, idx) => {
          const isMarkOn = status !== "working" && activeMark.includes(idx);
          const cellColor =
            status === "working"
              ? color
              : status === "error"
              ? errorColor
              : doneColor;

          return (
            <span
              key={idx}
              className={`transition-all duration-300 ${
                shape === "round" ? "rounded-full" : "rounded-sm"
              }`}
              style={{
                width: `${cellSize}px`,
                height: `${cellSize}px`,
                backgroundColor: cellColor,
                opacity: isMarkOn ? 1 : status === "working" ? 0.35 : idleOpacity,
                boxShadow:
                  glow && (isMarkOn || status === "working")
                    ? `0 0 ${cellSize * 1.5}px ${glowColor || color}`
                    : "none",
                animation:
                  status === "working"
                    ? `lattice-on 1.4s ease-in-out infinite`
                    : "none",
                animationDelay: `${unit * step}ms`,
              }}
            />
          );
        })}
      </div>

      {/* Texto de Estado */}
      <span className="font-semibold text-slate-200">
        {status === "working"
          ? label
          : status === "done"
          ? doneLabel
          : errorLabel}
      </span>

      {/* Temporizador */}
      {showTimer && (
        <span className="font-mono text-xs tabular-nums text-slate-400">
          {fmt(ds)}
        </span>
      )}
    </div>
  );
};

export default LatticeLoader;
