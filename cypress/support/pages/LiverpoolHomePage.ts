export const liverpoolHomePage = {
  visit() {
    cy.visit("https://www.liverpool.com.mx/");
    cy.url().should("include", "liverpool.com.mx");
  },

  searchProduct(producto: string) {
    cy.get(
      'input[type="search"], input[placeholder*="Buscar"], input[placeholder*="buscar"], input[aria-label*="Buscar"], input[aria-label*="buscar"]',
      { timeout: 15000 }
    )
      .filter(":visible")
      .first()
      .should("be.visible")
      .and("be.enabled")
      .clear()
      .type(producto, { delay: 80 })
      .should("have.value", producto)
      .type("{enter}");
  }
};