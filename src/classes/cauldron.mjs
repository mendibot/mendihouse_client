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

        const commonAttributeEffects = ingredient1.findCommonAttributeEffectsMultipleSet(...restIngredients);
        const commonEffects = ingredient1.findCommonEffectsMultipleSet(...restIngredients);

        console.log('Efectos comunes basados en el atributo:', commonAttributeEffects);
        console.log('Efectos comunes basados en el atributo:', commonEffects);

        //Create Essence/Stench/Venom/Elixir
        if (commonAttributeEffects.length > 0) {
            const potion = this.createPotionType(commonAttributeEffects);
            console.log("Resultado de la creación de la poción:", potion);
            return potion;
        }
        //Create Poison/Antidote
        if (commonEffects.length > 0) {
            for (let effect of commonEffects) {       
                if (effect.effect === 'damage') {
                    const poison = this.createPoison(ingredients, this.diseases);
                    return poison;
                } else if (effect.effect === 'restore') {
                    const antidote = this.createAntidote(ingredients, this.diseases);
                    return antidote;
                }
            }
        }

        return "Potion failed";
    }

    createPotionType(commonAttributeEffects) {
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

    createAntidote(selectedIngredients, diseases) {
        
        for (let i = 0; i < diseases.length; i++) {
            const disease = diseases[i];
            // console.log(disease);
            
            // console.log("Nombre:", disease.name);
            // console.log("Efectos del antídoto:", disease.antidote_effects);
          
        
        const requiredEffects = disease.antidote_effects; 
        // console.log("RequireEffectss: ");
        // console.log(requiredEffects);
        
        

        const matchingIngredients = selectedIngredients.filter(ingredient =>
            ingredient.effects.some(effect => requiredEffects.includes(effect))
        );

        console.log("Ingredientes que contienen los efectos necesarios para el antídoto:", matchingIngredients);

        if (matchingIngredients.length === requiredEffects.length) {
            const potion = "AntidotePotion";
            return potion;
        }
    }

        return "Failed Potion";
    }

    createPoison(selectedIngredients, diseasesr) {
        for (let i = 0; i < diseases.length; i++) {
            const disease = diseases[i];
            console.log("Nombre:", disease.name);
            console.log("Efectos del antídoto:", disease.poison_effects);

        const requiredEffects = disease.poison_effects; 

        const matchingIngredients = selectedIngredients.filter(ingredient =>
            ingredient.effects.some(effect => requiredEffects.includes(effect))
        );

        console.log("Ingredientes que contienen los efectos necesarios para el veneno:", matchingIngredients);

        if (matchingIngredients.length === requiredEffects.length) {
            const potion = "PoisonPotion";
            return potion;
        }
    }

        return "Failed potion";
    }

}

export default Cauldron;
