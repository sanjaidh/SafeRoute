import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, User, Accessibility, PersonStanding, ArrowRight } from 'lucide-react';
import { USER_TYPES } from '../utils/constants';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    userType: 'general'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUserTypeSelect = (type) => {
    setFormData({ ...formData, userType: type });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const result = await register(formData);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
      setIsLoading(false);
    }
  };

  const getUserTypeIcon = (iconName) => {
    switch (iconName) {
      case 'User': return <User className="w-5 h-5" />;
      case 'PersonStanding': return <PersonStanding className="w-5 h-5" />;
      case 'Accessibility': return <Accessibility className="w-5 h-5" />;
      default: return <User className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-dark-surface via-dark-bg to-[#000] flex items-center justify-center p-4 py-12 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-panel p-8 relative overflow-hidden group">
          
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="text-center mb-8">
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="inline-flex items-center justify-center p-3 bg-dark-bg rounded-2xl border border-dark-border mb-4 shadow-[0_0_20px_rgba(0,255,136,0.15)] glow-effect"
            >
              <ShieldCheck className="w-8 h-8 text-neon-green" />
            </motion.div>
            <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
              Create Secure Profile
            </h1>
            <p className="text-gray-400 text-sm">Join SafeRoute and navigate with confidence</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 bg-neon-red/10 border border-neon-red/30 rounded-lg text-neon-red text-sm text-center font-medium"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-dark-bg/50 border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/50 transition-all text-sm"
                  placeholder="Username"
                  required
                  minLength={3}
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-dark-bg/50 border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/50 transition-all text-sm"
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-dark-bg/50 border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/50 transition-all text-sm"
                  placeholder="Password (Min. 6 chars)"
                  required
                  minLength={6}
                />
              </div>

              {/* User Type Selection */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  Safety Profile Mode
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {USER_TYPES.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => handleUserTypeSelect(type.id)}
                      className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 ${
                        formData.userType === type.id
                          ? 'bg-neon-green/10 border-neon-green text-neon-green shadow-[0_0_10px_rgba(0,255,136,0.1)]'
                          : 'bg-dark-bg/50 border-dark-border text-gray-400 hover:bg-dark-surface hover:text-white'
                      }`}
                    >
                      <div className={`p-2 rounded-md ${
                        formData.userType === type.id ? 'bg-neon-green/20' : 'bg-dark-card'
                      }`}>
                        {getUserTypeIcon(type.icon)}
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-sm">{type.label}</div>
                        <div className="text-xs opacity-70">Customizes safety routing weights</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 mt-6 bg-neon-green/10 text-neon-green border border-neon-green/50 rounded-lg font-semibold tracking-wide hover:bg-neon-green hover:text-dark-bg hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group/btn"
            >
              {isLoading ? 'CREATING PROFILE...' : 'INITIALIZE PROFILE'}
              {!isLoading && <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-gray-400">Already registered? </span>
            <Link to="/login" className="text-neon-green font-medium hover:text-white hover:underline underline-offset-4 transition-colors">
              Access Dashboard
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
