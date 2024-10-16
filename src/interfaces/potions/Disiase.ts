import { Modifiers } from "./Modifier"




export interface Disiase {
    modifiers: Modifiers,
    _id: string,
    name: string,
    description: string,
    type: string,
    antidote_effects: Array<string>,
    poison_effects: Array<string>

}

