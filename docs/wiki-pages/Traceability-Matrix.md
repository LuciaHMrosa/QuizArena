# Traceability matrix

# Matriz de rastreabilidade

| Requisito/regra | Cenário | Casos | Automação prevista |
|---|---|---|---|
| RF01, RN01–RN02 | CTN-AUTH — cadastro/login/logout | CT-AUTH-001 a 004 | API + Cypress |
| RF02, RN03–RN04 | CTN-QUIZ — ciclo de vida e propriedade | CT-QUIZ-001 a 004 | API + Cypress |
| RF03, RN05 | CTN-QUESTION — validação, gabarito e remoção | CT-QUIZ-005, CT-QUIZ-007/008, CT-QUESTION-006 | API + Cypress; BUG-QUESTION-001 |
| RF04, RN06 | CTN-PUBLISH — publicar/encerrar | CT-QUIZ-006, CT-QUIZ-007 | API + Cypress |
| RF05, RN07 | CTN-DISCOVER — listagem/detalhe | CT-PLAY-005 | Cypress |
| RF06, RN07–RN09 | CTN-PLAY — elegibilidade e respostas | CT-PLAY-001 a 004 | API + Cypress |
| RF07, RN10 | CTN-RESULT — resultado individual | CT-PLAY-001 | API + Cypress |
| RF08, RN10 | CTN-RANK — ordenação | CT-RANK-001 | API + Cypress |
| RF09 | CTN-DOC — contrato Swagger | CT-DOC-001/002/003 | API + Cypress; BUG-DOC-001 |
| RF01, contrato OpenAPI | CTN-AUTH-INPUT-TYPE — tipo do campo name | CT-API-AUTH-002 | API; BUG-API-001 |
| RF03, contrato OpenAPI | CTN-QUESTION-INPUT-TYPE — tipo das alternativas | CT-API-QUESTION-001 | API; BUG-API-002 |
| RF02/RF03/RF04 | CTN-INT — integração e leitura entre requests | CT-API-INT-001 | API |

## Defeitos e execuções

Defeitos confirmados na revisão local: BUG-DOC-001, BUG-QUESTION-001, BUG-API-001 e BUG-API-002. Registros estão em `docs/defeitos/`; Issues remotas não foram criadas, aguardam autorização de publicação.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
