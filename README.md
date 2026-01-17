# Weather Dashboard

A modern, responsive weather dashboard application built with React and TypeScript that provides real-time weather data, interactive maps, and detailed forecasts using the OpenWeatherMap API.

## Features

- **Real-time Weather Data** - Current weather conditions, temperature, humidity, wind speed, and more
- **48-Hour Forecast** - Detailed hourly weather predictions with scrollable timeline
- **7-Day Forecast** - Daily weather outlook with min/max temperatures
- **Interactive Map** - Click anywhere on the map to get weather data for any location
- **Multiple Map Layers** - Switch between clouds, precipitation, pressure, wind, and temperature visualizations
- **Location Search** - Quick access to major cities worldwide with geocoding support
- **Fully Responsive** - Mobile-first design that works seamlessly across all devices
- **Dark Mode Support** - Automatic theme switching based on system preferences
- **Skeleton Loading** - Smooth loading states with React Suspense

## Tech Stack

### Core Technologies
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS with custom theming

### State & Data Management
- **TanStack React Query** - Server state management with automatic caching and refetching
- **React Suspense** - Declarative loading states
- **Zod** - Runtime type validation for API responses

### UI & Styling
- **shadcn/ui** - Accessible, customizable UI components
- **Lucide React** - Modern icon library
- **oklch Color Space** - Perceptually uniform colors for consistent theming

### Maps & Geolocation
- **React Leaflet** - Interactive maps
- **OpenStreetMap** - Base map tiles
- **OpenWeatherMap API** - Weather data and overlay layers
- **Geocoding API** - Location name to coordinates conversion

### Development Tools
- **React Compiler (Babel)** - Automatic optimization and memoization
- **ESLint** - Code quality and consistency
- **TypeScript ESLint** - Type-aware linting

## Architecture

### Design Patterns

**Coordinate-Driven Architecture**: The application follows a unidirectional data flow where all weather data originates from a single source of truth (geographic coordinates). This ensures consistency across all components and simplifies state management.

**Container/Presentation Pattern**:
- `App.tsx` serves as the single container component managing global state
- All weather cards are pure presentation components with isolated data fetching
- Each component independently fetches its own data using React Query

**Suspense Boundaries**: Each major component is wrapped in its own Suspense boundary with custom skeleton loaders, providing granular loading states and preventing layout shifts.

### Key Technical Decisions

1. **React Query + Suspense** - Eliminates prop drilling and enables automatic background refetching while providing built-in caching and deduplication
2. **Zod Schema Validation** - Ensures type safety at runtime, catching API contract changes early
3. **Mobile-First Responsive Design** - Uses Tailwind breakpoints (sm, md, lg) to progressively enhance the experience
4. **Component Isolation** - Each weather card manages its own data lifecycle, making components reusable and testable

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenWeatherMap API key ([Get one here](https://openweathermap.org/api))

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/openweather-app.git
cd openweather-app
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env.local
```

4. Add your OpenWeatherMap API key to `.env.local`
```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

### Development

Start the development server with hot module replacement:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create an optimized production build:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── cards/          # Weather data card components
│   ├── dropdowns/      # Location and map type selectors
│   ├── skeletons/      # Loading state components
│   └── ui/             # shadcn/ui components
├── lib/                # Utility functions and constants
├── schemas/            # Zod validation schemas
├── api.ts              # API client functions
├── types.ts            # TypeScript type definitions
└── App.tsx             # Main application container
```

## Development Highlights

- **Type Safety**: End-to-end type safety from API responses to UI components using TypeScript and Zod
- **Performance**: React Compiler provides automatic memoization, React Query handles efficient data caching
- **Accessibility**: Built with shadcn/ui components that follow WAI-ARIA guidelines
- **Code Quality**: ESLint configuration with React-specific rules and type-aware linting
- **Responsive Design**: Carefully crafted breakpoints ensure optimal UX on all screen sizes
- **Developer Experience**: Vite's instant HMR and TypeScript integration for rapid iteration

## API Reference

This application uses the [OpenWeatherMap One Call API 3.0](https://openweathermap.org/api/one-call-3) which provides:
- Current weather
- Minute forecast for 1 hour
- Hourly forecast for 48 hours
- Daily forecast for 8 days
- Weather alerts

## License

MIT

## Author

Adrian Lesniak
