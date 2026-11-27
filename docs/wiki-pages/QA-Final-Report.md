# QA final report

# Relatório final de QA — QuizArena

**Status:** revisão local concluída; aplicação mantida com defeitos confirmados reprodutíveis. Nenhuma publicação remota realizada.

## Escopo e inventário

Foram documentados 63 casos manuais/estruturados (19 na matriz principal e 44 complementares), além de 22 testes de API e 7 de Cypress. A documentação aplica particionamento de equivalência, valores-limite, tabelas de decisão, transições de estado, casos de uso, negativos, combinações, integração, autorização, persistência entre requests e responsividade. Casos manuais e exploratórios permanecem separados das suítes automatizadas.

## Execução

- **API:** 22 executados; 19 passaram, 3 falharam, 0 bloqueados.
- **Cypress:** 7 executados; 5 passaram, 2 falharam, 0 bloqueados.
- **Playwright MCP:** EX-01 parcialmente executada; confirmou problemas em remoção de pergunta e Swagger. EX-02 responsiva/compatibilidade ampla ainda não executada integralmente.
- **Catálogo manual:** 7 casos com resultado registrado na matriz principal (5 passaram, 1 parcial e 1 falhou); demais casos estão não executados. Não considerar planejamento como execução.

## Defeitos confirmados

1. **BUG-DOC-001:** assets CSS/JS do Swagger retornam 404/MIME incompatível; UI não renderiza operações.
2. **BUG-QUESTION-001:** editor não oferece remoção de pergunta e endpoint DELETE responde 404.
3. **BUG-API-001:** campo numérico `name` é aceito no cadastro (201 em vez de 400).
4. **BUG-API-002:** alternativas numéricas são convertidas e aceitas (201 em vez de 400).

Todos permanecem abertos e reproduzíveis; registros detalhados estão em `docs/defeitos/` e vinculados às [quatro Issues públicas](https://github.com/LuciaHMrosa/QuizArena/issues). Os testes com falha são resultados esperados da suíte de QA diante dos defeitos.

## Limitações

O store é em memória; CT-API-INT-001 demonstra consistência entre requests durante o processo, não após reinício. A exploração por compatibilidade ainda não cobriu todas as telas em desktop, tablet e mobile. Performance, concorrência e segurança ofensiva não foram avaliadas. A matriz completa de execução, dados, evidências e técnicas está em `docs/[Execution report](Execution-Report)` e `docs/qa/`.

## Conclusão

O material local está preparado para revisão como projeto de prática de QA, com resultados atuais e defeitos preservados. Não se recomenda declarar o build sem defeitos: há quatro defeitos confirmados e cobertura planejada ainda não executada. A publicação no GitHub aguarda autorização da usuária.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
