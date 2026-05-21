# Stroller Now

Site de aluguel de carrinhos de bebê em Orlando, focado em turistas brasileiros.

## Stack

- Vite + React 18 + TypeScript (strict)
- Tailwind CSS (mobile-first)
- React Router v6
- TanStack Query + Axios
- react-i18next (pt, en)
- Zod, React Hook Form
- ESLint + Prettier + Husky + lint-staged
- Vitest + Testing Library

## Scripts

```bash
npm install
npm run dev        # http://localhost:5173
npm run build
npm run preview
npm run lint
npm run typecheck
npm test
```

## Estrutura

```
src/
  app/            # bootstrap (App, router, providers)
  pages/          # páginas por rota
  features/       # domínios (rental, catalog, i18n)
  components/
    layout/       # Header, Footer, MainLayout, Container
    ui/           # primitives reutilizáveis
  lib/
    http.ts       # axios
    booqable/     # integração Booqable
  config/         # env (Zod), routes
  hooks/          # hooks globais
  styles/         # globals.css (Tailwind)
  utils/          # helpers puros
  types/          # tipos globais
  test/           # setup vitest
public/
  locales/{pt,en}/common.json
```

## Variáveis de ambiente

Copie `.env.example` para `.env` e preencha. Validação em `src/config/env.ts`.

## Integrações previstas

- **Booqable** — catálogo, disponibilidade e reservas (`src/lib/booqable/`)
- Analytics e pagamento serão adicionados em fases seguintes.
