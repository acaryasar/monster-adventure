export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'
export type Element = 'fire' | 'water' | 'nature' | 'stone' | 'wind' | 'electric' | 'ice' | 'light' | 'dark'

export interface Pokemon {
  id: number
  name: string
  element: Element
  sprite: string
  baseStats: {
    hp: number
    attack: number
    defense: number
    speed: number
  }
  rarity: Rarity
  evolvesTo?: number
  evolutionLevel?: number
}

export interface CaughtPokemon {
  id: string
  user_id: string
  pokemon_id: number
  nickname: string | null
  level: number
  rarity: Rarity
  caught_at: string
}
