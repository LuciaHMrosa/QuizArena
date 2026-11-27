# Test techniques

# Aplicação das técnicas de teste

Este documento relaciona técnicas a partições e casos executáveis. As técnicas não são só categorias: cada linha mostra entradas/condições que foram derivadas em testes específicos.

| Técnica | Partições/condições consideradas | Casos derivados |
|---|---|---|
| Particionamento de equivalência (EP) | E-mail válido/inválido/duplicado; sessão presente/ausente; proprietário/não proprietário; estado draft/published/closed; quiz com/sem perguntas | CT-AUTH-001–010; CT-QUIZ-001–016; CT-PLAY-001–012 |
| Valor-limite (BVA) | Nome 1/2 caracteres; senha 7/8 caracteres; título 2/3/80/81; 1/2/4 alternativas; índice correto -1/0/final/fora do vetor; resposta 0/final/fora | CT-AUTH-005–007; CT-QUIZ-009–012; CT-QUESTION-001–006; CT-PLAY-006–009 |
| Tabela de decisão (DT) | Proprietário × estado × operação; sessão × status quiz × autoria × tentativa prévia | CT-QUIZ-013–016; CT-PLAY-010–012 |
| Transição de estados (STM) | draft → published → closed; operação repetida e transição proibida | CT-QUIZ-014–016; CT-PLAY-010 |
| Caso de uso (UC) | Criar/publicar; participar/obter resultado; autenticar/sair; consultar classificação | CT-AUTH-001/004; CT-QUIZ-001/007; CT-PLAY-001; CT-RANK-001 |
| Negativos e robustez | Corpo ausente, índices inválidos, duplicidade, ownership, URL inválida, tela sem sessão | CT-AUTH-003/005/009; CT-QUIZ-010/013/016; CT-QUESTION-002/003/006; CT-PLAY-006–012 |
| Combinações e condições | Respostas corretas/erradas/mistas; papel de usuário × status × submissão; empate por percentual e data | CT-PLAY-001–005/010–012; CT-RANK-001–003 |
| Integração | Cadastro → sessão → quiz → questão → publicação → participação → resultado → ranking | CT-WEB-001; CT-API-001–010; missão exploratória EX-01 |
| Persistência (escopo em memória) | Criação e leitura entre requests na mesma execução; reinício do processo | CT-API-INT-001/002 (reinício valida limitação conhecida; dados voláteis não são requisito de persistência durável) |
| Compatibilidade/responsividade | Viewport desktop, tablet e mobile; navegação, formulários, tabela de ranking e Swagger | CT-UI-001–006; EX-02 |

**Estado de execução:** casos que ainda não foram executados estão como `NE`. A lista de casos cobre as partições planejadas; execução não é inferida a partir da documentação.

---

[Home](Home) · [Project overview](Project-Overview) · [Test cases](Test-Scenarios) · [Traceability](Traceability-Matrix) · [Reports](QA-Final-Report) · [Defects](Defects) · [Automation](Automation-Strategy)
