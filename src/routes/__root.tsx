import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-black text-neon-pink text-glow">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-foreground">Arena não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Essa rota não existe nessa dimensão matemática.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-neon transition-transform hover:scale-105"
          >
            Voltar ao Menu
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-bold text-foreground">Algo travou na arena</h1>
        <p className="mt-2 text-sm text-muted-foreground">Tente novamente ou volte ao menu.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-neon"
          >
            Tentar de novo
          </button>
          <a href="/" className="rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-foreground">
            Menu
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Arena Matemática — Quiz & Batalha em Equipes" },
      { name: "description", content: "Quiz matemático competitivo em equipes com vidas, escudos e poderes especiais." },
      { property: "og:title", content: "Arena Matemática — Quiz & Batalha em Equipes" },
      { property: "og:description", content: "Quiz matemático competitivo em equipes com vidas, escudos e poderes especiais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Arena Matemática — Quiz & Batalha em Equipes" },
      { name: "twitter:description", content: "Quiz matemático competitivo em equipes com vidas, escudos e poderes especiais." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0f641050-83fc-408c-9228-6e221a9db561/id-preview-a9f31204--60e57ae6-a6a1-4956-98a0-216a48e1201f.lovable.app-1782257521174.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0f641050-83fc-408c-9228-6e221a9db561/id-preview-a9f31204--60e57ae6-a6a1-4956-98a0-216a48e1201f.lovable.app-1782257521174.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@400;500;600;700&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
