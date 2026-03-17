/**
 * Modified Dijkstra's Algorithm for SafeRoute
 * 
 * Supports three routing modes:
 *   - 'safest':   Minimizes safety cost (1/safety_score) — safest path
 *   - 'fastest':  Minimizes distance — shortest/fastest path
 *   - 'balanced': Weighted combination of safety cost and distance
 * 
 * Returns the path (array of node IDs), total distance, avg safety score,
 * and the route coordinates for map display.
 */

const { nodes } = require('./mockData');

/**
 * Priority Queue using a simple binary heap
 */
class PriorityQueue {
  constructor() {
    this.heap = [];
  }

  push(item) {
    this.heap.push(item);
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    const top = this.heap[0];
    const bottom = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = bottom;
      this._sinkDown(0);
    }
    return top;
  }

  get size() {
    return this.heap.length;
  }

  _bubbleUp(idx) {
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (this.heap[parent].priority <= this.heap[idx].priority) break;
      [this.heap[parent], this.heap[idx]] = [this.heap[idx], this.heap[parent]];
      idx = parent;
    }
  }

  _sinkDown(idx) {
    const length = this.heap.length;
    while (true) {
      let smallest = idx;
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;
      if (left < length && this.heap[left].priority < this.heap[smallest].priority) smallest = left;
      if (right < length && this.heap[right].priority < this.heap[smallest].priority) smallest = right;
      if (smallest === idx) break;
      [this.heap[smallest], this.heap[idx]] = [this.heap[idx], this.heap[smallest]];
      idx = smallest;
    }
  }
}

/**
 * Get the edge cost based on routing mode
 */
function getEdgeCost(edge, mode) {
  switch (mode) {
    case 'safest':
      // Pure safety cost: lower safety score = higher cost
      return edge.safetyCost;
    case 'fastest':
      // Pure distance
      return edge.distance;
    case 'balanced':
      // Weighted combination: 60% safety, 40% distance (normalized)
      // Normalize distance to similar scale as safety cost
      const normalizedDistance = edge.distance / 500; // ~500m max segment
      return (edge.safetyCost * 0.6) + (normalizedDistance * 0.4);
    default:
      return edge.safetyCost;
  }
}

/**
 * Run Dijkstra's algorithm on the graph
 * 
 * @param {Object} adjacency - The adjacency list from buildGraph()
 * @param {string} startNode - Starting node ID
 * @param {string} endNode - Destination node ID
 * @param {string} mode - 'safest', 'fastest', or 'balanced'
 * @returns {Object} { path, coordinates, totalDistance, avgSafetyScore, edgeDetails }
 */
function dijkstra(adjacency, startNode, endNode, mode = 'safest') {
  const dist = {};
  const prev = {};
  const prevEdge = {};
  const visited = new Set();
  const pq = new PriorityQueue();

  // Initialize distances to Infinity
  Object.keys(adjacency).forEach(node => {
    dist[node] = Infinity;
    prev[node] = null;
    prevEdge[node] = null;
  });

  dist[startNode] = 0;
  pq.push({ node: startNode, priority: 0 });

  while (pq.size > 0) {
    const { node: current } = pq.pop();

    if (visited.has(current)) continue;
    visited.add(current);

    // Early exit if we reached the destination
    if (current === endNode) break;

    // Explore neighbors
    for (const edge of adjacency[current]) {
      if (visited.has(edge.to)) continue;

      const cost = getEdgeCost(edge, mode);
      const newDist = dist[current] + cost;

      if (newDist < dist[edge.to]) {
        dist[edge.to] = newDist;
        prev[edge.to] = current;
        prevEdge[edge.to] = edge;
        pq.push({ node: edge.to, priority: newDist });
      }
    }
  }

  // Reconstruct path
  if (dist[endNode] === Infinity) {
    return null; // No path found
  }

  const path = [];
  const edgeDetails = [];
  let current = endNode;

  while (current !== null) {
    path.unshift(current);
    if (prevEdge[current]) {
      edgeDetails.unshift(prevEdge[current]);
    }
    current = prev[current];
  }

  // Calculate totals
  let totalDistance = 0;
  let totalSafetyScore = 0;

  edgeDetails.forEach(edge => {
    totalDistance += edge.distance;
    totalSafetyScore += edge.safetyScore;
  });

  const avgSafetyScore = edgeDetails.length > 0 
    ? totalSafetyScore / edgeDetails.length 
    : 0;

  // Build coordinates array for map polyline
  const coordinates = path.map(nodeId => ({
    lat: nodes[nodeId].lat,
    lng: nodes[nodeId].lng,
    name: nodes[nodeId].name
  }));

  return {
    path,
    coordinates,
    totalDistance,
    avgSafetyScore: Math.round(avgSafetyScore * 100) / 100,
    edgeDetails: edgeDetails.map(e => ({
      distance: e.distance,
      safetyScore: Math.round(e.safetyScore * 100) / 100,
      label: e.label,
      lighting: e.lighting,
      crowdDensity: e.crowdDensity,
      reportCount: e.reportCount
    })),
    totalCost: Math.round(dist[endNode] * 100) / 100
  };
}

/**
 * Compute all three routes (safest, fastest, balanced)
 */
function computeAllRoutes(adjacency, startNode, endNode) {
  const safest = dijkstra(adjacency, startNode, endNode, 'safest');
  const fastest = dijkstra(adjacency, startNode, endNode, 'fastest');
  const balanced = dijkstra(adjacency, startNode, endNode, 'balanced');

  return {
    safest: safest ? { ...safest, type: 'safest', color: '#00ff88' } : null,
    fastest: fastest ? { ...fastest, type: 'fastest', color: '#3b82f6' } : null,
    balanced: balanced ? { ...balanced, type: 'balanced', color: '#fbbf24' } : null
  };
}

module.exports = { dijkstra, computeAllRoutes };
