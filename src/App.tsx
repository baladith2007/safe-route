import React, { useState, useMemo } from 'react';
import { CITY_PRESETS, DEFAULT_CONTACTS, DEFAULT_SAFE_ZONES, DEMO_USER_PERSONAS, INITIAL_INCIDENT_REPORTS } from './data/mockData';
import { CityLocation, IncidentReport, RouteOption, SafeZone, ScoringWeights, TimeOfDay, UserProfile, UserRole } from './types';
import { DEFAULT_SCORING_WEIGHTS, generateRouteOptions } from './utils/safetyScoring';
import { MapView } from './components/MapView';
import { TopHeader } from './components/TopHeader';
import { RouteComparisonSheet } from './components/RouteComparisonSheet';
import { ActiveNavigationHUD } from './components/ActiveNavigationHUD';
import { SOSActiveModal } from './components/SOSActiveModal';
import { ReportIncidentModal } from './components/ReportIncidentModal';
import { AdminHeatmapDashboard } from './components/AdminHeatmapDashboard';
import { HackathonPitchDeckModal } from './components/HackathonPitchDeckModal';
import { SafetyScoreInspectorModal } from './components/SafetyScoreInspectorModal';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';

export default function App() {
  // 1. City & Coordinates State
  const [currentCity, setCurrentCity] = useState<CityLocation>(CITY_PRESETS[0]);
  const [originName, setOriginName] = useState(CITY_PRESETS[0].originPreset.name);
  const [originCoords, setOriginCoords] = useState<[number, number]>(CITY_PRESETS[0].originPreset.coords);
  const [destinationName, setDestinationName] = useState(CITY_PRESETS[0].destinationPreset.name);
  const [destinationCoords, setDestinationCoords] = useState<[number, number]>(CITY_PRESETS[0].destinationPreset.coords);

  // 2. Safety Scoring & Environmental Factors
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('night');
  const [scoringWeights, setScoringWeights] = useState<ScoringWeights>(DEFAULT_SCORING_WEIGHTS);
  const [incidents, setIncidents] = useState<IncidentReport[]>(INITIAL_INCIDENT_REPORTS);
  const [safeZones, setSafeZones] = useState<SafeZone[]>(DEFAULT_SAFE_ZONES);

  // 3. User Authentication State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(DEMO_USER_PERSONAS[0]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authRole, setAuthRole] = useState<UserRole>('walker');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  // 4. Navigation & App Modes (landing | routes | admin | pitch)
  const [activeTab, setActiveTab] = useState<'landing' | 'routes' | 'admin' | 'pitch'>('landing');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('route-safest');
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [userLiveCoords, setUserLiveCoords] = useState<[number, number]>(originCoords);

  // 5. Emergency SOS & Modals
  const [isSOSActive, setIsSOSActive] = useState<boolean>(false);
  const [isReportingModalOpen, setIsReportingModalOpen] = useState<boolean>(false);
  const [isWeightsModalOpen, setIsWeightsModalOpen] = useState<boolean>(false);
  const [isPitchDeckOpen, setIsPitchDeckOpen] = useState<boolean>(false);
  const [inspectingRoute, setInspectingRoute] = useState<RouteOption | null>(null);
  const [broadcastBanner, setBroadcastBanner] = useState<string | null>(null);

  // 6. Map Layer Toggles
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);
  const [showSafeZones, setShowSafeZones] = useState<boolean>(true);
  const [showStreetlights, setShowStreetlights] = useState<boolean>(false);
  const [showIncidents, setShowIncidents] = useState<boolean>(true);

  // 7. Incident Location Picker coords
  const [reportingCoords, setReportingCoords] = useState<[number, number]>(originCoords);


  // Dynamically compute safety-scored routes
  const routes = useMemo(() => {
    return generateRouteOptions(
      originCoords,
      destinationCoords,
      timeOfDay,
      incidents,
      safeZones,
      scoringWeights
    );
  }, [originCoords, destinationCoords, timeOfDay, incidents, safeZones, scoringWeights]);

  const selectedRoute = useMemo(() => {
    return routes.find((r) => r.id === selectedRouteId) || routes[0];
  }, [routes, selectedRouteId]);

  // Handle City Change
  const handleSelectCity = (city: CityLocation) => {
    setCurrentCity(city);
    setOriginName(city.originPreset.name);
    setOriginCoords(city.originPreset.coords);
    setDestinationName(city.destinationPreset.name);
    setDestinationCoords(city.destinationPreset.coords);
    setUserLiveCoords(city.originPreset.coords);
    setReportingCoords(city.originPreset.coords);
    setIsNavigating(false);
  };

  // Handle Submitting an Anonymous Incident Report
  const handleAddIncident = (newIncData: Omit<IncidentReport, 'id' | 'hoursAgo' | 'upvotes' | 'status'>) => {
    const newInc: IncidentReport = {
      ...newIncData,
      id: `inc-${Date.now()}`,
      hoursAgo: 0.1,
      status: 'verified',
      upvotes: 1
    };

    setIncidents((prev) => [newInc, ...prev]);

    // Show temporary confirmation
    setBroadcastBanner(`📢 Verified community report added at ${newIncData.address.split(',')[0]}. Safety scores updated in real time!`);
    setTimeout(() => {
      setBroadcastBanner(null);
    }, 6000);
  };

  // Handle Incident Upvoting
  const handleUpvoteIncident = (id: string) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, upvotes: inc.upvotes + 1 } : inc))
    );
  };

  // Handle Dispatch from Admin
  const handleDispatchPatrol = (incidentId: string) => {
    const targetInc = incidents.find((i) => i.id === incidentId);
    setBroadcastBanner(`🚔 Patrol Unit #12 dispatched to ${targetInc ? targetInc.address.split(',')[0] : 'reported sector'}.`);
    setTimeout(() => setBroadcastBanner(null), 5000);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#f7f9fb] text-[#191c1e] overflow-hidden font-sans select-none">
      {/* Top Header */}
      <TopHeader
        currentCity={currentCity}
        cities={CITY_PRESETS}
        onSelectCity={handleSelectCity}
        timeOfDay={timeOfDay}
        onChangeTimeOfDay={setTimeOfDay}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'pitch') {
            setIsPitchDeckOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        onOpenReportModal={() => {
          setReportingCoords(userLiveCoords);
          setIsReportingModalOpen(true);
        }}
        onTriggerSOS={() => setIsSOSActive(true)}
        isSOSActive={isSOSActive}
        onOpenWeightsModal={() => setIsWeightsModalOpen(true)}
        currentUser={currentUser}
        onOpenAuth={() => {
          setAuthRole(currentUser?.role || 'walker');
          setAuthMode('signin');
          setIsAuthModalOpen(true);
        }}
        onLogout={() => setCurrentUser(null)}
      />

      {/* Broadcast Advisory Banner (if active) */}
      {broadcastBanner && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex items-center justify-between shadow-md z-40 border-b border-amber-600 animate-fadeIn">
          <div className="flex items-center gap-2 max-w-4xl mx-auto">
            <span className="material-symbols-outlined text-[18px]">campaign</span>
            <span>{broadcastBanner}</span>
          </div>
          <button
            onClick={() => setBroadcastBanner(null)}
            className="p-1 hover:bg-amber-600/30 rounded-lg text-slate-900"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      )}

      {/* View Branching: Landing Page vs Active Map/Admin Workspace */}
      {activeTab === 'landing' ? (
        <div className="flex-1 overflow-y-auto w-full">
          <LandingPage
            onLaunchApp={() => setActiveTab('routes')}
            onOpenAuth={(role, mode) => {
              if (role) setAuthRole(role);
              if (mode) setAuthMode(mode);
              setIsAuthModalOpen(true);
            }}
            onOpenPitchDeck={() => setIsPitchDeckOpen(true)}
            onOpenWeightsModal={() => setIsWeightsModalOpen(true)}
            currentUser={currentUser}
            onLogout={() => setCurrentUser(null)}
          />
        </div>
      ) : (
        /* Main Interactive Map & Workspace */
        <main className="flex-1 relative w-full h-full overflow-hidden">
          <MapView
            center={currentCity.center}
            zoom={currentCity.zoom}
            origin={originCoords}
            destination={destinationCoords}
            routes={routes}
            selectedRouteId={selectedRouteId}
            onSelectRoute={(id) => {
              setSelectedRouteId(id);
              const found = routes.find((r) => r.id === id);
              if (found && found.coordinates.length > 0) {
                setUserLiveCoords(found.coordinates[0]);
              }
            }}
            safeZones={safeZones}
            incidents={incidents}
            timeOfDay={timeOfDay}
            showHeatmap={showHeatmap || activeTab === 'admin'}
            showSafeZones={showSafeZones}
            showStreetlights={showStreetlights}
            showIncidents={showIncidents}
            userLiveCoords={userLiveCoords}
            isSOSActive={isSOSActive}
            isReportingLocation={isReportingModalOpen}
            reportingCoords={reportingCoords}
            onPickReportingLocation={(coords) => setReportingCoords(coords)}
            onUpvoteIncident={handleUpvoteIncident}
          />

          {/* View Mode 1: Route Comparison Sheet */}
          {activeTab === 'routes' && !isNavigating && (
            <RouteComparisonSheet
              routes={routes}
              selectedRouteId={selectedRouteId}
              onSelectRoute={setSelectedRouteId}
              originName={originName}
              destinationName={destinationName}
              timeOfDay={timeOfDay}
              onStartNavigation={() => setIsNavigating(true)}
              showHeatmap={showHeatmap}
              onToggleHeatmap={() => setShowHeatmap(!showHeatmap)}
              showSafeZones={showSafeZones}
              onToggleSafeZones={() => setShowSafeZones(!showSafeZones)}
              showStreetlights={showStreetlights}
              onToggleStreetlights={() => setShowStreetlights(!showStreetlights)}
              showIncidents={showIncidents}
              onToggleIncidents={() => setShowIncidents(!showIncidents)}
              onOpenBreakdown={(route) => setInspectingRoute(route)}
            />
          )}

          {/* View Mode 2: Active Navigation Turn-by-Turn HUD */}
          {activeTab === 'routes' && isNavigating && (
            <ActiveNavigationHUD
              route={selectedRoute}
              safeZones={safeZones}
              onExitNavigation={() => setIsNavigating(false)}
              onTriggerSOS={() => setIsSOSActive(true)}
              onSimulateStep={(coords) => setUserLiveCoords(coords)}
            />
          )}

          {/* View Mode 3: Admin Heatmap Dashboard */}
          {activeTab === 'admin' && (
            <AdminHeatmapDashboard
              incidents={incidents}
              safeZones={safeZones}
              onDispatchUnit={handleDispatchPatrol}
              onBroadcastAlert={(msg) => {
                setBroadcastBanner(`🚨 Campus Security Broadcast: ${msg}`);
              }}
              onClose={() => setActiveTab('routes')}
            />
          )}
        </main>
      )}

      {/* Authentication / Login / Register Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialRole={authRole}
        initialMode={authMode}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          if (user.role === 'authority') {
            setActiveTab('admin');
          } else {
            setActiveTab('routes');
          }
        }}
      />

      {/* Emergency Active SOS Overlay & Live Link Modal */}
      {isSOSActive && (
        <SOSActiveModal
          contacts={DEFAULT_CONTACTS}
          userCoords={userLiveCoords}
          onStopSOS={() => setIsSOSActive(false)}
        />
      )}

      {/* Anonymous Hazard Reporting Modal */}
      {isReportingModalOpen && (
        <ReportIncidentModal
          defaultCoords={reportingCoords}
          onClose={() => setIsReportingModalOpen(false)}
          onSubmitReport={handleAddIncident}
        />
      )}

      {/* Safety Score Breakdown & Algorithm Weights Inspector Modal */}
      {(isWeightsModalOpen || inspectingRoute) && (
        <SafetyScoreInspectorModal
          route={inspectingRoute || selectedRoute}
          weights={scoringWeights}
          onChangeWeights={setScoringWeights}
          timeOfDay={timeOfDay}
          onClose={() => {
            setIsWeightsModalOpen(false);
            setInspectingRoute(null);
          }}
        />
      )}

      {/* Hackathon Pitch Deck & Judge Presentation Modal */}
      {isPitchDeckOpen && (
        <HackathonPitchDeckModal
          onClose={() => setIsPitchDeckOpen(false)}
          onLaunchDemoRoute={() => {
            setActiveTab('routes');
            setIsNavigating(false);
          }}
        />
      )}
    </div>
  );

}
