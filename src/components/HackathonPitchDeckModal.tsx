import React, { useState } from 'react';

interface HackathonPitchDeckModalProps {
  onClose: () => void;
  onLaunchDemoRoute: () => void;
}

export const HackathonPitchDeckModal: React.FC<HackathonPitchDeckModalProps> = ({
  onClose,
  onLaunchDemoRoute
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Problem: Navigation Ignores Human Safety',
      subtitle: 'Why fastest != safest for women and vulnerable pedestrians',
      icon: 'warning',
      badge: 'The Problem Space',
      content: (
        <div className="space-y-4 text-xs text-slate-700">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl">
              <span className="font-extrabold text-red-700 text-sm">82%</span>
              <p className="font-semibold text-slate-900 mt-1">Feel Unsafe at Night</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Women alter walking routes daily due to unlit alleys and fear of harassment.</p>
            </div>
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl">
              <span className="font-extrabold text-amber-700 text-sm">Blind Algorithms</span>
              <p className="font-semibold text-slate-900 mt-1">Speed-Only Routing</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Google Maps/Apple Maps direct users through isolated dark underpasses to save 2 mins.</p>
            </div>
            <div className="p-3.5 bg-indigo-50 border border-indigo-200 rounded-2xl">
              <span className="font-extrabold text-[#451ebb] text-sm">Zero Install Barrier</span>
              <p className="font-semibold text-slate-900 mt-1">SOS Link Friction</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Emergency tracking apps fail when receivers don't have the same app installed.</p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900">Key Hackathon Objective:</h4>
            <p className="text-slate-600">
              Build an intelligent, geospatial navigation platform that calculates multi-factor <strong>Safety Scores (0-10)</strong>, combines crowdsourced decaying reports with real streetlight density, provides zero-install live SOS tracking, and empowers authorities with real-time risk heatmaps.
            </p>
          </div>
        </div>
      )
    },
    {
      title: 'Our Solution: SafeRoute Architecture',
      subtitle: 'Full-stack intelligence: Mobile Client ➔ Geospatial Engine ➔ Authority Portal',
      icon: 'architecture',
      badge: 'System Architecture',
      content: (
        <div className="space-y-3 text-xs text-slate-700">
          <div className="bg-[#1e1b4b] text-white p-4 rounded-2xl space-y-3 border border-indigo-900">
            <div className="flex items-center justify-between text-[11px] border-b border-indigo-800 pb-2">
              <span className="font-bold text-indigo-300">ARCHITECTURE STACK OVERVIEW</span>
              <span className="bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded font-mono">24h Hackathon Ready</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
              <div className="bg-white/10 p-2.5 rounded-xl">
                <span className="font-bold text-indigo-200 block">📱 Frontend Clients:</span>
                React 19 + TypeScript + Tailwind CSS + Leaflet GeoJSON Maps + Web Audio SOS Synthesizer
              </div>
              <div className="bg-white/10 p-2.5 rounded-xl">
                <span className="font-bold text-indigo-200 block">⚡ Backend & Realtime:</span>
                Node.js + Express API + Socket.io Live GPS telemetry + Twilio SMS / WhatsApp dispatch
              </div>
              <div className="bg-white/10 p-2.5 rounded-xl">
                <span className="font-bold text-indigo-200 block">🗺️ Spatial Data & Indexing:</span>
                OpenStreetMap Overpass API (Streetlamps, CCTV) + MongoDB 2dsphere Geospatial Indices
              </div>
              <div className="bg-white/10 p-2.5 rounded-xl">
                <span className="font-bold text-indigo-200 block">🔒 Privacy & Auth:</span>
                Zero-PII Incident Reporting (Cryptographic hashes) + Firebase Auth for Saved Preferences
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 flex items-center gap-2 text-[11px]">
            <span className="material-symbols-outlined text-[18px] text-emerald-600">verified</span>
            <span>All 6 core hackathon pillars (Routing, Decay reports, Time-risk, SOS link, Safe zones, Admin heatmap) are fully operational.</span>
          </div>
        </div>
      )
    },
    {
      title: 'Safety Scoring Formula & Time Decay',
      subtitle: 'Mathematical formulation powering every route evaluation',
      icon: 'functions',
      badge: 'Core Algorithm',
      content: (
        <div className="space-y-3 text-xs text-slate-700">
          <div className="bg-slate-900 text-white p-4 rounded-2xl font-mono text-xs space-y-2 border border-slate-700">
            <div className="text-yellow-400 font-bold text-sm">
              Score = w₁·(Streetlight) + w₂·(DecayedIncidents) + w₃·(SafeZoneDist) + w₄·(TimeOfDay)
            </div>
            <div className="text-[11px] text-slate-300 space-y-1 pt-1 border-t border-slate-800">
              <div>• <strong>w₁ = 0.35</strong> (Streetlamp density & CCTV coverage along polyline)</div>
              <div>• <strong>w₂ = 0.30</strong> (Incident severity penalization with exponential time decay)</div>
              <div>• <strong>w₃ = 0.20</strong> (Proximity to 24/7 Police, Hospitals & Verified Safe Havens)</div>
              <div>• <strong>w₄ = 0.15</strong> (Daylight vs Dusk vs Nighttime risk factor)</div>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-2xl space-y-1.5">
            <h5 className="font-bold text-slate-900 text-xs">Exponential Time Decay Model:</h5>
            <p className="text-[11px] text-slate-600 font-mono bg-white p-2 rounded-lg border border-indigo-100">
              Decay(t) = exp( - (ln(2) * t) / HalfLife )
            </p>
            <p className="text-[11px] text-slate-600">
              Where HalfLife = 48 hours. A harassment report filed 3 hours ago has 96% weight; after 48 hours, its impact drops to 50%; after 5 days, it gracefully decays to ensure temporary issues don't permanently distort routes.
            </p>
          </div>
        </div>
      )
    },
    {
      title: '3-Minute Live Demo Script for Judges',
      subtitle: 'Follow this exact sequence to win maximum judge impact',
      icon: 'checklist',
      badge: 'Judge Demo Flow',
      content: (
        <div className="space-y-2 text-xs text-slate-700">
          <div className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#451ebb] text-white flex items-center justify-center font-bold text-[10px] shrink-0">1</span>
            <div>
              <p className="font-bold text-slate-900">Show Route Comparison & Day vs Night Toggle</p>
              <p className="text-[11px] text-slate-500">Toggle from Day ☀️ to Night 🌙. Watch the "Fastest" route score plunge from 8.2 to 6.4 while "Safest Path" remains 9.2 with high lighting.</p>
            </div>
          </div>

          <div className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#451ebb] text-white flex items-center justify-center font-bold text-[10px] shrink-0">2</span>
            <div>
              <p className="font-bold text-slate-900">Report an Anonymous Incident in 15 Seconds</p>
              <p className="text-[11px] text-slate-500">Click "Report Hazard", select "Broken Lighting", tap location on map, set severity 4/5. Show the new red hazard appear and routes recalculate!</p>
            </div>
          </div>

          <div className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#451ebb] text-white flex items-center justify-center font-bold text-[10px] shrink-0">3</span>
            <div>
              <p className="font-bold text-slate-900">Trigger One-Tap SOS & Preview Receiver Link</p>
              <p className="text-[11px] text-slate-500">Hit SOS, trigger ultrasonic whistle or 85dB siren, click "Preview Receiver View" to show what family members see without installing an app.</p>
            </div>
          </div>

          <div className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#451ebb] text-white flex items-center justify-center font-bold text-[10px] shrink-0">4</span>
            <div>
              <p className="font-bold text-slate-900">Switch to Authority Heatmap & Dispatch Patrol</p>
              <p className="text-[11px] text-slate-500">Show campus security dashboard with dark-spot clusters, risk index bars, and 1-click "Dispatch Patrol Unit".</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const current = slides[currentSlide];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 to-[#1e1b4b] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px] text-indigo-300">{current.icon}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500/30 text-indigo-200 px-2 py-0.5 rounded-full">
                  {current.badge}
                </span>
                <span className="text-[11px] text-slate-400">Slide {currentSlide + 1} of {slides.length}</span>
              </div>
              <h3 className="font-extrabold text-base text-white">{current.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Slide Body */}
        <div className="p-6 overflow-y-auto flex-1">
          <p className="text-xs text-slate-500 mb-4 font-semibold">{current.subtitle}</p>
          {current.content}
        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentSlide ? 'bg-[#451ebb] w-6' : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentSlide((s) => Math.max(0, s - 1))}
              disabled={currentSlide === 0}
              className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
            >
              Previous
            </button>

            {currentSlide < slides.length - 1 ? (
              <button
                onClick={() => setCurrentSlide((s) => Math.min(slides.length - 1, s + 1))}
                className="px-4 py-1.5 rounded-xl bg-[#451ebb] text-white text-xs font-bold shadow-sm hover:bg-[#3816a0]"
              >
                Next Slide
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onLaunchDemoRoute();
                }}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                Launch Live App Demo
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
