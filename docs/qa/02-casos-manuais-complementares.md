# Catálogo manual complementar

Casos complementares aos CTs de `docs/03-cenarios-e-casos.md`. Todos têm passos, dados e esperado reproduzíveis. `Obtido: Pendente · Status: NE · Evidência: não capturada`. Atualize um por um durante a execução. Tipo `M` significa manual estruturado; `E` significa exploratório roteirizado. Técnicas: EP, BVA, DT, STM, UC, COMB (combinações), INT (integração), COMP (compatibilidade).

## Cadastro, login e sessão

### CT-AUTH-005 — Nome no limite inferior (M · BVA)
- **Objetivo/rastreabilidade:** validar fronteira do nome; RF01/RN01.
- **Pré-condição/dados:** sessão limpa; nome `A`, e-mail `auth005@example.test`, senha `SenhaForte123`.
- **Passos:** abrir cadastro; enviar os valores; comparar o resultado web com `POST /api/auth/register` para os mesmos dados.
- **Esperado:** front e API aplicam o mesmo limite documentado; entrada aceita ou rejeitada de forma consistente, sem conta parcial.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-006 — Nome vazio e espaços (M · EP/BVA)
- **Objetivo/rastreabilidade:** validar classe inválida de nome; RF01/RN01.
- **Pré-condição/dados:** `name="   "`, e-mail válido inédito, senha `SenhaForte123`.
- **Passos:** enviar primeiro por API; repetir no cadastro web; consultar `/api/auth/me` e tentar login.
- **Esperado:** rejeição clara; nenhum usuário criado e nenhuma sessão autenticada.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-007 — Senha nos limites 7 e 8 (M · BVA)
- **Objetivo/rastreabilidade:** conferir o limiar mínimo; RF01/RN01.
- **Pré-condição/dados:** duas contas/e-mails inéditos; senhas `Senha12` e `Senha123`.
- **Passos:** enviar os cadastros; comparar status HTTP e feedback da tela.
- **Esperado:** 7 caracteres rejeitados e 8 aceitos de forma consistente entre web e API.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-008 — Login com caixa e espaços nas extremidades (M · EP)
- **Objetivo/rastreabilidade:** verificar normalização prevista do e-mail; RF01/RN02.
- **Pré-condição/dados:** conta `auth008@example.test` / `SenhaForte123`; login ` AUTH008@EXAMPLE.TEST `.
- **Passos:** sair; informar o e-mail com caixa alta e espaços; enviar; consultar `/api/auth/me`.
- **Esperado:** normalização trim/lowercase mantém a autenticação conforme RN02.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-009 — Login de usuário inexistente e senha incorreta (M · EP)
- **Objetivo/rastreabilidade:** separar duas classes inválidas sem revelar qual credencial existe; RF01.
- **Pré-condição/dados:** `inexistente009@example.test` / `SenhaForte123`; conta existente com senha `Errada123`.
- **Passos:** tentar login nas duas combinações; comparar status, mensagem e estado da sessão.
- **Esperado:** ambas recusadas, sem sessão e sem exposição desnecessária sobre a existência da conta.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-010 — Identidade e logout via UI/API (M · UC/INT)
- **Objetivo/rastreabilidade:** validar ciclo completo de sessão; RF01.
- **Pré-condição/dados:** conta criada para o teste com senha fictícia de pelo menos 8 caracteres.
- **Passos:** entrar pela UI; verificar saudação; consultar `/api/auth/me`; sair; repetir consulta e abrir página protegida.
- **Esperado:** identidade consistente; logout invalida cookie/sessão e página protegida redireciona ao login.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

## Quiz: campos, autorização e ciclo de vida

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

