import { Modifiers } from "../interfaces/potions/Modifier";
import Potion from "./Potion";

export default class Venom extends Potion {

    // Elementos propiios que contiene la clase Venom
    duration: number;

    // Constructor de la clase Venom hereda de Potion
    constructor(name: string, modifier: Modifiers, duration: number) {
        // Pasar los parametros a la clase padre
        super(name, modifier);
        // Añadir los parametros propios de la clase
        this.duration = duration;
    }

    static create(ingredients, attribute: string) {

   
        // Se crea el String completo del nombre de la pocion
        const name =  " Venom";

        // Calcular el valor que se va a reducir del atributo
        const decreaseValue = 0;

        // Calcular la duracion de la pocion
        const duration: number = 0;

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

        return (new Venom(name, modifiers, duration));
    }
}