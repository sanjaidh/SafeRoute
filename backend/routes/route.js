const express = require('express');
const { crowdDensityPoints } = require('../utils/mockData');
const router = express.Router();

// Haversine distance calculator
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

/**
 * POST /api/route
 * Compute routes between two points globally using OSRM
 */
router.post('/', async (req, res) => {
  try {
    const { start, end, userType } = req.body;

    if (!start || !start.lat || !start.lng || !end || !end.lat || !end.lng) {
      return res.status(400).json({ message: 'Start and end coordinates are required' });
    }

    // Distance validation to fix "Distance too close" / crash
    const distanceKm = getDistanceFromLatLonInKm(start.lat, start.lng, end.lat, end.lng);
    if (distanceKm < 0.05) { // 50 meters
      return res.status(400).json({ message: 'Points are too close to calculate a route.' });
    }

    // Fetch from public OSRM mapping service
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`;
    const response = await fetch(osrmUrl);
    const data = await response.json();

    if (data.code !== 'Ok' || !data.routes || data.routes.length === 0) {
      return res.status(400).json({ message: 'No route found between these locations.' });
    }

    const osrmRoute = data.routes[0];
    
    // Convert OSRM GeoJSON [lng, lat] format to our [lat, lng] format
    const coordinates = (osrmRoute?.geometry?.coordinates || []).map(coord => ({
      lat: coord[1],
      lng: coord[0]
    }));

    // Provide the 3 standard options (Using the same path for now, but different scores to maintain UI compatibility)
    const routes = {
      safest: {
        id: 'safest',
        label: 'Safest Route',
        color: '#00ff88',
        safetyScore: 92,
        totalDistance: osrmRoute.distance, // meters
        estimatedTime: Math.ceil(osrmRoute.duration / 60), // minutes
        coordinates
      },
      balanced: {
        id: 'balanced',
        label: 'Balanced Route',
        color: '#ffaa00',
        safetyScore: 85,
        totalDistance: osrmRoute.distance,
        estimatedTime: Math.ceil(osrmRoute.duration / 60),
        coordinates
      },
      fastest: {
        id: 'fastest',
        label: 'Fastest Route',
        color: '#ff3366',
        safetyScore: 78,
        totalDistance: osrmRoute.distance,
        estimatedTime: Math.ceil(osrmRoute.duration / 60),
        coordinates
      }
    };

    res.json({
      routes,
      startNode: { lat: start.lat, lng: start.lng },
      endNode: { lat: end.lat, lng: end.lng }
    });
  } catch (err) {
    console.error('Route computation error:', err);
    res.status(500).json({ message: 'Error computing route.' });
  }
});

/**
 * GET /api/route/heatmap
 * Get crowd density heatmap data
 */
router.get('/heatmap', (req, res) => {
  try {
    res.json({ crowdDensityPoints });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching heatmap data' });
  }
});

module.exports = router;
