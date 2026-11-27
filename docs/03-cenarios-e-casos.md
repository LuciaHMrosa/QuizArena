# Cenários e casos de teste

## Formato adotado

O README do ArenaCup confirma artefatos separados de cenário, caso e rastreabilidade, mas o Wiki com o modelo integral não ficou acessível na análise. Para transparência, os casos abaixo usam uma adaptação explícita: ID, título, objetivo, requisito/regra, tipo, pré-condições, dados, passos, resultado esperado, resultado obtido, status e evidência. Resultado obtido, status de execução e evidência ficam **Não executado / Pendente** até a execução real.

**Legenda:** `P` positivo · `N` negativo · status inicial `NE` (não executado).

## Autenticação

### CT-AUTH-001 — Cadastro válido (P)
- **Objetivo:** criar conta e iniciar sessão.
- **Rastreabilidade:** RF01, RN01, RN02.
- **Pré-condições:** e-mail inédito.
- **Dados:** `Lia QA`, `lia001@example.test`, `SenhaForte123`.
- **Passos:** 1. Abrir `/register`. 2. Informar os três valores. 3. Enviar o formulário.
- **Esperado:** conta criada, sessão autenticada e listagem de quizzes aberta.
- **Obtido/status/evidência:** conta criada e sessão aberta na exploração Playwright e CT-WEB-AUTH-001 / Aprovado / sem captura (fluxo reproduzido no relatório).

### CT-AUTH-002 — E-mail duplicado (N)
- **Objetivo:** impedir duas contas com mesmo e-mail, ignorando caixa.
- **Rastreabilidade:** RF01, RN02.
- **Pré-condições:** `lia001@example.test` cadastrado.
- **Dados:** `LIA001@example.test`, senha `SenhaForte123`.
- **Passos:** 1. `POST /api/auth/register` com os dados. 2. Repetir usando e-mail em caixa alta.
- **Esperado:** `409` e mensagem de duplicidade; nenhuma conta extra.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-AUTH-003 — Senha menor que 8 caracteres (N)
- **Objetivo:** rejeitar senha curta.
- **Rastreabilidade:** RF01, RN01.
- **Pré-condições:** e-mail ainda não cadastrado.
- **Dados:** `Senha7`.
- **Passos:** 1. Enviar cadastro com nome e e-mail válidos e senha curta.
- **Esperado:** `400`; conta não criada.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-AUTH-004 — Login e logout (P)
- **Objetivo:** validar ciclo de sessão.
- **Rastreabilidade:** RF01.
- **Pré-condições:** conta existente.
- **Dados:** conta de teste criada durante a preparação.
- **Passos:** 1. Enviar login. 2. Consultar `/api/auth/me`. 3. Enviar logout. 4. Consultar identidade novamente.
- **Esperado:** `200`, usuário identificado; logout `204`; consulta sem sessão `401`.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

## Quizzes e perguntas

### CT-QUIZ-001 — Criar rascunho autenticado (P)
- **Objetivo:** criar quiz com título válido.
- **Rastreabilidade:** RF02, RN03.
- **Pré-condições:** sessão de criador.
- **Dados:** `Ciência em 5 minutos`.
- **Passos:** 1. `POST /api/quizzes` com título e descrição. 2. Conferir estado e proprietário.
- **Esperado:** `201`, status `draft` e owner igual ao usuário autenticado.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-QUIZ-002 — Criar sem autenticação (N)
- **Objetivo:** bloquear operação protegida sem sessão.
- **Rastreabilidade:** RF02, RN03.
- **Pré-condições:** nenhuma.
- **Dados:** título `Quiz válido`.
- **Passos:** 1. Enviar `POST /api/quizzes` sem cookie.
- **Esperado:** `401`; nenhum quiz criado.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-QUIZ-003 — Título fora dos limites (N)
- **Objetivo:** validar mínimo e máximo do título.
- **Rastreabilidade:** RF02, RN03.
- **Pré-condições:** usuário autenticado.
- **Dados:** título `Oi` e texto com 81 caracteres.
- **Passos:** 1. Tentar criar com cada título.
- **Esperado:** ambos retornam `400`; lista não é alterada.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-QUIZ-004 — Bloqueio de alteração por não proprietário (N)
- **Objetivo:** impedir edição de quiz alheio.
- **Rastreabilidade:** RF02, RN04.
- **Pré-condições:** quiz criado pelo usuário A; sessão do usuário B.
- **Dados:** ID do quiz A, título `Alteração indevida`.
- **Passos:** 1. B envia `PATCH /api/quizzes/{id}`. 2. Consultar quiz como A.
- **Esperado:** `403`; título original preservado.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-QUIZ-005 — Pergunta sem alternativas suficientes (N)
- **Objetivo:** exigir pelo menos duas opções e índice correto válido.
- **Rastreabilidade:** RF03, RN05.
- **Pré-condições:** proprietário autenticado e quiz draft.
- **Dados:** `options: ["Única"]`, `correctOption: 0`.
- **Passos:** 1. Enviar `POST /api/quizzes/{id}/questions`.
- **Esperado:** `400`; pergunta não adicionada.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-QUIZ-006 — Publicar quiz vazio (N)
- **Objetivo:** impedir publicação sem pergunta.
- **Rastreabilidade:** RF04, RN06.
- **Pré-condições:** proprietário autenticado; quiz draft vazio.
- **Dados:** ID do rascunho.
- **Passos:** 1. Enviar `POST /api/quizzes/{id}/publish`.
- **Esperado:** `422`; status permanece draft.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-QUIZ-007 — Publicar quiz com pergunta válida (P)
- **Objetivo:** tornar desafio disponível após conteúdo válido.
- **Rastreabilidade:** RF03, RF04, RN05, RN06.
- **Pré-condições:** draft próprio com pergunta válida.
- **Dados:** enunciado `2+2?`; opções `3`, `4`; correta `1`.
- **Passos:** 1. Adicionar pergunta. 2. Publicar. 3. Listar quizzes públicos.
- **Esperado:** `201` na pergunta, `200` na publicação, quiz em `/api/quizzes`.
- **Obtido/status/evidência:** pergunta adicionada e quiz apareceu publicado na listagem por Playwright e CT-WEB-QUIZ-001 / Aprovado / sem captura adicional.

