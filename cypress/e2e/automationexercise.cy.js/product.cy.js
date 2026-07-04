const selectors = require('../../fixtures/selectors')

describe('Product Page', () => {
  beforeEach(() => {
    cy.visit('https://automationexercise.com/products')
  })

  it('adds a product to the cart', () => {
    const { addToCartButton } = selectors.product

    cy.get(addToCartButton).first().click()

    cy.contains('Your product has been added to cart').should('be.visible')
  })
})