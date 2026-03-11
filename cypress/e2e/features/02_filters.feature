Feature: Filtrar productos
  Como cliente quiero aplicar filtros a una búsqueda

  Scenario: Filtrar productos por género
    Given Accedo a la página de Liverpool
    When En el buscador ingreso la palabra del producto que quiero comprar "tenis"
    And Aplico el filtro "Mujer"
    Then Se muestra la lista de productos filtrados correctamente