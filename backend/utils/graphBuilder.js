/**
 * Graph Builder for SafeRoute
 * 
 * Builds a weighted graph from mock road data.
 * Each edge is assigned a safety score and cost for routing.
 * 
 * Safety Score Formula:
 *   score = (lighting × 0.4) + (crowdDensity × 0.3) - (reportPenalty × 0.5)
 *   where reportPenalty = min(reportCount / 10, 1)
 * 
 * Routing Cost:
 *   cost = 1 / max(safetyScore, 0.01)  (clamped to avoid division by zero)
 */

const { nodes, edges } = require('./mockData');

/**
 * Time-based safety modifier
 * Night hours (20:00 - 06:00) reduce lighting and crowd density scores
 */
function getTimeModifier() {
  const hour = new Date().getHours();
  if (hour >= 22 || hour < 4) {
    // Late night: significant reduction
    return { lightingMod: 0.4, crowdMod: 0.3 };
  } else if (hour >= 20 || hour < 6) {
    // Evening/early morning: moderate reduction
    return { lightingMod: 0.7, crowdMod: 0.6 };
  } else if (hour >= 6 && hour < 8) {
    // Early morning: slight reduction
    return { lightingMod: 0.9, crowdMod: 0.8 };
  }
  // Daytime: no reduction
  return { lightingMod: 1.0, crowdMod: 1.0 };
}

/**
 * User type safety weight adjustments
 * Women and elderly users get stricter safety scoring
 */
function getUserTypeWeights(userType) {
  switch (userType) {
    case 'women':
      return { lightingW: 0.5, crowdW: 0.35, reportW: 0.6 };
    case 'elderly':
      return { lightingW: 0.45, crowdW: 0.4, reportW: 0.45 };
    default: // general
      return { lightingW: 0.4, crowdW: 0.3, reportW: 0.5 };
  }
}

/**
 * Calculate safety score for an edge
 */
function calculateSafetyScore(edge, userType = 'general') {
  const timeMod = getTimeModifier();
  const weights = getUserTypeWeights(userType);

  const adjustedLighting = edge.lighting * timeMod.lightingMod;
  const adjustedCrowd = edge.crowdDensity * timeMod.crowdMod;
  const reportPenalty = Math.min(edge.reportCount / 10, 1);

  const score = (adjustedLighting * weights.lightingW) 
              + (adjustedCrowd * weights.crowdW) 
              - (reportPenalty * weights.reportW);

  // Clamp to minimum 0.01
  return Math.max(score, 0.01);
}

/**
 * Build the adjacency list graph
 * Returns { adjacency, nodes }
 * 
 * adjacency[nodeId] = [{ to, distance, safetyScore, safetyCost, label, lighting, crowdDensity, reportCount }]
 */
function buildGraph(userType = 'general') {
  const adjacency = {};

  // Initialize all nodes
  Object.keys(nodes).forEach(nodeId => {
    adjacency[nodeId] = [];
  });

  // Add edges (bidirectional)
  edges.forEach(edge => {
    const safetyScore = calculateSafetyScore(edge, userType);
    const safetyCost = 1 / safetyScore;

    const edgeData = {
      distance: edge.distance,
      safetyScore,
      safetyCost,
      label: edge.label,
      lighting: edge.lighting,
      crowdDensity: edge.crowdDensity,
      reportCount: edge.reportCount
    };

    // Bidirectional
    adjacency[edge.from].push({ to: edge.to, ...edgeData });
    adjacency[edge.to].push({ to: edge.from, ...edgeData });
  });

  return { adjacency, nodes };
}

/**
 * Find the nearest graph node to a given lat/lng coordinate
 */
function findNearestNode(lat, lng) {
  let minDist = Infinity;
  let nearest = null;

  Object.entries(nodes).forEach(([id, node]) => {
    const dist = Math.sqrt(
      Math.pow(lat - node.lat, 2) + Math.pow(lng - node.lng, 2)
    );
    if (dist < minDist) {
      minDist = dist;
      nearest = id;
    }
  });

  return nearest;
}

module.exports = { buildGraph, findNearestNode, calculateSafetyScore, getTimeModifier, nodes };
