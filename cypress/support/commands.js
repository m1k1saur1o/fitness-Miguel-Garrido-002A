// Inicia sesión desde la interfaz y espera a que cargue el dashboard.
Cypress.Commands.add('login', () => {
  cy.visit('/')
  cy.get('#username').type('admin')
  cy.get('#password').type('123456')
  cy.get('[data-cy="login-submit"]').click()
  cy.location('pathname').should('eq', '/dashboard')
})

// Crea un plan desde la interfaz, sin guardarlo.
Cypress.Commands.add('fillPlan', (name, workouts) => {
  cy.get('[data-cy="nav-create-plan"]').click()
  cy.get('#plan-name').type(name)
  workouts.forEach((title) => {
    cy.get(`button[aria-label="Agregar: ${title}"]`).click()
  })
})

// Comprueba el título de cada elemento, en orden.
Cypress.Commands.add('shouldListInOrder', (selector, titles) => {
  cy.get(selector).should('have.length', titles.length)
  titles.forEach((title, index) => {
    cy.get(selector).eq(index).children().first().should('have.text', title)
  })
})
