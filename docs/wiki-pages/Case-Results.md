# Results and scoring cases

### CT-PLAY-010 — Participação repetida e resultado próprio/terceiro (M · DT/STM)
- **Objetivo/rastreabilidade:** garantir tentativa única e privacidade; RF06/RF07/RN08.
- **Pré-condição/dados:** usuário A participou com 1/2; usuário B nunca participou.
- **Passos:** A reenvia respostas; A consulta resultado; B consulta resultado de A; anônimo consulta resultado.
- **Esperado:** duplicidade 409; A obtém score; B recebe 404; anônimo 401.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-011 — Resultado do proprietário e quiz sem participação (M · EP)
- **Objetivo/rastreabilidade:** validar visão agregada do dono e resultado inexistente de participante; RF07.
- **Pré-condição/dados:** quiz publicado sem attempts; sessão do dono e participante sem attempt.
- **Passos:** dono consulta results; participante consulta results; comparar bodies.
- **Esperado:** dono vê total zero; participante recebe 404 sem dados alheios.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

### CT-PLAY-012 — Resultado percentual com divisão não inteira (M · BVA/COMB)
- **Objetivo/rastreabilidade:** conferir arredondamento percentual; RF07/RN10.
- **Pré-condição/dados:** quiz com 3 perguntas; uma resposta correta.
- **Passos:** enviar respostas completas com score 1; consultar endpoint e tela do resultado.
- **Esperado:** score 1/3 e percentual arredondado conforme regra documentada (34% se arredondamento inteiro convencional); comparar UI/API.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

## Ranking, API, integração e interface

### CT-RESULT-002 — Acesso a resultado sem autenticação e por terceiro (M · DT/privacidade)
- **Objetivo/rastreabilidade:** validar a privacidade do resultado individual; RF07/RNF03.
- **Pré-condição/dados:** participante A com tentativa; usuário B autenticado sem tentativa; contexto anônimo.
- **Passos:** consultar resultados como A, B, proprietário do quiz e anônimo; comparar status e campos retornados.
- **Esperado:** A consulta o próprio resultado; B e anônimo não obtêm dados individuais de A. A visão do proprietário limita-se a informações agregadas permitidas.
- **Obtido/status/evidência:** Pendente / NE / Não capturada.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
