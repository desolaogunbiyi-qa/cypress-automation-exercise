import ProductPage from '../../pages/ProductPage'
import CartPage from '../../pages/CartPage'

describe('Cart Page', () => {
  beforeEach(() => {
    ProductPage.visit()
  })

  it('adds a product and proceeds to checkout', () => {
    ProductPage.addToCart()
    cy.contains('Your product has been added to cart').should('be.visible')

    CartPage.viewCart()
    cy.contains('Blue Top').should('be.visible')

    CartPage.proceedToCheckout()
  })
})