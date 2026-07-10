import LoginPage from '../../pages/LoginPage'

describe('Login Page', () => {
  beforeEach(() => {
    LoginPage.visit()
  })

  it('logs in with valid credentials', () => {
    LoginPage.login('Testuser@email.com', 'Test1234')
    cy.contains('Logged in as').should('be.visible')
  })
})