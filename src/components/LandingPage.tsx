import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types';
import { DEMO_USER_PERSONAS } from '../data/mockData';

interface LandingPageProps {
  onLaunchApp: () => void;
  onOpenAuth: (role?: UserRole, mode?: 'signin' | 'signup') => void;
  onOpenPitchDeck: () => void;
  onOpenWeightsModal: () => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchApp,
  onOpenAuth,
  onOpenPitchDeck,
  onOpenWeightsModal,
  currentUser,
  onLogout
}) => {
  // Interactive Simulator State inside Landing Hero
  const [simTimeOfDay, setSimTimeOfDay] = useState<'day' | 'night'>('night');
  const [simLighting, setSimLighting] = useState<number>(85);
  const [simRecentHazards, setSimRecentHazards] = useState<boolean>(false);
  const [activeScenario, setActiveScenario] = useState<number>(0);

  // Compute live simulated safety scores
  const fastestScore = simTimeOfDay === 'night' 
    ? (simRecentHazards ? 5.2 : 6.4) 
    : 8.1;
  const safestScore = Math.min(9.8, (simLighting / 10) * 0.9 + (simTimeOfDay === 'night' ? 1.0 : 1.2) - (simRecentHazards ? 0.4 : 0));

  const scenarios = [
    {
      title: 'Midnight Library Commute',
      role: 'Undergraduate Student',
      time: '11:45 PM • 1.2 miles',
      problem: 'Google Maps suggests an unlit park shortcut to save 3 minutes.',
      safeRouteFix: 'SafeRoute routes via the illuminated quad avenue with 3 active emergency blue-light kiosks.',
      safetyLift: '+38% Higher Safety Index',
      tag: 'Campus Safe Corridor'
    },
    {
      title: 'Late Shift Hospital Nurse',
      role: 'Healthcare Professional',
      time: '2:15 AM • 0.8 miles',
      problem: 'Traditional GPS guides user through an industrial alley with recent harassment reports.',
      safeRouteFix: 'SafeRoute steers along 24/7 convenience store fronts and active taxi stands with continuous illumination.',
      safetyLift: '9.4 / 10 Safe Haven Density',
      tag: 'Urban 24/7 Route'
    },
    {
      title: 'Transit Hub to Apartment',
      role: 'Late Commuter',
      time: '10:30 PM • 1.6 miles',
      problem: 'Subway exit alley has broken streetlamps reported 4 hours ago.',
      safeRouteFix: 'Decay-weighted risk routing penalizes the dark corridor and shares 1-tap live web SOS with roommate.',
      safetyLift: 'Zero-Install Live Tracking',
      tag: 'Live Web Telemetry'
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafbfc] text-[#191c1e] flex flex-col font-sans selection:bg-[#451ebb] selection:text-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#451ebb] to-[#5d3fd3] text-white flex items-center justify-center shadow-md shadow-indigo-950/10">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                shield_with_heart
              </span>
            </div>
            <div>
              <span className="font-black text-lg tracking-tight text-[#191c1e] flex items-center gap-1.5">
                SafeRoute
                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-indigo-50 text-[#451ebb] border border-indigo-200">
                  AI HACKATHON
                </span>
              </span>
              <p className="text-[10px] text-slate-500 font-medium hidden sm:block">Women's Safety & Dynamic Risk Routing</p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#how-it-works" className="hover:text-[#451ebb] transition-colors">How It Works</a>
            <a href="#simulator" className="hover:text-[#451ebb] transition-colors">Safety Simulator</a>
            <a href="#comparison" className="hover:text-[#451ebb] transition-colors">SafeRoute vs Google Maps</a>
            <a href="#pillars" className="hover:text-[#451ebb] transition-colors">Core Features</a>
            <button onClick={onOpenWeightsModal} className="hover:text-[#451ebb] flex items-center gap-1 text-slate-700 transition-colors">
              <span className="material-symbols-outlined text-[15px] text-[#451ebb]">tune</span>
              Scoring Formula
            </button>
          </nav>

          {/* Auth & Launch CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenPitchDeck}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] text-[#451ebb]">present_to_all</span>
              <span>Pitch Deck</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-2.5 py-1 bg-slate-100 rounded-xl border border-slate-200">
                  {currentUser.avatarUrl ? (
                    <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-6 h-6 rounded-full object-cover" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-[#451ebb] text-white flex items-center justify-center text-[10px] font-bold">
                      {currentUser.name.charAt(0)}
                    </div>
                  )}
                  <div className="text-left hidden md:block">
                    <p className="text-[11px] font-extrabold text-slate-900 leading-tight">{currentUser.name}</p>
                    <p className="text-[9px] text-slate-500 capitalize">{currentUser.role}</p>
                  </div>
                </div>

                <button
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">logout</span>
                </button>

                <button
                  onClick={onLaunchApp}
                  className="px-4 py-2 rounded-xl bg-[#451ebb] hover:bg-[#3816a0] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <span>Go to Map</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth('walker', 'signin')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Sign In
                </button>

                <button
                  onClick={onLaunchApp}
                  className="px-4 py-2 rounded-xl bg-[#451ebb] hover:bg-[#3816a0] text-white font-extrabold text-xs shadow-md shadow-indigo-900/15 transition-all flex items-center gap-1.5"
                >
                  <span>Launch Live App</span>
                  <span className="material-symbols-outlined text-[16px]">navigation</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:py-20 border-b border-slate-200/60 bg-gradient-to-b from-white via-indigo-50/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-100/70 border border-indigo-200 text-[#451ebb] text-xs font-extrabold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Geospatial Safety Intelligence
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                Navigation that values your <span className="text-[#451ebb] underline decoration-indigo-300 decoration-wavy">safety</span> over 2 minutes of speed.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-medium">
                Standard navigation apps direct women through unlit alleys, dark underpasses, and isolated corridors just to save 120 seconds. <strong>SafeRoute</strong> calculates continuous streetlamp density, verified safe haven buffers, and decaying crowd-sourced hazard reports to guarantee you reach home safely.
              </p>

              {/* Value Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-2xs">
                  <div className="flex items-center gap-2 text-[#451ebb] font-bold text-xs">
                    <span className="material-symbols-outlined text-[18px]">lightbulb</span>
                    <span>Streetlight Density</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">OpenStreetMap real lamp node clustering along paths</p>
                </div>

                <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-2xs">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                    <span className="material-symbols-outlined text-[18px]">share_location</span>
                    <span>Zero-Install SOS</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Parents/friends track live GPS on any browser</p>
                </div>

                <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-2xs">
                  <div className="flex items-center gap-2 text-amber-600 font-bold text-xs">
                    <span className="material-symbols-outlined text-[18px]">history</span>
                    <span>48h Decay Engine</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Temporary incidents fade dynamically over time</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={onLaunchApp}
                  className="px-6 py-3.5 rounded-2xl bg-[#451ebb] hover:bg-[#3816a0] text-white font-extrabold text-sm shadow-lg shadow-indigo-900/20 hover:shadow-indigo-900/30 transition-all flex items-center gap-2 group active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">
                    navigation
                  </span>
                  <span>Open Safe Route Planner</span>
                </button>

                <button
                  onClick={() => onOpenAuth('authority', 'signin')}
                  className="px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm shadow-xs transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px] text-indigo-700">local_police</span>
                  <span>Authority / Police Login</span>
                </button>

                <button
                  onClick={onOpenPitchDeck}
                  className="px-4 py-3.5 text-xs font-bold text-[#451ebb] hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">slideshow</span>
                  <span>View 3-Min Hackathon Pitch</span>
                </button>
              </div>

              {/* 1-Click Quick Persona Logins */}
              <div className="pt-3 border-t border-slate-200/80">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Try Instant Demo Personas:
                </span>
                <div className="flex flex-wrap gap-2">
                  {DEMO_USER_PERSONAS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => onOpenAuth(p.role, 'signin')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 transition-all shadow-2xs hover:border-[#451ebb]"
                    >
                      <img src={p.avatarUrl} alt={p.name} className="w-4 h-4 rounded-full object-cover" />
                      <span>{p.name.split(' ')[0]} ({p.role})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Hero: Live Interactive Simulator Widget */}
            <div id="simulator" className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl border border-slate-200/90 relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="font-black text-xs uppercase tracking-wider text-slate-900">
                      Live Safety Algorithm Sandbox
                    </span>
                  </div>
                  <span className="text-[10px] font-bold bg-indigo-50 text-[#451ebb] px-2 py-0.5 rounded-full border border-indigo-200">
                    Real-time Math
                  </span>
                </div>

                {/* Simulator Controls */}
                <div className="py-4 space-y-4 text-xs">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 flex items-center justify-between mb-1.5">
                      <span>Ambient Time of Day</span>
                      <span className="text-[#451ebb] font-extrabold capitalize">{simTimeOfDay} Mode</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSimTimeOfDay('day')}
                        className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 border transition-all ${
                          simTimeOfDay === 'day'
                            ? 'bg-amber-100 border-amber-300 text-amber-950 shadow-2xs'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">light_mode</span>
                        Daylight (High Vis)
                      </button>
                      <button
                        onClick={() => setSimTimeOfDay('night')}
                        className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 border transition-all ${
                          simTimeOfDay === 'night'
                            ? 'bg-indigo-950 border-indigo-900 text-indigo-100 shadow-2xs'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">dark_mode</span>
                        Nighttime (High Risk)
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                      <span>Illumination & Streetlight Density</span>
                      <span className="text-[#451ebb]">{simLighting}%</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={simLighting}
                      onChange={(e) => setSimLighting(parseInt(e.target.value))}
                      className="w-full accent-[#451ebb]"
                    />
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[11px] font-semibold text-slate-700">Simulate Recent Hazard in Alley</span>
                    <button
                      onClick={() => setSimRecentHazards(!simRecentHazards)}
                      className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all ${
                        simRecentHazards ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {simRecentHazards ? 'Hazard Active ⚠️' : 'None Clean'}
                    </button>
                  </div>
                </div>

                {/* Score Comparison Display */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] uppercase font-bold text-slate-500">Fastest Path</span>
                      <span className="text-[10px] text-slate-400">11 mins</span>
                    </div>
                    <div className="text-2xl font-black text-amber-600">{fastestScore.toFixed(1)}</div>
                    <p className="text-[10px] text-slate-500 mt-1">Dark alley risk ignored</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200 shadow-2xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] uppercase font-bold text-[#451ebb]">SafeRoute Path</span>
                      <span className="text-[10px] font-bold text-[#451ebb]">14 mins</span>
                    </div>
                    <div className="text-2xl font-black text-emerald-600">{safestScore.toFixed(1)}</div>
                    <p className="text-[10px] text-emerald-800 font-semibold mt-1">Continuous lighting + SOS</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                  <button
                    onClick={onLaunchApp}
                    className="w-full py-2.5 rounded-xl bg-[#451ebb] hover:bg-[#3816a0] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Test Full Route Planner with Live Maps</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: SafeRoute vs Traditional Navigation */}
      <section id="comparison" className="py-16 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold text-[#451ebb] uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              The Fundamental Difference
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              Why Standard Map Algorithms Fail Vulnerable Pedestrians
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Google Maps and Apple Maps are optimized for cars and delivery speed. Here is how SafeRoute re-engineers geospatial routing around human safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Traditional Maps Card */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">wrong_location</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">Traditional Map Apps</h3>
                  <p className="text-xs text-slate-500">Speed-Only Optimization</p>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-red-500 text-[18px] shrink-0">close</span>
                  <span>Routes pedestrians through pitch-black alleys to shave 90 seconds.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-red-500 text-[18px] shrink-0">close</span>
                  <span>Zero awareness of streetlamp outages or broken municipal lighting.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-red-500 text-[18px] shrink-0">close</span>
                  <span>No crowdsourced safety reports or harassment history decay model.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-red-500 text-[18px] shrink-0">close</span>
                  <span>Emergency contact sharing requires receiver to download the same bulky app.</span>
                </li>
              </ul>
            </div>

            {/* SafeRoute Card */}
            <div className="p-6 rounded-3xl bg-[#1e1b4b] text-white border border-indigo-900 space-y-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-500/30">
                  <span className="material-symbols-outlined text-[24px]">verified_user</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-white">SafeRoute Platform</h3>
                  <p className="text-xs text-indigo-300">Multi-Factor Safety Intelligence</p>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs text-indigo-100">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-emerald-400 text-[18px] shrink-0">check_circle</span>
                  <span>Multi-factor Safety Scores (0-10) with Day/Night risk recalibration.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-emerald-400 text-[18px] shrink-0">check_circle</span>
                  <span>Real-time streetlamp density & 24/7 safe zone proximity buffers.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-emerald-400 text-[18px] shrink-0">check_circle</span>
                  <span>Decay formula: Exponential time decay ensures fresh reports stay urgent while old issues fade.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-emerald-400 text-[18px] shrink-0">check_circle</span>
                  <span>Zero-install live SOS web link: Guardians track in real-time on any browser.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The 4 Core Pillars */}
      <section id="pillars" className="py-16 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold text-[#451ebb] uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Architecture & Features
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              Four Pillars of Continuous Protection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Pillar 1 */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-[#451ebb] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[22px]">route</span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900">Multi-Factor Route Scoring</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Mathematical formulation weighing streetlight density, safe zones, time of day, and decaying reports into an intuitive 0-10 index.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-[#451ebb]">
                3-Route Comparison: Safest vs Balanced vs Fast
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[22px]">share_location</span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900">Zero-Install SOS Sharing</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  One-tap SMS and WhatsApp live GPS tracking links. Family members can track coordinates in real time on any mobile or desktop browser.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-emerald-700">
                Audio Deterrent Siren (85dB) + Ultrasonic
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[22px]">campaign</span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900">Anonymous Hazard Reporting</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  15-second zero-PII reporting for harassment, unlit lamps, and suspicious loitering with exponential 48-hour half-life decay.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-amber-800">
                Community Upvoting & Verification
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[22px]">local_police</span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900">Authority & Police Portal</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Campus security risk heatmaps, dark spot clustering, 1-click patrol car dispatching, and campus-wide emergency advisory broadcasts.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-slate-900">
                Direct Patrol Unit Dispatch
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-World Use Case Scenarios */}
      <section className="py-16 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[11px] font-extrabold text-[#451ebb] uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Everyday Protection
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              Tailored for Real Urban Scenarios
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {scenarios.map((sc, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border transition-all cursor-pointer ${
                  activeScenario === idx
                    ? 'bg-indigo-50/50 border-[#451ebb] shadow-md ring-2 ring-indigo-200'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
                onClick={() => setActiveScenario(idx)}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-white px-2.5 py-1 rounded-full border border-slate-200 text-slate-700">
                    {sc.tag}
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    {sc.safetyLift}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-slate-900">{sc.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{sc.role} • {sc.time}</p>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="p-3 bg-red-50/70 border border-red-200 rounded-xl text-red-900">
                    <span className="font-bold block text-[11px] text-red-700 mb-0.5">⚠️ The Danger:</span>
                    {sc.problem}
                  </div>
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-emerald-900">
                    <span className="font-bold block text-[11px] text-emerald-700 mb-0.5">🛡️ SafeRoute Fix:</span>
                    {sc.safeRouteFix}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Helplines & Safety Commitment */}
      <section className="py-10 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center font-bold text-white shrink-0">
                <span className="material-symbols-outlined text-[28px]">emergency</span>
              </div>
              <div>
                <h3 className="font-black text-base text-white">24/7 Verified Emergency Helplines</h3>
                <p className="text-xs text-slate-400">Immediate emergency assistance numbers accessible without login</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Police Emergency</span>
                <span className="font-extrabold text-sm text-white">911 / 112</span>
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Women's Helpline (US)</span>
                <span className="font-extrabold text-sm text-white">1-800-799-SAFE</span>
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">National Safety (India)</span>
                <span className="font-extrabold text-sm text-white">1091 / 181</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 mt-auto text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#451ebb] text-white flex items-center justify-center text-xs font-bold">
              S
            </div>
            <span className="font-bold text-slate-800">SafeRoute Technologies</span>
            <span>• Hackathon Edition 2026</span>
          </div>

          <div className="flex items-center gap-4 font-semibold">
            <button onClick={onOpenPitchDeck} className="hover:text-[#451ebb]">Pitch Deck</button>
            <button onClick={onOpenWeightsModal} className="hover:text-[#451ebb]">Scoring Formula</button>
            <button onClick={onLaunchApp} className="text-[#451ebb] font-extrabold">Open App</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
