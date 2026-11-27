# Questions and alternatives cases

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

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
