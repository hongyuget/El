# replit.md

## Overview

This is "엘란시아 온라인" (Elancia Online), a text-based MMORPG built as a hybrid application. It has two frontends:

1. **A vanilla HTML/CSS/JS web client** (in `public/` and `server/templates/`) — the actual game UI, a dark-themed mobile-optimized SPA with Socket.IO for real-time multiplayer gameplay
2. **An Expo/React Native shell** (in `app/`) — currently a placeholder/template that wraps the project for mobile deployment

The backend is an Express server with Socket.IO handling real-time game logic including authentication, combat, inventory, shops, maps, and character progression. Game data (items, monsters, spells, jobs, abilities, maps) is defined as static JS modules. Player data is persisted to JSON files on disk.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend (Express + Socket.IO)
- **Entry point**: `server/index.ts` — Express server with CORS handling for Replit domains and localhost
- **Routes**: `server/routes.ts` — Creates an HTTP server, attaches Socket.IO, serves game data via REST (`/api/gamedata`), and handles all real-time game events through socket connections
- **Storage**: `server/storage.ts` — Defines an `IStorage` interface with in-memory implementation (`MemStorage`). This is separate from the game's actual persistence which uses JSON files
- **Game logic modules** (CommonJS in `src/logic/`):
  - `auth.js` — Registration/login with SHA-256 password hashing, stores to `src/database/users.json`
  - `player.js` — Character creation, stat management, leveling, save/load to `src/database/players.json`
  - `combat.js` — Physical/magic damage calculation, evasion, criticals, ability growth
  - `action.js` — Shop buying/selling, inn resting, item usage, movement, gathering
- **Data persistence**: JSON files in `src/database/` (players.json, users.json) — not using Postgres yet despite Drizzle being configured

### Game Data Layer (`src/data/`)
- All game content is defined as static JavaScript objects (CommonJS modules)
- `src/data/index.js` — Hub that aggregates all data: items (weapons, armors, accessories, etc), abilities (combat, life), spells, monsters, maps, jobs, balance constants
- Balance tuning is centralized in `src/data/balance.js` — ability count tables, grade system, initial stats, combat formulas

### Frontend — Web Game Client (`public/`)
- Vanilla JS SPA architecture with no framework
- `public/js/state.js` — Client-side game state management (GameState object)
- `public/js/socket.js` — Socket.IO client communication (GameSocket object)
- `public/js/renderer.js` — DOM-based UI rendering engine (GameUI object)
- `public/js/app.js` — App initialization, event binding
- `public/css/style.css` — Dark theme mobile-optimized CSS with CSS custom properties
- `server/templates/landing-page.html` — Main HTML template served by Express

### Frontend — Expo/React Native (`app/`)
- Currently a placeholder template, not yet connected to the game
- Uses Expo Router with file-based routing (tabs layout)
- React Query for data fetching via `lib/query-client.ts`
- The `app/(tabs)/index.tsx` shows a "please wait" placeholder

### Database Schema (Drizzle — not actively used)
- `shared/schema.ts` defines a `users` table with Drizzle ORM (PostgreSQL dialect)
- `drizzle.config.ts` is configured for PostgreSQL via `DATABASE_URL`
- **Important**: The actual game does NOT use this schema yet. Authentication and player data use JSON files. The Drizzle schema exists for potential future migration to Postgres.

### Build & Development
- **Dev mode**: Two processes — `expo:dev` for the Expo client, `server:dev` for the Express backend (via tsx)
- **Production build**: `server:build` uses esbuild to bundle the server; `expo:static:build` builds the Expo web client
- **Database migrations**: `db:push` uses drizzle-kit to push schema to Postgres
- Express server runs on port 5000 (based on Replit conventions)

### Key Design Decisions
1. **JSON file persistence over database**: Simple prototyping approach. Player and user data stored as JSON. Trade-off: easy to set up but doesn't scale and risks data corruption under concurrent writes.
2. **Socket.IO for real-time**: All game actions (combat, movement, inventory) go through WebSocket events rather than REST APIs. This enables real-time combat with turn timers and live updates.
3. **CommonJS game logic**: The `src/logic/` and `src/data/` modules use `require()`/`module.exports` (CommonJS), while the server entry uses TypeScript with ESM. The server imports these via `require()`.
4. **Dual frontend**: The web client in `public/` is the functional game; the Expo app is scaffolding for potential native mobile deployment.

## External Dependencies

### Core Runtime
- **Express 5** — HTTP server
- **Socket.IO 4** — Real-time bidirectional communication
- **Expo SDK 54** — React Native framework (mostly scaffolding)
- **React 19.1** — UI library for the Expo app

### Database (configured but not actively used for game data)
- **PostgreSQL** — Target database (via `DATABASE_URL` environment variable)
- **Drizzle ORM** — SQL toolkit with schema in `shared/schema.ts`
- **drizzle-kit** — Migration tooling
- **pg** — PostgreSQL client driver

### Frontend Libraries (Expo app)
- **@tanstack/react-query** — Server state management
- **expo-router** — File-based routing
- **react-native-gesture-handler** — Touch handling
- **react-native-reanimated** — Animations
- **react-native-keyboard-controller** — Keyboard management

### Build Tools
- **esbuild** — Server bundling for production
- **tsx** — TypeScript execution for development
- **babel-preset-expo** — Babel configuration
- **patch-package** — Post-install patching

### Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (required by Drizzle config)
- `EXPO_PUBLIC_DOMAIN` — API server domain for the Expo client
- `REPLIT_DEV_DOMAIN` — Replit development domain
- `REPLIT_DOMAINS` — Comma-separated list of allowed CORS origins
- `REPLIT_INTERNAL_APP_DOMAIN` — Deployment domain for static builds