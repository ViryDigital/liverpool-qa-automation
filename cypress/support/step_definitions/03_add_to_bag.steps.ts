import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { searchResultsPage } from "../pages/SearchResultsPage";
import { productPage } from "../pages/ProductPage";

When("Selecciono el primer producto disponible", () => {
  searchResultsPage.selectFirstProduct();
});

Then("Se muestra el detalle del producto", () => {
  productPage.validateProductDetail();
});

When("Selecciono la talla correctamente", () => {
  productPage.selectAvailableSize();
});

When("Agrego el producto a la bolsa", () => {
  productPage.addToBag();
});

Then("El producto se agrega correctamente a la bolsa", () => {
  productPage.validateProductAddedToBag();
});