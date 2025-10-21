# Race Calendar Application

A modern, filterable race calendar application built with React and TypeScript. Find and filter running races by area, distance, type, date range, and goodie bag availability.

## Features

- **Area Filter**: Filter races by location (Cape Town, Johannesburg, Durban, Pretoria, Port Elizabeth)
- **Distance Filter**: Filter by race distance (5K, 10K, 15K, 21K, 42K, Ultra)
- **Race Type Filter**: Filter by type (Road, Trail, Track, Virtual)
- **Date Range Filter**: Filter races within a specific date range
- **Goodie Bag Filter**: Show only races that include a goodie bag
- **Responsive Design**: Works great on desktop, tablet, and mobile devices
- **Real-time Filtering**: See results update instantly as you adjust filters

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Technology Stack

- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and development server
- **CSS3**: Modern styling with flexbox and grid

## Project Structure

```
src/
├── components/
│   ├── Filters.tsx       # Filter controls component
│   └── RaceCard.tsx      # Individual race display component
├── data/
│   └── raceData.ts       # Sample race data
├── types/
│   └── Race.ts           # TypeScript type definitions
├── App.tsx               # Main application component
├── App.css               # Application styles
└── main.tsx              # Application entry point
```

## Usage

1. Use the sidebar filters to narrow down races:
   - Select an area to see races in that location
   - Choose a distance to find races of a specific length
   - Pick a race type (Road or Trail)
   - Set date ranges to see races within a specific time period
   - Check "Goodie Bag Only" to show only races that include a goodie bag

2. The race count updates automatically as you filter

3. Click "More Info" on any race card to visit the race website (if available)

## Adding More Races

Edit `src/data/raceData.ts` to add more races to the calendar. Each race should follow the `Race` interface defined in `src/types/Race.ts`.

Example:
```typescript
{
  id: '13',
  name: 'New Race Name',
  date: '2025-12-15',
  area: 'Cape Town',
  distance: '10K',
  type: 'Road',
  hasGoodieBag: true,
  description: 'Race description here',
  venue: 'Race venue',
  price: 200,
  website: 'https://example.com'
}
```

## License

MIT
