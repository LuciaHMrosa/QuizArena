# Execution report

# Relatório de execução — QuizArena

**Revisão:** 26/11/2026 · **Ambiente:** Windows local, Node.js 24.13.0, Chromium/Playwright MCP, Cypress Electron 130. **Build local:** após restauração intencional do BUG-DOC-001. Nenhuma correção de defeito foi aplicada.

## Resultado consolidado

| Frente | Inventário | Executado | Passou | Parcial | Falhou | Bloqueado | Não executado |
|---|---:|---:|---:|---:|---:|---:|
| Casos catalogados para execução manual/estruturada | 63 | 7 casos com resultado registrado; restante sem resultado | 5 | 1 | 1 | 0 | 56 |
| API automatizada | 22 | 22 | 19 | 0 | 3 | 0 | 0 |
| Cypress | 7 | 7 | 5 | 0 | 2 | 0 | 0 |
| Missões exploratórias | 2 | EX-01 parcial; EX-02 não executada integralmente | — | — | — | — | — |

Contagem do catálogo: 19 casos em `[Test scenarios and cases](Test-Scenarios)` + 44 casos complementares em `[Test scenarios and cases](Test-Scenarios)` = 63 IDs de caso. Os 7 casos com resultado registrado incluem evidência de camadas distintas e não significam sete sessões manuais independentes; cada linha da matriz identifica a origem. CT-RANK-001 é parcial: o critério primário passou, mas desempates não foram cobertos. Os 56 restantes estão não executados.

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

## Defeitos confirmados e publicação

Há 4 defeitos abertos e reproduzíveis: BUG-DOC-001 ([Issue #1](https://github.com/LuciaHMrosa/QuizArena/issues/1)), BUG-API-002 ([Issue #2](https://github.com/LuciaHMrosa/QuizArena/issues/2)), BUG-QUESTION-001 ([Issue #3](https://github.com/LuciaHMrosa/QuizArena/issues/3)) e BUG-API-001 ([Issue #4](https://github.com/LuciaHMrosa/QuizArena/issues/4)). Registros locais em `defeitos/` estão vinculados às Issues. Não há defeito corrigido nesta revisão.

## Artefatos relacionados

- [Casos automatizados e resultados por ID](Automation-Results)
- [Aplicação das técnicas](Test-Techniques)
- [Casos manuais complementares](Test-Scenarios)
- [Missões exploratórias](Playwright-Exploration-Report)
- [Relatório final](QA-Final-Report)

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
