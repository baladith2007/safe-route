import React, { useState } from 'react';
import { CityLocation, TimeOfDay, UserProfile } from '../types';

interface TopHeaderProps {
  currentCity: CityLocation;
  cities: CityLocation[];
  onSelectCity: (city: CityLocation) => void;
  timeOfDay: TimeOfDay;
  onChangeTimeOfDay: (time: TimeOfDay) => void;
  activeTab: 'landing' | 'routes' | 'admin' | 'pitch';
  onSelectTab: (tab: 'landing' | 'routes' | 'admin' | 'pitch') => void;
  onOpenReportModal: () => void;
  onTriggerSOS: () => void;
  isSOSActive: boolean;
  onOpenWeightsModal: () => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  currentCity,
  cities,
  onSelectCity,
  timeOfDay,
  onChangeTimeOfDay,
  activeTab,
  onSelectTab,
  onOpenReportModal,
  onTriggerSOS,
  isSOSActive,
  onOpenWeightsModal,
  currentUser,
  onOpenAuth,
  onLogout
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 w-full z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Brand & City Picker */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onSelectTab('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#451ebb] to-[#5d3fd3] text-white flex items-center justify-center shadow-md shadow-indigo-900/10">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                shield_with_heart
              </span>
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#191c1e] flex items-center gap-1.5">
                SafeRoute
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-50 text-[#451ebb] border border-indigo-200">
                  v2.4
                </span>
              </span>
              <p className="text-[11px] text-slate-500 hidden sm:block">Women's Safety & AI Navigation</p>
            </div>
          </div>

          {/* City Preset Selector */}
          <div className="hidden lg:flex items-center gap-1.5 ml-3 pl-3 border-l border-slate-200">
            <span className="material-symbols-outlined text-slate-400 text-[18px]">location_on</span>
            <select
              value={currentCity.id}
              onChange={(e) => {
                const found = cities.find(c => c.id === e.target.value);
                if (found) onSelectCity(found);
              }}
              className="text-xs font-semibold bg-slate-100 hover:bg-slate-200/70 text-slate-800 rounded-lg px-2.5 py-1.5 border-none focus:ring-2 focus:ring-[#451ebb] cursor-pointer transition-colors"
            >
              {cities.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="hidden md:flex items-center bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => onSelectTab('landing')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'landing'
                ? 'bg-white text-[#451ebb] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">home</span>
            Home
          </button>

          <button
            onClick={() => onSelectTab('routes')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'routes'
                ? 'bg-white text-[#451ebb] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">navigation</span>
            Route Planner
          </button>

          <button
            onClick={() => onSelectTab('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'admin'
                ? 'bg-white text-[#451ebb] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">local_police</span>
            Authority Heatmap
          </button>

          <button
            onClick={() => onSelectTab('pitch')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'pitch'
                ? 'bg-white text-[#451ebb] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">present_to_all</span>
            Hackathon Pitch
          </button>
        </div>

        {/* Right Controls: Time of Day, Algorithm weights, User Auth, Report & SOS */}
        <div className="flex items-center gap-2">
          {/* Time of Day Switcher */}
          <div className="flex items-center bg-slate-100 rounded-xl p-0.5 text-xs">
            <button
              onClick={() => onChangeTimeOfDay('day')}
              title="Day Mode (High ambient visibility)"
              className={`p-1.5 rounded-lg transition-all flex items-center gap-1 ${
                timeOfDay === 'day' ? 'bg-amber-400 text-amber-950 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">light_mode</span>
              <span className="hidden xl:inline text-[11px]">Day</span>
            </button>
            <button
              onClick={() => onChangeTimeOfDay('dusk')}
              title="Dusk / Twilight Mode"
              className={`p-1.5 rounded-lg transition-all flex items-center gap-1 ${
                timeOfDay === 'dusk' ? 'bg-orange-400 text-orange-950 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">wb_twilight</span>
              <span className="hidden xl:inline text-[11px]">Dusk</span>
            </button>
            <button
              onClick={() => onChangeTimeOfDay('night')}
              title="Night Mode (Heightened risk evaluation)"
              className={`p-1.5 rounded-lg transition-all flex items-center gap-1 ${
                timeOfDay === 'night' ? 'bg-indigo-950 text-indigo-100 font-bold shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">dark_mode</span>
              <span className="hidden xl:inline text-[11px]">Night</span>
            </button>
          </div>

          {/* Scoring Formula / Algorithm Inspector */}
          <button
            onClick={onOpenWeightsModal}
            title="Inspect & Tune Safety Scoring Algorithm Weights"
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors"
          >
            <span className="material-symbols-outlined text-[16px] text-[#451ebb]">tune</span>
            <span className="hidden lg:inline">Weights</span>
          </button>

          {/* User Profile / Login Button */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 hover:bg-slate-200/80 transition-all border border-slate-200"
              >
                {currentUser.avatarUrl ? (
                  <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-6 h-6 rounded-lg object-cover" />
                ) : (
                  <div className="w-6 h-6 rounded-lg bg-[#451ebb] text-white flex items-center justify-center text-[10px] font-bold">
                    {currentUser.name.charAt(0)}
                  </div>
                )}
                <span className="text-[11px] font-bold text-slate-800 hidden xl:inline pr-1">
                  {currentUser.name.split(' ')[0]}
                </span>
                <span className="material-symbols-outlined text-[14px] text-slate-400">arrow_drop_down</span>
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 text-xs animate-fadeIn">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="font-extrabold text-slate-900 truncate">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1 text-[9px] uppercase font-bold px-1.5 py-0.5 bg-indigo-50 text-[#451ebb] rounded">
                      Role: {currentUser.role}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-semibold"
                  >
                    <span className="material-symbols-outlined text-[16px] text-[#451ebb]">swap_horiz</span>
                    Switch Persona / Role
                  </button>

                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-red-50 flex items-center gap-2 text-red-600 font-semibold"
                  >
                    <span className="material-symbols-outlined text-[16px]">logout</span>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] text-slate-500">account_circle</span>
              <span className="hidden sm:inline">Sign In</span>
            </button>
          )}

          {/* Report Hazard Button */}
          <button
            onClick={onOpenReportModal}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#191c1e] bg-amber-100/90 hover:bg-amber-200 border border-amber-300 rounded-xl transition-all shadow-xs"
          >
            <span className="material-symbols-outlined text-[16px] text-amber-800" style={{ fontVariationSettings: "'FILL' 1" }}>
              report_problem
            </span>
            <span className="hidden sm:inline">Report</span>
          </button>

          {/* Emergency SOS Button */}
          <button
            onClick={onTriggerSOS}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all shadow-sm active:scale-95 ${
              isSOSActive
                ? 'bg-red-600 text-white animate-sos-pulse hover:bg-red-700 ring-2 ring-red-300'
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
          >
            <span className="material-symbols-outlined text-[17px] animate-pulse">emergency</span>
            <span>{isSOSActive ? 'SOS ACTIVE' : 'SOS'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Sub-Nav Tab Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200/60 bg-white px-2 py-1.5">
        <button
          onClick={() => onSelectTab('landing')}
          className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${
            activeTab === 'landing' ? 'bg-[#451ebb] text-white' : 'text-slate-600'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">home</span>
          Home
        </button>
        <button
          onClick={() => onSelectTab('routes')}
          className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${
            activeTab === 'routes' ? 'bg-[#451ebb] text-white' : 'text-slate-600'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">navigation</span>
          Routes
        </button>
        <button
          onClick={() => onSelectTab('admin')}
          className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${
            activeTab === 'admin' ? 'bg-[#451ebb] text-white' : 'text-slate-600'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">local_police</span>
          Admin
        </button>
        <button
          onClick={() => onSelectTab('pitch')}
          className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${
            activeTab === 'pitch' ? 'bg-[#451ebb] text-white' : 'text-slate-600'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">present_to_all</span>
          Pitch
        </button>
      </div>
    </header>
  );
};

