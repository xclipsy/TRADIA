"use client";

import React, { useEffect, useState, useCallback } from "react";
import { TrendingUp, TrendingDown, ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { ShinyText } from "./ShinyText";
import { SpotlightCard } from "./SpotlightCard";

export interface MoodySlide {
  id: number;
  url: string;
  alt: string;
  asset: string;
  category: "TOP GAINER" | "TOP LOSER" | "HIGH LIQUIDITY" | "WHALE FLOW";
  change: string;
  price: string;
  headline: string;
  volume: string;
  spread: string;
  takerRatio: string;
  isPositive: boolean;
}

const DEFAULT_SLIDES: MoodySlide[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1200&auto=format&fit=crop",
    alt: "Bitcoin Gold Token",
    asset: "BTC/USD",
    category: "WHALE FLOW",
    change: "+3.42%",
    price: "$89,450.20",
    headline: "Volumen institucional récord en LMAX con absorción masiva en zona $88k.",
    volume: "42.8B",
    spread: "0.15 bps",
    takerRatio: "64%",
    isPositive: true,
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1622979135240-caa6648190b6?q=80&w=1200&auto=format&fit=crop",
    alt: "Ethereum Network",
    asset: "ETH/EUR",
    category: "TOP LOSER",
    change: "-1.18%",
    price: "€3,150.80",
    headline: "Rebalanceo institucional en libros continuos y derivados CME.",
    volume: "18.4B",
    spread: "0.22 bps",
    takerRatio: "51%",
    isPositive: false,
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=1200&auto=format&fit=crop",
    alt: "Solana High Speed Blockchain Network",
    asset: "SOL/USD",
    category: "TOP GAINER",
    change: "+6.84%",
    price: "$215.80",
    headline: "Máxima aceleración institucional con fuerte flujo agresor taker en libros.",
    volume: "8.2B",
    spread: "0.45 bps",
    takerRatio: "68%",
    isPositive: true,
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=1200&auto=format&fit=crop",
    alt: "NVIDIA Silicon AI GPU",
    asset: "NVDA/USD",
    category: "TOP GAINER",
    change: "+4.12%",
    price: "$148.90",
    headline: "Participación masiva en mercados Lit (Nasdaq) con concentración en subasta MOC.",
    volume: "24.1B",
    spread: "0.05 bps",
    takerRatio: "59%",
    isPositive: true,
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1200&auto=format&fit=crop",
    alt: "Apple Minimalist Hardware",
    asset: "AAPL/USD",
    category: "HIGH LIQUIDITY",
    change: "+1.25%",
    price: "$232.50",
    headline: "Bajo costo de impacto de mercado y alta profundidad en libro continuo.",
    volume: "12.5B",
    spread: "0.04 bps",
    takerRatio: "53%",
    isPositive: true,
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1200&auto=format&fit=crop",
    alt: "Tesla Electric Motors Vehicle",
    asset: "TSLA/USD",
    category: "TOP LOSER",
    change: "-2.35%",
    price: "$320.40",
    headline: "Rotación hacia opciones de cobertura y presión en subasta de cierre.",
    volume: "16.7B",
    spread: "0.08 bps",
    takerRatio: "44%",
    isPositive: false,
  },
];

interface MoodyCarouselProps {
  onSelectAsset?: (symbol: string) => void;
}

