import { ArrowUpRight, BookOpen } from "lucide-react";

const sources = [
  ["SEC Investor.gov", "Tipos de órdenes", "Mercado, límite, stop y diferencias entre precio esperado y ejecutado.", "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14"],
  ["SEC Investor.gov", "Ejecución de órdenes", "Rutas de ejecución y el papel del intermediario.", "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order"],
  ["FINRA", "Riesgo intradía", "Margen, costes y riesgos de la operativa frecuente.", "https://syndication.finra.org/content/frequent-intraday-trading-understanding-basics"],
  ["CME Group", "Liquidez e inmediatez", "Spread, profundidad y ejecución en mercados de futuros.", "https://www.cmegroup.com/education/courses/trading-and-analysis/liquidity-and-immediacy"],
  ["CME Group", "Libro de órdenes", "Metodología para medir bid, ask y profundidad.", "https://www.cmegroup.com/education/articles-and-reports/understanding-the-cme-liquidity-tool-methodology"],
  ["SEC", "ATS y dark pools", "Divulgación de sistemas alternativos de negociación.", "https://www.sec.gov/rules-regulations/2018/07/regulation-nms-stock-alternative-trading-systems"],
  ["BIS", "FX Global Code", "Buenas prácticas sobre last look y calidad de ejecución.", "https://www.bis.org/speeches/20210910-fx-global-code"],
  ["BIS", "Riesgo de liquidación FX", "Riesgo y medidas de liquidación de divisas.", "https://www.bis.org/publications/qr-202606/uncovering-fx-settlement-risk-new-measures-2025-bis-triennial-survey"],
  ["CFTC", "Prevención de fraude Forex", "Verificaciones básicas antes de operar divisas.", "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/reduce_risk_of_forex_fraud.htm"],
];

export function KnowledgeView() {
  return <div className="h-full overflow-y-auto p-5 sm:p-9"><div className="mx-auto max-w-5xl">
    <div className="mb-8"><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-400"><BookOpen size={15}/> Knowledge / fuentes</div><h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Investiga con fuentes identificables</h1><p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">La base del Copilot resume publicaciones de reguladores y entidades de mercado. Cada referencia abre el original. Una fuente oficial no garantiza que una estrategia sea rentable.</p></div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{sources.map(([author, title, description, url]) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="group flex min-h-44 flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-0.5 hover:border-blue-400/35 hover:bg-blue-400/[0.06] focus-visible:outline-2 focus-visible:outline-blue-400"><div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-blue-400"><span>{author}</span><ArrowUpRight size={15}/></div><h2 className="mt-5 text-base font-semibold text-white">{title}</h2><p className="mt-2 text-xs leading-relaxed text-slate-400">{description}</p></a>)}</div>
  </div></div>;
}
