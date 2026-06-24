import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSyncExternalStore } from "react";
import { ArenaShell } from "@/components/ArenaShell";
import { gameStore, makeDefaultTeam } from "@/lib/game-store";

export const Route = createFileRoute("/setup")({
  head: () => ({
    meta: [
      { title: "Configurar Equipes — Arena Matemática" },
      { name: "description", content: "Monte de 2 a 5 equipes, escolha dificuldade e duração da batalha." },
      { property: "og:title", content: "Configurar Equipes · Arena Matemática" },
      { property: "og:description", content: "Monte de 2 a 5 equipes para a batalha." },
    ],
  }),
  component: SetupPage,
});

const EMOJIS = ["🔥", "⚡", "🌿", "☀️", "🔮", "🐉", "🦊", "🦁", "🚀", "🌊"];

function SetupPage() {
  const config = useSyncExternalStore(gameStore.subscribe, gameStore.get, gameStore.get);
  const navigate = useNavigate();

  const update = (patch: Partial<typeof config>) => gameStore.set({ ...config, ...patch });

  const addTeam = () => {
    if (config.teams.length >= 5) return;
    update({ teams: [...config.teams, makeDefaultTeam(config.teams.length)] });
  };

  const removeTeam = (id: string) => {
    if (config.teams.length <= 2) return;
    update({ teams: config.teams.filter((t) => t.id !== id) });
  };

  const patchTeam = (id: string, patch: Partial<(typeof config.teams)[number]>) => {
    update({ teams: config.teams.map((t) => (t.id === id ? { ...t, ...patch } : t)) });
  };

  return (
    <ArenaShell>
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-neon-cyan">Etapa 1 de 2</div>
            <h1 className="mt-2 font-display text-4xl font-black uppercase leading-none text-foreground sm:text-5xl">
              Monte as <span className="bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">Equipes</span>
            </h1>
            <p className="mt-2 text-muted-foreground">De 2 a 5 equipes. Escolha nome, ícone e dificuldade.</p>
          </div>
          <button
            onClick={() => navigate({ to: "/battle" })}
            className="shrink-0 rounded-2xl bg-gradient-primary px-6 py-3 font-display text-sm font-black uppercase tracking-widest text-primary-foreground shadow-neon transition-transform hover:scale-105 sm:px-8 sm:py-4 sm:text-base"
          >
            Começar →
          </button>
        </header>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur">
            <div className="mb-3 font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">Dificuldade</div>
            <div className="grid grid-cols-3 gap-2">
              {(["facil", "medio", "dificil"] as const).map((d) => {
                const isSelected = config.difficulty === d;
                const getColors = (difficulty: string) => {
                  switch (difficulty) {
                    case "facil":
                      return {
                        bg: isSelected ? "bg-green-500/20" : "bg-background/40",
                        border: isSelected ? "border-green-500" : "border-border",
                        text: isSelected ? "text-green-400" : "text-muted-foreground",
                        shadow: isSelected ? "shadow-[0_0_20px_rgba(34,197,94,0.5)]" : "",
                      };
                    case "medio":
                      return {
                        bg: isSelected ? "bg-orange-500/20" : "bg-background/40",
                        border: isSelected ? "border-orange-500" : "border-border",
                        text: isSelected ? "text-orange-400" : "text-muted-foreground",
                        shadow: isSelected ? "shadow-[0_0_20px_rgba(249,115,22,0.5)]" : "",
                      };
                    case "dificil":
                      return {
                        bg: isSelected ? "bg-red-500/20" : "bg-background/40",
                        border: isSelected ? "border-red-500" : "border-border",
                        text: isSelected ? "text-red-400" : "text-muted-foreground",
                        shadow: isSelected ? "shadow-[0_0_20px_rgba(239,68,68,0.5)]" : "",
                      };
                    default:
                      return {
                        bg: "bg-background/40",
                        border: "border-border",
                        text: "text-muted-foreground",
                        shadow: "",
                      };
                  }
                };
                const colors = getColors(d);
                return (
                  <button
                    key={d}
                    onClick={() => update({ difficulty: d })}
                    className={`rounded-xl border px-3 py-2 font-display text-sm font-bold uppercase tracking-wider transition hover:scale-105 ${colors.bg} ${colors.border} ${colors.text} ${colors.shadow}`}
                  >
                    {d === "facil" ? "Fácil" : d === "medio" ? "Médio" : "Difícil"}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur">
            <div className="mb-3 flex items-center justify-between font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <span>Rodadas</span>
              <span className="text-neon-cyan text-glow">{config.rounds}</span>
            </div>
            <input
              type="range" min={5} max={20} step={1}
              value={config.rounds}
              onChange={(e) => update({ rounds: Number(e.target.value) })}
              className="w-full accent-[oklch(0.72_0.28_330)]"
            />
            <div className="mt-1 flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <span>Rápida</span><span>Épica</span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {config.teams.map((team, idx) => (
            <article
              key={team.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/70 p-5 backdrop-blur transition hover:border-[var(--accent-c)]"
              style={{ ["--accent-c" as never]: `var(${team.colorVar})` }}
            >
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{ background: `var(${team.colorVar})`, boxShadow: `0 0 24px var(${team.colorVar})` }}
              />
              <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl"
                    style={{
                      background: `color-mix(in oklab, var(${team.colorVar}) 25%, transparent)`,
                      boxShadow: `inset 0 0 20px color-mix(in oklab, var(${team.colorVar}) 50%, transparent)`,
                    }}
                  >
                    {team.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Equipe {idx + 1}
                    </div>
                    <input
                      value={team.name}
                      onChange={(e) => patchTeam(team.id, { name: e.target.value })}
                      className="w-full bg-transparent font-display text-lg font-black uppercase tracking-wide text-foreground outline-none focus:text-neon-cyan"
                    />
                  </div>
                </div>
                <button
                  onClick={() => removeTeam(team.id)}
                  disabled={config.teams.length <= 2}
                  className="shrink-0 rounded-lg border border-border px-2 py-1 text-xs text-muted-foreground transition hover:border-destructive hover:text-destructive disabled:opacity-30"
                  aria-label="Remover equipe"
                >
                  ✕
                </button>
              </header>

              <div className="mt-4">
                <div className="mb-2 font-display text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Ícone</div>
                <div className="flex flex-wrap gap-1.5">
                  {EMOJIS.map((e) => (
                    <button
                      key={e}
                      onClick={() => patchTeam(team.id, { emoji: e })}
                      className={`h-8 w-8 rounded-lg border text-lg transition ${
                        team.emoji === e
                          ? "border-neon-cyan bg-neon-cyan/10"
                          : "border-border bg-background/40 hover:border-foreground/40"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3 text-center">
                <Mini label="Vidas" value={`${team.lives}`} />
                <Mini label="Pontos" value={`${team.score}`} />
              </div>
            </article>
          ))}

          {config.teams.length < 5 && (
            <button
              onClick={addTeam}
              className="group flex min-h-[14rem] items-center justify-center rounded-2xl border-2 border-dashed border-border bg-card/30 p-6 text-center transition hover:border-neon-pink hover:bg-card/60"
            >
              <div>
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary font-display text-3xl font-black text-primary-foreground shadow-neon transition group-hover:scale-110">
                  +
                </div>
                <div className="mt-3 font-display text-sm font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground">
                  Adicionar Equipe
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{config.teams.length} / 5</div>
              </div>
            </button>
          )}
        </div>
      </section>
    </ArenaShell>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-base font-black text-foreground">{value}</div>
      <div className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}
