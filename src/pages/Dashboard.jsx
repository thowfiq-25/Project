import React, { useState, useEffect } from 'react';
import SensorCard from '../components/SensorCard';
import ChartDisplay from '../components/ChartDisplay';
import StatusToggle from '../components/StatusToggle';
import IrrigationPlan from '../components/IrrigationPlan';

const Dashboard = () => {
  const [sensorData, setSensorData] = useState({
    temperature: 25.5,
    soilMoisture: 65,
    humidity: 78,
  });

  const [irrigationStatus, setIrrigationStatus] = useState({
    isOn: false,
    mode: 'auto',
  });

  const [moistureData, setMoistureData] = useState([
    { time: '00:00', value: 45 },
    { time: '04:00', value: 42 },
    { time: '08:00', value: 38 },
    { time: '12:00', value: 35 },
    { time: '16:00', value: 40 },
    { time: '20:00', value: 48 },
    { time: '24:00', value: 52 },
  ]);

  const [genAIPlan, setGenAIPlan] = useState(null);

  const handleGeneratePlan = async () => {
    // Mock API call
    setTimeout(() => {
      setGenAIPlan({
        plan: "Irrigate for 30 minutes at 7:00 AM for the next 3 days",
        confidence: 0.85,
        reasoning: "Based on current soil moisture levels and weather forecast"
      });
    }, 1000);
  };

  return (
    <div className="container-fluid p-4">
      <h1 className="h2 mb-4">Irrigation Dashboard</h1>
      
      {/* Sensor Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <SensorCard
            title="Temperature"
            value={`${sensorData.temperature}°C`}
            icon="🌡️"
            color="bg-danger bg-opacity-10"
            trend="up"
          />
        </div>
        <div className="col-md-4 mb-3">
          <SensorCard
            title="Soil Moisture"
            value={`${sensorData.soilMoisture}%`}
            icon="💧"
            color="bg-primary bg-opacity-10"
            trend="stable"
          />
        </div>
        <div className="col-md-4 mb-3">
          <SensorCard
            title="Humidity"
            value={`${sensorData.humidity}%`}
            icon="🌫️"
            color="bg-success bg-opacity-10"
            trend="down"
          />
        </div>
      </div>

      <div className="row">
        {/* Chart */}
        <div className="col-lg-6 mb-4">
          <div className="card shadow">
            <div className="card-header">
              <h5 className="mb-0">Soil Moisture Trend</h5>
            </div>
            <div className="card-body">
              <ChartDisplay data={moistureData} />
            </div>
          </div>
        </div>

        {/* Irrigation Status */}
        <div className="col-lg-6 mb-4">
          <div className="card shadow">
            <div className="card-header">
              <h5 className="mb-0">Irrigation Control</h5>
            </div>
            <div className="card-body">
              <StatusToggle
                status={irrigationStatus}
                onStatusChange={setIrrigationStatus}
              />
            </div>
          </div>
        </div>
      </div>

      {/* GenAI Plan */}
      <div className="row">
        <div className="col-12">
          <div className="card shadow">
            <div className="card-header">
              <h5 className="mb-0">AI Irrigation Plan</h5>
            </div>
            <div className="card-body">
              <IrrigationPlan
                plan={genAIPlan}
                onGenerate={handleGeneratePlan}
                loading={!genAIPlan}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
