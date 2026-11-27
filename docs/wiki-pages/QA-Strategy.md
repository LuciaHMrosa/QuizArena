# QA strategy

# Estratégia de testes — QuizArena

## Níveis e foco

| Nível | Foco | Seleção | Execução |
|---|---|---|---|
| API/integração | Contrato, autenticação, autorização, invariantes e pontuação | Rotas críticas e limites negativos | `node --test` + fetch, estado isolado por processo |
| Web ponta a ponta | Caminho de cadastro, participação, documentação e layout mobile | Caminhos representativos de usuário | Cypress com seletores semânticos e estado seed |
| Exploratórios | Estados vazios, navegação, mensagens, responsividade e teclado | Exploratório orientado a risco | Playwright MCP no servidor real local |
| Contrato documental | Compatibilidade entre OpenAPI e rotas | Conferência dos métodos, esquemas e status | Swagger UI e YAML |

## Prioridade por risco

1. Autenticação, sessão e autorização do proprietário.
2. Publicação e elegibilidade para participar.
3. Respostas, tentativa única e integridade da pontuação.
4. Ocultação do gabarito.
5. Ranking e desempates.
6. Usabilidade, responsividade e documentação.

## Automação

Automatizar verificações estáveis de regras repetíveis. Testes de API criam sessões e dados; Cypress verifica interação pelo navegador e layout. A suíte não substitui exploração visual; seletor e asserção devem afirmar comportamento de negócio. Falha de infraestrutura deve ser triada antes de registrar defeito de produto.

## Gestão de defeitos

Usar prefixo por domínio (`BUG-AUTH`, `BUG-QUIZ`, `BUG-PLAY`, `BUG-RANK`, `BUG-UI`). Classificar severidade pela consequência observada, prioridade pela urgência e relacionar RF/RN, CTN e CT. Issue só é aberta após reprodução; suspeita sem reprodução fica como observação pendente.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
