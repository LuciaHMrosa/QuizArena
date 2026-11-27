# Test plan

# Plano de testes — QuizArena 1.0

## Histórico

| Data | Versão | Alteração | Responsável |
|---|---|---|---|
| 26/11/2026 | 1.0 | Planejamento inicial, requisitos, regras e cobertura | QA do projeto |

## Introdução e objetivos

Validar os requisitos RF01–RF09 e RN01–RN10 nos fluxos de usuário, API e interface. Encontrar regressões nas regras de autorização, publicação e participação única. A execução é registrada em `[Execution report](Execution-Report)`; casos não executados permanecem identificados como não executados.

## Escopo

**Inclui:** autenticação, CRUD mínimo e ciclo de vida do quiz, perguntas, participação, resultado, ranking, erros da API, navegação e responsividade básica.

**Fora do escopo:** persistência entre reinícios, recuperação de senha, carga, acessibilidade certificada, segurança ofensiva, compatibilidade ampla entre navegadores e concorrência simultânea.

## Abordagem por tipo de teste

| Tipo | Estágio | Abordagem | Técnica | Ferramenta |
|---|---|---|---|---|
| API/integração | Integração | Caixa preta | Positivos, negativos, regras, status e corpo | Node test runner + fetch |
| Interface | Sistema | Caixa preta | Fluxos representativos e validações | Cypress |
| Exploratórios | Sistema | Caixa preta | Navegação, estado vazio, teclado e viewport | Playwright MCP |
| Contrato | Integração | Caixa preta | Conferência de endpoints e exemplos | Swagger UI/OpenAPI |

## Ambiente e dados

Node.js 20+, npm, navegador Chromium via Cypress e Playwright MCP. Servidor local em `http://localhost:3000`; estado mantido em memória. Contas de teste são criadas durante cada execução com dados fictícios. Suítes devem usar e-mails únicos e dados descartáveis.

## Critérios

- **Entrada:** dependências instaladas; aplicação inicia e `/health` retorna `200`.
- **Saída:** casos executados têm resultado real registrado; falhas confirmadas são investigadas e vinculadas a issue ou observação. Não há limiar artificial de aprovação.
- **Bloqueio:** ferramenta indisponível, ambiente fora do ar ou dado essencial inacessível. Informar motivo sem converter bloqueio em reprovação.
- **Severidade:** crítica (bloqueia função central/dados), alta (regra central contornável), média (impacto funcional parcial), baixa (cosmético/alternativa simples).

## Riscos e limitações

Armazenamento volátil e sessão padrão em memória são apenas didáticos. O servidor não deve receber tráfego de produção. Uma execução local isolada não prova compatibilidade universal. O inventário completo do Wiki ArenaCup não ficou acessível; formatos de teste a seguir são uma adaptação consciente.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
