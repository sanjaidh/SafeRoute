/**
 * Mock Data for SafeRoute
 * 
 * Simulates a neighborhood in central Delhi (Connaught Place area)
 * with realistic intersections, road segments, lighting, crowd density,
 * and safety reports.
 */

// ── Graph Nodes: Intersections ──────────────────────────────────────
// Each node is an intersection with GPS coordinates
const nodes = {
  // Core area nodes
  'N1':  { lat: 28.6315, lng: 77.2167, name: 'Rajiv Chowk' },
  'N2':  { lat: 28.6335, lng: 77.2190, name: 'Barakhamba Rd Junction' },
  'N3':  { lat: 28.6350, lng: 77.2210, name: 'Mandi House Circle' },
  'N4':  { lat: 28.6300, lng: 77.2200, name: 'Janpath Crossing' },
  'N5':  { lat: 28.6280, lng: 77.2170, name: 'Tolstoy Marg' },
  'N6':  { lat: 28.6290, lng: 77.2140, name: 'Sansad Marg' },
  'N7':  { lat: 28.6340, lng: 77.2140, name: 'Patel Chowk' },
  'N8':  { lat: 28.6360, lng: 77.2170, name: 'Shivaji Stadium' },
  'N9':  { lat: 28.6370, lng: 77.2200, name: 'New Delhi Station Rd' },
  'N10': { lat: 28.6320, lng: 77.2230, name: 'ITO Junction' },
  // Eastern extension
  'N11': { lat: 28.6305, lng: 77.2260, name: 'Pragati Maidan Gate' },
  'N12': { lat: 28.6340, lng: 77.2250, name: 'Tilak Marg' },
  'N13': { lat: 28.6370, lng: 77.2240, name: 'India Gate Circle' },
  // Western extension
  'N14': { lat: 28.6270, lng: 77.2120, name: 'Gurdwara Rd' },
  'N15': { lat: 28.6310, lng: 77.2100, name: 'RML Hospital Rd' },
  'N16': { lat: 28.6350, lng: 77.2110, name: 'Baba Kharak Singh Marg' },
  // Southern extension
  'N17': { lat: 28.6260, lng: 77.2180, name: 'Ashoka Rd South' },
  'N18': { lat: 28.6245, lng: 77.2150, name: 'Race Course Rd' },
  'N19': { lat: 28.6250, lng: 77.2210, name: 'Lodhi Rd Junction' },
  // Northern extension
  'N20': { lat: 28.6385, lng: 77.2160, name: 'Chelmsford Rd' },
  'N21': { lat: 28.6400, lng: 77.2190, name: 'Paharganj Entry' },
  'N22': { lat: 28.6390, lng: 77.2220, name: 'Desh Bandhu Gupta Rd' },
  // Additional for denser graph
  'N23': { lat: 28.6325, lng: 77.2155, name: 'Inner Circle CP' },
  'N24': { lat: 28.6310, lng: 77.2185, name: 'Outer Circle CP' },
  'N25': { lat: 28.6355, lng: 77.2185, name: 'Kasturba Gandhi Marg' },
  'N26': { lat: 28.6275, lng: 77.2200, name: 'Copernicus Marg' },
  'N27': { lat: 28.6295, lng: 77.2225, name: 'Sikandra Rd' },
  'N28': { lat: 28.6365, lng: 77.2130, name: 'Ashoka Rd North' },
  'N29': { lat: 28.6330, lng: 77.2120, name: 'Parliament St' },
  'N30': { lat: 28.6285, lng: 77.2250, name: 'Mathura Rd' }
};

