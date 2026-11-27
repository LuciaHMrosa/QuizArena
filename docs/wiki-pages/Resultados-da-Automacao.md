# 📊 Resultados da Automação — QuizArena

**Revisão:** 26/11/2026 · **Ambiente:** Windows local, Node.js 24.13.0, Chromium/Playwright MCP, Cypress Electron 130. **Build local:** após restauração intencional do BUG-DOC-001. Nenhuma correção de defeito foi aplicada.

## 📊 Resultado consolidado

| Frente | Inventário | Executado | Passou | Parcial | Falhou | Bloqueado | Não executado |
|---|---:|---:|---:|---:|---:|---:|
| Casos catalogados para execução manual/estruturada | 63 | 7 casos com resultado registrado; restante sem resultado | 5 | 1 | 1 | 0 | 56 |
| API automatizada | 22 | 22 | 19 | 0 | 3 | 0 | 0 |
| Cypress | 7 | 7 | 5 | 0 | 2 | 0 | 0 |
| Missões exploratórias | 2 | EX-01 parcial; EX-02 não executada integralmente | — | — | — | — | — |

Contagem do catálogo: 19 casos em `Casos-de-Teste` + 44 casos complementares em `Casos-de-Teste` = 63 IDs de caso. Os 7 casos com resultado registrado incluem evidência de camadas distintas e não significam sete sessões manuais independentes; cada linha da matriz identifica a origem. CT-RANK-001 é parcial: o critério primário passou, mas desempates não foram cobertos. Os 56 restantes estão não executados.

## API — execução real

`npm run test:api` — 22 testes: **19 passaram, 3 falharam**, sem bloqueados/ignorados. Os 3 resultados reprovados são defeitos confirmados, preservados intencionalmente:

- `CT-API-AUTH-002`: `name: 42` recebeu 201, esperado 400 — [BUG-API-001](BUG-API-001).
- `CT-API-QUESTION-001`: `options: [1,2]` recebeu 201, esperado 400 — [BUG-API-002](BUG-API-002).
- `CT-API-QUESTION-002`: DELETE de pergunta em draft recebeu 404, esperado 204 — [BUG-QUESTION-001](BUG-QUESTION-001).

O caso novo `CT-API-INT-001` verifica criação de quiz, pergunta, publicação e leitura em requests separados no mesmo processo. Isso demonstra persistência durante a execução; não avalia persistência durável após reinício, que não é oferecida pelo store em memória.

## Cypress — execução real

`CYPRESS_BASE_URL=http://localhost:3003 npm run test:e2e` — execução completa após a preparação da publicação, Electron 130 headless: **7 testes, 5 passaram, 2 falharam**, sem bloqueados. `CT-WEB-DOC-001` falha porque `.swagger-ui` não renderiza (BUG-DOC-001); `CT-WEB-QUESTION-001` falha pela ausência do controle de remoção (BUG-QUESTION-001). Cadastro, participação, responsividade da home em 390×844, autoria/publicação e feedback de login inválido passaram. Capturas automatizadas Cypress são descartáveis/ignoradas pelo Git.

Uma tentativa anterior nesta sessão encerrou após o quinto caso sem resumo final do runner; ela não foi contabilizada. A execução completa acima substitui essa tentativa e confirma os mesmos 5/2.

## Exploração Playwright MCP

EX-01 foi parcial em `http://localhost:3001`: cadastro, criação de draft/pergunta, inspeção do editor, tentativa DELETE e inspeção do Swagger/console. Confirmou os dois defeitos de UI/API citados e as evidências estão em `evidencias/`. Fluxos de participação/resultado/ranking tiveram observação prévia documentada, não foram repetidos nesta missão. EX-02 (compatibilidade ampla por desktop/tablet/mobile) permanece não executada integralmente; a única execução Cypress RWD foi viewport 390×844 na home.

## 🐞 Defeitos confirmados e publicação

