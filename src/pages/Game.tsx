import Map from '../components/game/Map'
import CreatureEncounter from '../components/game/CreatureEncounter'
import MobileControls from '../components/game/MobileControls'
import Header from '../components/layout/Header'
import { useMovement } from '../hooks/useMovement'
import { useAudio } from '../hooks/useAudio'
import { useAuthStore } from '../store/authStore'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

function Game() {
  useMovement()
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const { toggle, isPlaying } = useAudio('/assets/pokemon-theme.mp3')

  useEffect(() => {
    if (!user) {
      navigate('/')
    }
  }, [user, navigate])

  const handleMusicToggle = () => {
    toggle()
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-white">Game</h1>
          <button
            onClick={handleMusicToggle}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            {isPlaying ? '🔊' : '🔇'}
          </button>
        </div>
        <div className="flex justify-center relative">
          <Map />
          <MobileControls />
        </div>
        <CreatureEncounter />
      </div>
    </div>
  )
}

export default Game
