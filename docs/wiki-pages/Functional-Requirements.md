# Functional requirements

## Requisitos funcionais

| ID | Requisito | Critério de aceitação |
|---|---|---|
| RF01 | Cadastro e autenticação | Usuário cadastra nome, e-mail válido e senha com 8+ caracteres; e-mail normalizado e único; login cria sessão, logout encerra |
| RF02 | Gerenciar quiz | Autenticado cria rascunho; dono edita; somente rascunho sem tentativas pode ser excluído |
| RF03 | Gerenciar perguntas | Dono adiciona pergunta com texto, 2+ opções e índice correto válido; pergunta revela gabarito apenas ao criador |
| RF04 | Publicar e encerrar | Somente dono publica rascunho não vazio; somente dono encerra quiz publicado |
| RF05 | Explorar | Lista e detalhe apresentam quiz publicado e nunca expõem índice correto |
| RF06 | Participar | Usuário autenticado não proprietário envia uma resposta válida por pergunta, uma única vez, enquanto publicado |
| RF07 | Resultado | Participação retorna acertos, total e percentual; usuário consulta seu próprio resultado |
| RF08 | Ranking | Ordena percentual decrescente; empate por horário de conclusão crescente; persistindo empate, nome crescente |
| RF09 | Documentar API | `/api-docs` exibe contrato OpenAPI YAML; `/health` informa disponibilidade |

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
