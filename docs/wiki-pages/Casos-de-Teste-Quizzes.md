# 🏆 Casos de Teste — Ciclo de Vida dos Quizzes

## 🏆 QuizArena — Sistema Web de Quizzes

### 📌 Informações do documento

| Informação | Detalhe |
|---|---|
| **Projeto** | QuizArena |
| **Documento** | Casos de Teste |
| **Base** | Estrutura adaptada do Wiki ArenaCup |
| **Casos nesta página** | 18 |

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

## CT-QUIZ-001 — Criar rascunho autenticado

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-001 |
| **Título** | Criar rascunho autenticado |
| **Objetivo** | criar quiz com título válido. |
| **Tipo** | Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF02, RN03. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | sessão de criador. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `Ciência em 5 minutos`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | `POST /api/quizzes` com título e descrição | — | — |
| 2 | Conferir estado e proprietário | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`201`, status `draft` e owner igual ao usuário autenticado.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-QUIZ-002 — Criar sem autenticação

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-002 |
| **Título** | Criar sem autenticação |
| **Objetivo** | bloquear operação protegida sem sessão. |
| **Tipo** | Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF02, RN03. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | nenhuma. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | título `Quiz válido`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar `POST /api/quizzes` sem cookie | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`401`; nenhum quiz criado.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-QUIZ-003 — Título fora dos limites

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-003 |
| **Título** | Título fora dos limites |
| **Objetivo** | validar mínimo e máximo do título. |
| **Tipo** | Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF02, RN03. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | usuário autenticado. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | título `Oi` e texto com 81 caracteres. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Tentar criar com cada título | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

ambos retornam `400`; lista não é alterada.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-QUIZ-004 — Bloqueio de alteração por não proprietário

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-004 |
| **Título** | Bloqueio de alteração por não proprietário |
| **Objetivo** | impedir edição de quiz alheio. |
| **Tipo** | Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF02, RN04. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz criado pelo usuário A; sessão do usuário B. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | ID do quiz A, título `Alteração indevida`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | B envia `PATCH /api/quizzes/{id}` | — | — |
| 2 | Consultar quiz como A | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`403`; título original preservado.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-QUIZ-005 — Pergunta sem alternativas suficientes

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-005 |
| **Título** | Pergunta sem alternativas suficientes |
| **Objetivo** | exigir pelo menos duas opções e índice correto válido. |
| **Tipo** | Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF03, RN05. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | proprietário autenticado e quiz draft. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `options: ["Única"]`, `correctOption: 0`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar `POST /api/quizzes/{id}/questions` | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`400`; pergunta não adicionada.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-QUIZ-006 — Publicar quiz vazio

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-006 |
| **Título** | Publicar quiz vazio |
| **Objetivo** | impedir publicação sem pergunta. |
| **Tipo** | Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF04, RN06. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | proprietário autenticado; quiz draft vazio. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | ID do rascunho. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar `POST /api/quizzes/{id}/publish` | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`422`; status permanece draft.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-QUIZ-007 — Publicar quiz com pergunta válida

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-007 |
| **Título** | Publicar quiz com pergunta válida |
| **Objetivo** | tornar desafio disponível após conteúdo válido. |
| **Tipo** | Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF03, RF04, RN05, RN06. |
| **Status** | 🟢 Aprovado |
| **Pré-Condições** | draft próprio com pergunta válida. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | enunciado `2+2?`; opções `3`, `4`; correta `1`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Adicionar pergunta | — | — |
| 2 | Publicar | — | — |
| 3 | Listar quizzes públicos | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`201` na pergunta, `200` na publicação, quiz em `/api/quizzes`.

### 📋 Resultado Obtido

pergunta adicionada e quiz apareceu publicado na listagem por Playwright e CT-WEB-QUIZ-001 / Aprovado / sem captura adicional.

---

## CT-QUIZ-008 — Editar pergunta em rascunho

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-008 |
| **Título** | Editar pergunta em rascunho |
| **Objetivo** | permitir ao proprietário corrigir enunciado, opções e alternativa correta antes da publicação. |
| **Tipo** | Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF03, RN04–RN05. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz draft próprio com pergunta existente. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | alterar enunciado para `Atualizada?`, opções `A/B`, correta `1`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Autenticar como proprietário | — | — |
| 2 | Enviar `PATCH /api/quizzes/{id}/questions/{questionId}` | — | — |
| 3 | Consultar a pergunta | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`200`; valores atualizados. Em quiz publicado, edição é rejeitada com `409`.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-QUIZ-009 — Título 2/3/80/81 caracteres

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-009 |
| **Título** | Título 2/3/80/81 caracteres |
| **Objetivo** | verificar mínimo e máximo do título; RF02/RN03. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · BVA |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | sessão válida; títulos de comprimento 2, 3, 80 e 81, sem espaços externos. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | sessão válida; títulos de comprimento 2, 3, 80 e 81, sem espaços externos. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

