export type Element = 'fire' | 'water' | 'nature' | 'stone' | 'wind' | 'electric' | 'ice' | 'light' | 'dark'
export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'
export type Personality = 'brave' | 'shy' | 'playful' | 'lazy' | 'curious'

export interface Creature {
  id: string
  name: string
  element: Element
  rarity: Rarity
  baseStats: {
    hp: number
    attack: number
    defense: number
    speed: number
  }
  personality: Personality
  favoriteFood: string
  habitat: string
  evolvesTo?: string
  evolutionLevel?: number
  description: string
  spriteUrl: string
}

export const CREATURES: Creature[] = [
  {
    id: 'c001',
    name: 'Flamekit',
    element: 'fire',
    rarity: 'common',
    baseStats: { hp: 45, attack: 52, defense: 43, speed: 65 },
    personality: 'playful',
    favoriteFood: 'Spicy Berry',
    habitat: 'forest',
    evolvesTo: 'c011',
    evolutionLevel: 16,
    description: 'A playful fire creature that loves warm places and sunny spots in the forest.',
    spriteUrl: '/assets/creatures/flamekit.png'
  },
  {
    id: 'c002',
    name: 'Aquaduck',
    element: 'water',
    rarity: 'common',
    baseStats: { hp: 50, attack: 48, defense: 52, speed: 55 },
    personality: 'curious',
    favoriteFood: 'Fresh Fish',
    habitat: 'lake',
    evolvesTo: 'c012',
    evolutionLevel: 16,
    description: 'A curious water creature that explores lakes and rivers, always looking for adventure.',
    spriteUrl: '/assets/creatures/aquaduck.png'
  },
  {
    id: 'c003',
    name: 'Leafpaw',
    element: 'nature',
    rarity: 'common',
    baseStats: { hp: 48, attack: 49, defense: 49, speed: 45 },
    personality: 'shy',
    favoriteFood: 'Sweet Leaf',
    habitat: 'forest',
    evolvesTo: 'c013',
    evolutionLevel: 16,
    description: 'A shy nature creature that hides in bushes and only comes out when it feels safe.',
    spriteUrl: '/assets/creatures/leafpaw.png'
  },
  {
    id: 'c004',
    name: 'Rockbit',
    element: 'stone',
    rarity: 'common',
    baseStats: { hp: 60, attack: 45, defense: 65, speed: 30 },
    personality: 'lazy',
    favoriteFood: 'Hard Candy',
    habitat: 'mountain',
    evolvesTo: 'c014',
    evolutionLevel: 16,
    description: 'A lazy stone creature that sleeps on rocks and moves very slowly.',
    spriteUrl: '/assets/creatures/rockbit.png'
  },
  {
    id: 'c005',
    name: 'Windwing',
    element: 'wind',
    rarity: 'uncommon',
    baseStats: { hp: 42, attack: 55, defense: 40, speed: 70 },
    personality: 'brave',
    favoriteFood: 'Cloud Cake',
    habitat: 'mountain',
    evolvesTo: 'c015',
    evolutionLevel: 20,
    description: 'A brave wind creature that loves to fly high above the mountains.',
    spriteUrl: '/assets/creatures/windwing.png'
  },
  {
    id: 'c006',
    name: 'Sparkmouse',
    element: 'electric',
    rarity: 'uncommon',
    baseStats: { hp: 35, attack: 60, defense: 40, speed: 90 },
    personality: 'curious',
    favoriteFood: 'Electric Cheese',
    habitat: 'forest',
    evolvesTo: 'c016',
    evolutionLevel: 20,
    description: 'A curious electric creature that zips around the forest leaving sparks behind.',
    spriteUrl: '/assets/creatures/sparkmouse.png'
  },
  {
    id: 'c007',
    name: 'Icebear',
    element: 'ice',
    rarity: 'uncommon',
    baseStats: { hp: 70, attack: 50, defense: 60, speed: 35 },
    personality: 'brave',
    favoriteFood: 'Frozen Honey',
    habitat: 'snow',
    evolvesTo: 'c017',
    evolutionLevel: 20,
    description: 'A brave ice creature that protects its territory in the snowy mountains.',
    spriteUrl: '/assets/creatures/icebear.png'
  },
  {
    id: 'c008',
    name: 'Lightfox',
    element: 'light',
    rarity: 'rare',
    baseStats: { hp: 55, attack: 58, defense: 52, speed: 75 },
    personality: 'playful',
    favoriteFood: 'Sun Fruit',
    habitat: 'forest',
    evolvesTo: 'c018',
    evolutionLevel: 25,
    description: 'A playful light creature that glows at night and guides lost travelers.',
    spriteUrl: '/assets/creatures/lightfox.png'
  },
  {
    id: 'c009',
    name: 'Shadowcat',
    element: 'dark',
    rarity: 'rare',
    baseStats: { hp: 50, attack: 62, defense: 45, speed: 80 },
    personality: 'shy',
    favoriteFood: 'Moon Berry',
    habitat: 'forest',
    evolvesTo: 'c019',
    evolutionLevel: 25,
    description: 'A shy dark creature that prefers the night and moves silently through shadows.',
    spriteUrl: '/assets/creatures/shadowcat.png'
  },
  {
    id: 'c010',
    name: 'Stardragon',
    element: 'light',
    rarity: 'legendary',
    baseStats: { hp: 100, attack: 95, defense: 90, speed: 85 },
    personality: 'brave',
    favoriteFood: 'Star Candy',
    habitat: 'mountain',
    description: 'A legendary light creature that descends from stars and brings good fortune.',
    spriteUrl: '/assets/creatures/stardragon.png'
  }
]

export const getCreatureById = (id: string): Creature | undefined => {
  return CREATURES.find(creature => creature.id === id)
}

export const getCreaturesByElement = (element: Element): Creature[] => {
  return CREATURES.filter(creature => creature.element === element)
}

export const getCreaturesByRarity = (rarity: Rarity): Creature[] => {
  return CREATURES.filter(creature => creature.rarity === rarity)
}

export const getCreaturesByHabitat = (habitat: string): Creature[] => {
  return CREATURES.filter(creature => creature.habitat === habitat)
}

export const getRandomCreature = (habitat?: string): Creature => {
  const availableCreatures = habitat 
    ? getCreaturesByHabitat(habitat)
    : CREATURES
  
  const randomIndex = Math.floor(Math.random() * availableCreatures.length)
  return availableCreatures[randomIndex]
}

export const getCreatureByRarity = (rarity: Rarity): Creature => {
  const creatures = getCreaturesByRarity(rarity)
  const randomIndex = Math.floor(Math.random() * creatures.length)
  return creatures[randomIndex]
}
