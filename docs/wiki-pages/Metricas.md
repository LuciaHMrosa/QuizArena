# 📈 Métricas — QuizArena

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
