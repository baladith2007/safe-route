import { IncidentReport, RouteOption, RouteScoreBreakdown, SafeZone, ScoringWeights, TimeOfDay } from '../types';

export const DEFAULT_SCORING_WEIGHTS: ScoringWeights = {
  w1_streetlight: 0.35,
  w2_incidentDecay: 0.30,
  w3_safeZoneDistance: 0.20,
  w4_timeRisk: 0.15,
  decayHalfLifeHours: 48 // 48 hours half life
};

// Distance calculation between two geo points (in km)
export function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Distance from a point to a line segment
export function distancePointToSegmentKm(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
  if (l2 === 0) return haversineDistanceKm(px, py, x1, y1);
  let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
  t = Math.max(0, Math.min(1, t));
  const projX = x1 + t * (x2 - x1);
  const projY = y1 + t * (y2 - y1);
  return haversineDistanceKm(px, py, projX, projY);
}

// Calculate minimum distance from a point to a whole polyline
export function minDistanceToRouteKm(pointLat: number, pointLng: number, routeCoords: [number, number][]): number {
  let minD = Infinity;
  for (let i = 0; i < routeCoords.length - 1; i++) {
    const d = distancePointToSegmentKm(
      pointLat,
      pointLng,
      routeCoords[i][0],
      routeCoords[i][1],
      routeCoords[i + 1][0],
      routeCoords[i + 1][1]
    );
    if (d < minD) minD = d;
  }
  return minD;
}

/**
 * Calculates time-decayed penalty for incidents near the route
 * Exponential decay formula: Decay = e^(- (ln(2) * t) / HalfLife)
 */
export function calculateIncidentDecayScore(
  routeCoords: [number, number][],
  incidents: IncidentReport[],
  halfLifeHours: number = 48
): { incidentScore: number; incidentCount: number; activeIncidents: IncidentReport[] } {
  let totalDecayedImpact = 0;
  const activeIncidents: IncidentReport[] = [];

  for (const inc of incidents) {
    const distKm = minDistanceToRouteKm(inc.lat, inc.lng, routeCoords);
    // Consider incidents within 250 meters of route
    if (distKm <= 0.25) {
      activeIncidents.push(inc);
      // Half-life exponential decay factor (1.0 for new, decaying over time)
      const lambda = Math.LN2 / halfLifeHours;
      const timeDecayFactor = Math.exp(-lambda * Math.max(0, inc.hoursAgo));
      
      // Proximity factor (closer to line = stronger impact)
      const proximityFactor = Math.max(0, 1 - distKm / 0.25);
      
      // Severity weight (1 to 5)
      const severityMultiplier = inc.severity / 3.0;

      const impact = timeDecayFactor * proximityFactor * severityMultiplier * 20;
      totalDecayedImpact += impact;
    }
  }

  // Baseline score is 100, deducted by accumulated incident penalties
  const incidentScore = Math.max(10, Math.min(100, 100 - totalDecayedImpact));
  return {
    incidentScore,
    incidentCount: activeIncidents.length,
    activeIncidents
  };
}

/**
 * Calculates proximity score to verified safe zones (Police, 24/7 stores, Kiosks)
 */
export function calculateSafeZoneProximityScore(
  routeCoords: [number, number][],
  safeZones: SafeZone[]
): { safeZoneScore: number; safeZonesAlongPath: number } {
  if (safeZones.length === 0) return { safeZoneScore: 60, safeZonesAlongPath: 0 };

  let safeZonesCount = 0;
  let maxGapKm = 0;

  // Sample points along route to check maximum distance to a safe zone
  for (let i = 0; i < routeCoords.length; i++) {
    const [rLat, rLng] = routeCoords[i];
    let nearestDist = Infinity;

    for (const sz of safeZones) {
      const d = haversineDistanceKm(rLat, rLng, sz.lat, sz.lng);
      if (d < nearestDist) nearestDist = d;
      if (i === 0 && d <= 0.35) safeZonesCount++;
    }

    if (nearestDist > maxGapKm) maxGapKm = nearestDist;
  }

  // Count distinct safe zones within 300m of the entire route
  const nearbyZones = safeZones.filter(sz => minDistanceToRouteKm(sz.lat, sz.lng, routeCoords) <= 0.35);
  safeZonesCount = nearbyZones.length;

  // Score: if max gap is under 200m -> 100; if 500m -> 75; if 1km -> 40
  let safeZoneScore = 100 - Math.min(60, maxGapKm * 60) + Math.min(15, safeZonesCount * 5);
  safeZoneScore = Math.max(20, Math.min(100, safeZoneScore));

  return { safeZoneScore, safeZonesAlongPath: safeZonesCount };
}

/**
 * Main Safety Scoring Algorithm
 * score = w1*(streetlight_density) + w2*(incident_recency_decay) + w3*(distance_to_nearest_safe_zone) + w4*(time_of_day_risk_factor)
 */
