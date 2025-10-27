describe('DropDown Selection',()=>{
    it('select values from drop down',()=>{
        cy.visit('https://demo.guru99.com/test/newtours/register.php')
        cy.get("select[name='country']").select("INDIA")
        cy.get("select[name='country']>option").should('have.length',264)
    })
})