

// Constantes para calcular el valor de curacion de una pocion de tipo ESSENCE
export const Essence_Value = {
    LEAST: 5,
    LESSER: 10,
    NADA: 15,
    GREATER: 20,
}

// Constantes para calcular el valor de daño de una pocion de tipo STENCH
export const Stench_Value = {
    LEAST: -5,
    LESSER: -10,
    NADA: -15,
    GREATER: -20,
}

// Constantes para calcular el valor de curacion de una pocion de tipo Elixir salvo el atributo Insanity
export const Elixir_Values = {
    LEAST: {
        VALUE: 5,
        DURATION: 1,
    },
    LESSER:  {
        VALUE: 10,
        DURATION: 1,
    },
    NADA:  {
        VALUE: 15,
        DURATION: 2,
    },
    GREATER:  {
        VALUE: 20,
        DURATION: 3,
    },
}

// Constantes para calcular el valor de curacion de una pocion de tipo Elixir para el atributo Insanity
export const Elixir_Values_Insanity = {
    LEAST: {
        VALUE: -5,
        DURATION: 1,
    },
    LESSER:  {
        VALUE: -10,
        DURATION: 1,
    },
    NADA:  {
        VALUE: -15,
        DURATION: 2,
    },
    GREATER:  {
        VALUE: -20,
        DURATION: 3,
    },
}

// Constantes para calcular el valor de curacion de una pocion de tipo Venom salvo el atributo Insanity
export const Venom_Values = {
    LEAST: {
        VALUE: -5,
        DURATION: 1,
    },
    LESSER:  {
        VALUE: -10,
        DURATION: 1,
    },
    NADA:  {
        VALUE: -15,
        DURATION: 2,
    },
    GREATER:  {
        VALUE: -20,
        DURATION: 3,
    },
}

// Constantes para calcular el valor de curacion de una pocion de tipo Venom para el atributo Insanity
export const Venom_Values_Insanity = {
    LEAST: {
        VALUE: 5,
        DURATION: 1,
    },
    LESSER:  {
        VALUE: 10,
        DURATION: 1,
    },
    NADA:  {
        VALUE: 15,
        DURATION: 2,
    },
    GREATER:  {
        VALUE: 20,
        DURATION: 3,
    },
}

// Constantes para el rango a la hora de calcular el valor del antidoto de la enfermedad
export const Antidote_Values = {

    // INTELLIGENCE
    LEAST_RESTORE_INTELLIGENCE: {
        min: 1,
        max: 5,
        name: "least_restore_intelligence",
    },
    LESSER_RESTORE_INTELLIGENCE: {
        min: 6,
        max: 9,
        name: "lesser_restore_intelligence",
    },
    RESTORE_INTELLIGENCE: {
        min: 10,
        max: 13,
        name: "restore_intelligence",
    },
    GREATER_RESTORE_INTELLIGENCE: {
        min: 14,
        max: 15,
        name: "greater_restore_intelligence",
    },

    // HIT POINTS
    LEAST_RESTORE_HIT_POINTS: {
        min: 20,
        max: 35,
        name: "least_restore_hit_points",
    },
    LESSER_RESTORE_HIT_POINTS: {
        min: 40,
        max: 50,
        name: "lesser_restore_hit_points",
    },
    RESTORE_HIT_POINTS: {
        min: 50,
        max: 65,
        name: "restore_hit_points",
    },
    GREATER_RESTORE_HIT_POINTS: {
        min: 65,
        name: "greater_restore_hit_points",
    },

    // INSANITY
    LEAST_RESTORE_INSANITY: {
        min: 1,
        max: 5,
        name: "least_restore_insanity",
    },
    LESSER_RESTORE_INSANITY: {
        min: 6,
        max: 12,
        name: "lesser_restore_insanity",
    },
    RESTORE_INSANITY: {
        min: 13,
        max: 20,
        name: "restore_insanity",
    },
    GREATER_RESTORE_INSANITY: {
        min: 21,
        max: 25,
        name: "greater_restore_insanity",
    },
}

// Constantes para el rango a la hora de calcular el valor del antidoto de la enfermedad
export const Poison_Values = {
    
    // INTELLIGENCE
    LEAST_DAMAGE_INTELLIGENCE: {
        min: 1,
        max: 5,
        name: "least_damage_intelligence",
    },
    LESSER_DAMAGE_INTELLIGENCE: {
        min: 6,
        max: 9,
        name: "lesser_damage_intelligence",
    },
    DAMAGE_INTELLIGENCE: {
        min: 10,
        max: 13,
        name: "damage_intelligence",
    },
    GREATER_DAMAGE_INTELLIGENCE: {
        min: 14,
        max: 15,
        name: "greater_damage_intelligence",
    },

    // HIT POINTS
    LEAST_DAMAGE_HIT_POINTS: {
        min: 20,
        max: 35,
        name: "least_damage_hit_points",
    },
    LESSER_DAMAGE_HIT_POINTS: {
        min: 40,
        max: 50,
        name: "lesser_damage_hit_points",
    },
    DAMAGE_HIT_POINTS: {
        min: 50,
        max: 65,
        name: "damage_hit_points",
    },
    GREATER_DAMAGE_HIT_POINTS: {
        min: 65,
        name: "greater_damage_hit_points",
    },

    // INSANITY
    LEAST_DAMAGE_INSANITY: {
        min: 1,
        max: 5,
        name: "least_damage_insanity",
    },
    LESSER_DAMAGE_INSANITY: {
        min: 6,
        max: 12,
        name: "lesser_damage_insanity",
    },
    DAMAGE_INSANITY: {
        min: 13,
        max: 20,
        name: "damage_insanity",
    },
    GREATER_DAMAGE_INSANITY: {
        min: 21,
        max: 25,
        name: "greater_damage_insanity",
    },
}