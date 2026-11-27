# Quality metrics

# Métricas de teste

As métricas só são preenchidas após execução. As fórmulas abaixo definem como relatar sem gerar números presumidos.

| Métrica | Fórmula |
|---|---|
| Casos executados | Aprovados + Reprovados |
| Taxa de execução | Executados / Casos planejados × 100 |
| Taxa de aprovação | Aprovados / Executados × 100 |
| Taxa de reprovação | Reprovados / Executados × 100 |
| Bloqueio | Bloqueados / Casos planejados × 100 |
| Defeitos confirmados | Contagem de Issues abertas após reprodução |
| Cobertura de requisitos | RF/RN com caso executado / RF/RN planejados × 100 |

Casos bloqueados e não executados não entram no denominador da taxa de aprovação. Sempre registrar o denominador e o período junto ao percentual.



## Current execution snapshot

# Relatório de execução — QuizArena

**Revisão:** 26/11/2026 · **Ambiente:** Windows local, Node.js 24.13.0, Chromium/Playwright MCP, Cypress Electron 130. **Build local:** após restauração intencional do BUG-DOC-001. Nenhuma correção de defeito foi aplicada.

## Resultado consolidado

| Frente | Inventário | Executado | Passou | Parcial | Falhou | Bloqueado | Não executado |
|---|---:|---:|---:|---:|---:|---:|
| Casos catalogados para execução manual/estruturada | 63 | 7 casos com resultado registrado; restante sem resultado | 5 | 1 | 1 | 0 | 56 |
| API automatizada | 22 | 22 | 19 | 0 | 3 | 0 | 0 |
| Cypress | 7 | 7 | 5 | 0 | 2 | 0 | 0 |
| Missões exploratórias | 2 | EX-01 parcial; EX-02 não executada integralmente | — | — | — | — | — |

Contagem do catálogo: 19 casos em `03-cenarios-e-casos.md` + 44 casos complementares em `qa/02-casos-manuais-complementares.md` = 63 IDs de caso. Os 7 casos com resultado registrado incluem evidência de camadas distintas e não significam sete sessões manuais independentes; cada linha da matriz identifica a origem. CT-RANK-001 é parcial: o critério primário passou, mas desempates não foram cobertos. Os 56 restantes estão não executados.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
