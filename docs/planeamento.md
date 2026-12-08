# JerseyHub — Pesquisa e planeamento (v0.3)

## Objetivo
Loja online de camisolas de futebol de seleções e clubes de todo o mundo, onde o utilizador
pesquisa por equipa, país, liga ou época, vê os detalhes, escolhe o tamanho e adiciona ao carrinho.

## Público-alvo
Adeptos de futebol, colecionadores de camisolas retro e quem procura presentes.

## Funcionalidades (por prioridade)
1. Catálogo com pesquisa por texto (equipa, país, liga, época)
2. Filtros: tipo (seleção/clube), país, liga, época e ordenação por preço/nome
3. Página de detalhe com escolha de tamanho
4. Carrinho (adicionar, alterar quantidade, remover, total)
5. Registo e login de utilizador
6. Versão adaptada a telemóvel

## Mapa do site
| Rota | Página |
| --- | --- |
| `/` | Página inicial (destaques, ligas) |
| `/catalogo` | Catálogo com pesquisa e filtros |
| `/camisola/[slug]` | Detalhe da camisola |
| `/carrinho` | Carrinho |
| `/entrar`, `/registar` | Login e registo |
| `/conta` | Área do utilizador |

## Tecnologias
- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Supabase (autenticação, base de dados e imagens do catálogo)
- Git/GitHub com uma tag por versão

## Modelo de dados
- **Camisola** (`jerseys`): id, slug, nome, equipa, tipo, país, liga, época, equipamento, preço, tamanhos, imagem, descrição
- **Item do carrinho** (`cart_items`): utilizador, id da camisola, tamanho, quantidade
- **Favorito** (`favorites`): utilizador, id da camisola

O catálogo está na tabela `jerseys` do Supabase e é lido apenas por `lib/catalog.ts`, com a pesquisa
e os filtros a passar pelas funções `search_jerseys` e `catalog_filter_options`. O carrinho e os
favoritos são guardados por utilizador, com RLS ativa em todas as tabelas. `lib/data/jerseys.ts`
mantém-se como origem de dados do script `scripts/seed-catalog.mjs`, que popula a base de dados.

## Versões
| Versão | Conteúdo | Estado |
| --- | --- | --- |
| v0.1 | Estrutura do site e camada de dados | concluída |
| v0.2 | Design das páginas e logótipo | concluída |
| v0.3 | Pesquisa e planeamento (este documento) | concluída |
| v0.4 | Catálogo, pesquisa e filtros | concluída |
| v0.5 | Carrinho, registo e login | concluída |
| v0.6 | Testes, correções e versão telemóvel (inclui a migração do catálogo, carrinho e favoritos para o Supabase) | concluída |
| v1.0 | Relatório e entrega | por fazer |

## Próximos passos (fora do protótipo)
Revisão da arquitetura e da interface, medição das integrações e análise de erros no front-end e
back-end.
