# JerseyHub

Loja online de camisolas de futebol de seleções e clubes de todo o mundo.
Prova de Aptidão Profissional 2026/2027 — Gustavo Peres Viana (12.º P, Técnico de Informática e Gestão).

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

## Estrutura

- `app/` — páginas (App Router do Next.js)
- `lib/types.ts` — modelos de dados (camisola, filtros, carrinho)
- `lib/data/` — dados provisórios do catálogo
- `lib/catalog.ts` — camada de acesso aos dados (pesquisa, filtros, detalhes)
- `docs/` — plano da PAP e documentação do projeto
