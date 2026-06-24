import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ArenaShell } from "@/components/ArenaShell";
import { gameStore, type MatchConfig, type Team } from "@/lib/game-store";

export const Route = createFileRoute("/battle")({
  head: () => ({
    meta: [
      { title: "Batalha — Arena Matemática" },
      { name: "description", content: "Arena de combate matemático em tempo real entre equipes." },
      { property: "og:title", content: "Batalha · Arena Matemática" },
      { property: "og:description", content: "Combate matemático ao vivo entre equipes." },
    ],
  }),
  component: BattlePage,
});

type Question = {
  prompt: string;
  options: number[]; // already shuffled
  correct: number; // value, not index
};

const TURN_SECONDS = 30;

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestion(difficulty: MatchConfig["difficulty"]): Question {
  let prompt = "";
  let correct = 0;
  if (difficulty === "facil") {
    const a = rand(2, 20);
    const b = rand(2, 20);
    const op = Math.random() < 0.5 ? "+" : "−";
    correct = op === "+" ? a + b : a - b;
    prompt = `${a} ${op} ${b}`;
  } else if (difficulty === "medio") {
    const a = rand(3, 14);
    const b = rand(2, 12);
    const c = rand(1, 30);
    correct = a * b + c;
    prompt = `${a} × ${b} + ${c}`;
  } else {
    const a = rand(6, 20);
    const b = rand(3, 12);
    const c = rand(5, 40);
    correct = a * b - c;
    prompt = `${a} × ${b} − ${c}`;
  }

  // Generate 3 unique distractors
  const distractors = new Set<number>();
  while (distractors.size < 3) {
    const delta = rand(1, 12) * (Math.random() < 0.5 ? -1 : 1);
    const candidate = correct + delta;
    if (candidate !== correct && candidate >= 0) distractors.add(candidate);
  }
  const options = shuffle([correct, ...distractors]);
  return { prompt, options, correct };
}

type Phase = "answering" | "revealed" | "finished";

