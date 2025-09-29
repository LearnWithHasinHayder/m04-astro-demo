import React from 'react';

const Weather = ({ type, temperature, location }) => {
  const weatherEmoji = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️'
  };

  return (
    <div className="weather-card">
      <div className="weather-icon">{weatherEmoji[type]}</div>
      <div className="weather-info">
        <h3>{location}</h3>
        <p className="temperature">{temperature}°C</p>
        <p className="condition">{type.charAt(0).toUpperCase() + type.slice(1)}</p>
      </div>
      <style jsx>{`
        .weather-card {
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1rem;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          max-width: 300px;
        }

        .weather-icon {
          font-size: 3rem;
          margin-right: 1rem;
        }

        .weather-info h3 {
          margin: 0 0 0.5rem 0;
          font-size: 1.2rem;
        }

        .temperature {
          font-size: 2rem;
          font-weight: bold;
          margin: 0;
        }

        .condition {
          margin: 0;
          opacity: 0.8;
          text-transform: capitalize;
        }
      `}</style>
    </div>
  );
};

export default Weather;