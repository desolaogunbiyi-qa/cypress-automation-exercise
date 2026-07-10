class CartPage {
    get viewCartLink() {
      return cy.get('#cartModal a[href="/view_cart"]')
    }
  
    get checkoutButton() {
      return cy.get('.check_out')
    }
  
    viewCart() {
      this.viewCartLink.click()
    }
  
    proceedToCheckout() {
      this.checkoutButton.click()
    }
  }
  
  export default new CartPage()