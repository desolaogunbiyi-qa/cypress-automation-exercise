class TextBoxPage {
  get nameInput() {
    return cy.get('#userName')
  }

  get emailInput() {
    return cy.get('#userEmail')
  }

  get currentAddress() {
    return cy.get('#currentAddress')
  }

  get permanentAddress() {
    return cy.get('#permanentAddress')
  }

  get submit() {
    return cy.get('#submit')
  }

  visit() {
    cy.visit('https://demoqa.com/text-box')
  }

  fillAndSubmit(name, email, currentAddress, permanentAddress) {
    this.nameInput.type(name)
    this.emailInput.type(email)
    this.currentAddress.type(currentAddress)
    this.permanentAddress.type(permanentAddress)
    this.submit.click()
  }
}

export default new TextBoxPage()