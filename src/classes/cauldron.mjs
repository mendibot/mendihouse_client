import Ingredients from "./ingredients.mjs";



class Cauldron {
    constructor(ingredients) {
        this.ingredients = ingredients;
    }

    createPotion(ingredients) {

        console.log(ingredients);
        
       
        if (ingredients.length !== 2) {
            throw new Error('Se requieren exactamente dos ingredientes para crear una poción.');
        }

        const [ingredient1, ingredient2] = ingredients;

        // Encontrar efectos comunes basados en el atributo
        const commonTwoAttributeEffects = ingredient1.findTwoCommonAtributeEffects(ingredient2);
    
        console.log('commonAtributeEffects:', commonTwoAttributeEffects);

        const potion = this.commonTwoAtributePotion(commonTwoAttributeEffects);

        return potion;
    }

    commonTwoAtributePotion(commonTwoAttributeEffects) {
         //In the case of having two equal attributes
         if (commonTwoAttributeEffects.length > 0) {
            for (let effect of commonTwoAttributeEffects) {

           //Creation of Essence/Stench     
            if(effect.attribute === 'hit_points'){
                if (effect.effect === 'increase' ) {
                    const potion ="create EssencePotion";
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
            }else{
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

        return "Potion.failed()";
    }
    
    
}

export default Cauldron;
