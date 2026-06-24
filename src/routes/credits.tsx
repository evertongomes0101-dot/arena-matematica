import { createFileRoute, Link } from "@tanstack/react-router";
import { ArenaShell } from "@/components/ArenaShell";

export const Route = createFileRoute("/credits")({
  head: () => ({
    meta: [
      { title: "Créditos — Arena Matemática" },
      { name: "description", content: "Conheça a equipe responsável pelo desenvolvimento da Arena Matemática." },
      { property: "og:title", content: "Créditos · Arena Matemática" },
      { property: "og:description", content: "Equipe de desenvolvimento da Arena Matemática." },
    ],
  }),
  component: CreditsPage,
});

function CreditsPage() {
  return (
    <ArenaShell>
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-12">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-neon-cyan mb-6">
            <span className="h-2 w-2 animate-pulse rounded-full bg-neon-cyan shadow-glow-cyan" />
            Equipe de Desenvolvimento
          </div>

          <h1 className="font-display text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            <span className="block text-foreground">CRÉDITOS</span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
            Este jogo foi desenvolvido por <span className="text-neon-pink font-bold">Everton</span>, responsável pela idealização, coordenação e desenvolvimento principal do projeto.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Desenvolvedor Principal */}
          <div className="lg:col-span-3 flex justify-center">
            <TeamMemberCard 
              name="Everton"
              role="Desenvolvedor Principal"
              description="Idealização, coordenação e desenvolvimento"
              highlight={true}
            />
          </div>

          {/* Colaboradores */}
          <TeamMemberCard 
            name="Yan"
            role="Colaborador"
            description="Ideias e sugestões durante o desenvolvimento"
          />
          
          <TeamMemberCard 
            name="Lucas"
            role="Colaborador"
            description="Contribuições e apoio no projeto"
          />

          <TeamMemberCard 
            name="Arthur"
            role="Contribuidor"
            description="Auxílio em diferentes etapas"
          />

          <TeamMemberCard 
            name="Eduardo"
            role="Contribuidor"
            description="Participação no desenvolvimento"
          />
        </div>

        <div className="mt-16 text-center">
          <div className="rounded-3xl border border-border bg-card/60 p-8 backdrop-blur">
            <h2 className="font-display text-2xl font-black uppercase tracking-wide text-foreground mb-4">
              Equipe Responsável
            </h2>
            
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {["Everton", "Yan", "Arthur", "Lucas", "Eduardo"].map((name) => (
                <div 
                  key={name}
                  className="rounded-xl border border-border bg-background/40 px-4 py-2 font-display text-sm font-bold uppercase tracking-wider text-foreground"
                >
                  • {name}
                </div>
              ))}
            </div>

            <div className="text-sm text-muted-foreground">
              © 2026 — Todos os direitos reservados.
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-primary px-6 py-3 font-display text-sm font-black uppercase tracking-widest text-primary-foreground shadow-neon transition-transform hover:scale-105"
          >
            ← Voltar ao Menu
          </Link>
        </div>
      </section>
    </ArenaShell>
  );
}

function TeamMemberCard({ 
  name, 
  role, 
  description, 
  highlight = false 
}: { 
  name: string; 
  role: string; 
  description: string; 
  highlight?: boolean;
}) {
  return (
    <div 
      className={`group relative overflow-hidden rounded-2xl border p-6 backdrop-blur transition hover:scale-105 ${
        highlight 
          ? "border-neon-pink bg-gradient-to-br from-neon-pink/10 to-neon-purple/10 shadow-[0_0_30px_rgba(236,72,153,0.3)]" 
          : "border-border bg-card/60 hover:border-neon-cyan"
      }`}
    >
      {highlight && (
        <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground shadow-neon">
          ⭐
        </div>
      )}
      
      <div className="text-center">
        <div 
          className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-2xl ${
            highlight 
              ? "bg-gradient-primary text-primary-foreground shadow-neon" 
              : "bg-gradient-accent text-foreground"
          }`}
        >
          👨‍💻
        </div>
        
        <h3 className={`font-display text-xl font-black uppercase tracking-wide ${
          highlight ? "text-neon-pink" : "text-foreground"
        }`}>
          {name}
        </h3>
        
        <div className={`mt-1 text-sm font-bold uppercase tracking-widest ${
          highlight ? "text-neon-cyan" : "text-muted-foreground"
        }`}>
          {role}
        </div>
        
        <p className="mt-3 text-sm text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}