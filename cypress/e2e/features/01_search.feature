Feature: Buscar un producto 
 Como cliente quiero buscar productos y ver los resultados relacionados a la búsqueda

Scenario Outline: Búsqueda exitosa de varios productos.
   Given Accedo a la página de Liverpool
   When En el buscador ingreso la palabra del producto que quiero comprar "<producto>"
   Then Se muestran correctamente en la página los resultados de la búsqueda "<producto>"

   Examples:
       |producto|
       |tenis|
       |playera|