export function computeRouteSafetyScore(
  routeCoords: [number, number][],
  baseLightingPct: number,
  timeOfDay: TimeOfDay,
  incidents: IncidentReport[],
  safeZones: SafeZone[],
  weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS
): {
  score: number;
  breakdown: RouteScoreBreakdown;
  incidentCount: number;
  safeZonesAlongPath: number;
  lightingStatus: 'High Lit' | 'Med Lit' | 'Low Lit';
} {
  // 1. Streetlight Density Score
  let streetlightDensityScore = baseLightingPct;
  if (timeOfDay === 'day') {
    // In daytime, lighting density matters slightly less because of natural sunlight
    streetlightDensityScore = Math.min(100, baseLightingPct * 0.4 + 60);
  }

  // 2. Incident Recency Decay
  const { incidentScore, incidentCount } = calculateIncidentDecayScore(
    routeCoords,
    incidents,
    weights.decayHalfLifeHours
  );

  // 3. Distance to Safe Zone
  const { safeZoneScore, safeZonesAlongPath } = calculateSafeZoneProximityScore(routeCoords, safeZones);

  // 4. Time of Day Risk Factor
  let timeOfDayRiskScore = 90;
  if (timeOfDay === 'dusk') {
    timeOfDayRiskScore = 72;
  } else if (timeOfDay === 'night') {
    // In night, ambient risk rises; reliance on high lighting and active safe zones is greater
    timeOfDayRiskScore = baseLightingPct > 80 ? 68 : 42;
  }

  // Normalized sum with weights
  const totalWeight =
    weights.w1_streetlight +
    weights.w2_incidentDecay +
    weights.w3_safeZoneDistance +
    weights.w4_timeRisk;

  const rawWeightedScore =
    (weights.w1_streetlight * streetlightDensityScore +
      weights.w2_incidentDecay * incidentScore +
      weights.w3_safeZoneDistance * safeZoneScore +
      weights.w4_timeRisk * timeOfDayRiskScore) /
    totalWeight;

  // Convert 0-100 to 0.0 - 10.0 scale with 1 decimal precision
  const compositeScore = Math.round((rawWeightedScore / 10) * 10) / 10;

  const lightingStatus: 'High Lit' | 'Med Lit' | 'Low Lit' =
    baseLightingPct >= 80 ? 'High Lit' : baseLightingPct >= 50 ? 'Med Lit' : 'Low Lit';

  return {
    score: Math.min(9.9, Math.max(1.0, compositeScore)),
    breakdown: {
      streetlightDensityScore: Math.round(streetlightDensityScore),
      incidentRecencyDecayPenalty: Math.round(100 - incidentScore),
      distanceToSafeZoneScore: Math.round(safeZoneScore),
      timeOfDayRiskFactor: Math.round(timeOfDayRiskScore),
      compositeScore
    },
    incidentCount,
    safeZonesAlongPath,
    lightingStatus
  };
}

/**
 * Generate 3 distinct routes (Safest, Balanced, Fastest) based on origin and destination
 */
