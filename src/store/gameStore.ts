import { create } from 'zustand'
import type { Direction, Position } from '../lib/types/game'
import type { Pokemon } from '../lib/types/pokemon'
import { getRandomRarity } from '../lib/constants/rarity'
import { POKEMON_DATA } from '../lib/constants/pokemon'
import { STARTER_VILLAGE, FOREST } from '../lib/constants/maps'
import { useAuthStore } from './authStore'
import { usePokedexStore } from './pokedexStore'
import { useInventoryStore } from './inventoryStore'

interface GameState {
  playerPosition: Position
  currentMap: string
  currentPokemon: Pokemon | null
  isEncounter: boolean
  isCatching: boolean
  movePlayer: (direction: Direction) => void
  encounterPokemon: () => void
  catchPokemon: () => Promise<void>
  runAway: () => void
  resetEncounter: () => void
  setCurrentMap: (mapId: string) => void
}

export const useGameStore = create<GameState>((set, get) => ({
  playerPosition: { x: 10, y: 10 },
  currentMap: 'starter_village',
  currentPokemon: null,
  isEncounter: false,
  isCatching: false,

  setCurrentMap: (mapId: string) => {
    const map = mapId === 'starter_village' ? STARTER_VILLAGE : FOREST
    const spawnPoint = map.spawnPoints[0] || { x: 0, y: 0 }
    set({ currentMap: mapId, playerPosition: spawnPoint })
  },

  movePlayer: (direction: Direction) => {
    set((state) => {
      const map = state.currentMap === 'starter_village' ? STARTER_VILLAGE : FOREST
      const newPosition = { ...state.playerPosition }

      switch (direction) {
        case 'up':
          newPosition.y = Math.max(0, newPosition.y - 1)
          break
        case 'down':
          newPosition.y = Math.min(map.height - 1, newPosition.y + 1)
          break
        case 'left':
          newPosition.x = Math.max(0, newPosition.x - 1)
          break
        case 'right':
          newPosition.x = Math.min(map.width - 1, newPosition.x + 1)
          break
      }

      // Check collision with non-walkable tiles
      const targetTile = map.tiles[newPosition.y]?.[newPosition.x]
      if (targetTile && !targetTile.walkable) {
        return state // Don't move if tile is not walkable
      }

      // Check for map transitions
      const transition = map.transitions.find(
        (t: { x: number; y: number; targetMap: string; targetX: number; targetY: number }) => t.x === newPosition.x && t.y === newPosition.y
      )
      
      if (transition) {
        // Switch to target map
        const targetMap = transition.targetMap === 'starter_village' ? STARTER_VILLAGE : FOREST
        const spawnPoint = targetMap.spawnPoints[0] || { x: 0, y: 0 }
        
        // Update online player position in database
        const user = useAuthStore.getState().user
        const username = useAuthStore.getState().username
        if (user) {
          import('../lib/supabase/realtime').then(({ updateOnlinePlayer }) => {
            updateOnlinePlayer(user.id, username || 'Anonymous', spawnPoint.x, spawnPoint.y)
          })
        }
        
        return { 
          currentMap: transition.targetMap, 
          playerPosition: { x: transition.targetX, y: transition.targetY } 
        }
      }

      // Update online player position in database
      const user = useAuthStore.getState().user
      const username = useAuthStore.getState().username
      if (user) {
        import('../lib/supabase/realtime').then(({ updateOnlinePlayer }) => {
          updateOnlinePlayer(user.id, username || 'Anonymous', newPosition.x, newPosition.y)
        })
     }

      return { playerPosition: newPosition }
    })
  },

  encounterPokemon: () => {
    // 20% chance of encounter
    if (Math.random() < 0.2) {
      const username = useAuthStore.getState().username.toLowerCase()
      const isKuzey = username === 'kuzey'

      let rarity = getRandomRarity()

      // Easter egg: Kuzey always gets legendary pokemon
      if (isKuzey) {
        rarity = 'legendary'
      }

      // Get random Pokemon based on rarity
      const pokemonByRarity = POKEMON_DATA.filter((p: Pokemon) => p.rarity === rarity)
      const randomIndex = Math.floor(Math.random() * pokemonByRarity.length)
      const pokemon = pokemonByRarity[randomIndex]
      
      // Convert Pokemon to match new creature structure
      const convertedPokemon = {
        ...pokemon,
        element: pokemon.element || 'nature',
        sprite: pokemon.sprite || ''
      }
      
      set({ currentPokemon: convertedPokemon, isEncounter: true })
    }
  },

  catchPokemon: async () => {
    set({ isCatching: true })
    const { currentPokemon } = get()
    const user = useAuthStore.getState().user
    
    if (currentPokemon && user) {
      // Save to Supabase
      const { catchPokemon: savePokemon } = await import('../lib/supabase/pokemon')
      const { addExperience } = await import('../lib/supabase/profile')
      const { addCoins } = await import('../lib/supabase/profile')
      
      const { data: caughtPokemon } = await savePokemon(user.id, currentPokemon.id, currentPokemon.rarity)
      
      if (caughtPokemon) {
        // Add experience for catching
        await addExperience(user.id, 10)
        
        // Add coins as reward
        await addCoins(user.id, 10)
        
        // Update local stores
        const pokedexStore = usePokedexStore.getState()
        pokedexStore.addPokemon(caughtPokemon)
        
        const inventoryStore = useInventoryStore.getState()
        inventoryStore.addPokeballs(2)
      }
    }
    
    setTimeout(() => {
      set({ currentPokemon: null, isEncounter: false, isCatching: false })
    }, 2000)
  },

  runAway: () => {
    set({ currentPokemon: null, isEncounter: false, isCatching: false })
  },

  resetEncounter: () => {
    set({ currentPokemon: null, isEncounter: false, isCatching: false })
  },
}))
