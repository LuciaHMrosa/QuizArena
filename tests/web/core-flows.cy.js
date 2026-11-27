describe('QuizArena — fluxos principais', () => {
  const email = () => `cypress-${Date.now()}@example.test`;
  it('CT-WEB-AUTH-001: cria conta e inicia sessão', () => {
    cy.visit('/register');
    cy.get('#name').type('Pessoa Cypress'); cy.get('#email').type(email()); cy.get('#password').type('SenhaForte123');
    cy.contains('button','Criar conta grátis').click(); cy.location('pathname').should('eq','/quizzes'); cy.contains('nav a','Explorar');
  });
  it('CT-WEB-PLAY-001: participa do quiz demo e consulta pontuação', () => {
    cy.visit('/register'); cy.get('#name').type('Participante Cypress'); cy.get('#email').type(email()); cy.get('#password').type('SenhaForte123'); cy.contains('button','Criar conta grátis').click();
    cy.visit('/quizzes'); cy.contains('Conhecimentos gerais').parents('.quiz-card').find('.arrow-button').click();
    cy.get('input[name="answer_q_1"][value="1"]').check(); cy.get('input[name="answer_q_2"][value="1"]').check(); cy.contains('button','Finalizar desafio').click(); cy.contains('2').should('be.visible'); cy.contains('100% de acertos');
  });
  it('CT-WEB-DOC-001: documentação Swagger renderiza', () => { cy.visit('/api-docs'); cy.get('.swagger-ui').should('be.visible'); cy.contains('QuizArena API'); });
  it('CT-WEB-RWD-001: navegação permanece utilizável em viewport mobile', () => { cy.viewport(390,844); cy.visit('/'); cy.contains('Seu próximo desafio'); cy.get('nav a').contains('Explorar').should('be.visible'); cy.document().its('documentElement.scrollWidth').should('be.lte',390); });
  it('CT-WEB-QUIZ-001: cria quiz, adiciona pergunta e publica', () => {
    cy.visit('/register'); cy.get('#name').type('Criador Cypress'); cy.get('#email').type(email()); cy.get('#password').type('SenhaForte123'); cy.contains('button','Criar conta grátis').click();
    cy.visit('/quizzes/new'); cy.get('#title').type('Quiz publicado Cypress'); cy.get('#description').type('Fluxo integrado de autoria.'); cy.contains('button','Continuar para perguntas').click();
    cy.get('#prompt').type('Qual opção vence?'); cy.get('[name="option1"]').type('Azul'); cy.get('[name="option2"]').type('Verde'); cy.contains('button','Adicionar pergunta').click(); cy.contains('button','Publicar quiz').click(); cy.contains('Quiz publicado Cypress').should('be.visible');
  });
  it('CT-WEB-QUESTION-001: editor oferece ação para remover pergunta do rascunho', () => {
    cy.visit('/register'); cy.get('#name').type('Criador Remoção'); cy.get('#email').type(email()); cy.get('#password').type('SenhaForte123'); cy.contains('button','Criar conta grátis').click();
    cy.visit('/quizzes/new'); cy.get('#title').type('Remoção de pergunta Cypress'); cy.contains('button','Continuar para perguntas').click();
    cy.get('#prompt').type('Pergunta descartável?'); cy.get('[name="option1"]').type('Sim'); cy.get('[name="option2"]').type('Não'); cy.contains('button','Adicionar pergunta').click();
    cy.contains('button','Remover pergunta').should('be.visible');
  });
  it('CT-WEB-AUTH-002: login inválido apresenta mensagem sem criar sessão', () => {
    cy.visit('/login'); cy.get('#email').type('ana@quizarena.test'); cy.get('#password').type('Incorreta123'); cy.contains('button','Entrar na QuizArena').click(); cy.location('pathname').should('eq','/login'); cy.get('[role="status"]').should('contain.text','E-mail ou senha inválidos');
  });
});