// ── Graph Edges: Road Segments ──────────────────────────────────────
// Each edge connects two nodes and has safety-related attributes
// lighting: 0-1 (0 = pitch dark, 1 = fully lit)
// crowdDensity: 0-1 (0 = deserted, 1 = very crowded / safe)
// reportCount: number of negative reports on this segment
// distance: in meters (approximate)
// label: human-readable safety label
const edges = [
  // Core area connections
  { from: 'N1', to: 'N2', distance: 350, lighting: 0.9, crowdDensity: 0.85, reportCount: 0, label: 'Well Lit, Busy' },
  { from: 'N1', to: 'N23', distance: 150, lighting: 0.95, crowdDensity: 0.9, reportCount: 0, label: 'Well Lit' },
  { from: 'N1', to: 'N6', distance: 400, lighting: 0.7, crowdDensity: 0.6, reportCount: 1, label: 'Moderate' },
  { from: 'N1', to: 'N5', distance: 380, lighting: 0.6, crowdDensity: 0.5, reportCount: 2, label: 'Low Crowd' },
  { from: 'N2', to: 'N3', distance: 300, lighting: 0.85, crowdDensity: 0.7, reportCount: 0, label: 'Well Lit' },
  { from: 'N2', to: 'N25', distance: 200, lighting: 0.9, crowdDensity: 0.8, reportCount: 0, label: 'Safe Zone' },
  { from: 'N2', to: 'N24', distance: 250, lighting: 0.8, crowdDensity: 0.75, reportCount: 0, label: 'Moderate' },
  { from: 'N3', to: 'N10', distance: 400, lighting: 0.65, crowdDensity: 0.5, reportCount: 1, label: 'Moderate' },
  { from: 'N3', to: 'N12', distance: 350, lighting: 0.7, crowdDensity: 0.6, reportCount: 0, label: 'Moderate' },
  { from: 'N4', to: 'N5', distance: 350, lighting: 0.5, crowdDensity: 0.4, reportCount: 3, label: 'Poorly Lit' },
  { from: 'N4', to: 'N24', distance: 200, lighting: 0.75, crowdDensity: 0.65, reportCount: 1, label: 'Moderate' },
  { from: 'N4', to: 'N26', distance: 300, lighting: 0.4, crowdDensity: 0.3, reportCount: 4, label: 'Unsafe Area' },
  { from: 'N4', to: 'N10', distance: 350, lighting: 0.55, crowdDensity: 0.45, reportCount: 2, label: 'Low Crowd' },
  { from: 'N5', to: 'N6', distance: 300, lighting: 0.45, crowdDensity: 0.35, reportCount: 3, label: 'Poorly Lit' },
  { from: 'N5', to: 'N17', distance: 250, lighting: 0.3, crowdDensity: 0.25, reportCount: 5, label: 'Dangerous' },
  { from: 'N5', to: 'N14', distance: 350, lighting: 0.5, crowdDensity: 0.4, reportCount: 2, label: 'Low Crowd' },
  { from: 'N6', to: 'N7', distance: 500, lighting: 0.8, crowdDensity: 0.6, reportCount: 0, label: 'Well Lit' },
  { from: 'N6', to: 'N14', distance: 300, lighting: 0.55, crowdDensity: 0.45, reportCount: 2, label: 'Moderate' },
  { from: 'N6', to: 'N23', distance: 280, lighting: 0.75, crowdDensity: 0.7, reportCount: 0, label: 'Moderate' },
  { from: 'N7', to: 'N8', distance: 300, lighting: 0.85, crowdDensity: 0.7, reportCount: 0, label: 'Well Lit' },
  { from: 'N7', to: 'N23', distance: 250, lighting: 0.9, crowdDensity: 0.85, reportCount: 0, label: 'Safe Zone' },
  { from: 'N7', to: 'N28', distance: 280, lighting: 0.8, crowdDensity: 0.6, reportCount: 0, label: 'Well Lit' },
  { from: 'N7', to: 'N29', distance: 350, lighting: 0.75, crowdDensity: 0.55, reportCount: 1, label: 'Moderate' },
  { from: 'N8', to: 'N9', distance: 250, lighting: 0.8, crowdDensity: 0.65, reportCount: 0, label: 'Well Lit' },
  { from: 'N8', to: 'N25', distance: 200, lighting: 0.85, crowdDensity: 0.75, reportCount: 0, label: 'Safe Zone' },
  { from: 'N8', to: 'N20', distance: 300, lighting: 0.7, crowdDensity: 0.5, reportCount: 1, label: 'Moderate' },
  { from: 'N9', to: 'N13', distance: 350, lighting: 0.75, crowdDensity: 0.55, reportCount: 1, label: 'Moderate' },
  { from: 'N9', to: 'N22', distance: 300, lighting: 0.5, crowdDensity: 0.35, reportCount: 3, label: 'Low Crowd' },
  { from: 'N9', to: 'N21', distance: 350, lighting: 0.4, crowdDensity: 0.3, reportCount: 4, label: 'Poorly Lit' },
  { from: 'N10', to: 'N11', distance: 350, lighting: 0.5, crowdDensity: 0.4, reportCount: 3, label: 'Low Crowd' },
  { from: 'N10', to: 'N12', distance: 300, lighting: 0.6, crowdDensity: 0.5, reportCount: 1, label: 'Moderate' },
  { from: 'N10', to: 'N27', distance: 200, lighting: 0.55, crowdDensity: 0.45, reportCount: 2, label: 'Low Crowd' },
  { from: 'N11', to: 'N30', distance: 250, lighting: 0.35, crowdDensity: 0.25, reportCount: 5, label: 'Dangerous' },
  { from: 'N11', to: 'N12', distance: 400, lighting: 0.6, crowdDensity: 0.5, reportCount: 1, label: 'Moderate' },
  { from: 'N12', to: 'N13', distance: 350, lighting: 0.7, crowdDensity: 0.6, reportCount: 0, label: 'Well Lit' },
  { from: 'N13', to: 'N22', distance: 300, lighting: 0.6, crowdDensity: 0.4, reportCount: 2, label: 'Low Crowd' },
  { from: 'N14', to: 'N15', distance: 450, lighting: 0.4, crowdDensity: 0.3, reportCount: 4, label: 'Poorly Lit' },
  { from: 'N14', to: 'N18', distance: 350, lighting: 0.35, crowdDensity: 0.2, reportCount: 5, label: 'Dangerous' },
  { from: 'N15', to: 'N16', distance: 400, lighting: 0.7, crowdDensity: 0.5, reportCount: 1, label: 'Moderate' },
  { from: 'N15', to: 'N29', distance: 250, lighting: 0.65, crowdDensity: 0.5, reportCount: 1, label: 'Moderate' },
  { from: 'N16', to: 'N7', distance: 300, lighting: 0.8, crowdDensity: 0.65, reportCount: 0, label: 'Well Lit' },
  { from: 'N16', to: 'N28', distance: 200, lighting: 0.85, crowdDensity: 0.6, reportCount: 0, label: 'Well Lit' },
  { from: 'N17', to: 'N18', distance: 350, lighting: 0.3, crowdDensity: 0.2, reportCount: 6, label: 'Dangerous' },
  { from: 'N17', to: 'N26', distance: 250, lighting: 0.45, crowdDensity: 0.35, reportCount: 3, label: 'Low Crowd' },
  { from: 'N17', to: 'N19', distance: 300, lighting: 0.4, crowdDensity: 0.3, reportCount: 4, label: 'Poorly Lit' },
  { from: 'N18', to: 'N14', distance: 350, lighting: 0.35, crowdDensity: 0.2, reportCount: 5, label: 'Dangerous' },
  { from: 'N19', to: 'N26', distance: 300, lighting: 0.5, crowdDensity: 0.4, reportCount: 2, label: 'Low Crowd' },
  { from: 'N19', to: 'N30', distance: 400, lighting: 0.4, crowdDensity: 0.3, reportCount: 4, label: 'Poorly Lit' },
  { from: 'N20', to: 'N21', distance: 350, lighting: 0.5, crowdDensity: 0.4, reportCount: 3, label: 'Low Crowd' },
  { from: 'N20', to: 'N28', distance: 300, lighting: 0.75, crowdDensity: 0.55, reportCount: 1, label: 'Moderate' },
  { from: 'N21', to: 'N22', distance: 300, lighting: 0.35, crowdDensity: 0.25, reportCount: 5, label: 'Dangerous' },
  { from: 'N23', to: 'N24', distance: 350, lighting: 0.85, crowdDensity: 0.8, reportCount: 0, label: 'Safe Zone' },
  { from: 'N24', to: 'N1', distance: 200, lighting: 0.9, crowdDensity: 0.85, reportCount: 0, label: 'Well Lit, Busy' },
  { from: 'N25', to: 'N3', distance: 250, lighting: 0.8, crowdDensity: 0.7, reportCount: 0, label: 'Well Lit' },
  { from: 'N26', to: 'N27', distance: 300, lighting: 0.45, crowdDensity: 0.35, reportCount: 3, label: 'Low Crowd' },
  { from: 'N27', to: 'N30', distance: 350, lighting: 0.4, crowdDensity: 0.3, reportCount: 4, label: 'Poorly Lit' },
  { from: 'N28', to: 'N20', distance: 300, lighting: 0.75, crowdDensity: 0.55, reportCount: 1, label: 'Moderate' },
  { from: 'N29', to: 'N16', distance: 400, lighting: 0.7, crowdDensity: 0.5, reportCount: 1, label: 'Moderate' },
  { from: 'N30', to: 'N11', distance: 250, lighting: 0.35, crowdDensity: 0.25, reportCount: 5, label: 'Dangerous' }
];

