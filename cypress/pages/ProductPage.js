//locators==============================================

let addToCart="[id='add-to-cart']"
let cart="a[class='shopping_cart_link']"
let productTitleCartPage=".inventory_item_name"


// functions============================================

export function clickOnProduct(itemName){
    cy.contains(itemName).click()
}

export function clickOnAddToCart(){
    cy.get(addToCart).click()
}

export function goToCart(){
    cy.get(cart).click()
}
export function validatingProductOnCart(itemName){
    cy.get(productTitleCartPage).should('have.text',itemName)
}