# 🎮 Casos de Teste — Participação

## 🏆 QuizArena — Sistema Web de Quizzes

### 📌 Informações do documento

| Informação | Detalhe |
|---|---|
| **Projeto** | QuizArena |
| **Documento** | Casos de Teste |
| **Base** | Estrutura adaptada do Wiki ArenaCup |
| **Casos nesta página** | 11 |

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

## CT-PLAY-001 — Participação com todas corretas

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-001 |
| **Título** | Participação com todas corretas |
| **Objetivo** | calcular pontuação e percentual. |
| **Tipo** | Manual — Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF06, RF07, RN09, RN10. |
| **Status** | 🟢 Aprovado |
| **Pré-Condições** | usuário não proprietário autenticado; quiz publicado com 2 perguntas. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | respostas `[1,1]`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar `POST /api/quizzes/{id}/attempts` | — | — |
| 2 | Consultar resultado | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`201`, `score:2`, `total:2`, `percentage:100`; resultado equivalente.

### 📋 Resultado Obtido

API retornou 2/2 e 100%; Cypress repetiu o fluxo; exploração Playwright anterior exibiu 1/1 e 100% / Aprovado / evidência automatizada no log e relatório.

---

## CT-PLAY-002 — Respostas incompletas

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-002 |
| **Título** | Respostas incompletas |
| **Objetivo** | exigir uma opção válida por questão. |
| **Tipo** | Manual — Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF06, RN09. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | usuário apto a participar. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | quiz com 2 perguntas; respostas `[1]`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar participação incompleta | — | — |
| 2 | Conferir lista de participações | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`400`; participação não registrada.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-PLAY-003 — Repetir participação

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-003 |
| **Título** | Repetir participação |
| **Objetivo** | impedir segunda tentativa. |
| **Tipo** | Manual — Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF06, RN08. |
| **Status** | 🟢 Aprovado |
| **Pré-Condições** | usuário já participou daquele quiz. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | novas respostas `[0,0]`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar nova participação | — | — |
| 2 | Consultar resultado original | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`409`; resultado original inalterado.

### 📋 Resultado Obtido

API retornou 409 na segunda participação, preservando a primeira / Aprovado / `npm run test:api`.

---

## CT-PLAY-004 — Proprietário tenta jogar

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-004 |
| **Título** | Proprietário tenta jogar |
| **Objetivo** | impedir auto participação. |
| **Tipo** | Manual — Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF06, RN07. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | usuário autenticado é proprietário do quiz publicado. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | respostas válidas. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar participação como proprietário | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`403`; tentativa não criada.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-PLAY-005 — Gabarito não exposto publicamente

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-005 |
| **Título** | Gabarito não exposto publicamente |
| **Objetivo** | proteger resposta correta. |
| **Tipo** | Manual — Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF05, RF06, RN07. |
| **Status** | 🟢 Aprovado |
| **Pré-Condições** | quiz publicado com alternativa correta definida. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `GET /api/quizzes/{id}` sem sessão. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Ler JSON do quiz | — | — |
| 2 | Procurar propriedade `correctOption` | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

propriedade ausente em todas as perguntas.

### 📋 Resultado Obtido

propriedade `correctOption` ausente no detalhe público / Aprovado / `npm run test:api`.

---

## CT-PLAY-006 — Uma resposta incorreta e nenhuma correta

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-006 |
| **Título** | Uma resposta incorreta e nenhuma correta |
| **Objetivo** | validar score 0 e score parcial |
| **Tipo** | Manual |
| **Técnica aplicada** | M · COMB |
| **Rastreabilidade** | RF06/RF07/RN10 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | published com duas perguntas |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | respostas `[0,0]` (nenhuma correta) e `[1,0]` (uma correta). |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | usar dois participantes inéditos; enviar respostas; ler score/total/percentage. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

valores exatos respectivamente 0/2/0% e 1/2/50%.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-PLAY-007 — Vetor de resposta curto, longo e não numérico

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-007 |
| **Título** | Vetor de resposta curto, longo e não numérico |
| **Objetivo** | validar cardinalidade e tipo |
| **Tipo** | Manual |
| **Técnica aplicada** | M · BVA/EP |
| **Rastreabilidade** | RF06/RN09 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz com duas questões |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | vetores `[0]`, `[0,1,0]`, `["0",1]`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | enviar cada vetor sob sessões participantes diferentes; consultar tentativas do quiz. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

cada envio inválido retorna 400 e não grava tentativa.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-PLAY-008 — Índice de resposta nas fronteiras

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-008 |
| **Título** | Índice de resposta nas fronteiras |
| **Objetivo** | validar índice permitido e fora do conjunto |
| **Tipo** | Manual |
| **Técnica aplicada** | M · BVA |
| **Rastreabilidade** | RF06/RN09 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | pergunta com opções 0–3 |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | submissões `-1`, `0`, `3`, `4`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | usar participante elegível distinto por tentativa; enviar vetor de tamanho correto; consultar resultado. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

0 e 3 válidos; -1 e 4 rejeitados sem participação registrada.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-PLAY-009 — Anônimo, autor, quiz fechado e quiz draft

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-009 |
| **Título** | Anônimo, autor, quiz fechado e quiz draft |
| **Objetivo** | validar elegibilidade por sessão, autoria e estado |
| **Tipo** | Manual |
| **Técnica aplicada** | M · DT |
| **Rastreabilidade** | RF06/RN07 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | draft, published e closed |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | sessão de dono, outro usuário e nenhuma. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | tentar `POST attempts` em cada estado/identidade; consultar estado da participação. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

anônimo 401; dono do published 403; draft/closed 404; nenhum erro cria attempt.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-PLAY-013 — Corpo de participação ausente ou malformado

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-013 |
| **Título** | Corpo de participação ausente ou malformado |
| **Objetivo** | verificar robustez da submissão de respostas |
| **Tipo** | Manual |
| **Técnica aplicada** | M · EP/negativo |
| **Rastreabilidade** | RF06/RN09/RNF05 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | participante elegível e quiz publicado |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | testar sem body, sem `answers`, objeto no lugar de array e valor não numérico. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | submeter cada body em sessões/quiz isolados; consultar tentativa e resultado após cada envio. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

entradas ausentes ou de tipo inválido recebem erro 4xx consistente; nenhuma tentativa parcial é criada.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-PLAY-014 — Participação em quiz encerrado

| Campo | Descrição |
|---|---|
| **ID** | CT-PLAY-014 |
| **Título** | Participação em quiz encerrado |
| **Objetivo** | testar elegibilidade no estado closed |
| **Tipo** | Manual |
| **Técnica aplicada** | M · STM/DT |
| **Rastreabilidade** | RF04/RF06/RN06/RN07 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz próprio publicado e depois encerrado |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | participante que ainda não tentou. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | encerrar como proprietário; tentar obter a tela de participação; enviar POST de answers; consultar tentativas e ranking. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

quiz encerrado não aceita tentativa nem cria resultado; resposta ao participante segue a política documentada para recurso indisponível.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
