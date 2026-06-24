import { createFileRoute, Link } from "@tanstack/react-router";
import { ArenaShell } from "@/components/ArenaShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arena Matemática — Quiz & Batalha em Equipes" },
      { name: "description", content: "Quiz matemático competitivo em equipes: vidas, escudos, sequências e poderes especiais." },
      { property: "og:title", content: "Arena Matemática" },
      { property: "og:description", content: "Quiz matemático competitivo em equipes." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <ArenaShell>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-neon-cyan">
            <span className="h-2 w-2 animate-pulse rounded-full bg-neon-cyan shadow-glow-cyan" />
            Modo Versus · 2 a 5 equipes
          </div>

          <h1 className="font-display text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
            <span className="block text-foreground">ARENA</span>
            <span className="block bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan bg-clip-text text-transparent text-glow">
              MATEMÁTICA
            </span>
          </h1>

          <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
            Resolva problemas matemáticos em uma competição entre equipes.
            Uma batalha de raciocínio para estudantes, amigos e salas inteiras.
          </p>

          <div className="flex justify-center">
            <Link
              to="/setup"
              className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-primary px-8 py-5 font-display text-lg font-black uppercase tracking-widest text-primary-foreground shadow-neon transition-transform hover:scale-[1.03] active:scale-100"
            >
              ▶ Iniciar Batalha
            </Link>
          </div>

          <div className="flex justify-center">
            <Link
              to="/credits"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-neon-cyan transition-colors"
            >
              👥 Créditos
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 sm:max-w-md">
            <Stat label="Equipes" value="2-5" color="text-neon-pink" />
            <Stat label="Dificuldades" value="3" color="text-neon-cyan" />
          </div>
        </div>

        <div className="relative">
          <div className="animate-float relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-primary opacity-20 blur-2xl" />
            <div className="relative grid h-full grid-cols-2 grid-rows-2 gap-4 rounded-[2.5rem] border border-border bg-card/60 p-6 shadow-card backdrop-blur">
              <ArenaCard symbol="×" label="Multiplicar" color="--team-1" />
              <ArenaCard symbol="+" label="Atacar" color="--team-2" />
              <ArenaCard symbol="÷" label="Dividir" color="--team-3" />
              <ArenaCard symbol="√" label="Defender" color="--team-5" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        {/* Seção removida - cards de funcionalidades desnecessárias */}
      </section>
    </ArenaShell>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card/60 p-3 text-center backdrop-blur">
      <div className={`font-display text-2xl font-black ${color} text-glow`}>{value}</div>
      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

function ArenaCard({ symbol, label, color }: { symbol: string; label: string; color: string }) {
  return (
    <div
      className="group relative flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 p-4 transition hover:scale-[1.04]"
      style={{ boxShadow: `inset 0 0 30px var(${color}, transparent)` }}
    >
      <div
        className="font-display text-5xl font-black sm:text-6xl text-glow"
        style={{ color: `var(${color})` }}
      >
        {symbol}
      </div>
      <div className="font-display text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}