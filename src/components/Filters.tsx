import React from 'react';
import { FilterState, Area, RaceDistance, RaceType } from '../types/Race';

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export const Filters: React.FC<FiltersProps> = ({ filters, onFilterChange }) => {
  const areas: (Area | 'All')[] = ['All', 'Cape Town', 'Johannesburg', 'Durban', 'Pretoria', 'Port Elizabeth', 'Other'];
  const distances: (RaceDistance | 'All')[] = ['All', '5K', '10K', '15K', '21K', '42K', 'Ultra', 'Other'];
  const types: (RaceType | 'All')[] = ['All', 'Road', 'Trail', 'Track', 'Virtual'];

  const handleChange = (field: keyof FilterState, value: any) => {
    onFilterChange({ ...filters, [field]: value });
  };

  return (
    <div className="filters-container">
      <h2>Filter Races</h2>

      <div className="filter-group">
        <label htmlFor="area">Area:</label>
        <select
          id="area"
          value={filters.area}
          onChange={(e) => handleChange('area', e.target.value)}
        >
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="distance">Distance:</label>
        <select
          id="distance"
          value={filters.distance}
          onChange={(e) => handleChange('distance', e.target.value)}
        >
          {distances.map((distance) => (
            <option key={distance} value={distance}>
              {distance}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="type">Type:</label>
        <select
          id="type"
          value={filters.type}
          onChange={(e) => handleChange('type', e.target.value)}
        >
          {types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="dateFrom">From Date:</label>
        <input
          type="date"
          id="dateFrom"
          value={filters.dateFrom}
          onChange={(e) => handleChange('dateFrom', e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="dateTo">To Date:</label>
        <input
          type="date"
          id="dateTo"
          value={filters.dateTo}
          onChange={(e) => handleChange('dateTo', e.target.value)}
        />
      </div>

      <div className="filter-group checkbox-group">
        <label htmlFor="goodieBag">
          <input
            type="checkbox"
            id="goodieBag"
            checked={filters.goodieBagOnly}
            onChange={(e) => handleChange('goodieBagOnly', e.target.checked)}
          />
          <span>Goodie Bag Only</span>
        </label>
      </div>
    </div>
  );
};
