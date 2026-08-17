import { CityLocation, EmergencyContact, IncidentReport, SafeZone, UserProfile } from '../types';

export const CITY_PRESETS: CityLocation[] = [
  {
    id: 'chicago',
    name: 'Chicago (Lincoln Park & Downtown)',
    center: [41.9214, -87.6513],
    zoom: 14,
    description: 'Lincoln Park Campus to Clark & Fullerton Hub',
    originPreset: {
      name: 'DePaul Student Center (Lincoln Park)',
      coords: [41.9248, -87.6534]
    },
    destinationPreset: {
      name: 'Fullerton Red Line Subway Station',
      coords: [41.9251, -87.6412]
    }
  },
  {
    id: 'nyc',
    name: 'New York City (NYU & Washington Sq)',
    center: [40.7295, -73.9965],
    zoom: 15,
    description: 'Bobst Library to Astor Place Station',
    originPreset: {
      name: 'NYU Bobst Library (Washington Sq S)',
      coords: [40.7294, -73.9972]
    },
    destinationPreset: {
      name: 'Astor Place 6-Train Subway',
      coords: [40.7302, -73.9911]
    }
  },
  {
    id: 'bangalore',
    name: 'Bangalore (Indiranagar 100ft Rd)',
    center: [12.9716, 77.6412],
    zoom: 15,
    description: 'Metro Station to 12th Main Road',
    originPreset: {
      name: 'Indiranagar Metro Station',
      coords: [12.9784, 77.6408]
    },
    destinationPreset: {
      name: '12th Main Commercial Hub',
      coords: [12.9691, 77.6499]
    }
  },
  {
    id: 'campus',
    name: 'University Main Campus (North to South)',
    center: [42.3601, -71.0942],
    zoom: 15,
    description: 'Engineering Quad to East Residential Hall',
    originPreset: {
      name: 'Engineering Research Complex (North)',
      coords: [42.3625, -71.0965]
    },
    destinationPreset: {
      name: 'Undergraduate Dormitory Row (East)',
      coords: [42.3582, -71.0910]
    }
  }
];

export const DEFAULT_SAFE_ZONES: SafeZone[] = [
  {
    id: 'sz-1',
    name: 'Chicago Police 19th Precinct',
    type: 'police',
    lat: 41.9288,
    lng: -87.6492,
    address: '850 W Addison St, Chicago, IL',
    phone: '312-744-8320',
    open24x7: true,
    verifiedBy: 'City Police Dept'
  },
  {
    id: 'sz-2',
    name: 'Walgreens 24/7 Pharmacy & Well-Lit Hub',
    type: 'store_247',
    lat: 41.9250,
    lng: -87.6490,
    address: '2440 N Lincoln Ave, Chicago, IL',
    phone: '773-477-8670',
    open24x7: true,
    verifiedBy: 'SafeRoute Verified Hub'
  },
  {
    id: 'sz-3',
    name: 'Advocate Illinois Masonic Medical Center',
    type: 'hospital',
    lat: 41.9360,
    lng: -87.6530,
    address: '836 W Wellington Ave, Chicago, IL',
    phone: '773-975-1600',
    open24x7: true,
    verifiedBy: 'Department of Public Health'
  },
  {
    id: 'sz-4',
    name: 'Campus Public Safety Kiosk #4',
    type: 'campus_security',
    lat: 41.9242,
    lng: -87.6520,
    address: 'Corner of Kenmore & Fullerton Ave',
    phone: '773-325-7777',
    open24x7: true,
    verifiedBy: 'University Security'
  },
  {
    id: 'sz-5',
    name: 'CVS 24-Hour Well-Lit Corridor & SOS Bell',
    type: 'store_247',
    lat: 41.9249,
    lng: -87.6445,
    address: '948 W Armitage Ave',
    phone: '773-327-0200',
    open24x7: true,
    verifiedBy: 'Safe Commercial Corridor'
  },
  // NYC Safe Zones
  {
    id: 'sz-nyc-1',
    name: 'NYPD 6th Precinct Station',
    type: 'police',
    lat: 40.7335,
    lng: -74.0028,
    address: '233 W 10th St, New York, NY',
    phone: '212-741-4811',
    open24x7: true,
    verifiedBy: 'NYPD'
  },
  {
    id: 'sz-nyc-2',
    name: 'NYU Campus Safety Command Post',
    type: 'campus_security',
    lat: 40.7298,
    lng: -73.9970,
    address: '7 Washington Place, New York, NY',
    phone: '212-998-2222',
    open24x7: true,
    verifiedBy: 'NYU Safety Command'
  },
  {
    id: 'sz-nyc-3',
    name: 'Duane Reade 24/7 Illuminated Store',
    type: 'store_247',
    lat: 40.7315,
    lng: -73.9930,
    address: 'Broadway & 8th St, New York, NY',
    phone: '212-475-8399',
    open24x7: true,
    verifiedBy: 'NYC Safe Havens'
  }
];

