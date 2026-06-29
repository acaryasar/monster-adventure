import Header from '../components/layout/Header'
import { useInventoryStore } from '../store/inventoryStore'
import { usePokedexStore } from '../store/pokedexStore'
import { useAuthStore } from '../store/authStore'
import { useEffect, useState } from 'react'
import { getPokemonById, POKEMON_DATA } from '../lib/constants/pokemon'

function Inventory() {
  const { pokeballs, loadInventory } = useInventoryStore()
  const { pokemon, loadPokemon, evolvePokemon } = usePokedexStore()
  const { username } = useAuthStore()
  const [evolutionError, setEvolutionError] = useState<string | null>(null)

  useEffect(() => {
    loadInventory()
    loadPokemon()
  }, [loadInventory, loadPokemon])

  const handleEvolve = async (caughtPokemonId: string) => {
    setEvolutionError(null)
    const result = await evolvePokemon(caughtPokemonId)
    if (!result.success) {
      setEvolutionError(result.error)
    }
  }

  // Easter egg: Kuzey gets legendary pokemon in bag
  const isKuzey = username?.toLowerCase() === 'kuzey'
  const legendaryPokemon = POKEMON_DATA.filter(p => p.rarity === 'legendary')

  // Combine real caught pokemon with legendary pokemon for Kuzey
  const displayPokemon = isKuzey
    ? [...pokemon, ...legendaryPokemon.map(lp => ({
        id: `legendary_${lp.id}`,
        pokemon_id: lp.id,
        nickname: lp.name,
        level: 100,
        rarity: 'legendary',
        caught_at: new Date().toISOString()
      }))]
    : pokemon

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-4">Inventory</h1>

        {/* Capture Orbs */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-6xl">🎒</div>
            <div>
              <h2 className="text-2xl font-bold text-white">Capture Orbs</h2>
              <p className="text-gray-400">{pokeballs} orbs</p>
            </div>
          </div>
          <div className="text-gray-300">
            <p className="mb-2">Use Capture Orbs to catch creatures!</p>
            <p className="text-sm text-gray-500">
              Start with 10 Capture Orbs. Catch more creatures to earn additional orbs!
            </p>
          </div>
        </div>

        {/* Caught Creatures */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Caught Creatures</h2>
          {evolutionError && (
            <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-2 rounded mb-4">
              {evolutionError}
            </div>
          )}
          {displayPokemon.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <div className="text-6xl mb-4">📖</div>
              <p>No creatures caught yet!</p>
              <p className="text-sm mt-2">Go explore and catch some creatures.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {displayPokemon.map((caughtPokemon) => {
                const pokemonData = getPokemonById(caughtPokemon.pokemon_id)
                const isLegendaryBonus = caughtPokemon.id?.toString().startsWith('legendary_')
                const canEvolve = pokemonData?.evolvesTo && !isLegendaryBonus
                return (
                  <div key={caughtPokemon.id} className={`bg-gray-700 rounded-lg p-4 text-center ${isLegendaryBonus ? 'border-2 border-yellow-500' : ''}`}>
                    <img
                      src={pokemonData?.sprite}
                      alt={pokemonData?.name}
                      className="w-20 h-20 mx-auto mb-2"
                    />
                    <p className="text-white font-semibold">{caughtPokemon.nickname || pokemonData?.name}</p>
                    <p className="text-gray-400 text-sm">Level {caughtPokemon.level}</p>
                    {isLegendaryBonus && (
                      <span className="text-xs text-yellow-400 font-bold">⭐ Legendary</span>
                    )}
                    {canEvolve && (
                      <button
                        onClick={() => handleEvolve(caughtPokemon.id)}
                        className="mt-2 px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded transition-colors"
                      >
                        Evolve
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Inventory
