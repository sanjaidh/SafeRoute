import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Navigation, Shield, ShieldAlert, AlertTriangle } from 'lucide-react';

const RouteCard = ({ type, route, isActive, onClick }) => {
  if (!route) return null;

  // Determine styles and icons based on route type
  const getConfig = () => {
    switch (type) {
      case 'safest':
        return {
          title: 'Safest Route',
          color: 'text-neon-green',
          bg: 'bg-neon-green/10',
          border: 'border-neon-green',
          icon: <Shield className="w-5 h-5" />,
          glow: 'shadow-[0_0_15px_rgba(0,255,136,0.2)]'
        };
      case 'fastest':
        return {
          title: 'Fastest Route',
          color: 'text-neon-blue',
          bg: 'bg-neon-blue/10',
          border: 'border-neon-blue',
          icon: <Navigation className="w-5 h-5" />,
          glow: 'shadow-[0_0_15px_rgba(0,204,255,0.2)]'
        };
      case 'balanced':
        return {
          title: 'Balanced Route',
          color: 'text-neon-yellow',
          bg: 'bg-neon-yellow/10',
          border: 'border-neon-yellow',
          icon: <Activity className="w-5 h-5" />,
          glow: 'shadow-[0_0_15px_rgba(255,204,0,0.2)]'
        };
      default:
        return {
          title: 'Route',
          color: 'text-white',
          bg: 'bg-dark-card',
          border: 'border-dark-border',
          icon: <Navigation className="w-5 h-5" />,
          glow: ''
        };
    }
  };

  const config = getConfig();
  
  // Format distance
  const distanceKm = (route.totalDistance / 1000).toFixed(1);

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full p-4 rounded-xl border text-left transition-all duration-300 ${
        isActive 
          ? `${config.bg} ${config.border} ${config.glow}` 
          : 'bg-dark-surface border-dark-border/50 hover:border-dark-border'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className={`flex items-center gap-2 ${config.color} font-bold`}>
          {config.icon}
          {config.title}
        </div>
        <div className="text-right">
          <div className="text-sm font-semibold text-white">{route.estimatedTime} min</div>
          <div className="text-xs text-gray-400">{distanceKm} km</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-dark-border">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">Safety Score</span>
          <span className={`text-sm font-bold ${
            (route.safetyScore || route.avgSafetyScore * 100 || 0) > 70 ? 'text-neon-green' : 
            (route.safetyScore || route.avgSafetyScore * 100 || 0) > 40 ? 'text-neon-yellow' : 'text-neon-red'
          }`}>
            {(route.safetyScore ? route.safetyScore : (route.avgSafetyScore ? (route.avgSafetyScore * 100).toFixed(0) : 0))} / 100
          </span>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">Avg Lighting</span>
          <div className="w-full h-1.5 bg-dark-bg rounded-full mt-1 overflow-hidden">
            <div 
              className={`h-full rounded-full ${route.edgeDetails?.[0]?.lighting > 0.6 ? 'bg-neon-green' : 'bg-neon-yellow'}`}
              style={{ width: `${
                route.edgeDetails && route.edgeDetails.length > 0
                  ? (route.edgeDetails.reduce((acc, curr) => acc + curr.lighting, 0) / route.edgeDetails.length) * 100
                  : Math.max(40, (route.safetyScore || 50)) // Fallback visual if no edge details
              }%` }}
            />
          </div>
        </div>
      </div>
    </motion.button>
  );
};

// Activity icon missing from lucide-react import
const Activity = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

export default RouteCard;
