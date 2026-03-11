export const productPage = {
  validateProductDetail() {
    cy.url({ timeout: 15000 }).should("include", "/tienda/pdp/");
    cy.contains("Agregar a mi bolsa", { timeout: 15000 }).should("be.visible");
  },

selectAvailableSize() {
  cy.get("div.attributeAccordionContainer.size", { timeout: 15000 })
    .scrollIntoView()
    .should("be.visible")
    .then(($container) => {
      const containerText = $container.text().replace(/\s+/g, " ").trim();

      // Caso 1: la talla ya viene seleccionada
      if (/Tamaño:\s*\d{1,2}(\.\d)?\s?cm/i.test(containerText)) {
        cy.log("La talla ya está seleccionada");
        return;
      }

      // Caso 2: las tallas ya están visibles dentro del bloque
      const inlineSizes = Cypress.$($container)
        .find("*")
        .filter((_, el) => {
          const $el = Cypress.$(el);
          const text = $el.text().trim();
          return $el.is(":visible") && /^\d{1,2}(\.\d)?\s?cm$/i.test(text);
        });

      if (inlineSizes.length > 0) {
        cy.wrap(inlineSizes.first()).click({ force: true });
        return;
      }

      // Caso 3: hay que abrir el selector con "Selecciona"
      cy.wrap($container)
        .contains(/Selecciona/i)
        .click({ force: true });

      cy.wait(800);

      cy.get("body", { timeout: 15000 }).then(($body) => {
        const modalSizes = $body.find(
          "a.a-product__anchorSelectState.select-model-availble:visible"
        );

        if (modalSizes.length > 0) {
          cy.wrap(modalSizes.first()).click({ force: true });
        } else {
          cy.contains(/^\d{1,2}(\.\d)?\s?cm$/i, { timeout: 15000 })
            .filter(":visible")
            .first()
            .click({ force: true });
        }
      });
    });

  cy.get("div.attributeAccordionContainer.size", { timeout: 15000 })
    .should(($container) => {
      const text = $container.text().replace(/\s+/g, " ").trim();
      expect(text).to.match(/Tamaño:\s*\d{1,2}(\.\d)?\s?cm/i);
    });
},


addToBag() {
  cy.contains("Agregar a mi bolsa", { timeout: 15000 })
    .scrollIntoView()
    .should("be.visible")
    .click({ force: true });

  cy.wait(1500);
},

validateProductAddedToBag() {
  cy.contains("Agregaste un producto a tu bolsa", { timeout: 15000 })
    .should("be.visible");
  },

} 