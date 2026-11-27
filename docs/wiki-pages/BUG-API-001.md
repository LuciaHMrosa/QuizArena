# BUG-API-001

# 🐞 BUG-API-001 — API aceita valor numérico no campo name do cadastro

## 🐞 Descrição do Defeito

O contrato do endpoint define name como string, mas a API converte valores recebidos com String(...) e aceita número como nome de usuário.

## 📋 Informações

| **Campo** | **Informação** |
|---|---|
| **ID** | BUG-API-001 |
| **Data** | 26/11/2026 |
| **Prioridade** | Média |
| **Severidade** | Média |
| **Status** | Aberto e reproduzível; [Issue GitHub #4](https://github.com/LuciaHMrosa/QuizArena/issues/4) |
| **Requisito** | RF01 — Cadastro; contrato OpenAPI name:string |
| **Caso de Teste** | CT-API-AUTH-002 |
| **Cenário** | CTN-AUTH-INPUT-TYPE |

## 🔐 Pré-Condições

API disponível e e-mail ainda não cadastrado.

## 🔄 Passos para Reprodução

1. Enviar POST /api/auth/register.
2. Usar JSON com name numérico 42, email inédito e password SenhaForte123.
3. Conferir status e corpo da resposta.

## ✅ Resultado Esperado

HTTP 400 por tipo incompatível; nenhum usuário criado.

## ❌ Resultado Atual

HTTP 201 e cadastro aceito; a implementação converte 42 para texto.

## 🧪 Dados de Teste

| **Campo** | **Valor** |
|---|---|
| **name** | 42 (number, não string) |
| **email** | type-<timestamp>@example.test |
| **password** | SenhaForte123 |

## 📸 Evidências

Teste automatizado CT-API-AUTH-002 falhou em 26/11/2026: status obtido 201, esperado 400. Saída Node test runner no relatório de execução.

## 💻 Ambiente

- **Aplicação:** QuizArena local, API REST
- **Ambiente:** Node.js 24.13.0
- **Tecnologias:** Express / JSON

## 🔗 Rastreabilidade

- RF01 — Cadastro de usuários
- OpenAPI /api/auth/register, name.type=string
- CTN-AUTH-INPUT-TYPE / CT-API-AUTH-002

## 📌 Observação

Reproduzido na suíte API; comportamento preservado para acompanhamento.

**Prioridade/severidade:** média, pois aceita dados de perfil incompatíveis com o contrato, embora não haja evidência de impacto sobre autenticação ou autorização.

**Issue pública:** [BUG-API-001 #4](https://github.com/LuciaHMrosa/QuizArena/issues/4).


## GitHub issue

[Open BUG-API-001](https://github.com/LuciaHMrosa/QuizArena/issues/4)

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
