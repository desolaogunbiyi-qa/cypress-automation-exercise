const selectors = require('../../fixtures/selectors')

describe('Cart Page', () => {
  beforeEach(() => {
    cy.visit('https://automationexercise.com/products')
  })

  it('adds a product and proceeds to checkout', () => {
    const { addToCartButton } = selectors.product
    const { checkoutButton } = selectors.cart

    cy.get(addToCartButton).first().click()
    cy.contains('Your product has been added to cart').should('be.visible')

    cy.get('#cartModal a[href="/view_cart"]').click()

    cy.contains('Blue Top').should('be.visible')
    cy.get(checkoutButton).click()
  })
})