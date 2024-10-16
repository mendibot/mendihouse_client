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
            effects.map(effect => {
                if (typeof effect === 'string') {
                    return Effect.from(effect);
                } else if (effect.fullName) {
                    return Effect.from(effect.fullName);
                } else {
                    throw new Error(`El efecto no tiene 'fullName': ${JSON.stringify(effect)}`);
                }
            }),
            value,
            image
        );
    }

    hasName(name){
        return this.name === name;
    }
    hasEffectByAttribute(effect){
        return this.effects.some(candidate => effect.attribute === candidate.attribute);
    }

    findTwoCommonAtributeEffects(otherIngredient) {
        return this.effects.filter(effect =>
            otherIngredient.effects.some(otherEffect => effect.attribute === otherEffect.attribute)
        );
    }
    findThreeCommonAtributeEffects(ingredient2, ingredient3) {
        return this.effects.filter(effect =>
            ingredient2.effects.some(e2 => e2.attribute === effect.attribute) &&
            ingredient3.effects.some(e3 => e3.attribute === effect.attribute)
        );
    }
    findFourCommonAtributeEffects4(ingredient2, ingredient3, ingredient4) {
        return this.effects.filter(effect =>
            ingredient2.effects.some(e2 => e2.attribute === effect.attribute) &&
            ingredient3.effects.some(e3 => e3.attribute === effect.attribute) &&
            ingredient4.effects.some(e4 => e4.attribute === effect.attribute)
        );
    }


    hasEffect(effect){
        return this.effects.some(candidate => effect.fullName === candidate.fullName);
    }

}
export default Ingredient;