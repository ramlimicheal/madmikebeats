# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Mad Mike Productions is a modern beat-selling platform built with React 19, TypeScript, and Vite. The application allows artists to browse, preview, and purchase beats with multiple licensing options.

## Development Commands

### Essential Commands
```bash
# Install dependencies
npm install

# Start development server (runs on port 3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Setup
- Set `GEMINI_API_KEY` in `.env.local` before running the app
- The API key is automatically injected via Vite config as `process.env.GEMINI_API_KEY`

## Architecture

### Global State Management

The app uses React Context for global state management with two primary contexts:

**PlayerContext** (`contexts/PlayerContext.tsx`):
- Manages audio playback across the entire app
- Controls current beat, play/pause state, duration, and seek position
- Handles playlist management and auto-advance to next track
- Uses a single `<audio>` element rendered in the provider
- Access via `usePlayer()` hook

**CartContext** (`contexts/CartContext.tsx`):
- Manages shopping cart state globally
- Handles adding/removing items with license type validation
- Prevents duplicate beat+license combinations
- Calculates cart total and item count
- Access via `useCart()` hook

### Routing Architecture

Uses React Router DOM v7 with HashRouter for client-side routing:
- Routes defined in `App.tsx`
- All routes wrapped in PlayerProvider and CartProvider for global state access
- Layout: `<Header>` → `<main>` (routes) → `<Footer>` → `<AudioPlayer>` (persistent)

**Route Structure:**
- `/` - Home page with hero, featured beats, testimonials
- `/beats` - Full beats library with search/filter
- `/beats/:id` - Individual beat detail page
- `/licensing` - Licensing information with FAQ
- `/mix-mastering` - Mix/mastering services page
- `/about` - Producer bio and studio info
- `/contact` - Contact form and social links

### Data Model

**Core Types** (`types.ts`):
- `Beat`: Contains id, title, artist, bpm, key, genre, mood, tags, artwork/audio URLs, and tiered pricing
- `CartItem`: Beat + license type + calculated price
- `License`: License tier with features, pricing, and detailed info
- `Testimonial`, `FaqItem`: Support types for static content

**Data Source** (`constants.ts`):
- `BEATS`: Array of 6 sample beats (currently using placeholder audio/images)
- `LICENSES`: 4 license tiers (Standard $49, Professional $99, Unlimited $199, Unlimited Plus $599)
- `TESTIMONIALS`: Customer testimonials
- All data is static; no backend integration yet

### Component Structure

**Pages** (`pages/`):
- Self-contained page components for each route
- Pages consume global contexts (Player, Cart) as needed
- Pages set playlists when rendering beat lists

**Shared Components** (`components/`):
- `Header.tsx`: Navigation with cart icon/count, mobile menu
- `Footer.tsx`: Social links and copyright
- `AudioPlayer.tsx`: Global persistent audio player UI at bottom of screen
- `BeatCard.tsx`: Reusable beat card with artwork, details, play button
- `Cart.tsx`: Sliding cart sidebar with item list and checkout
- `CustomCursor.tsx`: Custom cursor implementation

**UI Components** (`components/ui/`):
- Reusable UI primitives (shine-border, glowing-effect, etc.)
- Animation components for visual effects

### Audio Player Workflow

1. User clicks play on a `BeatCard` → calls `playBeat(beat, playlist)`
2. `PlayerContext` loads the beat's `audioUrl` into the hidden `<audio>` element
3. `AudioPlayer` component displays current beat info and controls
4. Playback state synced across all components via context
5. When track ends, automatically advances to next in playlist
6. Player persists across route changes

### Cart Workflow

1. User selects license type on beat detail page → calls `addToCart(beat, licenseType)`
2. `CartContext` validates not a duplicate, calculates price from `beat.price[licenseType]`
3. Cart count badge updates in header
4. User opens cart sidebar to review items
5. User can remove items or proceed to checkout (not yet implemented)

## Key Patterns

### TypeScript Configuration
- Module resolution: "bundler" (Vite-specific)
- Path alias: `@/*` maps to project root (configured in both tsconfig.json and vite.config.ts)
- React JSX transformation: "react-jsx"
- Import TypeScript extensions allowed (Vite handles resolution)

### Styling Approach
- Tailwind CSS via CDN (loaded in index.html)
- Dark theme by default: `bg-zinc-950`, `text-zinc-300`
- Custom scrollbar styling in index.css
- Framer Motion for animations

### Audio Handling
- Single audio element managed by PlayerContext
- Audio URLs currently point to placeholder SoundHelix tracks
- No audio file uploads or backend storage yet

### API Integration
- Vite config injects `GEMINI_API_KEY` from .env.local
- API integration is minimal; primarily a frontend showcase

## Adding New Beats

1. Add beat object to `BEATS` array in `constants.ts`
2. Ensure beat conforms to `Beat` type in `types.ts`
3. Include all required fields: id, title, artist, bpm, key, genre, mood, tags, artworkUrl, audioUrl, price object
4. Beat will automatically appear in beats library and be playable

## Adding New License Tiers

1. Add license object to `LICENSES` array in `constants.ts`
2. Follow `License` type structure
3. Include features array with `included` boolean flags
4. Set `isPopular` and `isDark` flags for styling
5. Add `detailedInfo` for licensing page expanded view

## Modifying Global Player Behavior

- Edit `contexts/PlayerContext.tsx` to change playback logic
- `playBeat()`: handles beat switching and playlist setting
- `togglePlayPause()`: controls play/pause state
- `nextTrack()`/`prevTrack()`: playlist navigation
- `seek()`: handles scrubbing
- Audio event handlers: `onTimeUpdate`, `onLoadedMetadata`, `onEnded`

## Known Limitations

- Audio URLs are placeholders (SoundHelix demo tracks)
- Images use Picsum for placeholder artwork
- No backend: forms don't send emails, cart doesn't process payments
- No user authentication or account system
- No download management for purchased beats
- License enforcement is manual (no automated tracking)
