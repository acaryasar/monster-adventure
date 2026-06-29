# Monster Adventure

A cozy, family-friendly monster collecting RPG game built with React, TypeScript, and Supabase.

## Features

- **Explore**: Walk through towns, forests, and discover creatures
- **Catch**: Use Capture Orbs to collect unique creatures
- **Collect**: Build your creature collection in the Creature Book
- **Multiplayer**: See other players, chat with friends, trade creatures
- **Cross-Platform**: Play on mobile, tablet, and desktop

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: TailwindCSS
- **State Management**: Zustand
- **Backend**: Supabase (PostgreSQL, Realtime, Auth, Storage)
- **Routing**: React Router

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/monster-adventure.git
cd monster-adventure
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Set up Supabase database:
- Create a new Supabase project
- Run the SQL scripts from `docs/database-schema.sql`
- Enable Row Level Security (RLS)

5. Start the development server:
```bash
npm run dev
```

## Project Structure

```
src/
├── components/     # UI components
│   ├── ui/        # Generic UI components
│   ├── layout/    # Layout components
│   ├── game/      # Game-specific components
│   └── auth/      # Authentication components
├── features/      # Feature-based modules
│   ├── auth/      # Authentication
│   ├── player/    # Player system
│   ├── creatures/ # Creature system
│   ├── world/     # World/Map system
│   ├── inventory/ # Inventory system
│   ├── quests/    # Quest system
│   └── multiplayer/ # Multiplayer system
├── lib/           # Core libraries
│   ├── supabase/  # Supabase client
│   ├── constants/ # Global constants
│   └── types/     # TypeScript types
├── pages/         # Route pages
├── store/         # Zustand stores
└── hooks/         # Custom hooks
```

## Documentation

- [Game Design Document](docs/GAME_DESIGN_DOCUMENT.md)
- [Folder Structure](docs/FOLDER_STRUCTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [Scene Hierarchy](docs/SCENE_HIERARCHY.md)
- [UI Wireframes](docs/UI_WIREFRAMES.md)
- [Creature Database](docs/CREATURE_DATABASE.md)
- [Networking Architecture](docs/NETWORKING_ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Version 1 Scope

- Starter Village and Forest areas
- 10 original creatures
- Capture system
- Creature Book
- Inventory system
- Quest system
- Save system
- Multiplayer room
- Real-time player visibility
- Friend system
- Chat system

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

This project is licensed under the MIT License.

## Acknowledgments

- Inspired by classic creature adventure games
- Built with modern web technologies
- Powered by Supabase
