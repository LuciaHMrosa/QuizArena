# 🔐 Casos de Teste — Autenticação e Conta

## 🏆 QuizArena — Sistema Web de Quizzes

### 📌 Informações do documento

| Informação | Detalhe |
|---|---|
| **Projeto** | QuizArena |
| **Documento** | Casos de Teste |
| **Base** | Estrutura adaptada do Wiki ArenaCup |
| **Casos nesta página** | 11 |

---

## 📊 Legenda de Status

| Status | Significado |
|---|---|
| ⚪ **Não Executado** | Ainda não executado |
| 🔵 **Em Execução** | Em execução |
| 🟢 **Aprovado** | Resultado observado conforme esperado |
| 🔴 **Reprovado** | Resultado observado diverge do esperado |
| 🟡 **Bloqueado** | Impedimento não permite concluir |
| 🟠 **Parcial** | Parte do critério verificada |
| ⚫ **Status formal não indicado** | O registro não classifica formalmente o resultado |

---

## CT-AUTH-001 — Cadastro válido

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-001 |
| **Título** | Cadastro válido |
| **Objetivo** | criar conta e iniciar sessão. |
| **Tipo** | Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF01, RN01, RN02. |
| **Status** | 🟢 Aprovado |
| **Pré-Condições** | e-mail inédito. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `Lia QA`, `lia001@example.test`, `SenhaForte123`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Abrir `/register` | — | — |
| 2 | Informar os três valores | — | — |
| 3 | Enviar o formulário | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

conta criada, sessão autenticada e listagem de quizzes aberta.

### 📋 Resultado Obtido

conta criada e sessão aberta na exploração Playwright e CT-WEB-AUTH-001 / Aprovado / sem captura (fluxo reproduzido no relatório).

---

## CT-AUTH-002 — E-mail duplicado

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-002 |
| **Título** | E-mail duplicado |
| **Objetivo** | impedir duas contas com mesmo e-mail, ignorando caixa. |
| **Tipo** | Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF01, RN02. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | `lia001@example.test` cadastrado. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `LIA001@example.test`, senha `SenhaForte123`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | `POST /api/auth/register` com os dados | — | — |
| 2 | Repetir usando e-mail em caixa alta | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`409` e mensagem de duplicidade; nenhuma conta extra.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-AUTH-003 — Senha menor que 8 caracteres

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-003 |
| **Título** | Senha menor que 8 caracteres |
| **Objetivo** | rejeitar senha curta. |
| **Tipo** | Negativo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF01, RN01. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | e-mail ainda não cadastrado. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `Senha7`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar cadastro com nome e e-mail válidos e senha curta | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`400`; conta não criada.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-AUTH-004 — Login e logout

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-004 |
| **Título** | Login e logout |
| **Objetivo** | validar ciclo de sessão. |
| **Tipo** | Positivo |
| **Técnica aplicada** | Não indicada no registro original. |
| **Rastreabilidade** | RF01. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | conta existente. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | conta de teste criada durante a preparação. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| 1 | Enviar login | — | — |
| 2 | Consultar `/api/auth/me` | — | — |
| 3 | Enviar logout | — | — |
| 4 | Consultar identidade novamente | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

`200`, usuário identificado; logout `204`; consulta sem sessão `401`.

### 📋 Resultado Obtido

Não executado / NE / Pendente.

---

## CT-AUTH-005 — Nome no limite inferior

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-005 |
| **Título** | Nome no limite inferior |
| **Objetivo** | validar fronteira do nome; RF01/RN01. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · BVA |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | sessão limpa; nome `A`, e-mail `auth005@example.test`, senha `SenhaForte123`. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | sessão limpa; nome `A`, e-mail `auth005@example.test`, senha `SenhaForte123`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

front e API aplicam o mesmo limite documentado; entrada aceita ou rejeitada de forma consistente, sem conta parcial.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-AUTH-006 — Nome vazio e espaços

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-006 |
| **Título** | Nome vazio e espaços |
| **Objetivo** | validar classe inválida de nome; RF01/RN01. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP/BVA |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | `name="   "`, e-mail válido inédito, senha `SenhaForte123`. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `name="   "`, e-mail válido inédito, senha `SenhaForte123`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

rejeição clara; nenhum usuário criado e nenhuma sessão autenticada.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-AUTH-007 — Senha nos limites 7 e 8

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-007 |
| **Título** | Senha nos limites 7 e 8 |
| **Objetivo** | conferir o limiar mínimo; RF01/RN01. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · BVA |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | duas contas/e-mails inéditos; senhas `Senha12` e `Senha123`. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | duas contas/e-mails inéditos; senhas `Senha12` e `Senha123`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

7 caracteres rejeitados e 8 aceitos de forma consistente entre web e API.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-AUTH-008 — Login com caixa e espaços nas extremidades

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-008 |
| **Título** | Login com caixa e espaços nas extremidades |
| **Objetivo** | verificar normalização prevista do e-mail; RF01/RN02. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | conta `auth008@example.test` / `SenhaForte123`; login ` AUTH008@EXAMPLE.TEST `. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | conta `auth008@example.test` / `SenhaForte123`; login ` AUTH008@EXAMPLE.TEST `. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

normalização trim/lowercase mantém a autenticação conforme RN02.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-AUTH-009 — Login de usuário inexistente e senha incorreta

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-009 |
| **Título** | Login de usuário inexistente e senha incorreta |
| **Objetivo** | separar duas classes inválidas sem revelar qual credencial existe; RF01. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · EP |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | `inexistente009@example.test` / `SenhaForte123`; conta existente com senha `Errada123`. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | `inexistente009@example.test` / `SenhaForte123`; conta existente com senha `Errada123`. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

ambas recusadas, sem sessão e sem exposição desnecessária sobre a existência da conta.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-AUTH-010 — Identidade e logout via UI/API

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-010 |
| **Título** | Identidade e logout via UI/API |
| **Objetivo** | validar ciclo completo de sessão; RF01. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · UC/INT |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | conta criada para o teste com senha fictícia de pelo menos 8 caracteres. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | conta criada para o teste com senha fictícia de pelo menos 8 caracteres. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

identidade consistente; logout invalida cookie/sessão e página protegida redireciona ao login.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---

## CT-AUTH-011 — Reutilização do cookie após logout

| Campo | Descrição |
|---|---|
| **ID** | CT-AUTH-011 |
| **Título** | Reutilização do cookie após logout |
| **Objetivo** | verificar se o cookie que autenticou uma sessão continua aceito depois do logout; RF01/RNF03. |
| **Tipo** | Não informado no caso |
| **Técnica aplicada** | M · STM/segurança |
| **Rastreabilidade** | Não discriminada no registro original. |
| **Status** | ⚪ Não Executado |
| **Pré-Condições** | conta de teste nova; capturar o valor integral do cookie antes do logout. |

### 📦 Dados de Teste

| Campo | Valor |
|---|---|
| Dados utilizados | conta de teste nova; capturar o valor integral do cookie antes do logout. |

### 👣 Passos

| Passo | Ação | Resultado Esperado | Status |
|---:|---|---|---|
| — | Passos não detalhados no registro original. | — | — |

> A fonte registra resultado esperado e status para o caso, não por etapa. Os campos individuais ficam sem atribuição para não inferir resultados.

### ✅ Resultado Esperado

sessão encerrada; cookie antigo não restaura identidade e recebe 401.

### 📋 Resultado Obtido

Pendente / NE / Não capturada.

---
