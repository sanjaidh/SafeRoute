import React, { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

const RouteLayer = ({ routes, activeType }) => {
  const map = useMap();

  useEffect(() => {
    if (!routes || !routes[activeType]) return;

    // Clear previous dynamic layers
    map.eachLayer((layer) => {
      if (layer instanceof L.Polyline && layer.options.className === 'route-polyline') {
        map.removeLayer(layer);
      }
    });

    const route = routes[activeType];
    const latlngs = route?.coordinates?.map(c => [c.lat, c.lng]) || [];
    
    if (latlngs.length === 0) return;

    // Outer glow
    const glowLine = L.polyline(latlngs, {
      color: route.color,
      weight: 12,
      opacity: 0.2,
      lineCap: 'round',
      lineJoin: 'round',
      className: 'route-polyline glow-layer'
    }).addTo(map);

    // Main line
    const mainLine = L.polyline(latlngs, {
      color: route.color,
      weight: 4,
      opacity: 0.9,
      lineCap: 'round',
      lineJoin: 'round',
      dashArray: '10, 10',
      className: 'route-polyline main-layer'
    }).addTo(map);

    // Animate the dash array to create a moving path effect
    let dashOffset = 0;
    const animateDash = () => {
      dashOffset -= 1;
      mainLine.setStyle({ dashOffset: dashOffset.toString() });
      window.requestAnimationFrame(animateDash);
    };
    
    // Clean up animation on unmount
    let animationId = window.requestAnimationFrame(animateDash);

    // Fit map to route bounds
    if (latlngs.length > 0) {
      map.fitBounds(L.polyline(latlngs).getBounds(), { padding: [50, 50] });
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      map.removeLayer(glowLine);
      map.removeLayer(mainLine);
    };
  }, [routes, activeType, map]);

  return null;
};

export default RouteLayer;