2 e 81 rejeitados; 3 e 80 aceitos; somente dois registros válidos.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-010 — Título vazio, espaços e trim

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-010 |
| **Título** | Título vazio, espaços e trim |
| **Objetivo** | testar texto ausente, whitespace e espaços periféricos; RF02/RN03. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | títulos `""`, `"   "`, `"  Quiz QA  "`. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | títulos `""`, `"   "`, `"  Quiz QA  "`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

vazios/whitespace rejeitados; título válido é normalizado sem espaços externos.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-011 — Editar rascunho próprio

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-011 |
| **Título** | Editar rascunho próprio |
| **Objetivo** | confirmar edição de dados e persistência no processo; RF02/RN03. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · UC |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | draft próprio `Quiz Antigo`; novo título `Quiz Atualizado`, descrição `Descrição revisada`. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | draft próprio `Quiz Antigo`; novo título `Quiz Atualizado`, descrição `Descrição revisada`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

200, valores atualizados no detalhe do dono e draft ausente da lista pública.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-012 — Não proprietário e anônimo tentam editar/excluir

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-012 |
| **Título** | Não proprietário e anônimo tentam editar/excluir |
| **Objetivo** | validar autorização nas duas operações; RF02/RN04. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · DT |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | draft do usuário A; sessão de B e depois sem cookie. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | draft do usuário A; sessão de B e depois sem cookie. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

B recebe 403, anônimo 401; título e existência do draft permanecem inalterados.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-013 — Exclusão de draft e bloqueio de quiz publicado

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-013 |
| **Título** | Exclusão de draft e bloqueio de quiz publicado |
| **Objetivo** | cobrir exclusão permitida e estado incompatível; RF02/RN04. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · DT/STM |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | dois drafts próprios, um permanece draft e outro é publicado com uma pergunta. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | dois drafts próprios, um permanece draft e outro é publicado com uma pergunta. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

draft removido com 204; publicado rejeitado com 409 e continua disponível.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-014 — Publicação: dono, vazio e repetição

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-014 |
| **Título** | Publicação: dono, vazio e repetição |
| **Objetivo** | testar decisão de publicação por autoria e conteúdo; RF04/RN06. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · DT/STM |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | draft vazio; draft de A com uma pergunta; sessão A, sessão B e anônimo. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | draft vazio; draft de A com uma pergunta; sessão A, sessão B e anônimo. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

vazio 422; B 403; anônimo 401; primeira publicação 200; repetição 409.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-015 — Encerramento e transições inválidas

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-015 |
| **Título** | Encerramento e transições inválidas |
| **Objetivo** | cobrir published→closed e operações repetidas; RF04/RN06. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · STM |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | draft próprio e publicado próprio; sessões A, B e anônimo. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | draft próprio e publicado próprio; sessões A, B e anônimo. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

transição só é permitida a A em published; erros preservam estado; closed sai da listagem.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-016 — Listagem/detalhe por estado e gabarito

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-016 |
| **Título** | Listagem/detalhe por estado e gabarito |
| **Objetivo** | verificar exposição pública somente do estado elegível e proteção do gabarito; RF05/RN06. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP/DT |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | um draft, um published com resposta certa e um closed. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | um draft, um published com resposta certa e um closed. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

somente published aparece e tem detalhe público; draft/closed retornam 404; gabarito ausente.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-017 — Excluir quiz após tentativa registrada

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-017 |
| **Título** | Excluir quiz após tentativa registrada |
| **Objetivo** | validar a restrição de exclusão por estado de participação; RF02/RN04. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP/DT |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | quiz publicado próprio, uma pergunta e uma tentativa registrada por participante. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | quiz publicado próprio, uma pergunta e uma tentativa registrada por participante. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

quiz com tentativa não é excluído; tentativa e referências permanecem íntegros. Registrar os status HTTP e estado final.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-QUIZ-018 — Fronteiras do título na edição

| Campo | Descrição |
|---|---|
| **ID** | CT-QUIZ-018 |
| **Título** | Fronteiras do título na edição |
| **Objetivo** | comparar validação do título na criação e na edição; RF02/RN03. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · BVA |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | draft próprio; novos títulos com 2, 3, 80 e 81 caracteres. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | draft próprio; novos títulos com 2, 3, 80 e 81 caracteres. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

comprimentos 3 e 80 são aceitos; 2 e 81 são rejeitados; rejeição não altera o título anterior.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
