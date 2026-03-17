/**
 * Socket.IO Handler for SafeRoute
 * 
 * Handles real-time events:
 *   - crowdUpdate: Broadcast crowd density changes
 *   - newReport: Broadcast new safety reports
 *   - sosAlert: Handle emergency SOS signals
 *   - locationUpdate: Track user locations
 */

const { crowdDensityPoints } = require('../utils/mockData');

function initializeSocket(io) {
  io.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // Send initial crowd density data
    socket.emit('crowdData', crowdDensityPoints);

    // Handle SOS alert
    socket.on('sosAlert', (data) => {
      console.log(`🆘 SOS Alert from ${socket.id}:`, data);
      // Broadcast to all connected clients (in production, would notify emergency services)
      io.emit('sosNotification', {
        id: socket.id,
        location: data.location,
        timestamp: new Date().toISOString(),
        message: data.message || 'Emergency SOS activated!'
      });
    });

    // Handle user location updates
    socket.on('locationUpdate', (data) => {
      // Broadcast location to admin/tracking dashboards
      socket.broadcast.emit('userLocation', {
        id: socket.id,
        location: data.location,
        timestamp: new Date().toISOString()
      });
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });

  // Simulate periodic crowd density updates (every 30 seconds)
  setInterval(() => {
    const updatedPoints = crowdDensityPoints.map(point => {
      // Add random fluctuation to simulate real-time changes
      const fluctuation = (Math.random() - 0.5) * 0.15;
      const newIntensity = Math.max(0, Math.min(1, point[2] + fluctuation));
      return [point[0], point[1], Math.round(newIntensity * 100) / 100];
    });
    io.emit('crowdUpdate', updatedPoints);
  }, 30000);
}

module.exports = { initializeSocket };
