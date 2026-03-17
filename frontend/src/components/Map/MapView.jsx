import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MAP_CENTER, DEFAULT_ZOOM } from '../../utils/constants';

// Fix Leaflet's default icon path issues in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons for Start and End
const createCustomIcon = (color) => L.divIcon({
  className: 'custom-icon',
  html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px ${color}"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

const startIcon = createCustomIcon('#00ff88');
const endIcon = createCustomIcon('#ff3366');

// Map Events Component to handle clicks
const MapClickController = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
};

// Map Center Controller to re-center map programmatically
const MapCenterController = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
};

const MapView = ({ startPoint, endPoint, onMapClick, children, activeRouteInfo }) => {
  return (
    <div className="w-full h-full relative z-0">
      <MapContainer 
        center={activeRouteInfo ? activeRouteInfo.center : MAP_CENTER} 
        zoom={DEFAULT_ZOOM} 
        className="w-full h-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="dark-map-tiles"
        />
        
        <MapClickController onMapClick={onMapClick} />
        {activeRouteInfo && <MapCenterController center={activeRouteInfo.center} />}

        {startPoint && (
          <Marker position={[startPoint.lat, startPoint.lng]} icon={startIcon}>
            <Popup className="glass-popup">Start Location</Popup>
          </Marker>
        )}

        {endPoint && (
          <Marker position={[endPoint.lat, endPoint.lng]} icon={endIcon}>
            <Popup className="glass-popup">Destination</Popup>
          </Marker>
        )}

        {/* Dynamic children like RouteLayer and Heatmap */}
        {children}
      </MapContainer>
    </div>
  );
};

export default MapView;