### CT-QUESTION-001 — Duas e quatro alternativas válidas (M · BVA)
- **Objetivo/rastreabilidade:** validar mínimo e máximo suportados pela interface; RF03/RN05.
- **Pré-condição/dados:** drafts próprios; pergunta `Qual opção?`; primeiro vetor de 2 opções, depois 4.
- **Passos:** adicionar pergunta em cada draft com índice correto 0 e último índice; consultar detalhes como dono.
- **Esperado:** duas e quatro opções preenchidas são aceitas; índice correto pertence ao vetor.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUESTION-002 — Enunciado e alternativas em branco (M · EP)
- **Objetivo/rastreabilidade:** validar campos vazios e whitespace; RF03/RN05.
- **Pré-condição/dados:** prompt vazio/`"   "`; opções com uma vazia entre duas preenchidas.
- **Passos:** enviar cada combinação no endpoint de perguntas e pela UI; recarregar draft.
- **Esperado:** rejeição 400 com feedback; nenhuma pergunta inválida é armazenada.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUESTION-003 — Índice correto abaixo, dentro e acima do limite (M · BVA)
- **Objetivo/rastreabilidade:** validar fronteiras do índice correto; RF03/RN05.
- **Pré-condição/dados:** duas opções; índices -1, 0, 1 e 2.
- **Passos:** enviar quatro tentativas para drafts limpos; consultar quantidade de questões.
- **Esperado:** 0 e 1 aceitos; -1 e 2 rejeitados; dados inválidos não alteram o draft.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUESTION-004 — Proprietário edita conteúdo e gabarito (M · UC)
- **Objetivo/rastreabilidade:** validar edição de pergunta em draft; RF03/RN04–RN05.
- **Pré-condição/dados:** pergunta inicial `2+2?`, opções `4/5`, índice 0; atualização `3+3?`, opções `6/7`, índice 0.
- **Passos:** criar pergunta; PATCH pergunta; consultar detalhe como dono.
- **Esperado:** 200 e todos os campos persistidos na mesma execução.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUESTION-005 — Editar pergunta de outro quiz e após publicação (M · DT/STM)
- **Objetivo/rastreabilidade:** testar autoria e imutabilidade após publicar; RF03/RN04/RN09.
- **Pré-condição/dados:** pergunta em draft A; pergunta em published A; sessão B.
- **Passos:** B tenta PATCH pergunta do draft; A tenta PATCH pergunta publicada; comparar conteúdo original.
- **Esperado:** 403 para B; 409 para published; conteúdo não muda.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUESTION-006 — Remover pergunta do rascunho (M · UC)
- **Objetivo/rastreabilidade:** validar solicitação atual de remoção de pergunta; requisito de revisão funcional.
- **Pré-condição/dados:** rascunho próprio com duas perguntas identificáveis.
- **Passos:** abrir editor; localizar ação de remoção na primeira pergunta; executar; reabrir editor e consultar API.
- **Esperado:** pergunta selecionada é removida do draft, a outra permanece; remoção é negada após publicação.
- **Obtido/status/evidência:** Pendente / NE até reproduzir; registrar ausência de ação/rota se confirmado.

## Participação, pontuação e resultado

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

### CT-PLAY-010 — Participação repetida e resultado próprio/terceiro (M · DT/STM)
- **Objetivo/rastreabilidade:** garantir tentativa única e privacidade; RF06/RF07/RN08.
- **Pré-condição/dados:** usuário A participou com 1/2; usuário B nunca participou.
- **Passos:** A reenvia respostas; A consulta resultado; B consulta resultado de A; anônimo consulta resultado.
- **Esperado:** duplicidade 409; A obtém score; B recebe 404; anônimo 401.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-011 — Resultado do proprietário e quiz sem participação (M · EP)
- **Objetivo/rastreabilidade:** validar visão agregada do dono e resultado inexistente de participante; RF07.
- **Pré-condição/dados:** quiz publicado sem attempts; sessão do dono e participante sem attempt.
- **Passos:** dono consulta results; participante consulta results; comparar bodies.
- **Esperado:** dono vê total zero; participante recebe 404 sem dados alheios.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-012 — Resultado percentual com divisão não inteira (M · BVA/COMB)
- **Objetivo/rastreabilidade:** conferir arredondamento percentual; RF07/RN10.
- **Pré-condição/dados:** quiz com 3 perguntas; uma resposta correta.
- **Passos:** enviar respostas completas com score 1; consultar endpoint e tela do resultado.
- **Esperado:** score 1/3 e percentual arredondado conforme regra documentada (34% se arredondamento inteiro convencional); comparar UI/API.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

