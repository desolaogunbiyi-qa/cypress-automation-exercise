const selectors = require('../../fixtures/selectors')

describe('Signup Page', () => {
  beforeEach(() => {
    cy.visit('https://automationexercise.com/login')
  })

  it('signs up a new user', () => {
    const { nameInput, emailInput, signupButton } = selectors.signup
    const uniqueEmail = `testuser${Date.now()}@example.com`

    cy.get(nameInput).type('Test User')
    cy.get(emailInput).type(uniqueEmail)
    cy.get(signupButton).click()

    cy.url().should('include', '/signup')
    cy.contains('h2', 'Enter Account Information').should('be.visible')
  })
})