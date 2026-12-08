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
- `components/` — componentes de interface (catálogo, carrinho, autenticação)
- `lib/types.ts` — modelos de dados (camisola, filtros, carrinho)
- `lib/catalog.ts` — camada de acesso ao catálogo no Supabase (pesquisa, filtros, detalhes)
- `lib/cart.ts`, `lib/favorites.ts` — carrinho e favoritos do utilizador autenticado
- `lib/supabase/` — clientes Supabase (servidor e browser)
- `lib/data/jerseys.ts` — dados de origem usados por `scripts/seed-catalog.mjs`
- `docs/` — plano da PAP e documentação do projeto

## Versões

Cada versão do plano (`docs/planeamento.md`) tem uma tag Git:

| Tag | Conteúdo |
| --- | --- |
| `v0.1` | Estrutura do site e camada de dados |
| `v0.2` | Design das páginas e logótipo |
| `v0.3` | Pesquisa e planeamento |
| `v0.4` | Catálogo, pesquisa e filtros |
| `v0.5` | Carrinho, registo e login |
| `v0.6` | Testes, correções e versão telemóvel |
| `v0.7` | Identidade visual verde, imagens de banner e versão mobile |
| `v1.0` | Relatório e entrega |

## Identidade visual

Definida em `app/globals.css` (tokens) e aplicada em todos os componentes.

| Token | Cor | Uso |
| --- | --- | --- |
| `--primary` | `#116845` | Barra de marca, botões principais, rodapé |
| `--accent` | `#22A66A` | Destaques, badges, botões de ação |
| `--muted` | `#EAF7F0` | Fundos suaves e imagens de produto |
| `--foreground` | `#1F2937` | Texto |
| `--background` | `#F5F5F5` | Fundo da página |

Tipografia: **Montserrat** (400/500/600/700/800), carregada em `app/layout.tsx`.

Imagens de apoio em `public/`: `hero-stadium.png` (fundo do hero), `hero-jerseys.png`
(camisolas do hero) e `promo-retro.png` (banner da coleção retro).
