import React from 'react';

const StatusToggle = ({ status, onStatusChange }) => {
  const handleToggle = () => {
    onStatusChange({
      ...status,
      isOn: !status.isOn,
    });
  };

  return (
    <div className="form-check form-switch">
      <input
        className="form-check-input"
        type="checkbox"
        id="irrigationToggle"
        checked={status.isOn}
        onChange={handleToggle}
      />
      <label className="form-check-label" htmlFor="irrigationToggle">
        {status.isOn ? 'Irrigation On' : 'Irrigation Off'} (Mode: {status.mode})
      </label>
    </div>
  );
};

export default StatusToggle;
