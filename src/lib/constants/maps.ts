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
  ]
}

export const FOREST: MapData = {
  id: 'forest',
  name: 'Forest',
  width: 25,
  height: 25,
  tiles: Array(25).fill(null).map(() => 
    Array(25).fill(null).map(() => ({ type: 'grass' as TileType, walkable: true }))
  ),
  spawnPoints: [{ x: 12, y: 12 }],
  creatureSpawnPoints: [
    { x: 5, y: 5, creatureId: 'c001' },
    { x: 20, y: 5, creatureId: 'c003' },
    { x: 5, y: 20, creatureId: 'c006' },
    { x: 20, y: 20, creatureId: 'c008' },
    { x: 12, y: 5, creatureId: 'c009' },
  ]
}

export const getMapById = (id: string): MapData | undefined => {
  const maps: Record<string, MapData> = {
    starter_village: STARTER_VILLAGE,
    forest: FOREST,
  }
  return maps[id]
}
