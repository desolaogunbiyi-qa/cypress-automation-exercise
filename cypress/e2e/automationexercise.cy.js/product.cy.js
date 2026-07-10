import ProductPage from '../../pages/ProductPage'

describe('Product Page', () => {
  beforeEach(() => {
    ProductPage.visit()
  })

  it('adds a product to the cart', () => {
    ProductPage.addToCart()
    cy.contains('Your product has been added to cart').should('be.visible')
  })
})