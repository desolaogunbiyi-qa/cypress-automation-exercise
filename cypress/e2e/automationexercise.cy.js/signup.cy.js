import SignupPage from '../../pages/SignupPage'

describe('Signup Page', () => {
  beforeEach(() => {
    SignupPage.visit()
  })

  it('signs up a new user', () => {
    const uniqueEmail = `testuser${Date.now()}@example.com`
    SignupPage.signup('Test User', uniqueEmail)
    cy.url().should('include', '/signup')
    cy.contains('h2', 'Enter Account Information').should('be.visible')
  })
})