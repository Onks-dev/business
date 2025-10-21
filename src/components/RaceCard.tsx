import React from 'react';
import { Race } from '../types/Race';

interface RaceCardProps {
  race: Race;
}

export const RaceCard: React.FC<RaceCardProps> = ({ race }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-ZA', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="race-card">
      <div className="race-header">
        <h3>{race.name}</h3>
        {race.hasGoodieBag && (
          <span className="goodie-badge" title="Includes Goodie Bag">
            🎁
          </span>
        )}
      </div>

      <div className="race-details">
        <div className="race-info-row">
          <span className="label">Date:</span>
          <span className="value">{formatDate(race.date)}</span>
        </div>

        <div className="race-info-row">
          <span className="label">Area:</span>
          <span className="value">{race.area}</span>
        </div>

        <div className="race-info-row">
          <span className="label">Distance:</span>
          <span className="value">{race.distance}</span>
        </div>

        <div className="race-info-row">
          <span className="label">Type:</span>
          <span className="value">{race.type}</span>
        </div>

        <div className="race-info-row">
          <span className="label">Venue:</span>
          <span className="value">{race.venue}</span>
        </div>

        <div className="race-info-row">
          <span className="label">Price:</span>
          <span className="value">
            {race.price === 0 ? 'Free' : `R${race.price}`}
          </span>
        </div>
      </div>

      <p className="race-description">{race.description}</p>

      {race.website && (
        <a href={race.website} target="_blank" rel="noopener noreferrer" className="race-link">
          More Info
        </a>
      )}
    </div>
  );
};
