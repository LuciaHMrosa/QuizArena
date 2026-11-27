# 🖥️ Casos de Teste — Interface, API e Integração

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

## CT-DOC-001 — Swagger acessível

| Campo | Descrição |
|---|---|
| **ID** | CT-DOC-001 |
| **Título** | Swagger acessível |
| **Objetivo** | validar documentação de API renderizada. |
| **Tipo** | Manual — Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF09. |
| **Status** | 🔴 Reprovado |
| **Pré-Condições** | aplicação iniciada. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `/api-docs` e `/api-docs/openapi.yaml`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Abrir `/api-docs` | — | — |
| 2 | Abrir especificação YAML | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

página Swagger renderiza e YAML apresenta endpoints documentados.

### 📋 Resultado Obtido

página HTML/título carregou, `.swagger-ui` não renderizou; CSS/JS retornaram 404/MIME inválido / Reprovado / BUG-DOC-001 e `[evidência BUG-DOC-001-swagger-inoperante.png](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/BUG-DOC-001-swagger-inoperante.png)`.

---

## CT-DOC-002 — Recursos do Swagger e contrato OpenAPI

| Campo | Descrição |
|---|---|
| **ID** | CT-DOC-002 |
| **Título** | Recursos do Swagger e contrato OpenAPI |
| **Objetivo** | validar UI, scripts/styles, favicon e especificação |
| **Tipo** | Manual |
| **Técnica aplicada** | M · INT |
| **Rastreabilidade** | RF09 |
| **Status** | ⚫ Falha reproduzível, status formal não indicado |
| **Pré-Condições** | servidor iniciado |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | Chromium com console visível. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | abrir `/api-docs`; verificar `.swagger-ui`, número de operações, requests de CSS/JS e status de `/api-docs/openapi.yaml`. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

UI renderiza, ativos 200 e contrato YAML legível.

### 📋 Resultado Obtido

Reproduzível com falha; consultar BUG-DOC-001 e sessão Playwright atualizada.

---

## CT-DOC-003 — Contrato descreve todas as rotas implementadas

| Campo | Descrição |
|---|---|
| **ID** | CT-DOC-003 |
| **Título** | Contrato descreve todas as rotas implementadas |
| **Objetivo** | detectar divergência entre OpenAPI e router |
| **Tipo** | Manual |
| **Técnica aplicada** | M · INT |
| **Rastreabilidade** | RF09 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | lista de rotas do `app.js` e `docs/openapi.yaml`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | enumerar método+caminho de cada rota `/api`; comparar com `paths`; conferir parâmetros, requestBody e status para cada uma. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

nenhuma rota omitida e nenhuma operação descrita com método ou status incompatível.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-INT-001 — Dados disponíveis entre requests e isolamento por usuário

| Campo | Descrição |
|---|---|
| **ID** | CT-INT-001 |
| **Título** | Dados disponíveis entre requests e isolamento por usuário |
| **Objetivo** | verificar armazenamento durante o processo sem atribuir persistência durável |
| **Tipo** | Manual |
| **Técnica aplicada** | M · INT |
| **Rastreabilidade** | RF02/RF06/RNF |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | criar quiz e pergunta sob usuário A |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | manter sessão B separada. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | criar recursos via API; consultar como A e B; reiniciar servidor somente após salvar observação. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

dados existem entre requests do mesmo processo; regras de autorização seguem aplicadas; reinício elimina dados runtime conforme limitação documentada.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-UI-001 — Layout desktop, tablet e mobile

| Campo | Descrição |
|---|---|
| **ID** | CT-UI-001 |
| **Título** | Layout desktop, tablet e mobile |
| **Objetivo** | comparar componentes principais; RNF01/RNF02. |
| **Tipo** | Manual |
| **Técnica aplicada** | M · COMP |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | viewport 1365×900, 768×1024 e 390×844. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | abrir home, quizzes, editor, participação, resultado, ranking e Swagger em cada viewport; medir overflow e inspecionar corte/sobreposição. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

conteúdo essencial legível, sem overflow horizontal nem controles inacessíveis.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-UI-002 — Navegação por teclado e labels

| Campo | Descrição |
|---|---|
| **ID** | CT-UI-002 |
| **Título** | Navegação por teclado e labels |
| **Objetivo** | verificar acessibilidade básica; RNF02. |
| **Tipo** | Manual |
| **Técnica aplicada** | M · COMP |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | navegador desktop sem mouse durante percurso. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | usar Tab/Shift+Tab/Enter nos menus, formulários e quiz; conferir foco; enviar formulários sem preencher campos requeridos. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

ordem de foco lógica, foco visível, labels associados, campos obrigatórios impedem submissão e feedback é anunciado.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-UI-003 — Estados vazios e feedback de erro/sucesso

| Campo | Descrição |
|---|---|
| **ID** | CT-UI-003 |
| **Título** | Estados vazios e feedback de erro/sucesso |
| **Objetivo** | avaliar mensagens e estados de interface; RNF01/RNF05. |
| **Tipo** | Manual |
| **Técnica aplicada** | M · EP |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | lista/ranking vazios |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | login inválido; tentativa de publicar draft vazio; cadastro duplicado. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | reproduzir cada estado; avaliar clareza, consistência e ação sugerida; verificar que mensagem não some antes de ser lida. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

usuário entende o que ocorreu e qual próximo passo pode realizar; erro técnico não é exposto.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-INT-002 — Isolamento de sessão entre duas contas

| Campo | Descrição |
|---|---|
| **ID** | CT-INT-002 |
| **Título** | Isolamento de sessão entre duas contas |
| **Objetivo** | conferir isolamento de identidade entre cookies em requests concorrentes/sequenciais |
| **Tipo** | Manual |
| **Técnica aplicada** | M · INT/segurança |
| **Rastreabilidade** | RF01/RF02/RNF03 |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | duas contas A e B |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | quiz draft pertencente a A; cookies independentes. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | alternar requests autenticadas de A e B para `/api/auth/me`; tentar mutação como B; reler como A; repetir sem cookie. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

cada cookie identifica apenas sua conta; B recebe 403, anônimo 401 e nenhuma resposta mistura identidade ou altera o quiz.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
