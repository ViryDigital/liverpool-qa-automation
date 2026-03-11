# Prueba Técnica | El puerto de Liverpool

El repositorio contiene la automatización e2e para un flujo sencillo de compra en la web de Liverpool como búsqueda, filtrar, bolsa y  se utiliza **Cypress**, **TypeScript** y **Cucumber**

## Escenarios automatizados

### TC1 - Búsqueda de productos
### TC2 - Filtrado de productos
### TC3 - Agregar producto a la bolsa
### TC4 - Validación de producto en la bolsa

## Stack
- **Framework:** Cypress
- **Lenguaje:** TypeScript
- **Diseño:** POM
- **BDD:** Cucumber y Gherkin
- **Navegador utilizado:** Chrome

## Estructura del proyecto

### Se siguio una estructura estándar de BDD para separar la lógica de negocio de los selectores:
- features: Archivos .feature con los escenarios.
- step_definitions/: Glue code para los pasos de Gherkin.
- pages/: Page Objects con la lógica de los elementos de la interface.


## Requisitos e instalación

-Tener instalado Node.js y Google Chrome
-Clonar el repositorio y ejecutar el comando en la terminal: npm install

### Nota: Para abrir la interfaz de Cypress y ver la ejecución de las pruebas paso a paso ingresar el comando en la terminal: npm run cy:open


## Ejecución de las pruebas

### Ejecutar todas las pruebas: 
npm run test:all

### Ejecutar una por una:

-Búsqueda: npm run test:search

-Filtros: npm run test:filters

-Bolsa: npm run test:add-to-bag

-Validación de bolsa: npm run test:bag-validation


## Evidencias

Al terminar la ejecución, Cypress genera  y guarda automáticamentela evidencia:
- **Videos:** `cypress/videos/`
- **Screenshots (en caso de que la ejecución haya fallado):** `cypress/screenshots/`

## Consideraciones para la implementación

- **Manejo de Errores Externos:** El sitio de Liverpool carga scripts de terceros que a veces lanzan excepciones no capturadas. Agregué un `Cypress.on('uncaught:exception', ...)` en `e2e.ts` para evitar que las pruebas fallen por errores ajenos al flujo.
- **Selección de Tallas:** En el flujo de la bolsa (TC3), implementé una lógica para detectar tallas disponibles antes de agregar al carrito, ya que los productos suelen agotarse dinámicamente.
- **Selectores:** Prioricé el uso de atributos visibles y estables para evitar que la prueba se rompa fácilmente por cambios menores en el DOM.

## Sitio utilizado para las pruebas (liverpool.com.mx)
https://www.liverpool.com.mx/
