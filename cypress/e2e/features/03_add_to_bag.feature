Feature: Agregar productos a la bolsa
Como cliente quiero agregar un producto a la bolsa

  Scenario: Agregar un producto a la bolsa desde la búsqueda
    Given Accedo a la página de Liverpool
    When En el buscador ingreso la palabra del producto que quiero comprar "tenis adidas hombre"
    And Selecciono el primer producto disponible
    Then Se muestra el detalle del producto
    When Selecciono la talla correctamente
    And Agrego el producto a la bolsa
    Then El producto se agrega correctamente a la bolsa