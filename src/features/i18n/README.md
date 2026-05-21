# i18n — Tolgee

Setup de internacionalização com **Tolgee** + auto-tradução PT/EN/ES.

## Como adicionar texto novo

No JSX:

```tsx
import { T, useTranslate } from '@tolgee/react';

// Texto visível: use <T>
<h1><T keyName="home.hero.title">Bem-vindo</T></h1>

// Atributos (alt, aria-label, placeholder, title): use t()
const { t } = useTranslate();
<img alt={t('hero.image.alt', 'Carrinho premium')} />
```

Regras simples:
- O **texto dentro de `<T>` é o PT padrão** (fallback se a tradução falhar).
- A `keyName` é o identificador no Tolgee. Use `area.componente.elemento`.
- Para `alt`, `aria-label`, `title`, etc → `t('chave', 'texto PT padrão')`.

## Workflow de tradução

```bash
# 1. Você escreveu um <T> novo no JSX.
# 2. Empurra as chaves novas pro Tolgee Cloud:
npm run i18n:push

# 3. No painel Tolgee (app.tolgee.io), clique em "Auto-translate"
#    para preencher EN e ES via DeepL/Google automaticamente.
#    (Ou ative auto-translate-on-save no projeto.)

# 4. Puxa os JSONs atualizados pro repo:
npm run i18n:pull

# Atalho que faz tudo de uma vez:
npm run i18n:sync
```

Os JSONs ficam em `src/features/i18n/locales/{pt,en,es}.json` e são
importados estaticamente — zero requisições em produção.

## Setup inicial do Tolgee Cloud (uma vez)

1. Criar conta em https://app.tolgee.io (free tier: 1000 keys).
2. Criar projeto com idiomas: **pt** (base), **en**, **es**.
3. Em **Project Settings → Machine Translation**, conectar DeepL ou Google
   e ativar **"Auto-translate on key created"**.
4. Gerar **API Key** (Project Settings → API keys → escopos: `keys.view`,
   `keys.edit`, `translations.view`, `translations.edit`).
5. Pegar o **Project ID** (visível na URL do projeto).
6. Atualizar `.tolgeerc.json` com o `projectId` real.
7. Criar `.env.local`:

   ```
   VITE_TOLGEE_API_URL=https://app.tolgee.io
   VITE_TOLGEE_API_KEY=tgpak_xxx...
   ```

   (a API key só é usada em `dev` para o **in-context editor**: segura
   Alt e clique no texto direto na página para editar/criar tradução).

8. Para o CLI usar a key também, exporte no shell:

   ```bash
   export TOLGEE_API_KEY=tgpak_xxx...
   ```

   Ou rode `npx tolgee login` (recomendado).

## In-context editor

Em `npm run dev`, com a `VITE_TOLGEE_API_KEY` configurada, segure **Alt**
e clique em qualquer texto traduzido — abre um popup pra editar direto
sem sair do site. Salvar replica a alteração no Tolgee Cloud.

## Adicionar mais idiomas

1. Adicionar o código em `SUPPORTED_LOCALES` em `src/features/i18n/index.ts`.
2. Adicionar a label em `LOCALE_LABELS` e a flag em `LanguageSwitcher.tsx`.
3. Criar `src/features/i18n/locales/<lng>.json` com `{}`.
4. Adicionar o idioma no projeto Tolgee Cloud.
5. Atualizar o enum `VITE_DEFAULT_LOCALE` em `src/config/env.ts` (opcional).
6. `npm run i18n:pull` puxa as traduções auto-geradas.
