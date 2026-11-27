# Ranking cases

### CT-RANK-001 — Ordenação por percentual e desempates (P)
- **Objetivo:** validar critérios do ranking.
- **Rastreabilidade:** RF08, RN10.
- **Pré-condições:** ao menos três participações com percentuais iguais e distintos.
- **Dados:** resultados 100%, 50% cedo, 50% tarde.
- **Passos:** 1. Consultar `GET /api/ranking`. 2. Comparar ordem, horário e nome.
- **Esperado:** percentual decrescente; no empate, horário crescente e depois nome crescente.
- **Obtido/status/evidência:** API ordenou participações do fixture por 100% antes de 0%; regra horária/nome não foi coberta nesta execução / Aprovado parcial para ordem primária; pendente desempate / `npm run test:api`.

### CT-RANK-002 — Empate por horário e nome (M · COMB)
- **Objetivo/rastreabilidade:** testar critérios secundários do ranking; RF08/RN10.
- **Pré-condição/dados:** duas participações com mesmo percentual e timestamps iguais; nomes `Ana` e `Bia`.
- **Passos:** criar participações com fixture controlada; GET `/api/ranking`; repetir consulta.
- **Esperado:** horário crescente; em empate de horário, nome crescente; ordem estável entre chamadas.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-RANK-003 — Ranking vazio e múltiplos quizzes (M · EP/INT)
- **Objetivo/rastreabilidade:** validar estado vazio e agregação global; RF08.
- **Pré-condição/dados:** ambiente sem attempts; depois uma tentativa em dois quizzes distintos.
- **Passos:** abrir UI ranking vazio; criar tentativas; recarregar `/api/ranking` e tela.
- **Esperado:** vazio comunica ausência de participação; ranking agregado sem misturar score/total de quizzes diferentes.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
