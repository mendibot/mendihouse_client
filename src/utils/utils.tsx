import Ingredient from "../classes/ingredient.mjs";
import { usePlayerData } from "../context/PlayerDataContext";

// Capitalize first letter of string
export function capitalizeFirstLetter(string: string | undefined) {
  if (!string) return ''; // Handle empty string
  return string.charAt(0).toUpperCase() + string.slice(1);
}


// Gets the ingredients from the playerData inventory and returns an array with all of them
export function getAllIngredientsFromPlayerInventory(ingredients: []): [] {

  const ingredientsGrouped: any = [];

  // Get the ingredients of the player data inventory
  const ingredientsToReturn = ingredients.map(({ _id, name, description, value, effects, image, type }) => ({
    key: String(_id),
    name,
    description,
    value,
    effects,
    image: (`https://kaotika.vercel.app` + image),
    type
  }));

  ingredientsToReturn.forEach((ingredient: any) => {
    const findIndex = ingredientsGrouped.findIndex((item: any) => item.key === (ingredient.key));

    if (findIndex !== -1) {
      ingredientsGrouped[findIndex].inventoryQuantity++;
      ingredientsGrouped[findIndex].availableQuantity++;
    } else {
      ingredient.inventoryQuantity = 1;
      ingredient.availableQuantity = 1;
      ingredientsGrouped.push(ingredient);
    }
  });
  return ingredientsGrouped;
}

// Updates the ingredien
export function updateIngredientsReceivedFromDataBase(ingredients: []): [] {

  // 
  const ingredientsGrouped: any = [];

  ingredients.forEach((ingredient: any) => {
    const findIndex = ingredientsGrouped.findIndex((item: any) => item.key === (ingredient.key));

    if (findIndex !== -1) {
      ingredientsGrouped[findIndex].inventoryQuantity++;
      ingredientsGrouped[findIndex].availableQuantity++;
    } else {
      ingredient.inventoryQuantity = 1;
      ingredient.availableQuantity = 1;
      ingredientsGrouped.push(ingredient);
    }
  });

  return ingredientsGrouped;
}


// const updateIngredientsWithQuantity = async (playerPopulated: any) => {
//   //Asignamos ingredient y añadimos atributo quantity
//   const inputIngredientIds = playerPopulated.inventory.ingredients;

//   const ingredientQuantites: any = [];


//   inputIngredientIds.forEach((ingredient: Ingredient) => {
//     const indexFound = ingredientQuantites.findIndex((item: any) => item._id.equals(ingredient._id));

//     if (indexFound !== -1) {
//       ingredientQuantites[indexFound].qty++;
//     }
//     else {
//       ingredientQuantites.push({ _id: ingredient._id, qty: 1 });
//     }
//   })};