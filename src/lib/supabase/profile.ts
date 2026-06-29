import { supabase } from './client'
import type { Profile } from '../types/player'

export async function getProfile(
  userId: string
): Promise<{ data: Profile | null; error: any }> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  return { data, error }
}

export async function updateProfile(
  userId: string,
  updates: Partial<Profile>
): Promise<{ data: Profile | null; error: any }> {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  return { data, error }
}

export async function addExperience(userId: string, xpAmount: number): Promise<{ data: Profile | null; error: any }> {
  const { data: currentProfile } = await getProfile(userId)
  
  if (!currentProfile) {
    return { data: null, error: 'Profile not found' }
  }

  const newExperience = currentProfile.experience + xpAmount
  const newLevel = Math.floor(newExperience / 100) + 1

  return updateProfile(userId, { experience: newExperience, level: newLevel })
}

export async function addCoins(userId: string, amount: number): Promise<{ data: Profile | null; error: any }> {
  const { data: currentProfile } = await getProfile(userId)
  
  if (!currentProfile) {
    return { data: null, error: 'Profile not found' }
  }

  const newCoins = currentProfile.coins + amount
  return updateProfile(userId, { coins: newCoins })
}

export async function addPremiumCoins(userId: string, amount: number): Promise<{ data: Profile | null; error: any }> {
  const { data: currentProfile } = await getProfile(userId)
  
  if (!currentProfile) {
    return { data: null, error: 'Profile not found' }
  }

  const newPremiumCoins = currentProfile.premium_coins + amount
  return updateProfile(userId, { premium_coins: newPremiumCoins })
}

export async function updateCurrentArea(userId: string, area: string): Promise<{ data: Profile | null; error: any }> {
  return updateProfile(userId, { current_area: area })
}
