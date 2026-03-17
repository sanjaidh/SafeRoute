// Constants used across the application

export const USER_TYPES = [
  { id: 'general', label: 'General', icon: 'User' },
  { id: 'women', label: 'Women', icon: 'PersonStanding' },
  { id: 'elderly', label: 'Elderly / Differently Abled', icon: 'Accessibility' }
];

export const REPORT_TYPES = [
  { id: 'unsafe', label: 'Unsafe Area', color: 'text-neon-red', bg: 'bg-neon-red/20' },
  { id: 'poor_lighting', label: 'Poor Lighting', color: 'text-neon-yellow', bg: 'bg-yellow-500/20' },
  { id: 'suspicious_activity', label: 'Suspicious Activity', color: 'text-orange-500', bg: 'bg-orange-500/20' }
];

export const MAP_CENTER = { lat: 20, lng: 0 };
export const DEFAULT_ZOOM = 2;
