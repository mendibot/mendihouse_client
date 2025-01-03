import { usePlayerData } from "../context/PlayerDataContext";

// Capitalize first letter of string
export function capitalizeFirstLetter(string: string | undefined) {
  if (!string) return ''; // Handle empty string
  return string.charAt(0).toUpperCase() + string.slice(1);
}


// Gets the ingredients from the playerData inventory and returns an array with all of them
export function getAllIngredientsFromPlayerInventory(ingredients:[]):[] {

  // Get the ingredients of the player data inventory
  const ingredientsToReturn = ingredients.map(({_id, name, description, value, effects, image, type}) => ({
    key: String(_id),
    name,
    description,
    value,
    effects,
    image: (`https://kaotika.vercel.app`+ image),
    type
})); 

return ingredientsToReturn;
}