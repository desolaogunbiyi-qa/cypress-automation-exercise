class LoginPage {
    // Selectors
    get emailInput() {
      return cy.get('[data-qa="login-email"]')
    }
  
    get passwordInput() {
      return cy.get('[data-qa="login-password"]')
    }
  
    get loginButton() {
      return cy.get('[data-qa="login-button"]')
    }
  
    // Actions
    visit() {
      cy.visit('https://automationexercise.com/login')
    }
  
    login(email, password) {
      this.emailInput.type(email)
      this.passwordInput.type(password)
      this.loginButton.click()
    }
  }
  
  export default new LoginPage()