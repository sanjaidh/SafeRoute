import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [crowdData, setCrowdData] = useState([]);
  const [activeSos, setActiveSos] = useState(null);
  const [liveReports, setLiveReports] = useState([]);

  useEffect(() => {
    // Connect to Socket.IO server
    const newSocket = io('http://localhost:5000');
    
    newSocket.on('connect', () => {
      setConnected(true);
      console.log('🔌 Connected to real-time server');
    });

    newSocket.on('disconnect', () => {
      setConnected(false);
      console.log('🔴 Disconnected from real-time server');
    });

    // Handle initial crowd density data
    newSocket.on('crowdData', (data) => {
      setCrowdData(data);
    });

    // Handle periodic crowd density updates
    newSocket.on('crowdUpdate', (data) => {
      setCrowdData(data);
    });

    // Handle SOS notifications (for all users, or could be restricted to admins)
    newSocket.on('sosNotification', (data) => {
      setActiveSos(data);
      // Auto-clear SOS after 10 seconds
      setTimeout(() => setActiveSos(null), 10000);
    });

    // Handle new background reports arriving in real-time
    newSocket.on('newReport', (report) => {
      setLiveReports(prev => [report, ...prev]);
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => newSocket.close();
  }, []);

  const triggerSos = (location, message) => {
    if (socket && connected) {
      socket.emit('sosAlert', { location, message });
    }
  };

  const shareLocation = (location) => {
    if (socket && connected) {
      socket.emit('locationUpdate', { location });
    }
  };

  return (
    <SocketContext.Provider value={{ 
      socket, 
      connected, 
      crowdData, 
      activeSos,
      liveReports,
      setLiveReports,
      triggerSos,
      shareLocation
    }}>
      {children}
    </SocketContext.Provider>
  );
};
