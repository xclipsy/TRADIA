"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

type TickerItem = {
  symbol: string;
  price: number | string;
  change24h?: number;
  as_of?: string | null;
  status?: string;
};

const financeLinks = [
  ["S&P 500", "https://www.google.com/finance/quote/.INX:INDEXSP"],
  ["NASDAQ", "https://www.google.com/finance/quote/.IXIC:INDEXNASDAQ"],
  ["BTC/USD", "https://www.google.com/finance/quote/BTC-USD"],
  ["EUR/USD", "https://www.google.com/finance/quote/EUR-USD"],
];

export function MarketTicker() {
  const [items, setItems] = useState<TickerItem[]>([]);
  const [status, setStatus] = useState("Conectando Stream");
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let mounted = true;
    const refresh = async () => {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 6000);
      try {
        const response = await fetch("/backend/api/market/ticker", { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Stream no disponible");
        const data = await response.json();
        if (mounted) {
          setItems(Array.isArray(data.items) ? data.items : []);
          setIsLive(data.status === "LIVE");
          setStatus(data.status === "LIVE" ? "Live Market Stream" : "LMAX · Snowflake");
        }
      } catch {
        if (mounted) {
          setIsLive(false);
          setStatus("Feed en reconexión");
        }
      } finally {
        window.clearTimeout(timeout);
      }
    };
    void refresh();
    const interval = window.setInterval(() => { if (!document.hidden) void refresh(); }, 12000);
    return () => { mounted = false; window.clearInterval(interval); };
  }, []);

  const getFinanceUrl = (symbol: string) => {
    if (symbol.includes("BTC")) return "https://www.google.com/finance/quote/BTC-USD";
    if (symbol.includes("ETH")) return "https://www.google.com/finance/quote/ETH-EUR";
    if (symbol.includes("SOL")) return "https://www.google.com/finance/quote/SOL-USD";
    if (symbol === "NVDA") return "https://www.google.com/finance/quote/NVDA:NASDAQ";
    if (symbol === "AAPL") return "https://www.google.com/finance/quote/AAPL:NASDAQ";
    if (symbol === "MSFT") return "https://www.google.com/finance/quote/MSFT:NASDAQ";
    if (symbol.includes("EUR/USD")) return "https://www.google.com/finance/quote/EUR-USD";
    if (symbol.includes("GBP/USD")) return "https://www.google.com/finance/quote/GBP-USD";
    if (symbol.includes("XAU")) return "https://www.google.com/finance/quote/GCW00:COMEX";
    return `https://www.google.com/finance/quote/${symbol.replace("/", "-")}`;
  };

  const renderTickerGroup = (keyPrefix: string) => (
    <div key={keyPrefix} className="flex items-center gap-8 shrink-0">
      {items.length ? (
        items.map((item) => {
          const hasChange = typeof item.change24h === "number";
          const isPositive = (item.change24h || 0) >= 0;
          return (
            <a
              key={`${keyPrefix}-${item.symbol}`}
              href={getFinanceUrl(item.symbol)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 hover:bg-white/10 px-2.5 py-1 rounded-lg transition text-inherit cursor-pointer"
              title={item.as_of ? `Google Finance · Actualizado: ${item.as_of}` : "Ver en Google Finance"}
            >
              <span className="text-slate-400 font-semibold">{item.symbol}</span>
              <span className="font-bold text-white">
                ${typeof item.price === "number" && item.price < 10
                  ? item.price.toFixed(4)
                  : typeof item.price === "number"
                  ? item.price.toLocaleString()
                  : item.price}
              </span>
              {hasChange && (
                <span
                  className={`inline-flex items-center gap-0.5 text-[10px] font-bold ${
                    isPositive ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                  {isPositive ? "+" : ""}
                  {item.change24h}%
                </span>
              )}
            </a>
          );
        })
      ) : (
        financeLinks.map(([name, url]) => (
          <a
            key={`${keyPrefix}-${name}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-slate-300 hover:text-white"
          >
            {name} <span className="text-blue-400">Google Finance</span>
          </a>
        ))
      )}
    </div>
  );

  return (
    <div className="relative flex min-w-0 flex-1 items-center overflow-hidden pl-2 text-[11px] font-mono select-none">
      <style>{`
        @keyframes header-marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .header-ticker-track {
          display: flex !important;
          width: max-content !important;
          animation: header-marquee-right 32s linear infinite !important;
          will-change: transform;
        }
        .header-ticker-track:hover {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* Sombras suaves en los extremos para desvanecimiento */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#030712]/90 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#030712]/90 to-transparent z-10" />

      {/* Marquee continuo y suave desplazandose hacia la derecha */}
      <div className="header-ticker-track flex gap-8">
        {renderTickerGroup("g1")}
        {renderTickerGroup("g2")}
      </div>
    </div>
  );
}
