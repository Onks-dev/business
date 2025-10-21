import { useState, useMemo } from 'react';
import { Filters } from './components/Filters';
import { RaceCard } from './components/RaceCard';
import { FilterState } from './types/Race';
import { races } from './data/raceData';
import './App.css';

function App() {
  const [filters, setFilters] = useState<FilterState>({
    area: 'All',
    dateFrom: '',
    dateTo: '',
    distance: 'All',
    type: 'All',
    goodieBagOnly: false,
  });

  const filteredRaces = useMemo(() => {
    return races.filter((race) => {
      // Area filter
      if (filters.area !== 'All' && race.area !== filters.area) {
        return false;
      }

      // Distance filter
      if (filters.distance !== 'All' && race.distance !== filters.distance) {
        return false;
      }

      // Type filter
      if (filters.type !== 'All' && race.type !== filters.type) {
        return false;
      }

      // Date from filter
      if (filters.dateFrom && race.date < filters.dateFrom) {
        return false;
      }

      // Date to filter
      if (filters.dateTo && race.date > filters.dateTo) {
        return false;
      }

      // Goodie bag filter
      if (filters.goodieBagOnly && !race.hasGoodieBag) {
        return false;
      }

      return true;
    }).sort((a, b) => a.date.localeCompare(b.date));
  }, [filters]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Race Calendar</h1>
        <p>Find your next running race</p>
      </header>

      <div className="app-content">
        <aside className="sidebar">
          <Filters filters={filters} onFilterChange={setFilters} />
        </aside>

        <main className="main-content">
          <div className="results-header">
            <h2>Upcoming Races</h2>
            <span className="results-count">
              {filteredRaces.length} {filteredRaces.length === 1 ? 'race' : 'races'} found
            </span>
          </div>

          <div className="race-grid">
            {filteredRaces.length === 0 ? (
              <div className="no-results">
                <p>No races found matching your criteria.</p>
                <p>Try adjusting your filters.</p>
              </div>
            ) : (
              filteredRaces.map((race) => <RaceCard key={race.id} race={race} />)
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
