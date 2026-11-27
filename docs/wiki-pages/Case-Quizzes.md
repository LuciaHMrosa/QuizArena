# Quiz lifecycle cases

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

### CT-QUIZ-009 — Título 2/3/80/81 caracteres (M · BVA)
- **Objetivo/rastreabilidade:** verificar mínimo e máximo do título; RF02/RN03.
- **Pré-condição/dados:** sessão válida; títulos de comprimento 2, 3, 80 e 81, sem espaços externos.
- **Passos:** enviar quatro `POST /api/quizzes`; guardar status e contar quizzes após cada tentativa.
- **Esperado:** 2 e 81 rejeitados; 3 e 80 aceitos; somente dois registros válidos.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-010 — Título vazio, espaços e trim (M · EP)
- **Objetivo/rastreabilidade:** testar texto ausente, whitespace e espaços periféricos; RF02/RN03.
- **Pré-condição/dados:** títulos `""`, `"   "`, `"  Quiz QA  "`.
- **Passos:** criar um quiz para cada valor; consultar listagem e detalhe do criado.
- **Esperado:** vazios/whitespace rejeitados; título válido é normalizado sem espaços externos.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-011 — Editar rascunho próprio (M · UC)
- **Objetivo/rastreabilidade:** confirmar edição de dados e persistência no processo; RF02/RN03.
- **Pré-condição/dados:** draft próprio `Quiz Antigo`; novo título `Quiz Atualizado`, descrição `Descrição revisada`.
- **Passos:** criar rascunho; enviar `PATCH /api/quizzes/{id}`; consultar o mesmo ID e `/api/quizzes`.
- **Esperado:** 200, valores atualizados no detalhe do dono e draft ausente da lista pública.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-012 — Não proprietário e anônimo tentam editar/excluir (M · DT)
- **Objetivo/rastreabilidade:** validar autorização nas duas operações; RF02/RN04.
- **Pré-condição/dados:** draft do usuário A; sessão de B e depois sem cookie.
- **Passos:** B envia PATCH e DELETE; repetir sem cookie; consultar draft como A.
- **Esperado:** B recebe 403, anônimo 401; título e existência do draft permanecem inalterados.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-013 — Exclusão de draft e bloqueio de quiz publicado (M · DT/STM)
- **Objetivo/rastreabilidade:** cobrir exclusão permitida e estado incompatível; RF02/RN04.
- **Pré-condição/dados:** dois drafts próprios, um permanece draft e outro é publicado com uma pergunta.
- **Passos:** DELETE primeiro draft; tentar DELETE no publicado; consultar ambos por ID/lista.
- **Esperado:** draft removido com 204; publicado rejeitado com 409 e continua disponível.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-014 — Publicação: dono, vazio e repetição (M · DT/STM)
- **Objetivo/rastreabilidade:** testar decisão de publicação por autoria e conteúdo; RF04/RN06.
- **Pré-condição/dados:** draft vazio; draft de A com uma pergunta; sessão A, sessão B e anônimo.
- **Passos:** tentar publicar draft vazio; B e anônimo publicam draft de A; A publica; A repete.
- **Esperado:** vazio 422; B 403; anônimo 401; primeira publicação 200; repetição 409.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-015 — Encerramento e transições inválidas (M · STM)
- **Objetivo/rastreabilidade:** cobrir published→closed e operações repetidas; RF04/RN06.
- **Pré-condição/dados:** draft próprio e publicado próprio; sessões A, B e anônimo.
- **Passos:** encerrar draft; B e anônimo encerram quiz publicado; A encerra e repete; consultar lista pública.
- **Esperado:** transição só é permitida a A em published; erros preservam estado; closed sai da listagem.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-016 — Listagem/detalhe por estado e gabarito (M · EP/DT)
- **Objetivo/rastreabilidade:** verificar exposição pública somente do estado elegível e proteção do gabarito; RF05/RN06.
- **Pré-condição/dados:** um draft, um published com resposta certa e um closed.
- **Passos:** GET lista pública; GET detalhe para cada ID; pesquisar `correctOption` em todo JSON público.
- **Esperado:** somente published aparece e tem detalhe público; draft/closed retornam 404; gabarito ausente.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

## Perguntas e alternativas

### CT-QUIZ-017 — Excluir quiz após tentativa registrada (M · EP/DT)
- **Objetivo/rastreabilidade:** validar a restrição de exclusão por estado de participação; RF02/RN04.
- **Pré-condição/dados:** quiz publicado próprio, uma pergunta e uma tentativa registrada por participante.
- **Passos:** tentar excluir quiz publicado; encerrar se permitido; tentar excluir quiz encerrado; consultar o registro e a participação após cada resposta.
- **Esperado:** quiz com tentativa não é excluído; tentativa e referências permanecem íntegros. Registrar os status HTTP e estado final.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUIZ-018 — Fronteiras do título na edição (M · BVA)
- **Objetivo/rastreabilidade:** comparar validação do título na criação e na edição; RF02/RN03.
- **Pré-condição/dados:** draft próprio; novos títulos com 2, 3, 80 e 81 caracteres.
- **Passos:** enviar PATCH para cada comprimento; após cada resposta, reler o quiz e comparar o título armazenado.
- **Esperado:** comprimentos 3 e 80 são aceitos; 2 e 81 são rejeitados; rejeição não altera o título anterior.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
