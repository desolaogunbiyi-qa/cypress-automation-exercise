const selectors = {
    signup: {
      nameInput: '[data-qa="signup-name"]',
      emailInput: '[data-qa="signup-email"]',
      signupButton: '[data-qa="signup-button"]'
    },
    login: {
      emailInput: '[data-qa="login-email"]',
      passwordInput: '[data-qa="login-password"]',
      loginButton: '[data-qa="login-button"]'
    },
    product: {
      productCard: '',
      addToCartButton: '[data-product-id="1"]'
    },
    cart: {
      cartIcon: "#cartModal a[href='/view_cart']",
      checkoutButton: '.check_out'
    }
  }
  
  module.exports = selectors