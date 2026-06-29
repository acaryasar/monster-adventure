export type TileType = 'grass' | 'path' | 'water' | 'wall' | 'tree' | 'house' | 'spawn'

export interface Tile {
  type: TileType
  walkable: boolean
  sprite?: string
}

export interface MapData {
  id: string
  name: string
  width: number
  height: number
  tiles: Tile[][]
  spawnPoints: { x: number; y: number }[]
  creatureSpawnPoints: { x: number; y: number; creatureId: string }[]
  transitions: { x: number; y: number; targetMap: string; targetX: number; targetY: number }[]
}

export const STARTER_VILLAGE: MapData = {
  id: 'starter_village',
  name: 'Starter Village',
  width: 20,
  height: 20,
  tiles: Array(20).fill(null).map(() => 
    Array(20).fill(null).map(() => ({ type: 'grass' as TileType, walkable: true }))
  ),
  spawnPoints: [{ x: 10, y: 10 }],
  creatureSpawnPoints: [
    { x: 5, y: 5, creatureId: 'c001' },
    { x: 15, y: 5, creatureId: 'c003' },
    { x: 5, y: 15, creatureId: 'c001' },
    { x: 15, y: 15, creatureId: 'c003' },
  ],
  transitions: [
    { x: 19, y: 10, targetMap: 'forest', targetX: 0, targetY: 12 }
  ]
}

export const FOREST: MapData = {
  id: 'forest',
  name: 'Forest',
  width: 25,
  height: 25,
  tiles: Array(25).fill(null).map((_, y) => 
    Array(25).fill(null).map((_, x) => {
      // Create a path through the forest
      const isPath = (y === 12 && x >= 5 && x <= 20) || (x === 12 && y >= 5 && y <= 20)
      // Add trees around the edges
      const isTree = x === 0 || x === 24 || y === 0 || y === 24 || 
                   (x === 2 && y % 3 === 0) || (x === 22 && y % 3 === 0) ||
                   (y === 2 && x % 3 === 0) || (y === 22 && x % 3 === 0)
      // Add water features
      const isWater = (x >= 8 && x <= 10 && y >= 8 && y <= 10) || (x >= 15 && x <= 17 && y >= 15 && y <= 17)
      
      if (isPath) return { type: 'path' as TileType, walkable: true }
      if (isTree) return { type: 'tree' as TileType, walkable: false }
      if (isWater) return { type: 'water' as TileType, walkable: false }
      return { type: 'grass' as TileType, walkable: true }
    })
  ),
  spawnPoints: [{ x: 12, y: 12 }],
  creatureSpawnPoints: [
    { x: 5, y: 5, creatureId: 'c001' },
    { x: 20, y: 5, creatureId: 'c003' },
    { x: 5, y: 20, creatureId: 'c006' },
    { x: 20, y: 20, creatureId: 'c008' },
    { x: 12, y: 5, creatureId: 'c009' },
    { x: 12, y: 20, creatureId: 'c001' },
    { x: 8, y: 12, creatureId: 'c003' },
    { x: 16, y: 12, creatureId: 'c006' },
  ],
  transitions: [
    { x: 0, y: 12, targetMap: 'starter_village', targetX: 18, targetY: 10 }
  ]
}

export const getMapById = (id: string): MapData | undefined => {
  const maps: Record<string, MapData> = {
    starter_village: STARTER_VILLAGE,
    forest: FOREST,
  }
  return maps[id]
}
