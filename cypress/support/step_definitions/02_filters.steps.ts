import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { searchResultsPage } from "../pages/SearchResultsPage";


When("Aplico el filtro {string}", (filtro: string) => {
  searchResultsPage.applyFilter(filtro);
});

Then("Se muestra la lista de productos filtrados correctamente", () => {
  searchResultsPage.validateFilteredResults();
});