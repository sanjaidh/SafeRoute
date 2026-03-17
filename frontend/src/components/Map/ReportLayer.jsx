import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { REPORT_TYPES } from '../../utils/constants';

// Helper to create the custom html marker
const createReportIcon = (reportType) => {
  let colorHex = '#ffcc00'; // Default neonatal yellow
  if (reportType === 'unsafe') colorHex = '#ff3366'; // neon-red
  if (reportType === 'suspicious_activity') colorHex = '#f97316'; // orange-500
  
  return L.divIcon({
    className: 'custom-report-icon',
    html: `<div style="background-color: ${colorHex}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 15px ${colorHex}"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

const ReportLayer = ({ reports }) => {
  if (!reports || reports.length === 0) return null;

  return (
    <>
      {reports.map((report) => (
        <Marker 
          key={report._id || Math.random().toString()} 
          position={[report.location.lat, report.location.lng]}
          icon={createReportIcon(report.type)}
        >
          <Popup className="glass-popup border-dark-border bg-dark-card text-white">
            <div className="flex flex-col gap-1 min-w-[150px]">
              <span className="font-bold text-sm capitalize">{report.type.replace('_', ' ')}</span>
              {report.description && <span className="text-xs text-gray-300">{report.description}</span>}
              <span className="text-[10px] text-gray-400 mt-1">
                {new Date(report.timestamp).toLocaleDateString()} {new Date(report.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

export default ReportLayer;
