import React, { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoIrrigation: true,
    email: 'user@example.com',
    phone: '+1234567890'
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="container-fluid p-4">
      <h1 className="h2 mb-4">Settings</h1>
      
      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-header">
              <h5 className="mb-0">Application Settings</h5>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">Email Notifications</label>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="notifications"
                      checked={settings.notifications}
                      onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="notifications">
                      Enable email notifications
                    </label>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Dark Mode</label>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="darkMode"
                      checked={settings.darkMode}
                      onChange={(e) => handleSettingChange('darkMode', e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="darkMode">
                      Enable dark mode
                    </label>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Auto Irrigation</label>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="autoIrrigation"
                      checked={settings.autoIrrigation}
                      onChange={(e) => handleSettingChange('autoIrrigation', e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="autoIrrigation">
                      Enable automatic irrigation
                    </label>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    value={settings.email}
                    onChange={(e) => handleSettingChange('email', e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={settings.phone}
                    onChange={(e) => handleSettingChange('phone', e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Save Settings
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
