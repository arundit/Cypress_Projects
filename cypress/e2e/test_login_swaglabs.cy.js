import{logInToSwagLabs,validateLogInSuccess,validateErrorMsg} from '../pages/loginPage'



describe('swag lab log in',()=>{
    beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
        console.log('application launched')
    })

    it('log in with valid credentials',()=>{

        let userName='standard_user'
        let passWord='secret_sauce'
        logInToSwagLabs(userName,passWord)
        validateLogInSuccess()
        

    })

    it('login with invalid credentials',()=>{
        let userName='standard_user'
        let passWord='abc'
        let err='Epic sadface: Username and password do not match any user in this service'
        logInToSwagLabs(userName,passWord)
        validateErrorMsg(err)

    })

    it('log in with lock out user',()=>{
        let userName='locked_out_user'
        let passWord='secret_sauce'
        let err='Epic sadface: Sorry, this user has been locked out.'
        logInToSwagLabs(userName,passWord)
        validateErrorMsg(err)
    })
})

