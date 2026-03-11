export const searchResultsPage = {

validateResults() {
    cy.url({ timeout: 15000 }).should("include", "/tienda");

    cy.get("ul.m-product__listingPlp", { timeout: 15000 })
      .should("be.visible");

    cy.get("li.m-product__card", { timeout: 15000 })
      .should("have.length.greaterThan", 0)
      .first()
      .should("be.visible");

    cy.wait(15000)  
  },


applyFilter(filtro: string) {
  cy.get("div.newCategoriesChipsContainer, div.newPlpChipsCarousel", {
    timeout: 15000,
  })
    .filter(":visible")
    .first()
    .contains("div.newPlpChip", new RegExp(`^${filtro}$`, "i"))
    .scrollIntoView()
    .should("be.visible")
    .click({ force: true });

  cy.wait(30000);
},

validateFilteredResults() {
    cy.get("ul.m-product__listingPlp", { timeout: 15000 })
      .should("be.visible");

    cy.get("li.m-product__card", { timeout: 15000 })
      .should("have.length.greaterThan", 0);
  },

selectFirstProduct() {
  cy.get("li.m-product__card", { timeout: 15000 })
    .filter(":visible")
    .first()
    .find('a[href*="/tienda/pdp/"]')
    .first()
    .should("be.visible")
    .click();
}

};