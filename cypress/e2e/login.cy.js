describe('SauceDemo Login Tests', () => {
    beforeEach(() => {
      cy.visit('https://www.saucedemo.com')
    })
  
    it('Empty username and password', () => {
      cy.get('#login-button').click()

      cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username is required')

    })
  
    it('Incorrect username and password', () => {
      cy.get('#user-name').type('wronguser')
      cy.get('#password').type('wrongpass')
      cy.get('#login-button').click()

      cy.get('[data-test="error"]')
    .should('be.visible')
  .and('contain',  'Username and password do not')
      
    })
  
    it('Correct login', () => {
        cy.get('#user-name').type('standard_user')
      cy.get('#password').type('secret_sauce')
      cy.get('#login-button').click()

      cy.url().should('include', '/inventory.html')
      cy.get('.title').should('contain', 'Products')

    })
      
  })
  