export function generateRouteOptions(
  origin: [number, number],
  dest: [number, number],
  timeOfDay: TimeOfDay,
  incidents: IncidentReport[],
  safeZones: SafeZone[],
  weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS
): RouteOption[] {
  const [lat1, lon1] = origin;
  const [lat2, lon2] = dest;

  const midLat = (lat1 + lat2) / 2;
  const midLon = (lon1 + lon2) / 2;
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;

  // Route 1: "Safest Path" -> Follows major well-lit avenues with police kiosks & commercial safe hubs
  const safeCoords: [number, number][] = [
    [lat1, lon1],
    [lat1 + dLat * 0.25, lon1 + dLon * 0.1],
    [lat1 + dLat * 0.5 + 0.0018, lon1 + dLon * 0.45 - 0.0012],
    [lat1 + dLat * 0.75 + 0.0009, lon1 + dLon * 0.8 + 0.0005],
    [lat2, lon2]
  ];

  // Route 2: "Balanced Route" -> Moderate lighting, standard residential street
  const balancedCoords: [number, number][] = [
    [lat1, lon1],
    [lat1 + dLat * 0.35 - 0.0008, lon1 + dLon * 0.3 + 0.001],
    [midLat, midLon],
    [lat1 + dLat * 0.7 - 0.0005, lon1 + dLon * 0.7 - 0.001],
    [lat2, lon2]
  ];

  // Route 3: "Fastest / Direct" -> Cuts through narrow alleyway / unlit underpass
  const fastCoords: [number, number][] = [
    [lat1, lon1],
    [lat1 + dLat * 0.5, lon1 + dLon * 0.5],
    [lat2, lon2]
  ];

  // Calculate scores
  const safeEval = computeRouteSafetyScore(safeCoords, 94, timeOfDay, incidents, safeZones, weights);
  const balancedEval = computeRouteSafetyScore(balancedCoords, 68, timeOfDay, incidents, safeZones, weights);
  const fastEval = computeRouteSafetyScore(fastCoords, 32, timeOfDay, incidents, safeZones, weights);

  const directDistKm = haversineDistanceKm(lat1, lon1, lat2, lon2);

  return [
    {
      id: 'route-safest',
      name: 'Safest Path',
      type: 'safest',
      tag: 'RECOMMENDED',
      score: safeEval.score,
      durationMin: Math.max(12, Math.round(directDistKm * 18 + 4)),
      distanceKm: Math.round((directDistKm * 1.28) * 10) / 10,
      distanceMi: Math.round((directDistKm * 1.28 * 0.621371) * 10) / 10,
      lightingStatus: safeEval.lightingStatus,
      lightingPercentage: 94,
      incidentCount: safeEval.incidentCount,
      safeZonesAlongPath: Math.max(2, safeEval.safeZonesAlongPath),
      coordinates: safeCoords,
      color: '#451ebb', // Primary Indigo
      description: 'Continuous high-density street illumination, passes 2 verified 24/7 safe zones & police kiosk corridor.',
      keyFeatures: [
        '94% High Streetlight Density',
        '2 Verified Safe Zone Corridors',
        'CCTV & Active Commercial Surveillance',
        'Avoids Unlit Underpasses & Alleys'
      ],
      breakdown: safeEval.breakdown,
      turnByTurnSteps: [
        { instruction: 'Start heading East along Main Illuminated Avenue', distance: '350 m', safeNote: 'Well-lit sidewalk with LED lampposts', lat: safeCoords[0][0], lng: safeCoords[0][1] },
        { instruction: 'Turn left at Police Station 19th Precinct checkpoint', distance: '400 m', safeNote: '24/7 Public Safety Kiosk & Camera Hub', lat: safeCoords[2][0], lng: safeCoords[2][1] },
        { instruction: 'Continue along Commercial Boulevard past Walgreens 24/7', distance: '500 m', safeNote: 'Open stores and constant pedestrian foot traffic', lat: safeCoords[3][0], lng: safeCoords[3][1] },
        { instruction: 'Arrive safely at destination entrance', distance: '100 m', safeNote: 'Illuminated transit portal', lat: safeCoords[4][0], lng: safeCoords[4][1] }
      ]
    },
    {
      id: 'route-balanced',
      name: 'Balanced Route',
      type: 'balanced',
      score: balancedEval.score,
      durationMin: Math.max(9, Math.round(directDistKm * 14)),
      distanceKm: Math.round((directDistKm * 1.08) * 10) / 10,
      distanceMi: Math.round((directDistKm * 1.08 * 0.621371) * 10) / 10,
      lightingStatus: balancedEval.lightingStatus,
      lightingPercentage: 68,
      incidentCount: balancedEval.incidentCount,
      safeZonesAlongPath: Math.max(1, balancedEval.safeZonesAlongPath),
      coordinates: balancedCoords,
      color: '#5a5b84', // Secondary Slate
      description: 'Moderate lighting with standard residential streets. Shorter walking time with acceptable safety metrics.',
      keyFeatures: [
        '68% Moderate Lighting Coverage',
        '1 Safe Zone (Pharmacy within 150m)',
        'Low traffic residential walkway'
      ],
      breakdown: balancedEval.breakdown,
      turnByTurnSteps: [
        { instruction: 'Walk North-East on Residential Tree-Lined Lane', distance: '450 m', safeNote: 'Standard sodium vapor streetlights', lat: balancedCoords[0][0], lng: balancedCoords[0][1] },
        { instruction: 'Cross intersection towards Center Park path', distance: '300 m', safeNote: 'Passing close to community center', lat: balancedCoords[2][0], lng: balancedCoords[2][1] },
        { instruction: 'Arrive at destination', distance: '200 m', safeNote: '', lat: balancedCoords[4][0], lng: balancedCoords[4][1] }
      ]
    },
    {
      id: 'route-fastest',
      name: 'Direct / Fastest',
      type: 'fastest',
      score: fastEval.score,
      durationMin: Math.max(7, Math.round(directDistKm * 11)),
      distanceKm: Math.round((directDistKm * 0.95) * 10) / 10,
      distanceMi: Math.round((directDistKm * 0.95 * 0.621371) * 10) / 10,
      lightingStatus: fastEval.lightingStatus,
      lightingPercentage: 32,
      incidentCount: Math.max(1, fastEval.incidentCount + 1),
      safeZonesAlongPath: 0,
      coordinates: fastCoords,
      color: '#ba1a1a', // Warning Red
      description: 'Shortest direct distance, but passes through an unlit back-alley corridor with 2 recent reports of poor visibility.',
      keyFeatures: [
        '⚠️ 32% Low Streetlight Coverage',
        '⚠️ 0 Safe Zones within 400m',
        '⚠️ Passes near reported harassment/dark alley'
      ],
      breakdown: fastEval.breakdown,
      turnByTurnSteps: [
        { instruction: 'Cut through Narrow Railroad Underpass', distance: '300 m', safeNote: '⚠️ Dark section, broken lamp reported', lat: fastCoords[0][0], lng: fastCoords[0][1] },
        { instruction: 'Walk down rear service alley', distance: '400 m', safeNote: '⚠️ Low foot traffic after 8 PM', lat: fastCoords[1][0], lng: fastCoords[1][1] },
        { instruction: 'Arrive at destination', distance: '150 m', safeNote: '', lat: fastCoords[2][0], lng: fastCoords[2][1] }
      ]
    }
  ];
}
