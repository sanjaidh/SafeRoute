import React, { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
// Expose L globally for leaflet.heat
window.L = L;
import 'leaflet.heat';

const HeatmapLayer = ({ data, visible }) => {
  const map = useMap();
  const heatLayerRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
        heatLayerRef.current = null;
      }
      return;
    }

    if (data && data.length > 0) {
      // Clean up old layer
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
      }

      // Format: [lat, lng, intensity]
      // Invert logic for visual: Red (high intensity) means unsafe/low crowd
      // We assume data here is crowdDensity (1.0 = safe, 0.0 = unsafe)
      // So intensity of heatmap = 1 - crowdDensity
      const heatData = data.map(point => [
        point[0], 
        point[1], 
        1 - point[2] // Invert so red = unsafe
      ]);

      heatLayerRef.current = L.heatLayer(heatData, {
        radius: 35,
        blur: 25,
        maxZoom: 15,
        max: 1.0,
        gradient: {
          0.4: 'lime',
          0.6: 'yellow',
          0.8: 'orange',
          1.0: 'red'
        }
      }).addTo(map);
    }

    return () => {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
      }
    };
  }, [data, visible, map]);

  return null;
};

export default HeatmapLayer;
