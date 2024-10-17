import Ingredients from "./ingredients.mjs";



class Cauldron {
    constructor(ingredients,diseases) {
        this.ingredients = ingredients;
        this.diseases = diseases;
    }

    createPotion(ingredients) {

        console.log("Ingredientes proporcionados:", ingredients);

        const numIngredients = ingredients.length;
        if (numIngredients < 2 || numIngredients > 4) {
            throw new Error('Se requieren dos, tres o cuatro ingredientes para crear una poción.');
        }

        const [ingredient1, ...restIngredients] = ingredients;

        // Find common effects based on the attribute
        const commonAttributeEffects = ingredient1.findCommonAttributeEffectsMultipleSet(...restIngredients);

        console.log('Efectos comunes basados en el atributo:', commonAttributeEffects);

        if (commonAttributeEffects.length > 0) {
            const potion = this.createPotionType(commonAttributeEffects);
            console.log("Resultado de la creación de la poción:", potion);
            return potion;
        }

        return "Potion failed";
    }

    createPotionType(commonAttributeEffects) {
        //In the case of having two equal attributes
        if (commonAttributeEffects.length > 0) {
            for (let effect of commonAttributeEffects) {

                //Creation of Essence/Stench     
                if (effect.attribute === 'hit_points') {
                    if (effect.effect === 'increase') {
                        const potion = "create EssencePotion";
                        return potion;
                    } else if (effect.effect === 'decrease') {
                        const potion = "create StenchPotion";
                        return potion;
                    }
                }
                //Creation of Venom/Elixir
                if (effect.attribute === 'insanity') {
                    if (effect.effect === 'calm') {
                        const potion = "create ElixirPotion";
                        return potion;
                    } else if (effect.effect === 'frenzy') {
                        const potion = "create VenomPotion";
                        return potion;
                    }
                } else {
                    if (effect.effect === 'boost') {
                        const potion = "create ElixirPotion";
                        return potion;
                    } else if (effect.effect === 'setback') {
                        const potion = "create VenomPotion";
                        return potion;
                    }
                }

            }
        }

        return "Potion failed";
    }


}

export default Cauldron;
