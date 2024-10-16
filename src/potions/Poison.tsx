import { Disiase } from "../interfaces/potions/Disiase";
import { Modifiers } from "../interfaces/potions/Modifier";
import Potion from "./Potion";



export default class Poison extends Potion {
    // Constructor de la clase Poison que hereda de Potion
    constructor(name: string, modifier: Modifiers) {
        // Pasar los parametros a la clase padre
        super(name, modifier)
    }


    static create(disiase: Disiase) {


        // Se crea el String completo del nombre de la pocion
        const name = "Posion of " + disiase.name;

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
    

        return (new Poison(name, modifiers));
    }
}
