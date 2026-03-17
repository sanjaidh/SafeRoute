import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { useSocket } from '../context/SocketContext';

const SOSButton = ({ currentLocation }) => {
  const { triggerSos } = useSocket();

  const handleSosClick = () => {
    // In a real app, this would use the browser's Geolocation API
    // For this demo, we use the selected location or a default
    const location = currentLocation || { lat: 28.6315, lng: 77.2167 };
    
    // Trigger SOS via Socket.IO
    triggerSos(location, 'Emergency SOS Activated! Immediate assistance required.');
    
    // Local alert for demo purposes
    alert('SOS Activated! Emergency contacts and nearby authorities have been notified of your location.');
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleSosClick}
      className="fixed bottom-8 right-8 z-50 bg-neon-red text-white p-4 rounded-full shadow-[0_0_30px_rgba(255,51,102,0.8)] border border-white/20 flex items-center justify-center cursor-pointer overflow-hidden group"
      title="Activate Emergency SOS"
    >
      {/* Pulse rings */}
      <div className="absolute inset-0 rounded-full border-2 border-neon-red animate-ping opacity-75"></div>
      <div className="absolute inset-[-50%] rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></div>
      
      <div className="relative z-10 flex items-center gap-2">
        <AlertTriangle className="w-8 h-8 fill-current" />
        <span className="font-bold text-xl tracking-wider hidden group-hover:inline-block w-0 group-hover:w-auto overflow-hidden transition-all duration-300">
          SOS
        </span>
      </div>
    </motion.button>
  );
};

export default SOSButton;
