export type TimeOfDay = 'day' | 'night' | 'dusk';

export type IncidentCategory = 
  | 'harassment'
  | 'lighting'
  | 'suspicious'
  | 'isolation'
  | 'infrastructure';

export interface IncidentReport {
  id: string;
  category: IncidentCategory;
  title: string;
  description: string;
  lat: number;
  lng: number;
  timestamp: string; // ISO string
  hoursAgo: number;
  severity: 1 | 2 | 3 | 4 | 5;
  status: 'verified' | 'under_review' | 'resolved';
  upvotes: number;
  address: string;
  timeOfDay: TimeOfDay;
}

export type SafeZoneType = 'police' | 'hospital' | 'store_247' | 'campus_security' | 'transit_hub';

export interface SafeZone {
  id: string;
  name: string;
  type: SafeZoneType;
  lat: number;
  lng: number;
  address: string;
  phone: string;
  open24x7: boolean;
  verifiedBy: string;
  distanceMeters?: number;
}

export interface RouteScoreBreakdown {
  streetlightDensityScore: number; // 0-100
  incidentRecencyDecayPenalty: number; // 0-100 (penalty deducted)
  distanceToSafeZoneScore: number; // 0-100
  timeOfDayRiskFactor: number; // 0-100
  compositeScore: number; // 0.0 - 10.0
}

export interface RouteOption {
  id: string;
  name: string;
  type: 'safest' | 'balanced' | 'fastest';
  tag?: string;
  score: number; // e.g. 9.4
  durationMin: number;
  distanceKm: number;
  distanceMi: number;
  lightingStatus: 'High Lit' | 'Med Lit' | 'Low Lit';
  lightingPercentage: number;
  incidentCount: number;
  safeZonesAlongPath: number;
  coordinates: [number, number][]; // [lat, lng] array
  color: string;
  description: string;
  keyFeatures: string[];
  breakdown: RouteScoreBreakdown;
  turnByTurnSteps: {
    instruction: string;
    distance: string;
    safeNote?: string;
    lat: number;
    lng: number;
  }[];
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  status: 'delivered' | 'calling' | 'viewing';
  avatarInitials: string;
}

export interface CityLocation {
  id: string;
  name: string;
  center: [number, number];
  zoom: number;
  description: string;
  originPreset: { name: string; coords: [number, number] };
  destinationPreset: { name: string; coords: [number, number] };
}

export interface ScoringWeights {
  w1_streetlight: number; // default 0.35
  w2_incidentDecay: number; // default 0.30
  w3_safeZoneDistance: number; // default 0.20
  w4_timeRisk: number; // default 0.15
  decayHalfLifeHours: number; // default 48h
}

export type UserRole = 'walker' | 'guardian' | 'authority';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  avatarUrl?: string;
  emergencyContactsCount?: number;
  campusAffiliation?: string;
  badgeNumber?: string;
}

