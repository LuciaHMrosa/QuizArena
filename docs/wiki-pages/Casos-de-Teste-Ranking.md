# 🏅 Casos de Teste — Classificação e Ranking

## 🏆 QuizArena — Sistema Web de Quizzes

### 📌 Informações do documento

| Informação | Detalhe |
|---|---|
| **Projeto** | QuizArena |
| **Documento** | Casos de Teste |
| **Base** | Estrutura adaptada do Wiki ArenaCup |
| **Casos nesta página** | 3 |

---

## 📊 Legenda de Status

| Status | Significado |
|---|---|
| ⚪ **Não Executado** | Ainda não executado |
| 🔵 **Em Execução** | Em execução |
| 🟢 **Aprovado** | Resultado observado conforme esperado |
| 🔴 **Reprovado** | Resultado observado diverge do esperado |
| 🟡 **Bloqueado** | Impedimento não permite concluir |
| 🟠 **Parcial** | Parte do critério verificada |
| ⚫ **Status formal não indicado** | O registro não classifica formalmente o resultado |

---

## CT-RANK-001 — Ordenação por percentual e desempates

| Campo | Descrição |
|---|---|
| **ID** | CT-RANK-001 |
| **Título** | Ordenação por percentual e desempates |
| **Objetivo** | validar critérios do ranking. |
| **Tipo** | Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF08, RN10. |
| **Status** | 🟠 Parcial |
| **Pré-Condições** | ao menos três participações com percentuais iguais e distintos. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | resultados 100%, 50% cedo, 50% tarde. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Consultar `GET /api/ranking` | — | — |
| 2 | Comparar ordem, horário e nome | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

percentual decrescente; no empate, horário crescente e depois nome crescente.

### 📋 Resultado Obtido

API ordenou participações do fixture por 100% antes de 0%; regra horária/nome não foi coberta nesta execução / Aprovado parcial para ordem primária; pendente desempate / `npm run test:api`.

---

## CT-RANK-002 — Empate por horário e nome

| Campo | Descrição |
|---|---|
| **ID** | CT-RANK-002 |
| **Título** | Empate por horário e nome |
| **Objetivo** | testar critérios secundários do ranking; RF08/RN10. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · COMB |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | duas participações com mesmo percentual e timestamps iguais; nomes `Ana` e `Bia`. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | duas participações com mesmo percentual e timestamps iguais; nomes `Ana` e `Bia`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

horário crescente; em empate de horário, nome crescente; ordem estável entre chamadas.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-RANK-003 — Ranking vazio e múltiplos quizzes

| Campo | Descrição |
|---|---|
| **ID** | CT-RANK-003 |
| **Título** | Ranking vazio e múltiplos quizzes |
| **Objetivo** | validar estado vazio e agregação global; RF08. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP/INT |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | ambiente sem attempts; depois uma tentativa em dois quizzes distintos. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | ambiente sem attempts; depois uma tentativa em dois quizzes distintos. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

vazio comunica ausência de participação; ranking agregado sem misturar score/total de quizzes diferentes.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
