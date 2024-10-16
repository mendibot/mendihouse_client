import { Modifiers } from "../interfaces/potions/Modifier";
import Potion from "./Potion";



export default class Antidote extends Potion {
    // Constructor de la clase Antidote que hereda de Potion
    constructor(name:string, modifier:Modifiers) {
        // Pasar los parametros a la clase padre
        super(name, modifier)
    }


    static create(ingredients, attribute: string) {


        // Se crea el String completo del nombre de la pocion
        const name = "Antidote of";



        // Se crea el objeto modifiers para la creacion de la pocion con el valor calculado anteriormente
        const modifiers: Modifiers = {
            "hit_points": 0,
            "intelligence": 0,
            "dexterity": 0,
            "insanity": 0,
            "charisma": 0,
            "constitution": 0,
            "strength": 0,
        };

        return (new Antidote(name, modifiers));
    }
}