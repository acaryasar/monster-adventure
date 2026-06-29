export interface Profile {
  id: string
  username: string | null
  avatar_url: string | null
  coins: number
  premium_coins: number
  level: number
  experience: number
  current_area: string
  created_at: string
  updated_at: string
}

export interface PlayerPosition {
  user_id: string
  area: string
  x: number
  y: number
  direction: 'up' | 'down' | 'left' | 'right'
  last_updated: string
}
