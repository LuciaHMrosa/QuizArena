# Automation strategy

# Seleção de cenários para automação

| Caso automatizado | Risco coberto | Camada | Motivo |
|---|---|---|---|
| CT-AUTH-002/004 | Unicidade do usuário e estado da sessão | API | Resultado determinístico e regra de segurança central |
| CT-QUIZ-002/005/006 | Proteção, validação de pergunta e estado de publicação | API | Negativos de alto risco no backend |
| CT-PLAY-001/003 | Cálculo e tentativa única | API | Integridade do resultado e prevenção de duplicidade |
| CT-PLAY-005 | Ocultar gabarito | API | Evita exposição direta de resposta correta |
| CT-WEB-AUTH-001 | Cadastro pela interface | Cypress | Valida formulário e confirmação visual |
| CT-WEB-PLAY-001 | Participação, resultado e pontuação | Cypress | Fluxo ponta a ponta crítico |
| CT-WEB-DOC-001 | Swagger renderizado | Cypress | Acesso do consumidor ao contrato |
| CT-WEB-RWD-001 | Layout mobile e navegação | Cypress | Regressão visual básica de viewport estreito |

## Limites da seleção

Esta é a seleção implementada na suíte inicial. Não é prova de cobertura completa; os demais casos manuais permanecem rastreados em `[Test scenarios and cases](Test-Scenarios)`.



## Tool roles

- **Node test runner + fetch:** deterministic API contract, integration, validation, state and authorization checks.
- **Cypress:** repeatable browser-level flows and basic responsive regression.
- **Playwright MCP:** human-guided exploration of the running application, navigation, visual state, browser console and unexpected behavior. Exploration is documented separately and is not treated as automated pass/fail coverage.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
