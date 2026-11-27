# BUG-API-002

# 🐞 BUG-API-002 — API converte alternativas numéricas para texto

## 🐞 Descrição do Defeito

POST /api/quizzes/{id}/questions aceita alternativas numéricas, embora o contrato OpenAPI declare cada item de options como string. A implementação converte os valores silenciosamente.

## 📋 Informações

| **Campo** | **Informação** |
|---|---|
| **ID** | BUG-API-002 |
| **Data** | 26/11/2026 |
| **Prioridade** | Média |
| **Severidade** | Baixa |
| **Status** | Aberto e reproduzível; [Issue GitHub #2](https://github.com/LuciaHMrosa/QuizArena/issues/2) |
| **Requisito** | RF03 — Perguntas; contrato OpenAPI options.items.type=string |
| **Caso de Teste** | CT-API-QUESTION-001 |
| **Cenário** | CTN-QUESTION-INPUT-TYPE |

## 🔐 Pré-Condições

Usuário autenticado como proprietário de quiz em rascunho.

## 🔄 Passos para Reprodução

1. Criar quiz draft por POST /api/quizzes.
2. Enviar POST /api/quizzes/{id}/questions com prompt “Opções numéricas?”, options [1, 2] e correctOption 0.
3. Conferir status e corpo.

## ✅ Resultado Esperado

HTTP 400 por opções com tipo não permitido; questão não é armazenada.

## ❌ Resultado Atual

HTTP 201; API converte os itens numéricos para "1" e "2".

## 🧪 Dados de Teste

| **Campo** | **Valor** |
|---|---|
| **prompt** | Opções numéricas? |
| **options** | [1, 2] |
| **correctOption** | 0 |

## 📸 Evidências

Teste automatizado CT-API-QUESTION-001 falhou em 26/11/2026: status obtido 201, esperado 400. Saída Node test runner no relatório de execução.

## 💻 Ambiente

- **Aplicação:** QuizArena local, API REST
- **Ambiente:** Node.js 24.13.0
- **Tecnologias:** Express / JSON

## 🔗 Rastreabilidade

- RF03 — Adicionar perguntas e alternativas
- RN05 — Alternativas válidas
- OpenAPI /api/quizzes/{id}/questions, items string
- CTN-QUESTION-INPUT-TYPE / CT-API-QUESTION-001

## 📌 Observação

Reproduzido na suíte API; comportamento preservado para acompanhamento.

**Prioridade/severidade:** prioridade média para alinhar validação ao contrato; severidade baixa porque há conversão previsível de entrada e não há impacto confirmado na participação nem exposição de dados.

**Issue pública:** [BUG-API-002 #2](https://github.com/LuciaHMrosa/QuizArena/issues/2).


## GitHub issue

[Open BUG-API-002](https://github.com/LuciaHMrosa/QuizArena/issues/2)

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
