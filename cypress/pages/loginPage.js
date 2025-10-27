// locators
let inputUserName = "input[placeholder='Username']"
let inputPassWord = "input[placeholder='Password']"
let logInBtn = "input[id='login-button']"
let title=".title"
let errMsg="h3[data-test='error']"


// functions

export function logInToSwagLabs(uName, pWord) {
    cy.get(inputUserName).type(uName)
    cy.get(inputPassWord).type(pWord)
    cy.get(logInBtn).click()
}

export function validateLogInSuccess(){
    cy.get(title).should('have.text','Products')
}

export function validateErrorMsg(errorMessage){
    cy.get(errMsg).should('have.text',errorMessage)

}