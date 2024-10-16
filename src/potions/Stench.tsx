import { Stench_Value } from "../constants/constants_potions";
import { Modifiers } from "../interfaces/potions/Modifier";
import Potion from "./Potion";



export default class Stench extends Potion {

    // Constructor de la clase Stench que hereda de Potion
    constructor(name: string, modifier: Modifiers) {
        // Pasar los parametros a la clase padre
        super(name, modifier);
    }

    static create(ingredients: []) {

        // Se obtiene el menor nivel de modificador entre todos los ingredientes
        const ingredientModifier = Potion.getTheMinModifierFromAllTheIngredients(ingredients, "hit_points");


        // Se crea el String completo del nombre de la pocion
        const name = "Stench of " + ingredientModifier + "damage";

         // Calcular el valor que se va a incrementar de hitpoints
         const decreaseHitPointsValue = calculateDecreaseHitPoints(ingredients);

        // Se crea el objeto modifiers para la creacion de la pocion con el valor calculado anteriormente
        const modifiers: Modifiers = {
            "hit_points": decreaseHitPointsValue,
            "intelligence": 0,
            "dexterity": 0,
            "insanity": 0,
            "charisma": 0,
            "constitution": 0,
            "strength": 0,
        }

        return (new Stench(name, modifiers));
    }


}


// Funcion que calcula los puntos del atributo 'hit_points' que se van a disminuir
function calculateDecreaseHitPoints(ingredients:[]) {

    let value:number = 0;
    const ingredientsQuantity:number = ingredients.length;

    // Se recorre el array de ingredientes
    for (let i = 0; i < ingredientsQuantity; i++) {
        // Se obtiene el ingrediente del array de la posicion i
        const ingredient = ingredients[i];

        // Se recorre el array de efectos del ingrediente
        for (let i = 0; i < ingredient.effects.length; i++) {

            // Se obtiene el efecto del array de la posicion i
            const effect = ingredient.effects[i];
            
            // Si el efecto es de tipo 'decrease' y afecta al atributo 'hit_points'
            if ((effect.attribute === "hit_points") && (effect.effect === "decrease")) {

                // Dependiendo del modificador sumar el valor correspondiente
                switch (effect.modifier) {
    
                    case "greater":
                        value += Stench_Value.GREATER;
                        break;
    
                    case "nada":
                        value += Stench_Value.NADA;
                        break;
    
                    case "lesser":
                        value += Stench_Value.LESSER;
                        break;
    
                    case "least":
                        value += Stench_Value.LEAST;
                        break;
    
                    default:
                        break;
                }
            }
        }
        
    }

    // Se calcula el porcentaje correspondiente a la cantidad de ingredientes
    switch (ingredientsQuantity) {
        case 2:
            value = value*(1.2);
            break;
        case 3:
            value = value*(1.4);
            break;
        case 4:
            value = value*(1.8);
            break;
    
        default:
            break;
    }

    // Se devuelve el valor redondeando hacia arriba
    return (Math.ceil(value));
}


