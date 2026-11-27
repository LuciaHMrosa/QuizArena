# Authentication and account cases

### CT-AUTH-001 — Cadastro válido (P)
- **Objetivo:** criar conta e iniciar sessão.
- **Rastreabilidade:** RF01, RN01, RN02.
- **Pré-condições:** e-mail inédito.
- **Dados:** `Lia QA`, `lia001@example.test`, `SenhaForte123`.
- **Passos:** 1. Abrir `/register`. 2. Informar os três valores. 3. Enviar o formulário.
- **Esperado:** conta criada, sessão autenticada e listagem de quizzes aberta.
- **Obtido/status/evidência:** conta criada e sessão aberta na exploração Playwright e CT-WEB-AUTH-001 / Aprovado / sem captura (fluxo reproduzido no relatório).

### CT-AUTH-002 — E-mail duplicado (N)
- **Objetivo:** impedir duas contas com mesmo e-mail, ignorando caixa.
- **Rastreabilidade:** RF01, RN02.
- **Pré-condições:** `lia001@example.test` cadastrado.
- **Dados:** `LIA001@example.test`, senha `SenhaForte123`.
- **Passos:** 1. `POST /api/auth/register` com os dados. 2. Repetir usando e-mail em caixa alta.
- **Esperado:** `409` e mensagem de duplicidade; nenhuma conta extra.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-AUTH-003 — Senha menor que 8 caracteres (N)
- **Objetivo:** rejeitar senha curta.
- **Rastreabilidade:** RF01, RN01.
- **Pré-condições:** e-mail ainda não cadastrado.
- **Dados:** `Senha7`.
- **Passos:** 1. Enviar cadastro com nome e e-mail válidos e senha curta.
- **Esperado:** `400`; conta não criada.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

### CT-AUTH-004 — Login e logout (P)
- **Objetivo:** validar ciclo de sessão.
- **Rastreabilidade:** RF01.
- **Pré-condições:** conta existente.
- **Dados:** conta de teste criada durante a preparação.
- **Passos:** 1. Enviar login. 2. Consultar `/api/auth/me`. 3. Enviar logout. 4. Consultar identidade novamente.
- **Esperado:** `200`, usuário identificado; logout `204`; consulta sem sessão `401`.
- **Obtido/status/evidência:** Não executado / NE / Pendente.

## Quizzes e perguntas

### CT-AUTH-005 — Nome no limite inferior (M · BVA)
- **Objetivo/rastreabilidade:** validar fronteira do nome; RF01/RN01.
- **Pré-condição/dados:** sessão limpa; nome `A`, e-mail `auth005@example.test`, senha `SenhaForte123`.
- **Passos:** abrir cadastro; enviar os valores; comparar o resultado web com `POST /api/auth/register` para os mesmos dados.
- **Esperado:** front e API aplicam o mesmo limite documentado; entrada aceita ou rejeitada de forma consistente, sem conta parcial.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-006 — Nome vazio e espaços (M · EP/BVA)
- **Objetivo/rastreabilidade:** validar classe inválida de nome; RF01/RN01.
- **Pré-condição/dados:** `name="   "`, e-mail válido inédito, senha `SenhaForte123`.
- **Passos:** enviar primeiro por API; repetir no cadastro web; consultar `/api/auth/me` e tentar login.
- **Esperado:** rejeição clara; nenhum usuário criado e nenhuma sessão autenticada.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-007 — Senha nos limites 7 e 8 (M · BVA)
- **Objetivo/rastreabilidade:** conferir o limiar mínimo; RF01/RN01.
- **Pré-condição/dados:** duas contas/e-mails inéditos; senhas `Senha12` e `Senha123`.
- **Passos:** enviar os cadastros; comparar status HTTP e feedback da tela.
- **Esperado:** 7 caracteres rejeitados e 8 aceitos de forma consistente entre web e API.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-008 — Login com caixa e espaços nas extremidades (M · EP)
- **Objetivo/rastreabilidade:** verificar normalização prevista do e-mail; RF01/RN02.
- **Pré-condição/dados:** conta `auth008@example.test` / `SenhaForte123`; login ` AUTH008@EXAMPLE.TEST `.
- **Passos:** sair; informar o e-mail com caixa alta e espaços; enviar; consultar `/api/auth/me`.
- **Esperado:** normalização trim/lowercase mantém a autenticação conforme RN02.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-009 — Login de usuário inexistente e senha incorreta (M · EP)
- **Objetivo/rastreabilidade:** separar duas classes inválidas sem revelar qual credencial existe; RF01.
- **Pré-condição/dados:** `inexistente009@example.test` / `SenhaForte123`; conta existente com senha `Errada123`.
- **Passos:** tentar login nas duas combinações; comparar status, mensagem e estado da sessão.
- **Esperado:** ambas recusadas, sem sessão e sem exposição desnecessária sobre a existência da conta.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-AUTH-010 — Identidade e logout via UI/API (M · UC/INT)
- **Objetivo/rastreabilidade:** validar ciclo completo de sessão; RF01.
- **Pré-condição/dados:** conta criada para o teste com senha fictícia de pelo menos 8 caracteres.
- **Passos:** entrar pela UI; verificar saudação; consultar `/api/auth/me`; sair; repetir consulta e abrir página protegida.
- **Esperado:** identidade consistente; logout invalida cookie/sessão e página protegida redireciona ao login.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

## Quiz: campos, autorização e ciclo de vida

### CT-AUTH-011 — Reutilização do cookie após logout (M · STM/segurança)
- **Objetivo/rastreabilidade:** verificar se o cookie que autenticou uma sessão continua aceito depois do logout; RF01/RNF03.
- **Pré-condição/dados:** conta de teste nova; capturar o valor integral do cookie antes do logout.
- **Passos:** registrar ou autenticar; salvar o cookie; consultar `/api/auth/me`; executar logout; repetir `/api/auth/me` reutilizando exatamente o cookie antigo.
- **Esperado:** sessão encerrada; cookie antigo não restaura identidade e recebe 401.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
