# Quiz participation cases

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

### CT-PLAY-006 — Uma resposta incorreta e nenhuma correta (M · COMB)
- **Objetivo/rastreabilidade:** validar score 0 e score parcial; RF06/RF07/RN10.
- **Pré-condição/dados:** published com duas perguntas; respostas `[0,0]` (nenhuma correta) e `[1,0]` (uma correta).
- **Passos:** usar dois participantes inéditos; enviar respostas; ler score/total/percentage.
- **Esperado:** valores exatos respectivamente 0/2/0% e 1/2/50%.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-007 — Vetor de resposta curto, longo e não numérico (M · BVA/EP)
- **Objetivo/rastreabilidade:** validar cardinalidade e tipo; RF06/RN09.
- **Pré-condição/dados:** quiz com duas questões; vetores `[0]`, `[0,1,0]`, `["0",1]`.
- **Passos:** enviar cada vetor sob sessões participantes diferentes; consultar tentativas do quiz.
- **Esperado:** cada envio inválido retorna 400 e não grava tentativa.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-008 — Índice de resposta nas fronteiras (M · BVA)
- **Objetivo/rastreabilidade:** validar índice permitido e fora do conjunto; RF06/RN09.
- **Pré-condição/dados:** pergunta com opções 0–3; submissões `-1`, `0`, `3`, `4`.
- **Passos:** usar participante elegível distinto por tentativa; enviar vetor de tamanho correto; consultar resultado.
- **Esperado:** 0 e 3 válidos; -1 e 4 rejeitados sem participação registrada.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-009 — Anônimo, autor, quiz fechado e quiz draft (M · DT)
- **Objetivo/rastreabilidade:** validar elegibilidade por sessão, autoria e estado; RF06/RN07.
- **Pré-condição/dados:** draft, published e closed; sessão de dono, outro usuário e nenhuma.
- **Passos:** tentar `POST attempts` em cada estado/identidade; consultar estado da participação.
- **Esperado:** anônimo 401; dono do published 403; draft/closed 404; nenhum erro cria attempt.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-013 — Corpo de participação ausente ou malformado (M · EP/negativo)
- **Objetivo/rastreabilidade:** verificar robustez da submissão de respostas; RF06/RN09/RNF05.
- **Pré-condição/dados:** participante elegível e quiz publicado; testar sem body, sem `answers`, objeto no lugar de array e valor não numérico.
- **Passos:** submeter cada body em sessões/quiz isolados; consultar tentativa e resultado após cada envio.
- **Esperado:** entradas ausentes ou de tipo inválido recebem erro 4xx consistente; nenhuma tentativa parcial é criada.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-014 — Participação em quiz encerrado (M · STM/DT)
- **Objetivo/rastreabilidade:** testar elegibilidade no estado closed; RF04/RF06/RN06/RN07.
- **Pré-condição/dados:** quiz próprio publicado e depois encerrado; participante que ainda não tentou.
- **Passos:** encerrar como proprietário; tentar obter a tela de participação; enviar POST de answers; consultar tentativas e ranking.
- **Esperado:** quiz encerrado não aceita tentativa nem cria resultado; resposta ao participante segue a política documentada para recurso indisponível.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
