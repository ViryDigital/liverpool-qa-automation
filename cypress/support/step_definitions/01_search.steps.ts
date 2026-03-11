import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { liverpoolHomePage } from "../pages/LiverpoolHomePage";
import { searchResultsPage } from "../pages/SearchResultsPage";

Given("Accedo a la página de Liverpool", () => {
  liverpoolHomePage.visit();
});

When(
  "En el buscador ingreso la palabra del producto que quiero comprar {string}",
  (producto: string) => {
    liverpoolHomePage.searchProduct(producto);
  }
);

Then(
  "Se muestran correctamente en la página los resultados de la búsqueda {string}",
  () => {
    searchResultsPage.validateResults();
  }
);