export const INITIAL_INCIDENT_REPORTS: IncidentReport[] = [
  {
    id: 'inc-1',
    category: 'lighting',
    title: '3 Consecutive Broken Streetlights on Alleyway',
    description: 'Pitch black pedestrian shortcut between Sheffield and Kenmore. Low visibility after 8 PM.',
    lat: 41.9238,
    lng: -87.6465,
    timestamp: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    hoursAgo: 3,
    severity: 3,
    status: 'verified',
    upvotes: 24,
    address: 'Near N Sheffield Ave & W Belden Ave',
    timeOfDay: 'night'
  },
  {
    id: 'inc-2',
    category: 'harassment',
    title: 'Verbal Intimidation & Catcalling near Underpass',
    description: 'Group loitering near the railway bridge making aggressive comments towards solo walkers.',
    lat: 41.9215,
    lng: -87.6435,
    timestamp: new Date(Date.now() - 9 * 3600 * 1000).toISOString(),
    hoursAgo: 9,
    severity: 4,
    status: 'verified',
    upvotes: 41,
    address: 'N Halsted St Underpass Corridor',
    timeOfDay: 'night'
  },
  {
    id: 'inc-3',
    category: 'suspicious',
    title: 'Individual Following Walkers into Unlit Parking Lot',
    description: 'Person in dark hoodie following pedestrians from bus stop towards dark lot.',
    lat: 41.9262,
    lng: -87.6440,
    timestamp: new Date(Date.now() - 28 * 3600 * 1000).toISOString(),
    hoursAgo: 28,
    severity: 4,
    status: 'under_review',
    upvotes: 18,
    address: 'Webster Ave & Clark St',
    timeOfDay: 'dusk'
  },
  {
    id: 'inc-4',
    category: 'isolation',
    title: 'Overgrown Trees Obscuring Emergency Blue Light Kiosk',
    description: 'Emergency assistance phone is not visible from main footpath due to unpruned foliage.',
    lat: 41.9220,
    lng: -87.6510,
    timestamp: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    hoursAgo: 72,
    severity: 2,
    status: 'verified',
    upvotes: 8,
    address: 'South Quad Perimeter Path',
    timeOfDay: 'day'
  },
  {
    id: 'inc-5',
    category: 'harassment',
    title: 'Aggressive Following near Subway Exit 2',
    description: 'Male following two college students toward apartment lobby.',
    lat: 40.7285,
    lng: -73.9940,
    timestamp: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    hoursAgo: 6,
    severity: 4,
    status: 'verified',
    upvotes: 33,
    address: 'Mercer St & W 3rd St, NYC',
    timeOfDay: 'night'
  }
];

export const DEFAULT_CONTACTS: EmergencyContact[] = [
  {
    id: 'c-1',
    name: 'Maya Patel (Sister)',
    relation: 'Sister',
    phone: '+1 (312) 555-0192',
    status: 'delivered',
    avatarInitials: 'MP'
  },
  {
    id: 'c-2',
    name: 'Elena Rostova (Roommate)',
    relation: 'Roommate',
    phone: '+1 (312) 555-0144',
    status: 'viewing',
    avatarInitials: 'ER'
  },
  {
    id: 'c-3',
    name: 'Campus Police 24/7 Dispatch',
    relation: 'Campus Emergency Service',
    phone: '911 / (773) 325-7777',
    status: 'calling',
    avatarInitials: 'CP'
  }
];

export const DEMO_USER_PERSONAS: UserProfile[] = [
  {
    id: 'user-sarah',
    name: 'Sarah Jenkins',
    email: 'sarah.j@depaul.edu',
    role: 'walker',
    phone: '+1 (312) 555-0188',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    emergencyContactsCount: 3,
    campusAffiliation: 'DePaul University • Computer Science Junior'
  },
  {
    id: 'user-maya',
    name: 'Maya Patel',
    email: 'maya.patel@gmail.com',
    role: 'guardian',
    phone: '+1 (312) 555-0192',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    emergencyContactsCount: 1,
    campusAffiliation: 'Family Guardian / Primary SOS Contact'
  },
  {
    id: 'user-miller',
    name: 'Sgt. Marcus Miller',
    email: 'm.miller@campus-safety.gov',
    role: 'authority',
    phone: '+1 (312) 555-0911',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    campusAffiliation: 'Municipal Safety & Campus Patrol Command',
    badgeNumber: 'UNIT-402'
  }
];

