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

- **Sitio dinámico:** Liverpool es un sitio que cambia bastante según el producto, la disponibilidad, promociones, etc. Por eso algunas validaciones no dependen de un solo elemento muy específico.

- **Errores externos del sitio:** Durante las pruebas aparecieron errores de scripts y servicios externos que no forman parte del flujo, para evitar errores falsos; se controlaron desde la configuración global de Cypress.

- **Selección de talla:** En el flujo de agregar a la bolsa se mostrarion distintos comportamientos como que en algunos productos la talla ya venía seleccionada, en otros era visible directamente y en otros era necesario abrir primero el selector de talla y elegir una talla disponible.

## Sitio utilizado para las pruebas (liverpool.com.mx)
https://www.liverpool.com.mx/
