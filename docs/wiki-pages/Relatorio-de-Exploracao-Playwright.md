# 📑 Relatório de Exploração Playwright MCP — QuizArena

## Registro EX-01 — fluxo de autoria, participação e documentação

- **Data:** 26/11/2026
- **Ambiente:** local, Node.js 24.13.0, Chromium via Playwright MCP, `http://localhost:3001`
- **Missão:** explorar o percurso de criador e participante, observando barreiras de regra de negócio, navegação, retorno visual e documentação da API.
- **Escopo:** cadastro, sessão, listagem, criação de draft, perguntas, publicação, participação, resultado, ranking e Swagger. Sem carga ou segurança ofensiva.
- **Dados usados:** `qa.remocao@example.test`, quiz `QA remoção pergunta`, pergunta `1+1?`, opções `2/3`.
- **Áreas efetivamente investigadas:** cadastro e redirecionamento; criação de quiz e pergunta; edição disponível; controles do editor; requisição DELETE de pergunta; página Swagger, assets e console.
- **Observações:** cadastro e criação levaram ao editor; pergunta foi salva; editor ofereceu edição e inclusão, sem ação visível de remoção. `DELETE /api/quizzes/quiz_mwy254js9wfu/questions/q_mwy25altoucq` retornou 404 “Cannot DELETE”. Swagger carregou HTML/título, mas a árvore de operações ficou vazia e recursos CSS/JS retornaram 404/MIME incompatível.
- **Defeitos confirmados:** BUG-QUESTION-001 e BUG-DOC-001; detalhes e evidências nos arquivos de defeito.
- **Evidências:** `[evidência BUG-QUESTION-001-ui.png](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/BUG-QUESTION-001-ui.png)`, `[evidência BUG-DOC-001-swagger-inoperante.png](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/BUG-DOC-001-swagger-inoperante.png)`, `[evidência BUG-DOC-001-console.log](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/BUG-DOC-001-console.log)`.
- **Status da missão:** executada parcialmente; participação, resultado e ranking já haviam sido percorridos em sessão anterior; nesta revisão não repeti esses fluxos no mesmo roteiro.

## Registro EX-02 — compatibilidade e responsividade

- **Missão:** comparar desktop/tablet/mobile em todas as telas.
- **Status:** planejada, não executada integralmente nesta revisão. A checagem anterior de home em 390×844 foi realizada, mas não substitui cobertura de todos os formulários, ranking e Swagger.
- **Pendências:** executar CT-UI-001–003 nos três viewports; registrar cada achado observado e associar evidência quando útil.
