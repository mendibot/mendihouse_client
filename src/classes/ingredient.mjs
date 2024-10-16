import Effect from "./effects.mjs";

class Ingredient {

    constructor(name, effects, value, image) {

        this.name = name;
        this.effects = effects;
        this.value = value;
        this.image = image;

    }

    static from({name, effects, value, image}){
        return new Ingredient(
            name,
            effects.map(effect => Effect.from(effect)),
            value,
            image
        );
    }

    hasName(name){
        return this.name === name;
    }
    findCommonAtributeEffects(otherIngredient){
        return this.effects.filter(effect => otherIngredient.hasEffect(effect));
    }

    hasEffect(effect){
        return this.effects.some(candidate => effect.fullName === candidate.fullName);
    }

}
export default Ingredient;