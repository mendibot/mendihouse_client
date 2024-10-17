import { Poison_Values } from "../constants/constants_potions";
import { Disease } from "../interfaces/potions/Disease";
import { Modifiers } from "../interfaces/potions/Modifier";
import Potion from "./Potion";



export default class Poison extends Potion {
    // Constructor de la clase Poison que hereda de Potion
    constructor(name: string, modifier: Modifiers) {
        // Pasar los parametros a la clase padre
        super(name, modifier)
    }


    static create(disease: Disease) {


        // Se crea el String completo del nombre de la pocion
        const name = "Poison of " + disease.name;

        // Se crea el objeto modifiers para la creacion de la pocion con el valor calculado anteriormente
        const modifiers: Modifiers = createModifierObjectWithTheCorrectValues(disease);
    

        return (new Poison(name, modifiers));
    }
}


// Funcion que añade el valor al atributo correcto
function createModifierObjectWithTheCorrectValues(disease: Disease) {
    const modifiers: Modifiers = {
        "hit_points": 0,
        "intelligence": 0,
        "dexterity": 0,
        "insanity": 0,
        "charisma": 0,
        "constitution": 0,
        "strength": 0,
    }


    // Los atributos que no tienen rango para crear un valor aleatorio
    modifiers.charisma = disease.modifiers.charisma;
    modifiers.dexterity = disease.modifiers.dexterity;
    modifiers.constitution = disease.modifiers.constitution;
    modifiers.strength = disease.modifiers.strength;


    // Los atributos que tienen rango para crear un valor aleatorio
    const valueHitPoints = calculateRandomValueForAttributes(disease, "hit_points");
    modifiers.hit_points = valueHitPoints;

    const valueIntelligence = calculateRandomValueForAttributes(disease, "intelligence");
    modifiers.intelligence = valueIntelligence;

    const valueInsanity = calculateRandomValueForAttributes(disease, "insanity");
    modifiers.insanity = valueInsanity;


    return modifiers;
}

// Funcion para calcular el valor aleatorio para los atributos que tienen un rango
function calculateRandomValueForAttributes(disease: Disease, attribute: string): number {

    let value: number = 0;
    let modifier: string = "";

    const poison_effects = disease.poison_effects;

    // Recorrer el Array de effectos de poison
    for (let i = 0; i < poison_effects.length; i++) {
        const effect = poison_effects[i];

        // Comprobar si el effecto contiene el atributo que estamos buscando
        if (effect.indexOf("damage_" + attribute) === 0) {
            // Si el valor es 0, el effecto tendra esta estructura "damage_{attribute_name}", y por eso sera del tipo NADA
            modifier = "nada";
        } else if (effect.indexOf("damage_" + attribute) > 0) {
             // Si el valor mayor a 0, el effecto tendra esta estructura "{modifier}_damage_{attribute_name}", y por eso lo dividimos con "_" y cogemos la posicion 0, la cual es la que nos interesa
            modifier = effect.split("_")[0];
        }
    }


    switch (attribute) {

        // Si el atributo a calcular es 'hit_points'
        case "hit_points":
            value = (modifier === "least") ? - (Math.floor(Math.random() * (Poison_Values.LEAST_DAMAGE_HIT_POINTS.max - Poison_Values.LEAST_DAMAGE_HIT_POINTS.min)) + Poison_Values.LEAST_DAMAGE_HIT_POINTS.min) :
                (modifier === "lesser") ? - (Math.floor(Math.random() * (Poison_Values.LESSER_DAMAGE_HIT_POINTS.max - Poison_Values.LESSER_DAMAGE_HIT_POINTS.min)) + Poison_Values.LESSER_DAMAGE_HIT_POINTS.min ):
                    (modifier === "nada") ? -  (Math.floor(Math.random() * (Poison_Values.DAMAGE_HIT_POINTS.max - Poison_Values.DAMAGE_HIT_POINTS.min)) + Poison_Values.DAMAGE_HIT_POINTS.min) :
                        (modifier === "greater") ? - (Math.floor(Math.random() * (100 - Poison_Values.GREATER_DAMAGE_HIT_POINTS.min) ) + Poison_Values.GREATER_DAMAGE_HIT_POINTS.min) :
                            0;
            break;

        // Si el atributo a calcular es 'intelligence'
        case "intelligence":
            value = (modifier === "least") ? - (Math.floor(Math.random() * (Poison_Values.LEAST_DAMAGE_INTELLIGENCE.max - Poison_Values.LEAST_DAMAGE_INTELLIGENCE.min)) + Poison_Values.LEAST_DAMAGE_INTELLIGENCE.min) :
                (modifier === "lesser") ? - (Math.floor(Math.random() * (Poison_Values.LESSER_DAMAGE_INTELLIGENCE.max - Poison_Values.LESSER_DAMAGE_INTELLIGENCE.min)) + Poison_Values.LESSER_DAMAGE_INTELLIGENCE.min) :
                    (modifier === "nada") ? - (Math.floor(Math.random() * (Poison_Values.DAMAGE_INTELLIGENCE.max - Poison_Values.DAMAGE_INTELLIGENCE.min)) + Poison_Values.DAMAGE_INTELLIGENCE.min) :
                        (modifier === "greater") ? - (Math.floor(Math.random() * (Poison_Values.GREATER_DAMAGE_INTELLIGENCE.max - Poison_Values.GREATER_DAMAGE_INTELLIGENCE.min)) + Poison_Values.GREATER_DAMAGE_INTELLIGENCE.min) :
                            0;
            break;

        // Si el atributo a calcular es 'insanity'
        case "insanity":
            value = (modifier === "least") ? Math.floor(Math.random() * (Poison_Values.LEAST_DAMAGE_INSANITY.max - Poison_Values.LEAST_DAMAGE_INSANITY.min)) + Poison_Values.LEAST_DAMAGE_INSANITY.min :
                (modifier === "lesser") ? Math.floor(Math.random() * (Poison_Values.LESSER_DAMAGE_INSANITY.max - Poison_Values.LESSER_DAMAGE_INSANITY.min)) + Poison_Values.LESSER_DAMAGE_INSANITY.min :
                    (modifier === "nada") ? Math.floor(Math.random() * (Poison_Values.DAMAGE_INSANITY.max - Poison_Values.DAMAGE_INSANITY.min +1)) + Poison_Values.DAMAGE_INSANITY.min :
                        (modifier === "greater") ? Math.floor(Math.random() * (Poison_Values.GREATER_DAMAGE_INSANITY.max - Poison_Values.GREATER_DAMAGE_INSANITY.min)) + Poison_Values.GREATER_DAMAGE_INSANITY.min :
                            0;
            break;

        default:
            break;
    }


    return value;
}