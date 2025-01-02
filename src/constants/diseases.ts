import { Disease } from "../interfaces/potions/Disease"

// Diseases that are not in the kaotika API.
export const otherDiseases: Disease[] = [

  {
    name: 'Putrid Plague',
    _id: "6693fd5846527d0df5f0f010",
    description: '',
    type: 'illness',
    antidote_effects: [],
    poison_effects: [],
    modifiers: {
      "hit_points": 0,
      "intelligence": '-75%',
      "dexterity": 0,
      "insanity": 0,
      "charisma": 0,
      "constitution": 0,
      "strength": 0
    }
  }, 
  {
    name: 'Epic Weakness',
    _id: "6693fd5846527d0df5f0f011",
    description: '',
    type: 'illness',
    antidote_effects: [],
    poison_effects: [],
    modifiers: {
      "hit_points": 0,
      "intelligence": 0,
      "dexterity": 0,
      "insanity": 0,
      "charisma": 0,
      "constitution": 0,
      "strength": '-60%'
    }
  }, 
  {
    name: 'Medular Apocalypse',
    _id: "6693fd5846527d0df5f0f012",
    description: '',
    type: 'illness',
    antidote_effects: [],
    poison_effects: [],
    modifiers: {
      "hit_points": 0,
      "intelligence": 0,
      "dexterity": 0,
      "insanity": 0,
      "charisma": 0,
      "constitution": '-30%',
      "strength": 0
    }
  }
]