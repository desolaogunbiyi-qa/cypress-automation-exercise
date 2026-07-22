import TextBoxPage from '../../pages/TextBoxPage'

describe('TextBox Page', () => {
  beforeEach(() => {
    TextBoxPage.visit()
  })

  it('fills in users information', () => {
    TextBoxPage.fillAndSubmit(
      'Desola Ogunbiyi',
      'desola@yahoo.com',
      'block 30 ajegunle',
      'plot 48 degun',
    )
    cy.get('#output').should('be.visible')
  })
})