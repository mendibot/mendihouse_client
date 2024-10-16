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
        const ingredientModifier = Potion.getTheMinModifierFromAllTheIngredients(ingredients);


        // Se crea el String completo del nombre de la pocion
        const name = "Stench of " + ingredientModifier + "damage";

        // Se crea el objeto modifiers para la creacion de la pocion con el valor calculado anteriormente
        const modifiers: Modifiers = {
            "hit_points": 0,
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



