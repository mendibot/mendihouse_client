import Ingredients from "./ingredients.mjs";


class Cauldron {
    constructor(ingredients) {
        this.ingredients = ingredients;
    }

    createPotion(ingredients) {
        if (!Array.isArray(ingredients) || ingredients.length < 2 || ingredients.length > 4) {
            throw new Error("Debes proporcionar entre 2 y 4 ingredientes.");
        }

        const selectedIngredients = ingredients.map(name => this.ingredients.find(name));

        if (selectedIngredients.includes(undefined)) {
            throw new Error("Uno o más ingredientes no fueron encontrados.");
        }

         // Encuentra los efectos comunes utilizando findCommonEffects
         let commonEffects = selectedIngredients[0].effects;

         for (let i = 1; i < selectedIngredients.length; i++) {
             commonEffects = selectedIngredients[i - 1].findCommonAtributeEffects(selectedIngredients[i]);
 
             if (commonEffects.length === 0) {
                return Potion.failed();
             }

       }
    }
}

export default Cauldron;
