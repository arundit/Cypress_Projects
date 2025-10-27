///<reference types="cypress" />
describe('sample test to launch the application', () => {
  it('Simplilearn', () => {
    cy.visit('https://www.simplilearn.com/')
  })
  it('open google', () => {
    cy.visit('https://www.google.com/')
  })
  it('open saucelab', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.title().should('eq', 'Swag Labs')
    cy.get('.login_logo').should('be.visible')
    cy.get('.login_logo').should('have.text', 'Swag Labs')
    cy.get('#user-name').should('be.visible')
    cy.get('#password').should('be.visible')
    cy.get("input[id='login-button']").should('be.visible')
    cy.get("input[id='login-button']").should('have.value','Login')
  

  })

})