import { Modifiers } from "./Modifier";


export interface Potion {
    name: string,
    modifiers: Modifiers,
    duration: number,
}