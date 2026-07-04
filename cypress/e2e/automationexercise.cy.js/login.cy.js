const selectors = require('../../fixtures/selectors')

describe('Login Page', () => {
  beforeEach(() => {
    cy.visit('https://automationexercise.com/login')
  })

  it('logs in with valid credentials', () => {
    const { emailInput, passwordInput, loginButton } = selectors.login

    cy.get(emailInput).type('Testuser@email.com')
    cy.get(passwordInput).type('Test1234')
    cy.get(loginButton).click()

    cy.contains('Logged in as').should('be.visible')
  })
})