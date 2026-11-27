# BUG-QUESTION-001

# 🐞 BUG-QUESTION-001 — Não é possível remover pergunta de um quiz em rascunho

## 🐞 Descrição do Defeito

O editor permite adicionar e editar perguntas, mas não oferece ação de remoção. A API também não implementa `DELETE` para pergunta. O criador não consegue corrigir uma questão removendo-a do draft; precisa excluir o quiz inteiro e recriá-lo, perdendo o restante do conteúdo.

## 📋 Informações

| **Campo** | **Informação** |
|---|---|
| **ID** | BUG-QUESTION-001 |
| **Testador** | QA do projeto |
| **Data** | 26/11/2026 |
| **Prioridade** | Média |
| **Severidade** | Média |
| **Status** | Aberto e reproduzível; [Issue GitHub #3](https://github.com/LuciaHMrosa/QuizArena/issues/3) |
| **Requisito** | RF03 — Gerenciar perguntas; remoção incluída no escopo revisado |
| **Caso de Teste** | CT-QUESTION-006 |
| **Cenário** | CTN-QUESTION-MANAGE |

## 🔐 Pré-Condições

- Aplicação local iniciada.
- Usuário autenticado como proprietário de um draft com ao menos uma pergunta.

## 🔄 Passos para Reprodução

1. Acessar `/quizzes/new` e criar o quiz `QA remoção pergunta`.
2. No editor, adicionar a pergunta `1+1?`, alternativas `2` e `3`, correta A.
3. Consultar os controles da pergunta salva: existe ação de edição, mas não ação de remoção.
4. Com a sessão do proprietário, enviar `DELETE /api/quizzes/quiz_mwy254js9wfu/questions/q_mwy25altoucq`.

## ✅ Resultado Esperado

O proprietário remove a pergunta do rascunho pela interface e pela API; a pergunta desaparece sem excluir o quiz ou as demais perguntas. Perguntas publicadas permanecem protegidas pela regra de edição de published.

## ❌ Resultado Atual

Não há botão de remoção no editor e a requisição DELETE retorna HTTP 404 com `Cannot DELETE /api/quizzes/.../questions/...`.

## 🧪 Dados de Teste

| **Campo** | **Valor** |
|---|---|
| **Quiz** | `QA remoção pergunta` (`quiz_mwy254js9wfu`) |
| **Pergunta** | `1+1?` (`q_mwy25altoucq`) |
| **Alternativas** | `2`, `3` |
| **Sessão** | proprietário local `qa.remocao@example.test` |

## 📸 Evidências

- Editor sem controle de remoção: [`BUG-QUESTION-001-ui.png`](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/BUG-QUESTION-001-ui.png).
- Requisição DELETE reproduzida via Playwright MCP; status 404 registrado no log exploratório.

## 💻 Ambiente

- **Aplicação:** QuizArena local, porta 3001
- **Tipo:** Aplicação Web/API
- **Tecnologias:** Node.js 24.13.0 / Express / EJS
- **Navegador:** Chromium via Playwright MCP

## 🔗 Rastreabilidade

- **RF03** — Gerenciar perguntas
- **RN04/RN05/RN09** — propriedade, validação e ciclo de publicação
- **CTN-QUESTION-MANAGE**
- **CT-QUESTION-006**

## 📌 Observação

Comportamento reproduzido após a solicitação atual incluir explicitamente remoção de perguntas. Nenhuma alteração foi feita para contornar ou esconder o resultado.

**Prioridade/severidade:** média, pois impede corrigir uma pergunta sem recriar o quiz e perder trabalho de autoria; não há perda de dados publicados nem exposição de informação.

**Issue pública:** [BUG-QUESTION-001 #3](https://github.com/LuciaHMrosa/QuizArena/issues/3).


## GitHub issue

[Open BUG-QUESTION-001](https://github.com/LuciaHMrosa/QuizArena/issues/3)

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