function BattlePage() {
  const config = useSyncExternalStore(gameStore.subscribe, gameStore.get, gameStore.get);
  const { teams, activeIndex, currentRound, rounds, difficulty } = config;
  const active = teams[activeIndex];

  const [question, setQuestion] = useState<Question>(() => generateQuestion(difficulty));
  const [selected, setSelected] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("answering");
  const [seconds, setSeconds] = useState(TURN_SECONDS);
  const [message, setMessage] = useState<{ kind: "ok" | "bad" | "time"; text: string } | null>(null);
  const advanceRef = useRef<number | null>(null);

  // Live ranking → winner detection
  const aliveTeams = teams.filter((t) => t.lives > 0);
  const isMatchOver = phase === "finished" || aliveTeams.length <= 1 || currentRound > rounds;

  const clearAdvance = () => {
    if (advanceRef.current) {
      window.clearTimeout(advanceRef.current);
      advanceRef.current = null;
    }
  };

  const goToNextTurn = useCallback(() => {
    clearAdvance();
    const cur = gameStore.get();
    const alive = cur.teams.filter((t) => t.lives > 0);
    if (alive.length <= 1 || cur.currentRound >= cur.rounds) {
      setPhase("finished");
      return;
    }
    // next alive team
    let next = (cur.activeIndex + 1) % cur.teams.length;
    let safety = 0;
    while (cur.teams[next].lives <= 0 && safety < cur.teams.length) {
      next = (next + 1) % cur.teams.length;
      safety++;
    }
    const nextRound = next <= cur.activeIndex ? cur.currentRound + 1 : cur.currentRound;
    gameStore.update({ activeIndex: next, currentRound: Math.min(nextRound, cur.rounds) });

    setQuestion(generateQuestion(cur.difficulty));
    setSelected(null);
    setMessage(null);
    setSeconds(TURN_SECONDS);
    setPhase("answering");
  }, []);

  const resolveAnswer = useCallback(
    (value: number | null) => {
      if (phase !== "answering") return;
      const isCorrect = value !== null && value === question.correct;
      setSelected(value);
      setPhase("revealed");

      const cur = gameStore.get();
      const attacker = cur.teams[cur.activeIndex];
      const updated = cur.teams.map((t) => ({ ...t }));

      if (isCorrect) {
        const me = updated[cur.activeIndex];
        me.streak += 1;
        me.score += 10 + me.streak * 2;
        if (me.streak > 0 && me.streak % 3 === 0) {
          // Streak bonus - pode ser usado para outros propósitos futuros
        }

        // attack: next alive opponent
        const damage = 1;
        for (let step = 1; step <= updated.length; step++) {
          const idx = (cur.activeIndex + step) % updated.length;
          if (idx === cur.activeIndex) continue;
          const target = updated[idx];
          if (target.lives <= 0) continue;
          if (target.shield > 0) {
            target.shield = Math.max(0, target.shield - damage);
          } else {
            target.lives = Math.max(0, target.lives - damage);
          }
          break;
        }
        setMessage({ kind: "ok", text: "Resposta Correta!" });
      } else {
        const me = updated[cur.activeIndex];
        me.streak = 0;
        if (value !== null) {
          setMessage({ kind: "bad", text: "Resposta Incorreta!" });
        } else {
          setMessage({ kind: "time", text: "Tempo Esgotado!" });
        }
      }

      gameStore.update({ teams: updated });

      advanceRef.current = window.setTimeout(() => {
        const after = gameStore.get();
        const alive = after.teams.filter((t) => t.lives > 0);
        if (alive.length <= 1 || after.currentRound >= after.rounds) {
          setPhase("finished");
        } else {
          goToNextTurn();
        }
      }, 2200);

      // touch attacker var to silence unused warning in some builds
      void attacker;
    },
    [phase, question.correct, goToNextTurn],
  );

  // Countdown
  useEffect(() => {
    if (phase !== "answering") return;
    if (seconds <= 0) {
      resolveAnswer(null);
      return;
    }
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [seconds, phase, resolveAnswer]);

  // Cleanup on unmount
  useEffect(() => () => clearAdvance(), []);

  const optionState = (value: number) => {
    if (phase === "answering") {
      return selected === value ? "selected" : "normal";
    }
    if (value === question.correct) return "correct";
    if (selected === value) return "incorrect";
    return "disabled";
  };

  const restart = () => {
    const cur = gameStore.get();
    const reset = cur.teams.map((t) => ({
      ...t,
      lives: t.maxLives,
      shield: 0,
      streak: 0,
      score: 0,
    }));
    gameStore.update({ teams: reset, activeIndex: 0, currentRound: 1 });
    setQuestion(generateQuestion(cur.difficulty));
    setSelected(null);
    setMessage(null);
    setSeconds(TURN_SECONDS);
    setPhase("answering");
  };

  const winner = useMemo(() => {
    if (!isMatchOver) return null;
    return [...teams].sort((a, b) => b.lives - a.lives || b.score - a.score)[0];
  }, [isMatchOver, teams]);

  return (
    <ArenaShell>
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
        {/* HUD */}
        <header className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur sm:flex sm:flex-wrap sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-accent font-display text-sm font-black text-primary-foreground shadow-glow-cyan">
              R{currentRound}
            </div>
            <div className="min-w-0">
              <div className="font-display text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Rodada {currentRound} de {rounds} · {difficulty.toUpperCase()}
              </div>
              <div className="truncate font-display text-base font-black uppercase tracking-wide text-foreground sm:text-lg">
                Vez de <span className="text-neon-pink text-glow">{active?.emoji} {active?.name}</span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Timer seconds={seconds} danger={seconds <= 5 && phase === "answering"} />
            <Link
              to="/setup"
              className="rounded-xl border border-border bg-background/40 px-3 py-2 font-display text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground"
            >
              Sair
            </Link>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Question Arena */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 backdrop-blur sm:p-10">
            <div className="absolute inset-0 grid-arena opacity-30" />
            <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-neon-pink opacity-20 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-neon-cyan">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-cyan" /> Pergunta
              </div>
              <h2 className="mt-3 font-display text-3xl font-black leading-tight text-foreground sm:text-4xl">
                Quanto é{" "}
                <span className="bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent text-glow">
                  {question.prompt}
                </span>
                ?
              </h2>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {question.options.map((value, i) => {
                  const label = ["A", "B", "C", "D"][i];
                  const st = optionState(value);
                  const disabled = phase !== "answering";
                  const stateClasses =
                    st === "correct"
                      ? "border-neon-lime bg-neon-lime/15 shadow-[0_0_30px_color-mix(in_oklab,var(--neon-lime)_45%,transparent)]"
                      : st === "incorrect"
                      ? "border-red-500 bg-red-500/15 shadow-[0_0_30px_rgba(239,68,68,0.45)]"
                      : st === "selected"
                      ? "border-neon-pink bg-background/70 shadow-neon"
                      : st === "disabled"
                      ? "border-border bg-background/30 opacity-50"
                      : "border-border bg-background/50 hover:-translate-y-0.5 hover:border-neon-pink hover:bg-background/70";

                  return (
                    <button
                      key={`${currentRound}-${activeIndex}-${i}-${value}`}
                      type="button"
                      onClick={() => resolveAnswer(value)}
                      disabled={disabled}
                      aria-pressed={selected === value}
                      className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border p-4 text-left transition disabled:cursor-not-allowed ${stateClasses}`}
                    >
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-primary font-display text-lg font-black text-primary-foreground shadow-neon transition group-hover:scale-110">
                        {label}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-2xl font-black text-foreground">{value}</div>
                      </div>
                      <div className="shrink-0 text-xl">
                        {st === "correct" && "✅"}
                        {st === "incorrect" && "❌"}
                      </div>
                    </button>
                  );
                })}
              </div>

              {message && (
                <div
                  className={`mt-6 rounded-2xl border p-4 text-center font-display text-lg font-black uppercase tracking-wider ${
                    message.kind === "ok"
                      ? "border-neon-lime bg-neon-lime/10 text-neon-lime"
                      : message.kind === "bad"
                      ? "border-red-500 bg-red-500/10 text-red-400"
                      : "border-neon-cyan bg-neon-cyan/10 text-neon-cyan"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {message.text}
                  {message.kind !== "ok" && (
                    <div className="mt-1 text-xs font-bold tracking-widest text-muted-foreground">
                      Resposta correta: <span className="text-foreground">{question.correct}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Teams panel */}
          <aside className="space-y-3">
            <div className="font-display text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
              Combatentes
            </div>
            {teams
              .map((t, i) => ({ ...t, originalIndex: i }))
              .sort((a, b) => {
                // Primeiro por pontos (maior primeiro)
                if (b.score !== a.score) return b.score - a.score;
                // Depois por vidas (mais vidas primeiro)
                if (b.lives !== a.lives) return b.lives - a.lives;
                // Por último por streak (maior streak primeiro)
                return b.streak - a.streak;
              })
              .map((t, rankIndex) => (
                <TeamCard 
                  key={t.id} 
                  team={t} 
                  rank={rankIndex + 1}
                  active={t.originalIndex === activeIndex && !isMatchOver} 
                />
              ))}
          </aside>
        </div>

        {isMatchOver && winner && (
          <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur">
            <div className="w-full max-w-md rounded-3xl border border-neon-pink bg-card p-8 text-center shadow-neon">
              <div className="font-display text-xs font-bold uppercase tracking-[0.3em] text-neon-cyan">
                Fim da Batalha
              </div>
              <div className="mt-4 text-6xl">{winner.emoji}</div>
              <div className="mt-2 font-display text-3xl font-black uppercase tracking-wide text-foreground">
                {winner.name} venceu!
              </div>
              <div className="mt-1 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                {winner.score} pontos
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={restart}
                  className="rounded-xl bg-gradient-primary px-4 py-3 font-display text-sm font-black uppercase tracking-wider text-primary-foreground shadow-neon"
                >
                  Revanche
                </button>
                <Link
                  to="/"
                  className="rounded-xl border border-border bg-background/40 px-4 py-3 font-display text-sm font-black uppercase tracking-wider text-foreground hover:border-neon-cyan"
                >
                  Menu
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </ArenaShell>
  );
}

function Timer({ seconds, danger }: { seconds: number; danger?: boolean }) {
  return (
    <div
      className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 bg-background/60 font-display text-base font-black transition ${
        danger
          ? "border-red-500 text-red-400 shadow-[0_0_18px_rgba(239,68,68,0.6)] animate-pulse"
          : "border-neon-cyan text-neon-cyan shadow-glow-cyan"
      }`}
    >
      {seconds}
    </div>
  );
}

function TeamCard({ team, active, rank }: { team: Team; active: boolean; rank: number }) {
  const pct = (team.lives / team.maxLives) * 100;
  
  const getRankEmoji = (position: number) => {
    switch (position) {
      case 1: return "🥇";
      case 2: return "🥈";
      case 3: return "🥉";
      default: return `${position}º`;
    }
  };

  const getRankGlow = (position: number) => {
    switch (position) {
      case 1: return "shadow-[0_0_20px_rgba(255,215,0,0.6)]"; // Dourado
      case 2: return "shadow-[0_0_20px_rgba(192,192,192,0.6)]"; // Prateado
      case 3: return "shadow-[0_0_20px_rgba(205,127,50,0.6)]"; // Bronze
      default: return "";
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border bg-card/70 p-4 backdrop-blur transition ${
        active ? "animate-pulse-glow border-[var(--c)]" : "border-border"
      } ${team.lives <= 0 ? "opacity-40 grayscale" : ""} ${getRankGlow(rank)}`}
      style={{ ["--c" as never]: `var(${team.colorVar})` }}
    >
      <div
        className="absolute inset-y-0 left-0 w-1"
        style={{ background: `var(${team.colorVar})`, boxShadow: `0 0 18px var(${team.colorVar})` }}
      />
      
      {/* Ranking badge */}
      <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground shadow-neon">
        {getRankEmoji(rank)}
      </div>

      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <div
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xl"
          style={{
            background: `color-mix(in oklab, var(${team.colorVar}) 25%, transparent)`,
            boxShadow: `inset 0 0 18px color-mix(in oklab, var(${team.colorVar}) 50%, transparent)`,
          }}
        >
          {team.emoji}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-display text-sm font-black uppercase tracking-wide text-foreground">
              {team.name}
            </span>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Pontos {team.score} · 🔥 {team.streak}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-sm">❤️</span>
        <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-background/60">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, var(${team.colorVar}), color-mix(in oklab, var(${team.colorVar}) 60%, white))`,
              boxShadow: `0 0 12px var(${team.colorVar})`,
            }}
          />
        </div>
        <span className="font-display text-xs font-black text-foreground">
          {team.lives}/{team.maxLives}
        </span>
      </div>
      {team.shield > 0 && (
        <div className="mt-2 flex items-center gap-2 text-xs text-neon-cyan">
          🛡️ <span className="font-bold">{team.shield} de escudo</span>
        </div>
      )}
    </div>
  );
}
