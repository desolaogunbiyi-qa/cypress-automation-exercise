class ProductPage {
    get addToCartButton() {
      return cy.get('[data-product-id="1"]')
    }
  
    visit() {
      cy.visit('https://automationexercise.com/products')
    }
  
    addToCart() {
      this.addToCartButton.first().click()
    }
  }
  
  export default new ProductPage()