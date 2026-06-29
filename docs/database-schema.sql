-- Monster Adventure Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  coins INTEGER DEFAULT 100,
  premium_coins INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  experience INTEGER DEFAULT 0,
  current_area TEXT DEFAULT 'starter_village',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Creatures table
CREATE TABLE creatures (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  element TEXT NOT NULL CHECK (element IN ('fire', 'water', 'nature', 'stone', 'wind', 'electric', 'ice', 'light', 'dark')),
  rarity TEXT NOT NULL CHECK (rarity IN ('common', 'uncommon', 'rare', 'epic', 'legendary')),
  base_hp INTEGER NOT NULL,
  base_attack INTEGER NOT NULL,
  base_defense INTEGER NOT NULL,
  base_speed INTEGER NOT NULL,
  personality TEXT NOT NULL CHECK (personality IN ('brave', 'shy', 'playful', 'lazy', 'curious')),
  favorite_food TEXT,
  habitat TEXT NOT NULL,
  evolves_to TEXT,
  evolution_level INTEGER,
  description TEXT,
  sprite_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert starter creatures
INSERT INTO creatures (id, name, element, rarity, base_hp, base_attack, base_defense, base_speed, personality, favorite_food, habitat, description, sprite_url) VALUES
('c001', 'Flamekit', 'fire', 'common', 45, 52, 43, 65, 'playful', 'Spicy Berry', 'forest', 'A playful fire creature that loves warm places.', ''),
('c002', 'Aquaduck', 'water', 'common', 50, 48, 52, 55, 'curious', 'Fresh Fish', 'lake', 'A curious water creature that explores lakes.', ''),
('c003', 'Leafpaw', 'nature', 'common', 48, 49, 49, 45, 'shy', 'Sweet Leaf', 'forest', 'A shy nature creature that hides in bushes.', ''),
('c004', 'Rockbit', 'stone', 'common', 60, 45, 65, 30, 'lazy', 'Hard Candy', 'mountain', 'A lazy stone creature that sleeps on rocks.', ''),
('c005', 'Windwing', 'wind', 'uncommon', 42, 55, 40, 70, 'brave', 'Cloud Cake', 'mountain', 'A brave wind creature that loves to fly.', ''),
('c006', 'Sparkmouse', 'electric', 'uncommon', 35, 60, 40, 90, 'curious', 'Electric Cheese', 'forest', 'A curious electric creature that zips around.', ''),
('c007', 'Icebear', 'ice', 'uncommon', 70, 50, 60, 35, 'brave', 'Frozen Honey', 'snow', 'A brave ice creature that protects its territory.', ''),
('c008', 'Lightfox', 'light', 'rare', 55, 58, 52, 75, 'playful', 'Sun Fruit', 'forest', 'A playful light creature that glows at night.', ''),
('c009', 'Shadowcat', 'dark', 'rare', 50, 62, 45, 80, 'shy', 'Moon Berry', 'forest', 'A shy dark creature that prefers the night.', ''),
('c010', 'Stardragon', 'light', 'legendary', 100, 95, 90, 85, 'brave', 'Star Candy', 'mountain', 'A legendary light creature that descends from stars.', '');

-- Caught creatures table
CREATE TABLE caught_creatures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  creature_id TEXT NOT NULL REFERENCES creatures(id),
  nickname TEXT,
  level INTEGER DEFAULT 1,
  experience INTEGER DEFAULT 0,
  hp INTEGER,
  attack INTEGER,
  defense INTEGER,
  speed INTEGER,
  is_favorite BOOLEAN DEFAULT FALSE,
  caught_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, creature_id, nickname)
);

ALTER TABLE caught_creatures ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own creatures" ON caught_creatures
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own creatures" ON caught_creatures
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own creatures" ON caught_creatures
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own creatures" ON caught_creatures
  FOR DELETE USING (auth.uid() = user_id);

-- Inventory table
CREATE TABLE inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, item_id)
);

ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own inventory" ON inventory
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own inventory" ON inventory
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own inventory" ON inventory
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own inventory" ON inventory
  FOR DELETE USING (auth.uid() = user_id);

-- Player positions table
CREATE TABLE player_positions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  area TEXT NOT NULL,
  x INTEGER NOT NULL,
  y INTEGER NOT NULL,
  direction TEXT NOT NULL CHECK (direction IN ('up', 'down', 'left', 'right')),
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

ALTER TABLE player_positions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all positions" ON player_positions
  FOR SELECT USING (true);

CREATE POLICY "Users can update own position" ON player_positions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own position" ON player_positions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Friends table
CREATE TABLE friends (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  friend_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('pending', 'accepted', 'blocked')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, friend_id)
);

ALTER TABLE friends ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own friends" ON friends
  FOR SELECT USING (auth.uid() = user_id OR auth.uid() = friend_id);

CREATE POLICY "Users can insert own friends" ON friends
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own friends" ON friends
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own friends" ON friends
  FOR DELETE USING (auth.uid() = user_id);

-- Chat messages table
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  room_id TEXT DEFAULT 'global',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all messages" ON chat_messages
  FOR SELECT USING (true);

CREATE POLICY "Users can insert own messages" ON chat_messages
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Creature discoveries table
CREATE TABLE creature_discoveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  creature_id TEXT NOT NULL REFERENCES creatures(id),
  discovered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, creature_id)
);

ALTER TABLE creature_discoveries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own discoveries" ON creature_discoveries
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own discoveries" ON creature_discoveries
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to profiles and friends tables
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_friends_updated_at BEFORE UPDATE ON friends
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to clean up old player positions
CREATE OR REPLACE FUNCTION cleanup_old_positions()
RETURNS void AS $$
BEGIN
  DELETE FROM player_positions
  WHERE last_updated < NOW() - INTERVAL '5 minutes';
END;
$$ LANGUAGE plpgsql;
