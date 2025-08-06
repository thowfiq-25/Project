import React, { useState } from 'react';
import { BeakerIcon } from '@heroicons/react/24/outline';

const MLPage = () => {
  const [formData, setFormData] = useState({
    temperature: '',
    humidity: '',
    soilMoisture: '',
    rainfall: '',
    windSpeed: '',
    soilType: 'loam',
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePredict = async () => {
    setLoading(true);
    // Mock API call
    setTimeout(() => {
      const shouldIrrigate = Math.random() > 0.5;
      setPrediction({
        shouldIrrigate,
        confidence: Math.random().toFixed(2),
        probability: shouldIrrigate ? Math.random().toFixed(2) : (1 - Math.random()).toFixed(2),
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
        
        ML Prediction
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Input Parameters</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
              <input
                type="number"
                name="temperature"
                value={formData.temperature}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 25.5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Humidity (%)</label>
              <input
                type="number"
                name="humidity"
                value={formData.humidity}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 78"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Soil Moisture (%)</label>
              <input
                type="number"
                name="soilMoisture"
                value={formData.soilMoisture}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 65"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rainfall (mm)</label>
              <input
                type="number"
                name="rainfall"
                value={formData.rainfall}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 5.2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Wind Speed (km/h)</label>
              <input
                type="number"
                name="windSpeed"
                value={formData.windSpeed}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 12.5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
              <select
                name="soilType"
                value={formData.soilType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="loam">Loam</option>
                <option value="clay">Clay</option>
                <option value="sand">Sand</option>
                <option value="silt">Silt</option>
              </select>
            </div>

            <button
              onClick={handlePredict}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Predicting...' : 'Predict'}
            </button>
          </div>
        </div>

        {/* Prediction Result */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Prediction Result</h2>
          {prediction ? (
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${prediction.shouldIrrigate ? 'bg-green-100' : 'bg-red-100'}`}>
                <h3 className="text-lg font-semibold mb-2">
                  {prediction.shouldIrrigate ? '✅ Should Irrigate' : '❌ Should Not Irrigate'}
                </h3>
                <p className="text-sm text-gray-700">
                  Confidence: {(prediction.confidence * 100).toFixed(0)}%
                </p>
                <p className="text-sm text-gray-700">
                  Probability: {(prediction.probability * 100).toFixed(0)}%
                </p>
              </div>

              <div className="mt-4">
                <h4 className="font-medium text-gray-700 mb-2">Model Metrics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Accuracy:</span>
                    <span>92.3%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Precision:</span>
                    <span>89.7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Recall:</span>
                    <span>94.1%</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              
              <p className="text-gray-500">Enter parameters and click "Predict" to see results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MLPage;
