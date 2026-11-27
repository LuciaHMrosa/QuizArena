# Cypress test report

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



The current complete run is recorded in [Execution report](Execution-Report).

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
