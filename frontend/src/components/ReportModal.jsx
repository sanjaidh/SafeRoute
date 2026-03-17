import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin } from 'lucide-react';
import { REPORT_TYPES } from '../utils/constants';
import api from '../utils/api';
import toast from 'react-hot-toast';

const ReportModal = ({ isOpen, onClose, location }) => {
  const [reportType, setReportType] = useState('unsafe');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!location) {
      toast.error('Location is required. Please select a point on the map.');
      return;
    }

    setIsSubmitting(true);

    try {
      await api.post('/report', {
        location,
        type: reportType,
        description
      });
      
      toast.success('Report submitted successfully. Thank you for making the community safer.');
      
      // Auto-close after success
      onClose();
      setDescription('');
      
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-dark-surface border border-dark-border rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative"
        >
          {/* Header */}
          <div className="bg-dark-card p-4 border-b border-dark-border flex justify-between items-center">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="text-neon-yellow w-5 h-5" />
              Report Safe Area Issue
            </h2>
            <button 
              type="button"
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">

            {!location ? (
              <div className="p-4 border-2 border-dashed border-neon-red/50 rounded-lg text-center bg-neon-red/5 text-neon-red text-sm">
                Please click on the map to select a location for your report first.
              </div>
            ) : (
              <div className="text-sm text-gray-400 flex items-center gap-2 bg-dark-bg p-3 rounded-lg border border-dark-border">
                <MapPin className="w-4 h-4 text-neon-green" />
                Selected: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Issue Type
              </label>
              <div className="grid grid-cols-1 gap-2">
                {REPORT_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setReportType(type.id)}
                    className={`text-left p-3 rounded-lg border transition-all ${
                      reportType === type.id
                        ? `${type.bg} ${type.color} border-${type.color.split('-')[1]}/50`
                        : 'bg-dark-bg border-dark-border text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Description (Optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full p-3 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-green/50 resize-none text-sm"
                placeholder="Provide additional details..."
                maxLength={500}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !location}
              className="w-full py-3 bg-neon-yellow/10 text-neon-yellow border border-neon-yellow/50 hover:bg-neon-yellow hover:text-dark-bg rounded-lg font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm mt-4 shadow-[0_0_15px_rgba(255,204,0,0.15)] hover:shadow-[0_0_20px_rgba(255,204,0,0.4)]"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ReportModal;
