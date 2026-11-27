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
| **Objetivo** | garantir tentativa única e privacidade; RF06/RF07/RN08. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · DT/STM |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | usuário A participou com 1/2; usuário B nunca participou. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | usuário A participou com 1/2; usuário B nunca participou. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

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
| **Objetivo** | validar visão agregada do dono e resultado inexistente de participante; RF07. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz publicado sem attempts; sessão do dono e participante sem attempt. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | quiz publicado sem attempts; sessão do dono e participante sem attempt. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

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
| **Objetivo** | conferir arredondamento percentual; RF07/RN10. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · BVA/COMB |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz com 3 perguntas; uma resposta correta. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | quiz com 3 perguntas; uma resposta correta. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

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
| **Objetivo** | validar a privacidade do resultado individual; RF07/RNF03. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · DT/privacidade |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | participante A com tentativa; usuário B autenticado sem tentativa; contexto anônimo. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | participante A com tentativa; usuário B autenticado sem tentativa; contexto anônimo. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

A consulta o próprio resultado; B e anônimo não obtêm dados individuais de A. A visão do proprietário limita-se a informações agregadas permitidas.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
