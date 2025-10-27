///<reference types="cypress" />
describe('simpli learn log in test', () => {

    it('open simplilearn with invalid credentials', () => {
        cy.visit('https://www.simplilearn.com/')

        // clicking on login button

        cy.get("a[class='login']").click()
        
        cy.origin('https://accounts.simplilearn.com',()=>{
            cy.url().should('eq','https://accounts.simplilearn.com/user/login?redirect_url=https%3A%2F%2Flms.simplilearn.com%2F')
            cy.get("input[placeholder='Email address*']").type("arunditin@gmail.com")
            cy.get("input[placeholder='Password*']").type("Abc@12345")
            cy.get("input[name='btnlogin']").click()
            cy.get("div[id='msg_box']")
            .should('contain','The email address or password you have entered is invalid')
        })
        
    })

})