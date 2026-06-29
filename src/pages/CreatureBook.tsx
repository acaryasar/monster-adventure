import Header from '../components/layout/Header'
import { CREATURES } from '../lib/constants/creatures'

function CreatureBook() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-4">Creature Book</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {CREATURES.map((creature) => (
            <div
              key={creature.id}
              className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors"
            >
              <div className="text-4xl mb-2">
                {creature.element === 'fire' && '🔥'}
                {creature.element === 'water' && '💧'}
                {creature.element === 'nature' && '🌿'}
                {creature.element === 'stone' && '🪨'}
                {creature.element === 'wind' && '💨'}
                {creature.element === 'electric' && '⚡'}
                {creature.element === 'ice' && '❄️'}
                {creature.element === 'light' && '✨'}
                {creature.element === 'dark' && '🌑'}
              </div>
              <h3 className="text-white font-bold">{creature.name}</h3>
              <p className="text-gray-400 text-sm capitalize">{creature.element}</p>
              <p className="text-gray-400 text-sm capitalize">{creature.rarity}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CreatureBook
