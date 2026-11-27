# Interface, API, integration and compatibility cases

### CT-DOC-001 — Swagger acessível (P)
- **Objetivo:** validar documentação de API renderizada.
- **Rastreabilidade:** RF09.
- **Pré-condições:** aplicação iniciada.
- **Dados:** `/api-docs` e `/api-docs/openapi.yaml`.
- **Passos:** 1. Abrir `/api-docs`. 2. Abrir especificação YAML.
- **Esperado:** página Swagger renderiza e YAML apresenta endpoints documentados.
- **Obtido/status/evidência:** página HTML/título carregou, `.swagger-ui` não renderizou; CSS/JS retornaram 404/MIME inválido / Reprovado / BUG-DOC-001 e `evidencias/BUG-DOC-001-swagger-inoperante.png`.

### CT-DOC-002 — Recursos do Swagger e contrato OpenAPI (M · INT)
- **Objetivo/rastreabilidade:** validar UI, scripts/styles, favicon e especificação; RF09.
- **Pré-condição/dados:** servidor iniciado; Chromium com console visível.
- **Passos:** abrir `/api-docs`; verificar `.swagger-ui`, número de operações, requests de CSS/JS e status de `/api-docs/openapi.yaml`.
- **Esperado:** UI renderiza, ativos 200 e contrato YAML legível.
- **Obtido/status/evidência:** Reproduzível com falha; consultar BUG-DOC-001 e sessão Playwright atualizada.

### CT-DOC-003 — Contrato descreve todas as rotas implementadas (M · INT)
- **Objetivo/rastreabilidade:** detectar divergência entre OpenAPI e router; RF09.
- **Pré-condição/dados:** lista de rotas do `app.js` e `docs/openapi.yaml`.
- **Passos:** enumerar método+caminho de cada rota `/api`; comparar com `paths`; conferir parâmetros, requestBody e status para cada uma.
- **Esperado:** nenhuma rota omitida e nenhuma operação descrita com método ou status incompatível.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-INT-001 — Dados disponíveis entre requests e isolamento por usuário (M · INT)
- **Objetivo/rastreabilidade:** verificar armazenamento durante o processo sem atribuir persistência durável; RF02/RF06/RNF.
- **Pré-condição/dados:** criar quiz e pergunta sob usuário A; manter sessão B separada.
- **Passos:** criar recursos via API; consultar como A e B; reiniciar servidor somente após salvar observação.
- **Esperado:** dados existem entre requests do mesmo processo; regras de autorização seguem aplicadas; reinício elimina dados runtime conforme limitação documentada.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-UI-001 — Layout desktop, tablet e mobile (M · COMP)
- **Objetivo/rastreabilidade:** comparar componentes principais; RNF01/RNF02.
- **Pré-condição/dados:** viewport 1365×900, 768×1024 e 390×844.
- **Passos:** abrir home, quizzes, editor, participação, resultado, ranking e Swagger em cada viewport; medir overflow e inspecionar corte/sobreposição.
- **Esperado:** conteúdo essencial legível, sem overflow horizontal nem controles inacessíveis.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-UI-002 — Navegação por teclado e labels (M · COMP)
- **Objetivo/rastreabilidade:** verificar acessibilidade básica; RNF02.
- **Pré-condição/dados:** navegador desktop sem mouse durante percurso.
- **Passos:** usar Tab/Shift+Tab/Enter nos menus, formulários e quiz; conferir foco; enviar formulários sem preencher campos requeridos.
- **Esperado:** ordem de foco lógica, foco visível, labels associados, campos obrigatórios impedem submissão e feedback é anunciado.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-UI-003 — Estados vazios e feedback de erro/sucesso (M · EP)
- **Objetivo/rastreabilidade:** avaliar mensagens e estados de interface; RNF01/RNF05.
- **Pré-condição/dados:** lista/ranking vazios; login inválido; tentativa de publicar draft vazio; cadastro duplicado.
- **Passos:** reproduzir cada estado; avaliar clareza, consistência e ação sugerida; verificar que mensagem não some antes de ser lida.
- **Esperado:** usuário entende o que ocorreu e qual próximo passo pode realizar; erro técnico não é exposto.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

## Casos adicionais derivados de regras e riscos

### CT-INT-002 — Isolamento de sessão entre duas contas (M · INT/segurança)
- **Objetivo/rastreabilidade:** conferir isolamento de identidade entre cookies em requests concorrentes/sequenciais; RF01/RF02/RNF03.
- **Pré-condição/dados:** duas contas A e B; quiz draft pertencente a A; cookies independentes.
- **Passos:** alternar requests autenticadas de A e B para `/api/auth/me`; tentar mutação como B; reler como A; repetir sem cookie.
- **Esperado:** cada cookie identifica apenas sua conta; B recebe 403, anônimo 401 e nenhuma resposta mistura identidade ou altera o quiz.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