// ── Mock Reports ────────────────────────────────────────────────────
const mockReports = [
  { location: { lat: 28.6260, lng: 77.2180 }, type: 'unsafe', description: 'Dark alleyway with no streetlights' },
  { location: { lat: 28.6245, lng: 77.2150 }, type: 'poor_lighting', description: 'Broken street lights along the road' },
  { location: { lat: 28.6270, lng: 77.2120 }, type: 'suspicious_activity', description: 'Group loitering late at night' },
  { location: { lat: 28.6400, lng: 77.2190 }, type: 'unsafe', description: 'Isolated area near railway tracks' },
  { location: { lat: 28.6250, lng: 77.2210 }, type: 'poor_lighting', description: 'No lights in the park area' },
  { location: { lat: 28.6390, lng: 77.2220 }, type: 'suspicious_activity', description: 'Reported theft incidents' },
  { location: { lat: 28.6285, lng: 77.2250 }, type: 'unsafe', description: 'Underpass with no visibility' },
  { location: { lat: 28.6305, lng: 77.2260 }, type: 'poor_lighting', description: 'Dim lights near construction site' },
  { location: { lat: 28.6275, lng: 77.2200 }, type: 'unsafe', description: 'Deserted road after 9 PM' },
  { location: { lat: 28.6370, lng: 77.2240 }, type: 'suspicious_activity', description: 'Frequent incidents reported by locals' },
  { location: { lat: 28.6310, lng: 77.2100 }, type: 'poor_lighting', description: 'Street light maintenance needed' },
  { location: { lat: 28.6350, lng: 77.2110 }, type: 'unsafe', description: 'Narrow road with poor visibility' },
  { location: { lat: 28.6280, lng: 77.2170 }, type: 'suspicious_activity', description: 'Reported snatching incidents' },
  { location: { lat: 28.6295, lng: 77.2225 }, type: 'poor_lighting', description: 'Dark stretch near market' },
  { location: { lat: 28.6365, lng: 77.2130 }, type: 'unsafe', description: 'Construction debris blocking path' }
];

