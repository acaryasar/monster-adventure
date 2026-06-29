import { useGameStore } from '../../store/gameStore'
import { useAuthStore } from '../../store/authStore'
import { subscribeToOnlinePlayers, type OnlinePlayer } from '../../lib/supabase/realtime'
import { STARTER_VILLAGE, getMapById } from '../../lib/constants/maps'
import { getCreatureById } from '../../lib/constants/creatures'
import { useState, useEffect } from 'react'

function Map() {
  const { playerPosition, currentMap } = useGameStore()
  const { user } = useAuthStore()
  const [onlinePlayers, setOnlinePlayers] = useState<OnlinePlayer[]>([])
  const [spawnedCreatures, setSpawnedCreatures] = useState<{ x: number; y: number; creatureId: string }[]>([])

  useEffect(() => {
    const unsubscribe = subscribeToOnlinePlayers(setOnlinePlayers)
    return unsubscribe
  }, [])

  useEffect(() => {
    // Spawn creatures based on current map spawn points
    const map = getMapById(currentMap)
    if (map) {
      const creatures = map.creatureSpawnPoints.map(spawn => ({
        x: spawn.x,
        y: spawn.y,
        creatureId: spawn.creatureId
      }))
      setSpawnedCreatures(creatures)
    }
  }, [currentMap])

  const currentMapData = getMapById(currentMap) || STARTER_VILLAGE
  const tiles = []

  for (let y = 0; y < currentMapData.height; y++) {
    for (let x = 0; x < currentMapData.width; x++) {
      const tile = currentMapData.tiles[y]?.[x]
      const isPlayer = playerPosition.x === x && playerPosition.y === y
      const otherPlayersAtPosition = onlinePlayers.filter(
        p => p.id !== user?.id && p.x === x && p.y === y
      )
      const creatureAtPosition = spawnedCreatures.find(c => c.x === x && c.y === y)
      const creatureData = creatureAtPosition ? getCreatureById(creatureAtPosition.creatureId) : null
      const isTransition = currentMapData.transitions.some(t => t.x === x && t.y === y)

      const getTileColor = (type: string) => {
        switch (type) {
          case 'grass': return 'bg-green-100'
          case 'path': return 'bg-yellow-100'
          case 'water': return 'bg-blue-300'
          case 'wall': return 'bg-gray-600'
          case 'tree': return 'bg-green-700'
          case 'house': return 'bg-orange-200'
          default: return 'bg-green-100'
        }
      }

      const getCreatureEmoji = (element: string) => {
        switch (element) {
          case 'fire': return '🔥'
          case 'water': return '💧'
          case 'nature': return '🌿'
          case 'stone': return '🪨'
          case 'wind': return '💨'
          case 'electric': return '⚡'
          case 'ice': return '❄️'
          case 'light': return '✨'
          case 'dark': return '🌑'
          default: return '🐾'
        }
      }

      tiles.push(
        <div
          key={`${x}-${y}`}
          className={`
            relative aspect-square border border-gray-300
            ${getTileColor(tile?.type || 'grass')}
            ${isPlayer ? 'bg-green-300' : ''}
            ${otherPlayersAtPosition.length > 0 ? 'bg-blue-200' : ''}
            ${creatureAtPosition ? 'bg-purple-200' : ''}
            ${isTransition ? 'bg-cyan-300 border-2 border-cyan-500' : ''}
          `}
        >
          {isPlayer && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-3xl animate-bounce">🚶</div>
            </div>
          )}
          {creatureData && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-2xl animate-pulse">{getCreatureEmoji(creatureData.element)}</div>
            </div>
          )}
          {isTransition && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-xl">🚪</div>
            </div>
          )}
          {otherPlayersAtPosition.length > 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-xl">
                {otherPlayersAtPosition.length === 1 ? '🚶' : `🚶×${otherPlayersAtPosition.length}`}
              </div>
              {otherPlayersAtPosition.length === 1 && (
                <div className="text-xs text-white bg-black/70 px-2 py-1 rounded mt-1 whitespace-nowrap font-bold">
                  {otherPlayersAtPosition[0].username}
                </div>
              )}
              {otherPlayersAtPosition.length > 1 && (
                <div className="text-xs text-white bg-black/70 px-2 py-1 rounded mt-1 whitespace-nowrap font-bold">
                  {otherPlayersAtPosition.length} players
                </div>
              )}
            </div>
          )}
        </div>
      )
    }
  }

  return (
    <div className="bg-gray-800 p-4 rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-bold">🗺️ {currentMapData.name}</h2>
        <div className="text-white text-sm">
          👥 Online: {onlinePlayers.length}
        </div>
      </div>
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${currentMapData.width}, minmax(0, 1fr))`,
          maxWidth: '600px',
        }}
      >
        {tiles}
      </div>
      <div className="mt-4 text-white text-center text-sm">
        Use arrow keys or WASD to move. 🚪 = Area transition
      </div>
    </div>
  )
}

export default Map
