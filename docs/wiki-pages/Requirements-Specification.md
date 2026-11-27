# Requirements specification

# QuizArena — visão, requisitos e regras

## Objetivo e escopo

Aplicação web de quizzes que permite criar desafios, participar uma vez, consultar resultados e comparar desempenho. MVP de portfólio com sessão web e API REST no mesmo servidor e armazenamento em memória. Reiniciar o processo limpa as participações novas; não há banco externo, recuperação de senha, upload, moderação ou competição em tempo real.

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

## Requisitos não funcionais

| ID | Requisito | Critério de aceitação |
|---|---|---|
| RNF01 | Usabilidade e responsividade | Navegação disponível em desktop e mobile sem corte horizontal nas páginas principais |
| RNF02 | Acessibilidade básica | HTML semântico, labels associados, foco visível, controle por teclado e feedback com papel apropriado |
| RNF03 | Segurança básica | Hash bcrypt de senha, cookie HttpOnly/SameSite e autorização de proprietário no backend |
| RNF04 | Operabilidade | Inicialização com Node 20+, seed demo e documentação para instalar, iniciar e testar |
| RNF05 | Contrato | API retorna códigos HTTP coerentes e erros legíveis em JSON |

## Regras de negócio e critérios

| ID | Regra | Critério verificável |
|---|---|---|
| RN01 | Cadastro exige nome não vazio, e-mail válido e senha de ao menos 8 caracteres | Inválidos retornam HTTP 400; duplicado retorna 409 |
| RN02 | E-mail é trimado e normalizado para minúsculas | Cadastro repetido com caixa diferente retorna 409; login aceita caixa diferente |
| RN03 | Quiz novo inicia como rascunho; título possui 3–80 caracteres | Criação sem login retorna 401; título fora do limite retorna 400 |
| RN04 | Apenas proprietário altera estado/conteúdo do quiz | Outro usuário recebe 403 |
| RN05 | Pergunta requer enunciado, 2+ opções preenchidas e uma correta entre as opções | Inválidos retornam 400 |
| RN06 | Apenas rascunho com ao menos uma pergunta válida pode ser publicado; quiz publicado só pode ser encerrado pelo dono | Falha de publicação retorna 422; estado incompatível retorna 409 |
| RN07 | Apenas quiz publicado aceita participação; proprietário não joga o próprio quiz | Indisponível retorna 404; proprietário recebe 403 |
| RN08 | Uma participação por usuário e quiz | Repetição retorna 409 sem alterar a tentativa original |
| RN09 | Cada resposta deve apontar para uma opção existente e deve haver exatamente uma por pergunta | Envio incompleto ou índice inválido retorna 400 |
| RN10 | Pontuação é o número de respostas corretas; ranking usa percentual, horário e nome | Resposta contém score/total/percentage e ranking aplica ordenação definida |

## Fluxos principais

1. Cadastro/login → exploração → seleção do quiz → envio de todas respostas → resultado → ranking.
2. Login → criação de rascunho → pergunta e alternativas → publicação → listagem pública.
3. Login como outro usuário → tentativa de editar conteúdo alheio → bloqueio por autorização.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
