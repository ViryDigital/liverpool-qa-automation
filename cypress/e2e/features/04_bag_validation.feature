Feature: Validar productos en la bolsa
   Como cliente quiero validar los productos agregados en la bolsa

  Scenario: Validar que un producto agregado se muestre en la bolsa
    Given Accedo a la página de Liverpool
    When En el buscador ingreso la palabra del producto que quiero comprar "tenis adidas hombre"
    And Selecciono el primer producto disponible
    Then Se muestra el detalle del producto
    When Selecciono la talla correctamente
    And Agrego el producto a la bolsa
    And El producto se agrega correctamente a la bolsa
    And Ingreso a la bolsa
    Then Se muestra al menos un producto en la bolsa