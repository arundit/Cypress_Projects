import {logInToSwagLabs,validateLogInSuccess}from '../pages/logInPage'
import {clickOnProduct,clickOnAddToCart,goToCart,validatingProductOnCart} from '../pages/ProductPage'

describe('Add to cart', () => {
      beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
        console.log('application launched')
    })

    it('successful log in attempt and click on product and verify', () => {
        let userName = 'standard_user'
        let passWord = 'secret_sauce'
        let itemName='Sauce Labs Bolt T-Shirt'
        logInToSwagLabs(userName, passWord)
        validateLogInSuccess()
        clickOnProduct(itemName)
        clickOnAddToCart()
        goToCart()
        validatingProductOnCart(itemName)
       
    })

    
})