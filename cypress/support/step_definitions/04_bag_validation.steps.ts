import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { bagPage } from "../pages/BagPage"

When("Ingreso a la bolsa", () => {
  bagPage.openBag();
});

Then("Se muestra al menos un producto en la bolsa", () => {
  bagPage.validateBagHasProducts();
});