import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { Map, ShieldAlert, LogOut, Activity } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { connected } = useSocket();
  const location = useLocation();

  if (!user) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-dark-surface/80 backdrop-blur-lg border-b border-dark-border z-50 px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-neon-green/10 p-2 rounded-lg border border-neon-green/30">
          <Map className="w-6 h-6 text-neon-green" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wider text-white">
            SAFE<span className="text-neon-green">ROUTE</span>
          </h1>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${connected ? 'bg-neon-green' : 'bg-neon-red'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${connected ? 'bg-neon-green' : 'bg-neon-red'}`}></span>
            </span>
            {connected ? 'Live Sync Active' : 'Offline Mode'}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <Link 
            to="/dashboard" 
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
              location.pathname === '/dashboard' 
                ? 'bg-dark-card text-neon-green shadow-[0_0_10px_rgba(0,255,136,0.1)]' 
                : 'text-gray-400 hover:text-white hover:bg-dark-card/50'
            }`}
          >
            <Map className="w-4 h-4" /> Routing
          </Link>
          
          {user.isAdmin && (
            <Link 
              to="/admin" 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
                location.pathname === '/admin' 
                  ? 'bg-dark-card text-neon-blue shadow-[0_0_10px_rgba(0,204,255,0.1)]' 
                  : 'text-gray-400 hover:text-white hover:bg-dark-card/50'
              }`}
            >
              <Activity className="w-4 h-4" /> Admin Panel
            </Link>
          )}
        </div>

        <div className="h-8 w-px bg-dark-border" />

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold">{user.username}</span>
            <span className="text-xs text-neon-green capitalize border border-neon-green/30 bg-neon-green/10 px-1.5 rounded">
              {user.userType} Profile
            </span>
          </div>
          
          <button 
            onClick={logout}
            className="p-2 text-gray-400 hover:text-neon-red hover:bg-neon-red/10 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
