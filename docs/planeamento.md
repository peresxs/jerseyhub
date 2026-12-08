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
- Supabase (autenticação; base de dados numa fase posterior)
- Git/GitHub com uma tag por versão

## Modelo de dados provisório
- **Camisola**: id, slug, nome, equipa, tipo, país, liga, época, equipamento, preço, tamanhos, imagem, descrição
- **Item do carrinho**: id da camisola, tamanho, quantidade

O catálogo está em `lib/data/jerseys.ts`, acedido apenas por `lib/catalog.ts`, para facilitar a
migração futura para tabelas no Supabase.

## Versões
| Versão | Conteúdo |
| --- | --- |
| v0.1 | Estrutura do site e camada de dados |
| v0.2 | Design das páginas e logótipo |
| v0.3 | Pesquisa e planeamento (este documento) |
| v0.4 | Catálogo, pesquisa e filtros |
| v0.5 | Carrinho, registo e login |
| v0.6 | Testes, correções e versão telemóvel |
| v1.0 | Relatório e entrega |

## Próximos passos (fora do protótipo)
Diagrama de dados, esquema no Supabase, revisão da arquitetura e da interface, medição das
integrações e análise de erros no front-end e back-end.
