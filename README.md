# QuizArena

Aplicação web para criar quizzes, participar de desafios e acompanhar resultados. Projeto independente de portfólio que demonstra implementação full stack e processo de QA rastreável, inspirado na organização do [ArenaCup](https://github.com/LuciaHMrosa/PPP-Mentoria-ArenaCup/).

## Objetivo

Manter um MVP simples para que o foco esteja em requisitos, regras de negócio, testes manuais e automatizados, investigação e documentação de qualidade. O QuizArena é um projeto didático, não uma aplicação pronta para produção.

## Funcionalidades

- Cadastro, login, logout e identificação de sessão.
- Criação de quiz em rascunho e inclusão de perguntas e alternativas.
- Publicação e encerramento de quizzes.
- Listagem e participação única em quiz publicado.
- Cálculo e consulta de resultado.
- Ranking global por percentual, horário de conclusão e nome.
- API REST e Swagger UI.

## Tecnologias

Node.js 20+, Express, EJS, JavaScript, CSS, `express-session`, bcryptjs e OpenAPI 3. Testes da API usam o test runner nativo do Node; fluxos de interface usam Cypress. O Playwright MCP é destinado à exploração manual solicitada.

## Requisitos para execução

- Node.js 20 ou superior e npm.
- Cypress baixa o navegador de teste na primeira instalação; o teste automatizado web requer ambiente gráfico compatível.

## Instalação e inicialização

```bash
npm install
npm start
```

Abra `http://localhost:3000`. Para outra porta, use `PORT=3001 npm start` (PowerShell: `$env:PORT=3001; npm start`). Para desenvolvimento com reinício automático: `npm run dev`.

### Primeira utilização

Cadastre uma conta própria pela interface. O quiz de exemplo “Conhecimentos gerais” já vem publicado e pode ser respondido após criar sua conta.

## API e Swagger

- Saúde: `GET /health`
- API: `/api`
- Swagger UI: `/api-docs`
- YAML: `/api-docs/openapi.yaml` e `docs/openapi.yaml`
- Endpoints cobrem autenticação, quizzes, perguntas, publicação/encerramento, participações, resultados e ranking. As rotas protegidas usam cookie de sessão `connect.sid`.

## Testes

```bash
npm run test:api
npm run test:e2e
npm test
```

`test:e2e` precisa da aplicação disponível em `http://localhost:3000` (`npm start` em outro terminal). Os testes da API iniciam um servidor efêmero. Relatórios e resultados efetivos estão em [`docs/04-relatorio-execucao.md`](docs/04-relatorio-execucao.md), com resultados por ID em [`docs/qa/04-casos-automatizados-execucao.md`](docs/qa/04-casos-automatizados-execucao.md). A aplicação está intencionalmente mantida com quatro defeitos reproduzíveis; consulte `docs/defeitos/`.

## Estrutura

```text
app.js                  rotas web e REST
src/store.js            estado em memória e seed
views/                  telas EJS
public/css/              identidade visual responsiva
docs/openapi.yaml        contrato OpenAPI
docs/                    requisitos e artefatos de QA rastreáveis
tests/api/                integração da API
tests/web/                fluxos Cypress
```

## Decisões e limitações

O store e a sessão padrão são em memória: reiniciar o servidor perde novos usuários, quizzes e participações. O seed é recriado a cada início. Não existe persistência, recuperação de senha, OAuth, CSRF token ou gestão de perfis. Use somente em ambiente local/didático; configurar um segredo de sessão forte é necessário fora do ambiente local.

## Documentação de QA

Comece pela [análise ArenaCup](docs/00-analise-arenacup.md), depois consulte [requisitos e regras](docs/01-visao-e-requisitos.md), [política de testes](docs/05-politica-de-testes.md), [estratégia](docs/06-estrategia-de-testes.md), [plano](docs/02-plano-de-testes.md), [casos principais](docs/03-cenarios-e-casos.md), [casos manuais complementares](docs/qa/02-casos-manuais-complementares.md), [aplicação das técnicas](docs/qa/01-aplicacao-tecnicas.md), [missões exploratórias](docs/qa/03-missoes-exploratorias.md), [resultados automatizados](docs/qa/04-casos-automatizados-execucao.md), [matriz](docs/04-matriz-rastreabilidade.md), [seleção de automação](docs/07-selecao-automacao.md), [métricas](docs/08-metricas.md), [relatório de execução](docs/04-relatorio-execucao.md), [relatório final](docs/09-relatorio-final-qa.md) e [modelo de defeito](docs/templates/issue-defeito.md). Os quatro defeitos confirmados e preservados estão em `docs/defeitos/`. A análise documenta que o Wiki do ArenaCup retornou 404; o formato detalhado de casos é declarado como adaptação, não cópia do Wiki.

## GitHub

O diretório local está preparado para publicação independente. Nesta sessão não há ação de criação de repositório no conector GitHub disponível; portanto nenhum repositório, Wiki ou Pull Request é declarado como criado. Depois de criar `LuciaHMrosa/QuizArena` no GitHub, conecte o remoto e envie a branch:

```bash
git remote add origin https://github.com/LuciaHMrosa/QuizArena.git
git push -u origin main
```

O material para copiar ao Wiki permanece em `docs/`; uma Wiki hospedada e Issues devem ser criadas após publicação e apenas quando houver defeitos reais confirmados.
