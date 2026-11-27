# ⚙️ Tecnologias e Arquitetura — QuizArena

## Tecnologias

Node.js 20+, Express, EJS, JavaScript, CSS, express-session, bcryptjs, OpenAPI 3, Cypress e Playwright MCP. A API usa o test runner nativo do Node.

## Arquitetura e funcionamento

A aplicação Express serve páginas EJS e endpoints REST JSON no mesmo processo. Usuários, quizzes e participações ficam em memória. A sessão usa segredo aleatório por processo, salvo configuração por SESSION_SECRET. A especificação OpenAPI está em docs/openapi.yaml.

## Limitações

Os dados não persistem após reiniciar o processo. Projeto didático para execução local.
