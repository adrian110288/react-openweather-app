# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A weather dashboard application built with React, TypeScript, and Vite that displays current weather, forecasts, and interactive maps using the OpenWeatherMap API.

## Development Commands

```bash
# Start development server with HMR
npm run dev

# Build for production (runs TypeScript compiler first)
npm run build

# Lint all files
npm run lint

# Preview production build
npm run preview
```

## Architecture

### Data Flow Pattern

The app follows a **coordinate-driven architecture** where all weather data flows from a single source of truth (coordinates):

1. **Location Selection** → Geocoding → Coordinates
2. **Map Click** → Direct Coordinates
3. **Coordinates** → All Weather Components (parallel data fetching)

State is minimal and centralized in `App.tsx`:
- `location`: Selected city name or "custom"
- `customCoords`: User-clicked map coordinates
- `mapType`: Selected map visualization layer

### Component Architecture

**Container Pattern**: `App.tsx` is the single container component that:
- Manages global state (location, coordinates, map type)
- Geocodes location names to coordinates via React Query
- Distributes coordinates as props to all child components

**Presentation Components**: All weather cards are pure presentation components that:
- Receive `coords` as props
- Fetch their own data independently using `useSuspenseQuery`
- Handle their own loading states via Suspense boundaries
- Never share state with siblings

### Data Fetching Strategy

Uses **TanStack React Query** with **React Suspense** for all API calls:

- Each component manages its own data fetching with `useSuspenseQuery`
- Parent component wraps each child in `<Suspense>` with skeleton fallback
- All components refetch automatically when coordinates change
- React Query handles caching, deduplication, and background refetching

**API Functions** (`src/api.ts`):
- `getWeather(coords)`: Fetches OneCall API 3.0 data (current, hourly, daily)
- `getGeocode(location)`: Converts city name to coordinates

**Response Validation**: All API responses are validated with Zod schemas before use.

### Styling System

**Tailwind CSS v4** with custom theme:
- Uses CSS custom properties for theming (oklch color space)
- Light/dark mode support via CSS variables
- Custom radius variables: `--radius-sm` through `--radius-xl`
- Global theme defined in `src/index.css` using `@theme inline`

**shadcn/ui** components:
- Used for dropdowns (LocationDropdown, MapTypeDropdown)
- Custom Card wrapper component for consistent weather card styling
- Alias configured: `@` points to `src/` directory

### Map Integration

**react-leaflet** with OpenWeatherMap overlay layers:
- Interactive map allows clicking to set custom coordinates
- Supports 5 map types: clouds, precipitation, pressure, wind, temperature
- Fixed height (500px) with responsive width
- Map click handler updates coordinates and sets location to "custom"

### Build Configuration

**Vite** with:
- **React Compiler** enabled (babel-plugin-react-compiler) for automatic optimization
- **SVGR** plugin for importing SVGs as React components
- Path alias: `@/` → `src/`

**Note**: React Compiler impacts dev and build performance but provides automatic memoization.

## Environment Setup

Create `.env.local` with:
```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Required API: OpenWeatherMap OneCall API 3.0 subscription

## Code Patterns

### Adding New Weather Cards

1. Create component in `src/components/cards/`
2. Accept `coords: Coords` as prop
3. Use `useSuspenseQuery` with `getWeather(coords)`
4. Wrap in `<Card>` component for consistent styling
5. Create skeleton component in `src/components/skeletons/`
6. Add to `App.tsx` wrapped in `<Suspense fallback={<YourSkeleton />}>`

### Adding New Location-Based Features

- Location data flows through geocoding: `location` → `getGeocode()` → `coords`
- Custom coordinates bypass geocoding: map click sets `location="custom"`
- All components should accept `coords` and query based on those coordinates
- Never query based on `location` string directly (except for geocoding)

## Project Structure Notes

- `src/lib/locations.ts`: Predefined city list for dropdown
- `src/schemas/`: Zod schemas for API response validation
- `src/types.ts`: Shared TypeScript types (especially `Coords`)
- `src/components/WeatherIcon.tsx`: Helper for OpenWeatherMap icon URLs
- Skeleton components mirror their corresponding card component structure
