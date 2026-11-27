# 📊 Casos de Teste — Resultados e Pontuação

## 🏆 QuizArena — Sistema Web de Quizzes

### 📌 Informações do documento

| Informação | Detalhe |
|---|---|
| **Projeto** | QuizArena |
| **Documento** | Casos de Teste |
| **Base** | Estrutura adaptada do Wiki ArenaCup |
| **Casos nesta página** | 4 |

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

## CT-PLAY-010 — Participação repetida e resultado próprio/terceiro

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-010 |
| **Título** | Participação repetida e resultado próprio/terceiro |
| **Objetivo** | garantir tentativa única e privacidade |
| **Tipo** | Manual |
| **Técnica aplicada** | M · DT/STM |
| **Rastreabilidade** | RF06/RF07/RN08 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | usuário A participou com 1/2 |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | usuário B nunca participou. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | A reenvia respostas; A consulta resultado; B consulta resultado de A; anônimo consulta resultado. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

duplicidade 409; A obtém score; B recebe 404; anônimo 401.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-PLAY-011 — Resultado do proprietário e quiz sem participação

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-011 |
| **Título** | Resultado do proprietário e quiz sem participação |
| **Objetivo** | validar visão agregada do dono e resultado inexistente de participante |
| **Tipo** | Manual |
| **Técnica aplicada** | M · EP |
| **Rastreabilidade** | RF07 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz publicado sem attempts |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | sessão do dono e participante sem attempt. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | dono consulta results; participante consulta results; comparar bodies. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

dono vê total zero; participante recebe 404 sem dados alheios.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-PLAY-012 — Resultado percentual com divisão não inteira

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-012 |
| **Título** | Resultado percentual com divisão não inteira |
| **Objetivo** | conferir arredondamento percentual |
| **Tipo** | Manual |
| **Técnica aplicada** | M · BVA/COMB |
| **Rastreabilidade** | RF07/RN10 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz com 3 perguntas |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | uma resposta correta. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | enviar respostas completas com score 1; consultar endpoint e tela do resultado. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

score 1/3 e percentual arredondado conforme regra documentada (34% se arredondamento inteiro convencional); comparar UI/API.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-RESULT-002 — Acesso a resultado sem autenticação e por terceiro

| Campo | Descrição |
|---|---|
| **ID** | CT-RESULT-002 |
| **Título** | Acesso a resultado sem autenticação e por terceiro |
| **Objetivo** | validar a privacidade do resultado individual |
| **Tipo** | Manual |
| **Técnica aplicada** | M · DT/privacidade |
| **Rastreabilidade** | RF07/RNF03 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | participante A com tentativa |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | usuário B autenticado sem tentativa; contexto anônimo. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | consultar resultados como A, B, proprietário do quiz e anônimo; comparar status e campos retornados. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

A consulta o próprio resultado; B e anônimo não obtêm dados individuais de A. A visão do proprietário limita-se a informações agregadas permitidas.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
