# Análise da referência ArenaCup

**Data da consulta:** 26/11/2026 · **Fonte:** [PPP-Mentoria-ArenaCup](https://github.com/LuciaHMrosa/PPP-Mentoria-ArenaCup/)

## Resultado da análise

| Aspecto | Evidência observada | Aplicação no QuizArena |
|---|---|---|
| Estrutura observada no tree completo da branch `main` | `.gitignore`, `README.md`, `app.js`, `data/store.js`, `middleware/auth.js`, `services/tournamentService.js`, `playwright.config.js`, `public/css/style.css`, `views/` (auth, dashboard, partials, teams, tournaments, etc.), `tests/autenticacao-login/` e `tests/torneios/` com `data/`, `pages/` e specs | Express/EJS, store em memória, serviço de domínio, middleware e testes por funcionalidade |
| Tecnologias | Node.js, Express, JavaScript, EJS, HTML, CSS, Bootstrap 5, express-session, Playwright | Node.js, Express, EJS, sessões, HTML/CSS; Cypress nos fluxos web conforme o requisito desta entrega e Playwright MCP na exploração manual |
| Escopo | MVP web de torneios, usuários/organizadores/participantes, equipes e classificação | MVP focado em usuários, quizzes, perguntas, participações, resultados e ranking |
| Persistência | Estruturas JavaScript em memória; dados somem quando o servidor reinicia | Mesma decisão, com seed demonstrativo explícito |
| Automação descrita | Playwright em `tests/autenticacao-login` e `tests/torneio`, cada uma com `data`, `page` e specs | Separação por domínio e dados/helpers reutilizáveis; API em Node test runner e interface em Cypress para atender o enunciado |
| Processo de QA | README cita artefatos baseados na ISO/IEC/IEEE 29119-3: política, estratégia, plano, requisitos, cenários, casos, matriz, execução, métricas e relatório final. Issues QA-001 a QA-013 acompanham política, estratégia, plano, requisitos, cenários, casos, matriz, execução, relatório, métricas, relatório final, seleção de automação e implementação | Documentação de escopo controlado, requisitos, regras, plano, cenários/casos, rastreabilidade, evidências e relatório de execução sem simular resultados |
| Defeitos | Issues usam `BUG-DOM-###`, título descritivo e seções: descrição, tabela de informações, pré-condições, passos numerados, esperado, atual, dados, evidências, ambiente, rastreabilidade e observação | Mesmo formato em `docs/templates/issue-defeito.md`; só abrir Issue após reproduzir defeito real |

## Limitações de acesso

- O README, o tree recursivo completo da branch `main` e os arquivos de implementação listados foram consultados. A análise de árvore cobre os 40 caminhos do repositório; não foi feita leitura linha a linha de todos os templates e dos dois arquivos spec extensos. Os commits não foram inspecionados.
- A API do GitHub retornou 56 itens na coleção de Issues (100 por página): 55 Issues e o PR #1 incluso pela semântica de Issues. As Issues incluem 39 BUGs numerados para autenticação/equipes/torneios/partidas, tarefas QA-001 a QA-013 e DEV-001/002. O modelo de Issue foi conferido em exemplos de BUGs; a coleção completa foi inventariada por número e título.
- O endpoint de conteúdo de `PPP-Mentoria-ArenaCup.wiki` retornou **404 Not Found**; não foi possível confirmar ou ler páginas do Wiki. Assim, o inventário de páginas, padrão exato dos casos no Wiki e conteúdos Wiki não puderam ser analisados. Não atribuo ao Wiki conteúdo inferido pelo README ou pelas Issues.
- A abertura das páginas do GitHub pelo buscador web também não ficou disponível nesta sessão. Os achados acima se limitam às respostas do conector GitHub; o inventário integral permanece pendente.

## Metodologia observada e adaptação

O ArenaCup integra requisitos e regras a artefatos de teste, prioriza execução manual e automatiza fluxos selecionados, registra métricas e mantém rastreabilidade até defeitos. As Issues usam prefixos `BUG-AUTH-###`, `BUG-TEAM-###`, `BUG-TOUR-###` e `BUG-PAR-###`; o caso de Issue usa passos reproduzíveis e dados concretos, além de distinguir esperado do atual. O QuizArena segue esses princípios. Como o Wiki respondeu 404, o formato de casos adotado é uma adaptação explícita, não uma reprodução literal.
