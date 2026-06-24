import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function ArenaShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-arena opacity-50" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-neon-purple opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-neon-pink opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-neon-cyan opacity-20 blur-3xl" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary font-display text-lg font-black text-primary-foreground shadow-neon">
            ∑
          </div>
          <div className="min-w-0">
            <div className="font-display text-sm font-black uppercase tracking-[0.2em] text-neon-cyan text-glow sm:text-base">
              Arena
            </div>
            <div className="-mt-1 font-display text-xs font-bold uppercase tracking-[0.3em] text-foreground/70">
              Matemática
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-border bg-card/60 p-1 backdrop-blur md:flex">
          <NavLink to="/">Menu</NavLink>
          <NavLink to="/setup">Equipes</NavLink>
          <NavLink to="/battle">Batalha</NavLink>
          <NavLink to="/credits">Créditos</NavLink>
        </nav>
      </header>

      <main className="relative z-10">{children}</main>
    </div>
  );
}

function NavLink({ to, children }: { to: "/" | "/setup" | "/battle" | "/credits"; children: ReactNode }) {
  return (
    <Link
      to={to}
      activeOptions={{ exact: true }}
      activeProps={{ className: "bg-gradient-primary text-primary-foreground shadow-neon" }}
      inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
      className="rounded-full px-4 py-1.5 font-display text-xs font-bold uppercase tracking-wider transition"
    >
      {children}
    </Link>
  );
}
