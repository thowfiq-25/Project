import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  ChartBarIcon,
  SparklesIcon,
  Cog6ToothIcon,
  BeakerIcon
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'ML Prediction', href: '/ml-prediction', icon: BeakerIcon },
    { name: 'GenAI Plan', href: '/genai-plan', icon: SparklesIcon },
    { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
  ];

  return (
    <div className="sidebar">
      <div className="d-flex align-items-center px-4 py-3">
        <ChartBarIcon className="h-8 w-8 text-success" />
        <span className="h4 mb-0 fw-bold">Irrigation AI</span>
      </div>

      <nav className="mt-4">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || 
                          (item.href === '/dashboard' && location.pathname === '/');
          
          const IconComponent = item.icon;

          return (
            <Link
              key={item.name}
              to={item.href}
              className={`d-flex align-items-center text-decoration-none px-4 py-3 rounded transition-all ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-light hover-bg-secondary hover-text-white'
              }`}
            >
              <IconComponent className="h-6 w-6 me-3" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