## Ranking, API, integração e interface

### CT-RANK-002 — Empate por horário e nome (M · COMB)
- **Objetivo/rastreabilidade:** testar critérios secundários do ranking; RF08/RN10.
- **Pré-condição/dados:** duas participações com mesmo percentual e timestamps iguais; nomes `Ana` e `Bia`.
- **Passos:** criar participações com fixture controlada; GET `/api/ranking`; repetir consulta.
- **Esperado:** horário crescente; em empate de horário, nome crescente; ordem estável entre chamadas.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-RANK-003 — Ranking vazio e múltiplos quizzes (M · EP/INT)
- **Objetivo/rastreabilidade:** validar estado vazio e agregação global; RF08.
- **Pré-condição/dados:** ambiente sem attempts; depois uma tentativa em dois quizzes distintos.
- **Passos:** abrir UI ranking vazio; criar tentativas; recarregar `/api/ranking` e tela.
- **Esperado:** vazio comunica ausência de participação; ranking agregado sem misturar score/total de quizzes diferentes.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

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

### CT-AUTH-011 — Reutilização do cookie após logout (M · STM/segurança)
- **Objetivo/rastreabilidade:** verificar se o cookie que autenticou uma sessão continua aceito depois do logout; RF01/RNF03.
- **Pré-condição/dados:** conta de teste nova; capturar o valor integral do cookie antes do logout.
- **Passos:** registrar ou autenticar; salvar o cookie; consultar `/api/auth/me`; executar logout; repetir `/api/auth/me` reutilizando exatamente o cookie antigo.
- **Esperado:** sessão encerrada; cookie antigo não restaura identidade e recebe 401.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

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

### CT-QUESTION-007 — Matriz de edição por autoria e estado (M · DT/STM)
- **Objetivo/rastreabilidade:** avaliar a interação entre proprietário, não proprietário, draft e published; RF03/RN04/RN05.
- **Pré-condição/dados:** pergunta válida em draft A e outra pergunta publicada de A; cookies de A, B e anônimo.
- **Passos:** cada ator tenta PATCH nos dois estados; reler perguntas como proprietário após cada solicitação.
- **Esperado:** somente A edita draft; B recebe 403, anônimo 401 e edição após publicação 409; dados originais permanecem nos pedidos recusados.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-QUESTION-008 — Tipo e limites do índice da alternativa correta (M · EP/BVA)
- **Objetivo/rastreabilidade:** conferir índice correto numérico e suas fronteiras; RF03/RN05.
- **Pré-condição/dados:** draft limpo, duas opções preenchidas; valores `-1`, `0`, `1`, `2`, `"0"`, `null`.
- **Passos:** enviar uma criação por valor; consultar o total de perguntas e os dados aceitos.
- **Esperado:** apenas inteiros 0 e 1 são válidos; demais valores são rejeitados sem armazenar pergunta inválida.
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

### CT-RESULT-002 — Acesso a resultado sem autenticação e por terceiro (M · DT/privacidade)
- **Objetivo/rastreabilidade:** validar a privacidade do resultado individual; RF07/RNF03.
- **Pré-condição/dados:** participante A com tentativa; usuário B autenticado sem tentativa; contexto anônimo.
- **Passos:** consultar resultados como A, B, proprietário do quiz e anônimo; comparar status e campos retornados.
- **Esperado:** A consulta o próprio resultado; B e anônimo não obtêm dados individuais de A. A visão do proprietário limita-se a informações agregadas permitidas.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-INT-002 — Isolamento de sessão entre duas contas (M · INT/segurança)
- **Objetivo/rastreabilidade:** conferir isolamento de identidade entre cookies em requests concorrentes/sequenciais; RF01/RF02/RNF03.
- **Pré-condição/dados:** duas contas A e B; quiz draft pertencente a A; cookies independentes.
- **Passos:** alternar requests autenticadas de A e B para `/api/auth/me`; tentar mutação como B; reler como A; repetir sem cookie.
- **Esperado:** cada cookie identifica apenas sua conta; B recebe 403, anônimo 401 e nenhuma resposta mistura identidade ou altera o quiz.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

