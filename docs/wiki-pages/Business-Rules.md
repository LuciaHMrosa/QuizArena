# Business rules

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

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
