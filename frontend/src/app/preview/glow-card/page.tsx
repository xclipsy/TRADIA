import type { Metadata } from "next";
import { GlowCardPlayground } from "./GlowCardPlayground";

export const metadata: Metadata = {
  title: "GlowCard · Preview",
  description: "Preview interactivo del componente GlowCard adaptado desde Olova UI.",
};

export default function GlowCardPreviewPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <header>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-blue-400/80">
          ux-ui-design · skill check
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          GlowCard
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Componente traído de{" "}
          <a
            href="https://olovaui.olova.dev/docs/glow-card/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-300 underline-offset-4 hover:underline"
          >
            Olova UI
          </a>{" "}
          y adaptado a la paleta de TRADIA. Los controles de abajo son reales: cambian el acento y el
          radio en caliente. Pasa el cursor por cada tarjeta y usa Tab para comprobar el estado de
          foco; con <code className="text-zinc-300">prefers-reduced-motion</code> las transiciones se
          desactivan.
        </p>
      </header>

      <GlowCardPlayground />

      <p className="text-xs text-zinc-500">
        Ruta de preview: <code className="text-zinc-400">/preview/glow-card</code> · se puede borrar
        sin afectar a la app.
      </p>
    </main>
  );
}
