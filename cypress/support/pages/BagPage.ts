export const bagPage = {
  openBag() {
    cy.get("button.a-header__bag.LP", { timeout: 15000 })
      .should("be.visible")
      .click({ force: true });
  },

  validateBagHasProducts() {
    cy.contains("Mi Bolsa", { timeout: 15000 }).should("be.visible");

    cy.contains(/Cantidad|Entrega estándar|Guardar para después|Eliminar/i, {
      timeout: 15000,
    }).should("be.visible");
  }
};