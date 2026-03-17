import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../utils/api';

// Components
import MapView from '../components/Map/MapView';
import RouteLayer from '../components/Map/RouteLayer';
import HeatmapLayer from '../components/Map/Heatmap';
import ReportLayer from '../components/Map/ReportLayer';
import Sidebar from '../components/Sidebar/Sidebar';
import ReportModal from '../components/ReportModal';
import SOSButton from '../components/SOSButton';

import { MapPin, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const { crowdData, liveReports } = useSocket();
  
  // State
  const [userType, setUserType] = useState(user?.userType || 'general');
  const [startPoint, setStartPoint] = useState(null);
  const [endPoint, setEndPoint] = useState(null);
  const [routes, setRoutes] = useState(null);
  const [reports, setReports] = useState([]);
  const [activeRouteType, setActiveRouteType] = useState('safest');
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [isComputing, setIsComputing] = useState(false);
  const [selecting, setSelecting] = useState(null); // 'start' | 'end' | null
  const [mapCenter, setMapCenter] = useState(null);

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter({ lat: position.coords.latitude, lng: position.coords.longitude });
          toast.success('Location found');
        },
        (err) => {
          console.log('Geolocation error:', err);
        }
      );
    }
  }, []);
  
  // Report Modal State
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportLocation, setReportLocation] = useState(null);

  // Get initial reports
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get('/report');
        if (Array.isArray(res.data)) {
          setReports(res.data);
        }
      } catch (err) {
        console.error('Error fetching reports:', err);
      }
    };
    fetchReports();
  }, []);

  // Handle map clicks
  const handleMapClick = (latlng) => {
    if (selecting === 'start') {
      setStartPoint(latlng);
      setSelecting(null);
      setRoutes(null);
    } else if (selecting === 'end') {
      setEndPoint(latlng);
      setSelecting(null);
      setRoutes(null);
    } else if (selecting === 'report') {
      setReportLocation(latlng);
      setIsReportModalOpen(true);
      setSelecting(null);
    }
  };

  // Compute routes when start/end change or user type changes
  useEffect(() => {
    const fetchRoutes = async () => {
      if (startPoint && endPoint) {
        setRoutes(null);
        setIsComputing(true);
        try {
          const res = await api.post('/route', {
            start: startPoint,
            end: endPoint,
            userType
          });
          
          if (res.data && res.data.routes) {
            setRoutes(res.data.routes);
            // Default to safest route
            if (res.data.routes.safest) setActiveRouteType('safest');
          } else {
            toast.error("Invalid route data received from server");
          }
        } catch (err) {
          console.error("Failed to compute route:", err);
          toast.error(err.response?.data?.message || 'Error computing route');
        } finally {
          setIsComputing(false);
        }
      }
    };

    fetchRoutes();
  }, [startPoint, endPoint, userType]);

  const activeRouteInfo = routes ? routes[activeRouteType] : null;

  return (
    <div className="h-screen w-full flex bg-dark-bg pt-16 relative overflow-hidden">
      
      {/* Main Map Area */}
      <div className="flex-1 relative">
        {/* Top Floating actions */}
        <div className="absolute top-6 right-6 z-[1000] flex gap-3">
          <button 
            onClick={() => setSelecting(selecting === 'report' ? null : 'report')}
            className={`flex items-center gap-2 p-3 rounded-xl shadow-[0_4px_15px_rgba(0,0,0,0.5)] backdrop-blur-md border-dark-border transition-all font-bold text-sm ${selecting === 'report' ? 'bg-neon-red/20 text-neon-red ring-2 ring-neon-red' : 'bg-dark-card/90 text-gray-300 hover:text-white border'}`}
          >
            <AlertTriangle className="w-4 h-4" />
            {selecting === 'report' ? 'Click map to place report' : 'Report Issue'}
          </button>
        </div>

        {/* Computing Overlay */}
        <AnimatePresence>
          {isComputing && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[2000] bg-dark-bg/60 backdrop-blur-sm flex items-center justify-center"
            >
              <div className="glass-panel p-6 flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-4 border-dark-border border-t-neon-green animate-spin" />
                <p className="text-neon-green font-bold tracking-widest text-sm">COMPUTING SAFEST PATH...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <MapView 
          startPoint={startPoint} 
          endPoint={endPoint} 
          onMapClick={handleMapClick}
          activeRouteInfo={
            activeRouteInfo?.coordinates?.length > 0 
              ? { center: activeRouteInfo.coordinates[Math.floor(activeRouteInfo.coordinates.length / 2)] } 
              : (mapCenter ? { center: mapCenter } : null)
          }
        >
          {showHeatmap && <HeatmapLayer data={crowdData} visible={showHeatmap} />}
          {routes && <RouteLayer routes={routes} activeType={activeRouteType} />}
          <ReportLayer reports={[...reports, ...(liveReports || [])]} />
        </MapView>
      </div>

      {/* Floating Sidebar Container */}
      <div className="absolute top-20 left-6 bottom-6 z-[1000] shadow-[0_0_50px_rgba(0,0,0,0.6)] rounded-2xl overflow-hidden border border-dark-border">
        <Sidebar 
          userType={userType}
          setUserType={setUserType}
          routes={routes}
          activeRouteType={activeRouteType}
          setActiveRouteType={setActiveRouteType}
          showHeatmap={showHeatmap}
          setShowHeatmap={setShowHeatmap}
          startPoint={startPoint}
          endPoint={endPoint}
          selecting={selecting}
          setSelecting={setSelecting}
        />
      </div>

      {/* SOS Button */}
      <SOSButton currentLocation={startPoint} />

      {/* Modals */}
      <ReportModal 
        isOpen={isReportModalOpen} 
        onClose={() => {
          setIsReportModalOpen(false);
          setReportLocation(null);
        }} 
        location={reportLocation} 
      />
    </div>
  );
};

export default Dashboard;
