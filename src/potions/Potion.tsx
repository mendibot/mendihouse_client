

// Exportarla clase potion 
export default class Potion {

    // Elementos que contiene la clase potion
    name: string;
    modifier: object;

    // Constructor de la clase Potion
    constructor(name:string, modifier: object) {
        this.name = name;
        this.modifier = modifier;
    }

    // Clase estatica para crear las pociones
    static createPotion(name:string, modifier:object){
        return( new Potion(name, modifier))
    }
}