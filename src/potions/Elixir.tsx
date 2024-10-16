import { Modifiers } from "../interfaces/potions/Modifier";
import Potion from "./Potion";



export default class Elixir extends Potion{

    // Elementos propiios que contiene la clase Elixir
    duration: number;

    // Constructor de la clase Elixir que hereda de Potion
    constructor(name:string, modifier: Modifiers, duration: number) {
        // Pasar los parametros a la clase padre
        super(name, modifier);
        // Añadir los parametros propios de la clase
        this.duration = duration;
    }
}