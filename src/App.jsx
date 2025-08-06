import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MLPage from './pages/MLPage';
import GenAIPage from './pages/GenAIPage';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <div className="d-flex" style={{ minHeight: '100vh' }}>
        <Sidebar />
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <main className="bg-light min-vh-100">
            <div className="container-fluid py-4">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/ml-prediction" element={<MLPage />} />
                <Route path="/genai-plan" element={<GenAIPage />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