export const MoodyCarousel: React.FC<MoodyCarouselProps> = ({ onSelectAsset }) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % DEFAULT_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + DEFAULT_SLIDES.length) % DEFAULT_SLIDES.length);
  }, []);

  const goTo = (index: number) => {
    setCurrent(index);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  }, [current, isPaused, goNext]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const activeSlide = DEFAULT_SLIDES[current];

  return (
    <div className="w-full font-sans select-none">
      <SpotlightCard
        spotlightColor="rgba(96, 165, 250, 0.18)"
        className="w-full overflow-hidden rounded-3xl border border-white/10 bg-[#090d19] shadow-2xl transition-all duration-300 hover:border-blue-500/30"
      >
        <div
          className="relative min-h-[320px] sm:min-h-[300px] flex flex-col md:flex-row overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* LADO IZQUIERDO: Tarjeta Glassmorphic con Métricas y Tipografía de Alto Nivel */}
          <div className="relative z-20 flex-1 p-6 sm:p-8 flex flex-col justify-between space-y-4 bg-gradient-to-r from-[#090d19] via-[#090d19]/95 to-[#090d19]/60 md:to-transparent">
            {/* Top Badges */}
            <div className="flex items-center gap-2.5">
              <span
                className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider border backdrop-blur-md flex items-center gap-1.5 ${
                  activeSlide.isPositive
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                    : "bg-rose-500/15 text-rose-300 border-rose-500/30"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    activeSlide.isPositive ? "bg-emerald-400" : "bg-rose-400"
                  } animate-pulse`}
                />
                {activeSlide.category}
              </span>
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <Sparkles size={12} className="text-blue-400" />
                <span>Destacado de Mercado</span>
              </span>
              <span className="ml-auto text-xs font-mono text-slate-400 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10">
                {String(current + 1).padStart(2, "0")} / {String(DEFAULT_SLIDES.length).padStart(2, "0")}
              </span>
            </div>

            {/* Price & Symbol Block */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  <ShinyText
                    text={activeSlide.asset}
                    color="#ffffff"
                    shineColor="#60a5fa"
                    speed={3.5}
                    className="text-white"
                  />
                </h3>
                <span className="text-2xl sm:text-3xl font-black text-slate-100 font-mono">
                  {activeSlide.price}
                </span>
                <span
                  className={`inline-flex items-center text-sm sm:text-base font-bold font-mono px-2 py-0.5 rounded-lg border ${
                    activeSlide.isPositive
                      ? "text-emerald-300 bg-emerald-500/10 border-emerald-500/20"
                      : "text-rose-300 bg-rose-500/10 border-rose-500/20"
                  }`}
                >
                  {activeSlide.isPositive ? (
                    <TrendingUp size={15} className="mr-1" />
                  ) : (
                    <TrendingDown size={15} className="mr-1" />
                  )}
                  {activeSlide.change}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                {activeSlide.headline}
              </p>
            </div>

            {/* Institutional Metric Badges */}
            <div className="grid grid-cols-3 gap-2.5 max-w-md pt-2 border-t border-white/5 text-[11px] font-mono">
              <div className="bg-white/[0.04] border border-white/5 rounded-xl p-2.5">
                <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Volumen 24h</span>
                <span className="text-white font-bold">{activeSlide.volume}</span>
              </div>
              <div className="bg-white/[0.04] border border-white/5 rounded-xl p-2.5">
                <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Spread</span>
                <span className="text-cyan-400 font-bold">{activeSlide.spread}</span>
              </div>
              <div className="bg-white/[0.04] border border-white/5 rounded-xl p-2.5">
                <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Taker Buy</span>
                <span className="text-emerald-400 font-bold">{activeSlide.takerRatio}</span>
              </div>
            </div>

            {/* Bottom Controls & Action Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {onSelectAsset && (
                <button
                  onClick={() => onSelectAsset(activeSlide.asset)}
                  style={{ backgroundColor: "#4b98ef" }}
                  className="py-2 px-4 rounded-xl text-white hover:brightness-110 active:scale-95 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/20"
                >
                  <span>Analizar flujo en TRADIA</span>
                  <ArrowUpRight size={13} />
                </button>
              )}

              {/* Controles de Navegación del Carrusel */}
              <div className="flex items-center gap-2">
                <button
                  onClick={goPrev}
                  className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition"
                  aria-label="Previous"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex items-center gap-1 px-1">
                  {DEFAULT_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === current ? "w-5 bg-blue-400" : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={goNext}
                  className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition"
                  aria-label="Next"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* LADO DERECHO: Visual Atmosférico Auténtico con Viñeta y Transición Suave */}
          <div className="relative md:w-[45%] h-56 md:h-auto shrink-0 overflow-hidden bg-slate-950">
            <div
              className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {DEFAULT_SLIDES.map((slide) => (
                <div key={slide.id} className="relative h-full w-full flex-shrink-0">
                  <img
                    src={slide.url}
                    alt={slide.alt}
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#090d19] via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090d19]/40 via-transparent to-[#090d19]/60" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default MoodyCarousel;
