# BUG-DOC-001

# 🐞 BUG-DOC-001 — Swagger UI não carregava seus arquivos estáticos

## 🐞 Descrição do Defeito

Ao abrir a documentação Swagger, a estrutura HTML carregava, mas o CSS e os scripts não eram servidos na rota correta. A interface permanecia vazia/inutilizável apesar do título “Swagger UI”. O favicon padrão também retornava 404.

## 📋 Informações

| **Campo** | **Informação** |
|---|---|
| **ID** | BUG-DOC-001 |
| **Testador** | QA do projeto |
| **Data** | 26/11/2026 |
| **Prioridade** | Média |
| **Severidade** | Média |
| **Status** | Aberto e reproduzível; [Issue GitHub #1](https://github.com/LuciaHMrosa/QuizArena/issues/1) |
| **Requisito** | RF09 — Documentação da API |
| **Caso de Teste** | CT-DOC-001 |
| **Cenário** | CTN-DOC-UI |

## 🔐 Pré-Condições

- QuizArena iniciado localmente em `http://localhost:3000`.
- Abrir a tela da documentação da API.

## 🔄 Passos para Reprodução

1. Acessar `http://localhost:3000/api-docs`.
2. Abrir o console de erros do navegador.
3. Verificar o conteúdo da interface e carregar os recursos CSS/JS.

## ✅ Resultado Esperado

Swagger UI renderiza o contrato, com estilos e operações disponíveis; recursos e favicon retornam sucesso.

## ❌ Resultado Atual (após restaurar o comportamento defeituoso)

`swagger-ui.css`, `swagger-ui-bundle.js`, `swagger-ui-standalone-preset.js` e `swagger-ui-init.js` retornavam `404`/HTML, resultando em rejeição por MIME type. O navegador também solicitava favicons inexistentes.

## 🧪 Dados de Teste

| **Campo** | **Valor** |
|---|---|
| URL | `http://localhost:3000/api-docs` |
| CSS | `/swagger-ui.css` |
| JavaScript | `/swagger-ui-bundle.js`, `/swagger-ui-init.js` |

## 📸 Evidências

- Log real antes da correção: [`BUG-DOC-001-console.log`](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/BUG-DOC-001-console.log).
- Captura da interface inoperante após restaurar o defeito: [`BUG-DOC-001-swagger-inoperante.png`](https://github.com/LuciaHMrosa/QuizArena/blob/main/docs/evidencias/BUG-DOC-001-swagger-inoperante.png).

## 💻 Ambiente

- **Aplicação:** QuizArena local
- **Tipo:** Aplicação Web
- **Tecnologias:** Node.js 24.13.0 / Express / swagger-ui-express
- **Navegador:** Chromium do Playwright MCP

## 🔗 Rastreabilidade

- **RF09** — Documentar API
- **CTN-DOC-UI**
- **CT-DOC-001**

## 📌 Observação

Durante uma rodada anterior, a correção temporária montou `swaggerUi.serve` e `swaggerUi.setup` no middleware `/api-docs`; o reteste então renderizou 16 operações sem erros. A pedido da autora, o estado defeituoso foi restaurado para que BUG-DOC-001 continue reproduzível: o handler atual devolve HTML, porém não serve os assets na raiz.

**Prioridade/severidade:** média, pois a documentação visual fica inutilizável para consumidores da API, enquanto o YAML e os endpoints REST continuam disponíveis.

**Issue pública:** [BUG-DOC-001 #1](https://github.com/LuciaHMrosa/QuizArena/issues/1).


## GitHub issue

[Open BUG-DOC-001](https://github.com/LuciaHMrosa/QuizArena/issues/1)

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
