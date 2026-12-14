describe('Fitness App', () => {
  const planName = 'Rutina de lunes'
  // Orden distinto al del catálogo y al alfabético.
  const planWorkouts = ['Squat', 'Burpees', 'Bulgarian Split Squat']

  // Prueba 1
  it('inicia sesión y accede al dashboard', () => {
    cy.visit('/')
    cy.location('pathname').should('eq', '/login')

    cy.get('#username').type('admin')
    cy.get('#password').type('123456')
    cy.get('[data-cy="login-submit"]').click()

    cy.location('pathname').should('eq', '/dashboard')
    cy.contains('h1', 'Entrenamientos').should('be.visible')

    cy.reload()
    cy.location('pathname').should('eq', '/dashboard')
  })

  // Prueba 2
  it('consulta el catálogo y el detalle de un entrenamiento', () => {
    cy.login()

    cy.get('[data-cy="workout-card"]').should('have.length', 10)
    cy.contains('[data-cy="workout-card"]', 'Mountain Climbers')
      .find('[data-cy="workout-details-link"]')
      .click()

    cy.location('pathname').should('eq', '/workouts/8')
    cy.get('[data-cy="details-title"]').should('have.text', 'Mountain Climbers')
    cy.contains('12 min').should('be.visible')
    cy.get('[data-cy="exercise"]').should('have.length', 3)
    cy.get('[data-cy="exercise"]')
      .first()
      .should('contain.text', 'Mountain climbers lentos')
      .and('contain.text', 'Repeticiones por serie')
  })

  // Prueba 3
  it('crea un plan respetando el orden de selección', () => {
    cy.login()
    cy.fillPlan(planName, planWorkouts)

    cy.shouldListInOrder('[data-cy="selected-workout"]', planWorkouts)
    cy.get('[data-cy="plan-total"]').should('have.text', '3 entrenamientos · 55 min en total')

    cy.get('[data-cy="save-plan"]').click()

    cy.location('pathname').should('eq', '/plans')
    cy.get('[data-cy="plan-saved"]').should('be.visible').and('contain.text', planName)
  })

  // Prueba 4
  it('consulta un plan creado con sus entrenamientos en orden', () => {
    cy.login()
    cy.fillPlan(planName, planWorkouts)
    cy.get('[data-cy="save-plan"]').click()
    cy.get('[data-cy="plan-saved"]').should('be.visible')

    cy.get('[data-cy="nav-dashboard"]').click()
    cy.reload()
    cy.get('[data-cy="nav-plans"]').click()

    cy.get('[data-cy="plan-saved"]').should('not.exist')
    cy.get('[data-cy="plan-card"]').should('have.length', 1)
    cy.get('[data-cy="plan-name"]').should('have.text', planName)
    cy.contains('3 entrenamientos · 55 min en total').should('be.visible')
    cy.shouldListInOrder('[data-cy="plan-workout"]', planWorkouts)
  })
})