### CT-QUIZ-008 — Editar pergunta em rascunho (P)
- **Objetivo:** permitir ao proprietário corrigir enunciado, opções e alternativa correta antes da publicação.
- **Rastreabilidade:** RF03, RN04–RN05.
- **Pré-condições:** quiz draft próprio com pergunta existente.
- **Dados:** alterar enunciado para `Atualizada?`, opções `A/B`, correta `1`.
- **Passos:** 1. Autenticar como proprietário. 2. Enviar `PATCH /api/quizzes/{id}/questions/{questionId}`. 3. Consultar a pergunta.
- **Esperado:** `200`; valores atualizados. Em quiz publicado, edição é rejeitada com `409`.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

## Participação, resultado e ranking

### CT-PLAY-001 — Participação com todas corretas (P)
- **Objetivo:** calcular pontuação e percentual.
- **Rastreabilidade:** RF06, RF07, RN09, RN10.
- **Pré-condições:** usuário não proprietário autenticado; quiz publicado com 2 perguntas.
- **Dados:** respostas `[1,1]`.
- **Passos:** 1. Enviar `POST /api/quizzes/{id}/attempts`. 2. Consultar resultado.
- **Esperado:** `201`, `score:2`, `total:2`, `percentage:100`; resultado equivalente.
- **Obtido/status/evidência:** API retornou 2/2 e 100%; Cypress repetiu o fluxo; exploração Playwright anterior exibiu 1/1 e 100% / Aprovado / evidência automatizada no log e relatório.

### CT-PLAY-002 — Respostas incompletas (N)
- **Objetivo:** exigir uma opção válida por questão.
- **Rastreabilidade:** RF06, RN09.
- **Pré-condições:** usuário apto a participar.
- **Dados:** quiz com 2 perguntas; respostas `[1]`.
- **Passos:** 1. Enviar participação incompleta. 2. Conferir lista de participações.
- **Esperado:** `400`; participação não registrada.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-PLAY-003 — Repetir participação (N)
- **Objetivo:** impedir segunda tentativa.
- **Rastreabilidade:** RF06, RN08.
- **Pré-condições:** usuário já participou daquele quiz.
- **Dados:** novas respostas `[0,0]`.
- **Passos:** 1. Enviar nova participação. 2. Consultar resultado original.
- **Esperado:** `409`; resultado original inalterado.
- **Obtido/status/evidência:** API retornou 409 na segunda participação, preservando a primeira / Aprovado / `npm run test:api`.

### CT-PLAY-004 — Proprietário tenta jogar (N)
- **Objetivo:** impedir auto participação.
- **Rastreabilidade:** RF06, RN07.
- **Pré-condições:** usuário autenticado é proprietário do quiz publicado.
- **Dados:** respostas válidas.
- **Passos:** 1. Enviar participação como proprietário.
- **Esperado:** `403`; tentativa não criada.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-PLAY-005 — Gabarito não exposto publicamente (N)
- **Objetivo:** proteger resposta correta.
- **Rastreabilidade:** RF05, RF06, RN07.
- **Pré-condições:** quiz publicado com alternativa correta definida.
- **Dados:** `GET /api/quizzes/{id}` sem sessão.
- **Passos:** 1. Ler JSON do quiz. 2. Procurar propriedade `correctOption`.
- **Esperado:** propriedade ausente em todas as perguntas.
- **Obtido/status/evidência:** propriedade `correctOption` ausente no detalhe público / Aprovado / `npm run test:api`.

### CT-RANK-001 — Ordenação por percentual e desempates (P)
- **Objetivo:** validar critérios do ranking.
- **Rastreabilidade:** RF08, RN10.
- **Pré-condições:** ao menos três participações com percentuais iguais e distintos.
- **Dados:** resultados 100%, 50% cedo, 50% tarde.
- **Passos:** 1. Consultar `GET /api/ranking`. 2. Comparar ordem, horário e nome.
- **Esperado:** percentual decrescente; no empate, horário crescente e depois nome crescente.
- **Obtido/status/evidência:** API ordenou participações do fixture por 100% antes de 0%; regra horária/nome não foi coberta nesta execução / Aprovado parcial para ordem primária; pendente desempate / `npm run test:api`.

### CT-DOC-001 — Swagger acessível (P)
- **Objetivo:** validar documentação de API renderizada.
- **Rastreabilidade:** RF09.
- **Pré-condições:** aplicação iniciada.
- **Dados:** `/api-docs` e `/api-docs/openapi.yaml`.
- **Passos:** 1. Abrir `/api-docs`. 2. Abrir especificação YAML.
- **Esperado:** página Swagger renderiza e YAML apresenta endpoints documentados.
- **Obtido/status/evidência:** página HTML/título carregou, `.swagger-ui` não renderizou; CSS/JS retornaram 404/MIME inválido / Reprovado / BUG-DOC-001 e `evidencias/BUG-DOC-001-swagger-inoperante.png`.

