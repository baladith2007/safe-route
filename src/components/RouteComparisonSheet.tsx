import React, { useState } from 'react';
import { RouteOption, TimeOfDay } from '../types';

interface RouteComparisonSheetProps {
  routes: RouteOption[];
  selectedRouteId: string;
  onSelectRoute: (id: string) => void;
  originName: string;
  destinationName: string;
  timeOfDay: TimeOfDay;
  onStartNavigation: () => void;
  showHeatmap: boolean;
  onToggleHeatmap: () => void;
  showSafeZones: boolean;
  onToggleSafeZones: () => void;
  showStreetlights: boolean;
  onToggleStreetlights: () => void;
  showIncidents: boolean;
  onToggleIncidents: () => void;
  onOpenBreakdown: (route: RouteOption) => void;
}

export const RouteComparisonSheet: React.FC<RouteComparisonSheetProps> = ({
  routes,
  selectedRouteId,
  onSelectRoute,
  originName,
  destinationName,
  timeOfDay,
  onStartNavigation,
  showHeatmap,
  onToggleHeatmap,
  showSafeZones,
  onToggleSafeZones,
  showStreetlights,
  onToggleStreetlights,
  showIncidents,
  onToggleIncidents,
  onOpenBreakdown
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const selectedRoute = routes.find(r => r.id === selectedRouteId) || routes[0];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none">
      <div className="max-w-xl mx-auto px-3 pb-3 pointer-events-auto">
        {/* Layer Controls Pill (Floating above the sheet) */}
        <div className="flex items-center justify-between gap-2 mb-2 bg-white/90 backdrop-blur-md px-3 py-2 rounded-2xl shadow-md border border-slate-200 text-xs">
          <span className="font-bold text-slate-700 flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-[#451ebb]">layers</span>
            Layers:
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              onClick={onToggleSafeZones}
              className={`px-2 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                showSafeZones
                  ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Safe Zones
            </button>

            <button
              onClick={onToggleStreetlights}
              className={`px-2 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                showStreetlights
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">lightbulb</span>
              Streetlights
            </button>

            <button
              onClick={onToggleIncidents}
              className={`px-2 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                showIncidents
                  ? 'bg-red-100 text-red-900 border border-red-300'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">warning</span>
              Hazards
            </button>

            <button
              onClick={onToggleHeatmap}
              className={`px-2 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                showHeatmap
                  ? 'bg-indigo-100 text-indigo-900 border border-indigo-300'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">gradient</span>
              Heatmap
            </button>
          </div>
        </div>

        {/* Main Sheet Container */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden transition-all duration-300">
          {/* Header & Toggle Handle */}
          <div 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="px-4 pt-3 pb-2 cursor-pointer flex flex-col items-center border-b border-slate-100 hover:bg-slate-50 transition-colors"
          >
            <div className="w-10 h-1 bg-slate-300 rounded-full mb-2"></div>
            <div className="w-full flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                  <span>Select Route</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-[#451ebb] border border-indigo-200">
                    {timeOfDay === 'night' ? '🌙 Night Mode Risk Active' : timeOfDay === 'dusk' ? '🌆 Dusk Evaluation' : '☀️ Day Clearance'}
                  </span>
                </h3>
                <p className="text-xs text-slate-500 truncate max-w-xs sm:max-w-sm mt-0.5">
                  {originName} ➔ {destinationName}
                </p>
              </div>

              <span className="material-symbols-outlined text-slate-400">
                {isCollapsed ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
              </span>
            </div>
          </div>

          {!isCollapsed && (
            <div className="p-4 max-h-[60vh] overflow-y-auto space-y-3">
              {/* Route Options List */}
              <div className="grid gap-2.5">
                {routes.map((route) => {
                  const isSelected = route.id === selectedRouteId;
                  const isSafest = route.type === 'safest';
                  const isFastest = route.type === 'fastest';

                  const badgeBg =
                    route.score >= 9.0
                      ? 'bg-emerald-600 text-white'
                      : route.score >= 7.5
                      ? 'bg-indigo-600 text-white'
                      : 'bg-red-600 text-white';

                  return (
                    <div
                      key={route.id}
                      onClick={() => onSelectRoute(route.id)}
                      className={`relative p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#451ebb] bg-indigo-50/40 shadow-md ring-1 ring-[#451ebb]/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {route.tag && (
                        <div className="absolute top-0 right-0 bg-[#451ebb] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-bl-xl tracking-wider">
                          {route.tag}
                        </div>
                      )}

                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-7 h-7 rounded-xl flex items-center justify-center text-white ${
                              isSafest
                                ? 'bg-[#451ebb]'
                                : isFastest
                                ? 'bg-red-600'
                                : 'bg-slate-600'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[17px]">
                              {isSafest ? 'shield_with_heart' : isFastest ? 'bolt' : 'balance'}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                              {route.name}
                              {isSelected && (
                                <span className="w-2 h-2 rounded-full bg-[#451ebb] animate-ping"></span>
                              )}
                            </h4>
                            <p className="text-[11px] text-slate-500 line-clamp-1">
                              {route.description}
                            </p>
                          </div>
                        </div>

                        {/* Safety Score Pill */}
                        <div className="flex items-center gap-1.5">
                          <div
                            className={`px-2.5 py-1 rounded-full flex items-center gap-1 font-extrabold text-xs shadow-xs ${badgeBg}`}
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              {route.score >= 8.5 ? 'verified' : 'speed'}
                            </span>
                            <span>{route.score.toFixed(1)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Route Metrics Row */}
                      <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-1 font-semibold">
                          <span className="material-symbols-outlined text-[15px] text-slate-400">schedule</span>
                          <span>{route.durationMin} min</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-amber-500">lightbulb</span>
                          <span className="font-semibold text-slate-700">{route.lightingStatus}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-slate-400">directions_walk</span>
                          <span>{route.distanceMi} mi</span>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenBreakdown(route);
                          }}
                          className="text-[11px] text-[#451ebb] font-bold hover:underline flex items-center gap-0.5"
                        >
                          Details
                          <span className="material-symbols-outlined text-[13px]">info</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Start Navigation Action Button */}
              <div className="pt-2">
                <button
                  onClick={onStartNavigation}
                  className="w-full bg-[#451ebb] hover:bg-[#3918a0] active:scale-[0.98] text-white font-bold py-3.5 px-4 rounded-2xl shadow-lg shadow-indigo-900/20 flex items-center justify-center gap-2 transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    navigation
                  </span>
                  <span>Start Safe Navigation ({selectedRoute.name} - {selectedRoute.score.toFixed(1)} Safety Index)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