Há 4 defeitos abertos e reproduzíveis: BUG-DOC-001 ([Issue #1](https://github.com/LuciaHMrosa/QuizArena/issues/1)), BUG-API-002 ([Issue #2](https://github.com/LuciaHMrosa/QuizArena/issues/2)), BUG-QUESTION-001 ([Issue #3](https://github.com/LuciaHMrosa/QuizArena/issues/3)) e BUG-API-001 ([Issue #4](https://github.com/LuciaHMrosa/QuizArena/issues/4)). Registros locais em `defeitos/` estão vinculados às Issues. Não há defeito corrigido nesta revisão.

## Artefatos relacionados

- [Casos automatizados e resultados por ID](Resultados-da-Automacao)
- [Aplicação das técnicas](Tecnicas-de-Teste)
- [Casos manuais complementares](Casos-de-Teste)
- [Missões exploratórias](Relatorio-de-Exploracao-Playwright)
- [Relatório final](Relatorio-Final-de-QA)

Registra a última execução contra a revisão local após restaurar BUG-DOC-001. Os IDs abaixo apontam para código em `tests/api/` e `tests/web/`; não some resultados entre camadas como se fossem casos funcionais únicos.

## API — 22 testes

| ID | Cenário/expectativa | Dados e execução | Obtido / status |
|---|---|---|---|
| CT-AUTH-004 | Login cria sessão; logout invalida sessão | Conta demo, GET me antes/depois | Passou |
| CT-AUTH-002 | E-mail duplicado ignora caixa | `ANA@QUIZARENA.TEST` | Passou: 409 |
| CT-QUIZ-002 | Criar sem sessão é proibido | POST quizzes sem cookie | Passou: 401 |
| CT-QUIZ-005 | Pergunta exige opções/correta válidas | Uma única alternativa | Passou: 400 |
| CT-QUIZ-008 | Dono edita pergunta em draft | PATCH prompt/options/correta | Passou: 200 |
| CT-QUIZ-006 | Draft vazio não publica | POST publish sem pergunta | Passou: 422 |
| CT-PLAY-001/003 | Pontuação correta e tentativa única | `[1,1]`, depois `[0,0]` | Passou: 2/2/100%, duplicata 409 |
| CT-PLAY-005 | Gabarito não aparece em detalhe público | GET quiz publicado | Passou: correctOption ausente |
| CT-DOC-001-API | Contrato YAML e health endpoint respondem | GET `/health`, `/api-docs/openapi.yaml` | Passou: 200; não valida Swagger UI |
| CT-RANK-001 | Ranking por percentual decrescente | Duas participações 100% e 0% | Passou; desempate ainda não coberto |
| CT-API-AUTH-001 | Email inválido e senha curta rejeitados | `sem-arroba`, `Senha12` | Passou: ambos 400 |
| CT-API-AUTH-002 | Nome numérico deve ser rejeitado | JSON `name: 42` | **Falhou:** 201 em vez de 400; BUG-API-001 |
| CT-API-QUIZ-001 | Título 2/3/80/81 | quatro comprimentos | Passou: 400/201/201/400 |
| CT-API-QUIZ-002 | Apenas proprietário altera draft | PATCH por B, depois por A | Passou: 403; A edita |
| CT-API-QUIZ-003 | Published é imutável | PATCH após publicação | Passou: 409 |
| CT-API-QUIZ-004 | Exclui draft, preserva published | DELETE nos dois estados | Passou: 204/409 |
| CT-API-QUESTION-001 | Alternativas numéricas devem ser rejeitadas pelo contrato | `options: [1,2]` | **Falhou:** 201 em vez de 400; BUG-API-002 |
| CT-API-QUESTION-002 | Remoção de pergunta em draft | DELETE questionId | **Falhou:** 404 em vez de 204; BUG-QUESTION-001 |
| CT-API-QUIZ-005 | Fechamento respeita autoria/transição | B tenta fechar; A fecha e repete | Passou: 403/200/409 |
| CT-API-PLAY-001 | Dono bloqueado e índice inválido rejeitado | Dono; participante com `[2]` e `[0]` | Passou: 403/400/201 |
| CT-API-RESULT-001 | Resultado de terceiro não vaza | A participa; B consulta | Passou: 404 |
| CT-API-INT-001 | Quiz/pergunta/publicação visíveis entre requests | Cria, publica e consulta em requests separados no mesmo processo | Passou: estado `published` e pergunta preservados |

**Execução:** `npm run test:api`, 26/11/2026. 22 testes, 19 passaram, 3 falharam, 0 bloqueados, 0 ignorados.

## Cypress — 7 testes

| ID | Fluxo | Resultado |
|---|---|---|
| CT-WEB-AUTH-001 | Cadastro e sessão | Passou |
| CT-WEB-PLAY-001 | Participação demo e pontuação | Passou |
| CT-WEB-DOC-001 | Swagger deve renderizar `.swagger-ui` | **Falhou:** elemento ausente; BUG-DOC-001 |
| CT-WEB-RWD-001 | Navegação em viewport 390×844, sem overflow | Passou |
| CT-WEB-QUIZ-001 | Cria quiz, pergunta e publica | Passou |
| CT-WEB-QUESTION-001 | Editor deve permitir remover pergunta | **Falhou:** controle ausente; BUG-QUESTION-001 |
| CT-WEB-AUTH-002 | Login inválido apresenta feedback sem sessão | Passou |

**Execução:** `CYPRESS_BASE_URL=http://localhost:3001 npm run test:e2e`, 26/11/2026. Electron 130 headless: 7 testes, 5 passaram, 2 falharam, 0 bloqueados. Capturas automáticas estão em `cypress/screenshots/` (ignoradas pelo Git); evidências duráveis dos defeitos estão em `docs/evidencias/`.
