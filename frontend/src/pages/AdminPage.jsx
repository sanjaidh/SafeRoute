import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, AlertTriangle, Shield, Map as MapIcon, RefreshCw } from 'lucide-react';
import api from '../utils/api';
import { useSocket } from '../context/SocketContext';

const StatCard = ({ title, value, icon: Icon, colorClass, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-6 border-l-4"
    style={{ borderLeftColor: colorClass }}
  >
    <div className="flex justify-between items-start">
      <div>
        <h3 className="text-gray-400 text-sm uppercase tracking-wider font-semibold mb-2">{title}</h3>
        <p className="text-4xl font-bold text-white">{value}</p>
      </div>
      <div className={`p-3 rounded-lg bg-dark-bg border border-dark-border`} style={{ color: colorClass }}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </motion.div>
);

const AdminPage = () => {
  const [stats, setStats] = useState({ totalReports: 0, byType: [], recentReports: [] });
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const { connected, activeSos } = useSocket();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, reportsRes] = await Promise.all([
        api.get('/report/stats'),
        api.get('/report')
      ]);
      setStats(statsRes.data);
      setReports(reportsRes.data);
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getReportColor = (type) => {
    switch(type) {
      case 'unsafe': return '#ff3366';
      case 'poor_lighting': return '#ffcc00';
      case 'suspicious_activity': return '#ff8800';
      default: return '#fff';
    }
  };

  const getReportLabel = (type) => {
    switch(type) {
      case 'unsafe': return 'Unsafe Area';
      case 'poor_lighting': return 'Poor Lighting';
      case 'suspicious_activity': return 'Suspicious Activity';
      default: return 'Report';
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-24 pb-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Activity className="text-neon-blue w-8 h-8" />
              Safety Command Center
            </h1>
            <p className="text-gray-400 mt-2">Monitor city-wide safety reports and active emergencies in real-time.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-dark-card rounded-lg border border-dark-border">
              <div className={`w-2.5 h-2.5 rounded-full ${connected ? 'bg-neon-green animate-pulse' : 'bg-neon-red'}`} />
              <span className="text-sm font-medium">{connected ? 'System Online' : 'System Offline'}</span>
            </div>
            
            <button 
              onClick={fetchData}
              className="p-2 bg-dark-card hover:bg-dark-surface border border-dark-border rounded-lg transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className={`w-5 h-5 text-neon-blue ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Active SOS Alert Banner */}
        <AnimatePresence>
          {activeSos && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <div className="bg-neon-red/20 border border-neon-red roundex-xl p-6 rounded-xl flex items-center justify-between shadow-[0_0_30px_rgba(255,51,102,0.3)]">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-red rounded-full animate-bounce">
                    <AlertTriangle className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-neon-red uppercase tracking-wider">Active SOS Alert</h2>
                    <p className="text-white mt-1">
                      {activeSos.message} | Location: {activeSos.location.lat.toFixed(4)}, {activeSos.location.lng.toFixed(4)}
                    </p>
                    <p className="text-xs text-neon-red mt-2 font-mono">{new Date(activeSos.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <button className="px-6 py-2 bg-neon-red text-white font-bold rounded-lg hover:bg-red-600 transition-colors uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(255,51,102,0.5)]">
                  Dispatch Unit
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Reports" 
            value={stats.totalReports} 
            icon={Shield} 
            colorClass="#00ccff" 
            delay={0.1} 
          />
          <StatCard 
            title="Unsafe Zones" 
            value={stats.byType.find(t => t._id === 'unsafe')?.count || 0} 
            icon={AlertTriangle} 
            colorClass="#ff3366" 
            delay={0.2} 
          />
          <StatCard 
            title="Lighting Issues" 
            value={stats.byType.find(t => t._id === 'poor_lighting')?.count || 0} 
            icon={Activity} 
            colorClass="#ffcc00" 
            delay={0.3} 
          />
          <StatCard 
            title="Active Users" 
            value="142" // Mock value
            icon={Users} 
            colorClass="#00ff88" 
            delay={0.4} 
          />
        </div>

        {/* Reports List */}
        <div className="glass-panel overflow-hidden">
          <div className="p-6 border-b border-dark-border flex justify-between items-center bg-dark-card/50">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-neon-blue" />
              Recent Field Reports
            </h2>
            <div className="text-sm border border-dark-border bg-dark-bg px-3 py-1 rounded-full text-gray-400">
              Showing last {Math.min(reports.length, 50)} reports
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-dark-bg/80 border-b border-dark-border text-xs uppercase tracking-widest text-gray-500">
                  <th className="p-4 font-semibold">Date / Time</th>
                  <th className="p-4 font-semibold">Report Type</th>
                  <th className="p-4 font-semibold">Location</th>
                  <th className="p-4 font-semibold">Description</th>
                  <th className="p-4 font-semibold">Reporter</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border/50 text-sm">
                {reports.length === 0 && !loading && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-500">No reports found</td>
                  </tr>
                )}
                {reports.slice(0, 15).map((report, idx) => (
                  <motion.tr 
                    key={report._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-dark-surface/50 transition-colors"
                  >
                    <td className="p-4 text-gray-400 whitespace-nowrap">
                      {new Date(report.timestamp).toLocaleString(undefined, {
                        month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit'
                      })}
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span 
                        className="px-2 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border"
                        style={{ 
                          color: getReportColor(report.type), 
                          borderColor: `${getReportColor(report.type)}50`,
                          backgroundColor: `${getReportColor(report.type)}10`
                        }}
                      >
                        {getReportLabel(report.type)}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-gray-400 whitespace-nowrap">
                      {report.location.lat.toFixed(4)}, {report.location.lng.toFixed(4)}
                    </td>
                    <td className="p-4 text-gray-300 max-w-xs truncate">
                      {report.description || <span className="text-gray-600 italic">No description provided</span>}
                    </td>
                    <td className="p-4 whitespace-nowrap text-gray-400">
                      {report.userId?.username || 'Unknown User'}
                    </td>
                    <td className="p-4 text-right">
                      <button className="px-3 py-1 bg-dark-bg border border-dark-border rounded text-neon-blue hover:text-white hover:bg-neon-blue/20 transition-colors text-xs font-semibold">
                        Verify
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminPage;
