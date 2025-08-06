import React from 'react';

const SensorCard = ({ title, value, icon, color, trend }) => {
  const trendColors = {
    up: 'text-success',
    down: 'text-danger',
    stable: 'text-secondary',
  };

  return (
    <div className={`card p-3 shadow-sm ${color}`}>
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <p className="small text-secondary mb-1">{title}</p>
          <p className="h4 fw-bold mb-0">{value}</p>
        </div>
        <div className="fs-2">{icon}</div>
      </div>
      <div className="mt-3">
        <span className={`small ${trendColors[trend]}`}>
          {trend === 'up' && '↗️'}
          {trend === 'down' && '↘️'}
          {trend === 'stable' && '➡️'}
          {' '}{trend}
        </span>
      </div>
    </div>
  );
};

export default SensorCard;