// ── Crowd Density Heatmap Points ────────────────────────────────────
// [lat, lng, intensity] — intensity 0-1
const crowdDensityPoints = [
  [28.6315, 77.2167, 0.9],  // Rajiv Chowk - very busy
  [28.6335, 77.2190, 0.8],  // Barakhamba
  [28.6350, 77.2210, 0.7],  // Mandi House
  [28.6300, 77.2200, 0.5],  // Janpath
  [28.6280, 77.2170, 0.4],  // Tolstoy Marg
  [28.6290, 77.2140, 0.6],  // Sansad Marg
  [28.6340, 77.2140, 0.7],  // Patel Chowk
  [28.6360, 77.2170, 0.65], // Shivaji Stadium
  [28.6370, 77.2200, 0.5],  // New Delhi Station
  [28.6320, 77.2230, 0.45], // ITO
  [28.6305, 77.2260, 0.3],  // Pragati Maidan
  [28.6340, 77.2250, 0.5],  // Tilak Marg
  [28.6370, 77.2240, 0.55], // India Gate
  [28.6270, 77.2120, 0.3],  // Gurdwara Rd
  [28.6310, 77.2100, 0.4],  // RML Hospital
  [28.6350, 77.2110, 0.5],  // Baba Kharak Singh
  [28.6260, 77.2180, 0.2],  // Ashoka Rd South
  [28.6245, 77.2150, 0.15], // Race Course
  [28.6250, 77.2210, 0.25], // Lodhi Rd
  [28.6385, 77.2160, 0.5],  // Chelmsford
  [28.6400, 77.2190, 0.3],  // Paharganj
  [28.6390, 77.2220, 0.35], // Desh Bandhu
  [28.6325, 77.2155, 0.85], // Inner Circle CP
  [28.6310, 77.2185, 0.8],  // Outer Circle CP
  [28.6355, 77.2185, 0.7],  // Kasturba Gandhi
  [28.6275, 77.2200, 0.25], // Copernicus Marg
  [28.6295, 77.2225, 0.35], // Sikandra Rd
  [28.6365, 77.2130, 0.55], // Ashoka Rd North
  [28.6330, 77.2120, 0.5],  // Parliament St
  [28.6285, 77.2250, 0.2]   // Mathura Rd
];

module.exports = { nodes, edges, mockReports, crowdDensityPoints };
