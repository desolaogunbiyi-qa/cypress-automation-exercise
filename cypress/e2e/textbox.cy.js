const { title } = require("process")

describe('Verify textbox functionality', () => {

    beforeEach(() => {
      cy.visit('https://demoqa.com/text-box')
    })
  
    it.skip('fills form correctly', () => {
      cy.get('#userName').type('Desola')
      cy.get('#userEmail').type('desola@test.com')
      cy.get('#currentAddress').type('Lagos')
      cy.get('#permanentAddress').type('Nigeria')
  
      cy.get('#submit').click()
    })
  
  })



  describe('Verify checkbox functionality', () => {

    beforeEach(() => {
      cy.visit('https://demoqa.com/checkbox')
    })
  
    it('expands the tree and selects home', () => {
      cy.get('.rc-tree-switcher_close').click()
      cy.get('[aria-label="Select Home"]').click()
      cy.get('#result').should('contain.text', 'home')

    })
  
  })


  describe('Radio Button Page', () => {
    beforeEach(() => {
        cy.visit('https://demoqa.com/radio-button')
        cy.on('uncaught:exception', (err) => {
            if (err.message.includes('displayName')) {
                return false
            }                              // ← closes the if
        })                                  // ← closes cy.on()
    })                                       // ← closes beforeEach()

    it('selects yes and verifies states', () => {
        cy.get('label[for="yesRadio"]').click()
        cy.get('#yesRadio').should('be.checked')
        cy.get('.text-success').should('contain.text', 'Yes')
    })
})
