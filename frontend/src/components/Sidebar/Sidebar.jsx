import React from 'react';
import { motion } from 'framer-motion';
import { Settings, ShieldAlert, Activity, Navigation } from 'lucide-react';
import RouteCard from './RouteCard';
import { USER_TYPES } from '../../utils/constants';

const Sidebar = ({ 
  userType, 
  setUserType, 
  routes, 
  activeRouteType, 
  setActiveRouteType,
  showHeatmap,
  setShowHeatmap,
  startPoint,
  endPoint,
  selecting,
  setSelecting
}) => {
  return (
    <motion.div 
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-80 h-full bg-dark-surface/90 backdrop-blur-xl border-r border-dark-border flex flex-col z-40 overflow-hidden shadow-[10px_0_30px_rgba(0,0,0,0.5)]"
    >
      <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
        
        {/* Routing Status */}
        <div className="mb-8">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Navigation className="w-4 h-4" /> Trip Status
          </h2>
          
          <div className="space-y-3">
            <div 
              onClick={() => setSelecting('start')}
              className={`p-3 rounded-lg border flex items-center gap-3 transition-colors cursor-pointer ${selecting === 'start' ? 'ring-2 ring-neon-green bg-neon-green/5' : ''} ${startPoint ? 'bg-neon-green/10 border-neon-green/30 text-neon-green' : 'bg-dark-bg border-dark-border text-gray-500'}`}
            >
              <div className={`w-3 h-3 rounded-full ${startPoint ? 'bg-neon-green glow-effect' : 'bg-gray-600'}`} />
              <span className="text-sm font-medium">
                {startPoint ? `Start: ${startPoint.lat.toFixed(4)}, ${startPoint.lng.toFixed(4)}` : (selecting === 'start' ? 'Click map to set start...' : 'Click to select start')}
              </span>
            </div>
            
            <div 
              onClick={() => setSelecting('end')}
              className={`p-3 rounded-lg border flex items-center gap-3 transition-colors cursor-pointer ${selecting === 'end' ? 'ring-2 ring-neon-red bg-neon-red/5' : ''} ${endPoint ? 'bg-neon-red/10 border-neon-red/30 text-neon-red' : 'bg-dark-bg border-dark-border text-gray-500'}`}
            >
              <div className={`w-3 h-3 rounded-full ${endPoint ? 'bg-neon-red glow-effect' : 'bg-gray-600'}`} />
              <span className="text-sm font-medium">
                {endPoint ? `End: ${endPoint.lat.toFixed(4)}, ${endPoint.lng.toFixed(4)}` : (selecting === 'end' ? 'Click map to set end...' : 'Click to select end')}
              </span>
            </div>
          </div>
        </div>

        {/* Available Routes */}
        {routes && (
          <div className="mb-8 animate-fade-in">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Route Options</h2>
            <div className="space-y-3">
              <RouteCard 
                type="safest" 
                route={routes.safest} 
                isActive={activeRouteType === 'safest'} 
                onClick={() => setActiveRouteType('safest')}
              />
              <RouteCard 
                type="balanced" 
                route={routes.balanced} 
                isActive={activeRouteType === 'balanced'} 
                onClick={() => setActiveRouteType('balanced')}
              />
              <RouteCard 
                type="fastest" 
                route={routes.fastest} 
                isActive={activeRouteType === 'fastest'} 
                onClick={() => setActiveRouteType('fastest')}
              />
            </div>
          </div>
        )}

        {/* Preferences */}
        <div className="mb-8">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Settings className="w-4 h-4" /> Preferences
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 mb-2 block">Safety Profile</label>
              <select 
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="w-full bg-dark-bg border border-dark-border rounded-lg p-2 text-sm text-white focus:border-neon-green focus:outline-none"
              >
                {USER_TYPES.map(type => (
                  <option key={type.id} value={type.id}>{type.label}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-dark-bg rounded-lg border border-dark-border">
              <span className="text-sm font-medium text-gray-300">Show Unsafe Zones</span>
              <button 
                onClick={() => setShowHeatmap(!showHeatmap)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${showHeatmap ? 'bg-neon-red' : 'bg-gray-600'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showHeatmap ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default Sidebar;
