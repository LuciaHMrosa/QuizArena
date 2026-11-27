# ❓ Casos de Teste — Perguntas e Alternativas

## 🏆 QuizArena — Sistema Web de Quizzes

### 📌 Informações do documento

| Informação | Detalhe |
|---|---|
| **Projeto** | QuizArena |
| **Documento** | Casos de Teste |
| **Base** | Estrutura adaptada do Wiki ArenaCup |
| **Casos nesta página** | 8 |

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

## CT-QUESTION-001 — Duas e quatro alternativas válidas

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-001 |
| **Título** | Duas e quatro alternativas válidas |
| **Objetivo** | validar mínimo e máximo suportados pela interface |
| **Tipo** | Manual |
| **Técnica aplicada** | M · BVA |
| **Rastreabilidade** | RF03/RN05 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | drafts próprios |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | pergunta `Qual opção?`; primeiro vetor de 2 opções, depois 4. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | adicionar pergunta em cada draft com índice correto 0 e último índice; consultar detalhes como dono. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

duas e quatro opções preenchidas são aceitas; índice correto pertence ao vetor.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUESTION-002 — Enunciado e alternativas em branco

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-002 |
| **Título** | Enunciado e alternativas em branco |
| **Objetivo** | validar campos vazios e whitespace |
| **Tipo** | Manual |
| **Técnica aplicada** | M · EP |
| **Rastreabilidade** | RF03/RN05 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | prompt vazio/`"   "` |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | opções com uma vazia entre duas preenchidas. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | enviar cada combinação no endpoint de perguntas e pela UI; recarregar draft. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

rejeição 400 com feedback; nenhuma pergunta inválida é armazenada.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUESTION-003 — Índice correto abaixo, dentro e acima do limite

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-003 |
| **Título** | Índice correto abaixo, dentro e acima do limite |
| **Objetivo** | validar fronteiras do índice correto |
| **Tipo** | Manual |
| **Técnica aplicada** | M · BVA |
| **Rastreabilidade** | RF03/RN05 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | duas opções |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | índices -1, 0, 1 e 2. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | enviar quatro tentativas para drafts limpos; consultar quantidade de questões. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

0 e 1 aceitos; -1 e 2 rejeitados; dados inválidos não alteram o draft.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUESTION-004 — Proprietário edita conteúdo e gabarito

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-004 |
| **Título** | Proprietário edita conteúdo e gabarito |
| **Objetivo** | validar edição de pergunta em draft |
| **Tipo** | Manual |
| **Técnica aplicada** | M · UC |
| **Rastreabilidade** | RF03/RN04–RN05 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | pergunta inicial `2+2?`, opções `4/5`, índice 0 |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | atualização `3+3?`, opções `6/7`, índice 0. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | criar pergunta; PATCH pergunta; consultar detalhe como dono. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

200 e todos os campos persistidos na mesma execução.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUESTION-005 — Editar pergunta de outro quiz e após publicação

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-005 |
| **Título** | Editar pergunta de outro quiz e após publicação |
| **Objetivo** | testar autoria e imutabilidade após publicar |
| **Tipo** | Manual |
| **Técnica aplicada** | M · DT/STM |
| **Rastreabilidade** | RF03/RN04/RN09 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | pergunta em draft A |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | pergunta em published A; sessão B. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | B tenta PATCH pergunta do draft; A tenta PATCH pergunta publicada; comparar conteúdo original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

403 para B; 409 para published; conteúdo não muda.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUESTION-006 — Remover pergunta do rascunho

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-006 |
| **Título** | Remover pergunta do rascunho |
| **Objetivo** | validar solicitação atual de remoção de pergunta; requisito de revisão funcional. |
| **Tipo** | Manual |
| **Técnica aplicada** | M · UC |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | rascunho próprio com duas perguntas identificáveis. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | abrir editor; localizar ação de remoção na primeira pergunta; executar; reabrir editor e consultar API. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

pergunta selecionada é removida do draft, a outra permanece; remoção é negada após publicação.

### 📋 Resultado Obtido

Pendente / NE até reproduzir; registrar ausência de ação/rota se confirmado.

---

## CT-QUESTION-007 — Matriz de edição por autoria e estado

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-007 |
| **Título** | Matriz de edição por autoria e estado |
| **Objetivo** | avaliar a interação entre proprietário, não proprietário, draft e published |
| **Tipo** | Manual |
| **Técnica aplicada** | M · DT/STM |
| **Rastreabilidade** | RF03/RN04/RN05 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | pergunta válida em draft A e outra pergunta publicada de A |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | cookies de A, B e anônimo. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | cada ator tenta PATCH nos dois estados; reler perguntas como proprietário após cada solicitação. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

somente A edita draft; B recebe 403, anônimo 401 e edição após publicação 409; dados originais permanecem nos pedidos recusados.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUESTION-008 — Tipo e limites do índice da alternativa correta

| Campo | Descrição |
|---|---|
| **ID** | CT-QUESTION-008 |
| **Título** | Tipo e limites do índice da alternativa correta |
| **Objetivo** | conferir índice correto numérico e suas fronteiras |
| **Tipo** | Manual |
| **Técnica aplicada** | M · EP/BVA |
| **Rastreabilidade** | RF03/RN05 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | draft limpo, duas opções preenchidas |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | valores `-1`, `0`, `1`, `2`, `"0"`, `null`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | enviar uma criação por valor; consultar o total de perguntas e os dados aceitos. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

apenas inteiros 0 e 1 são válidos; demais valores são rejeitados sem armazenar pergunta inválida.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
