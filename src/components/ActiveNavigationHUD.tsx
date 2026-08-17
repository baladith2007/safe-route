import React, { useState, useEffect } from 'react';
import { RouteOption, SafeZone } from '../types';

interface ActiveNavigationHUDProps {
  route: RouteOption;
  safeZones: SafeZone[];
  onExitNavigation: () => void;
  onTriggerSOS: () => void;
  onSimulateStep: (coords: [number, number]) => void;
}

export const ActiveNavigationHUD: React.FC<ActiveNavigationHUDProps> = ({
  route,
  safeZones,
  onExitNavigation,
  onTriggerSOS,
  onSimulateStep
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const steps = route.turnByTurnSteps;
  const currentStep = steps[currentStepIndex] || steps[0];

  useEffect(() => {
    if (currentStep) {
      onSimulateStep([currentStep.lat, currentStep.lng]);
    }
  }, [currentStepIndex]);

  const nextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const nearestSafeZone = safeZones[0];

  return (
    <div className="absolute top-20 left-4 right-4 z-30 max-w-lg mx-auto pointer-events-auto">
      {/* Active Navigation Card */}
      <div className="bg-[#1e1b4b] text-white rounded-3xl p-4 shadow-2xl border border-indigo-900/60 space-y-3">
        {/* Top bar: Guidance instruction */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#451ebb] border-2 border-indigo-400/40 flex items-center justify-center text-white shrink-0 shadow-lg">
              <span className="material-symbols-outlined text-[26px]">
                {currentStepIndex === steps.length - 1 ? 'flag' : 'turn_right'}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  Step {currentStepIndex + 1} of {steps.length}
                </span>
                <span className="text-[11px] text-indigo-300 font-semibold">{currentStep.distance}</span>
              </div>
              <h3 className="font-bold text-base text-white mt-0.5 leading-snug">
                {currentStep.instruction}
              </h3>
            </div>
          </div>

          <button
            onClick={onExitNavigation}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 transition-colors"
            title="Exit Navigation"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Safety Corridor Note */}
        {currentStep.safeNote && (
          <div className="bg-emerald-900/40 border border-emerald-500/30 rounded-xl p-2.5 flex items-center gap-2 text-xs text-emerald-200">
            <span className="material-symbols-outlined text-emerald-400 text-[18px] shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>
              shield
            </span>
            <span>{currentStep.safeNote}</span>
          </div>
        )}

        {/* Nearest Safe Haven Radar Indicator */}
        {nearestSafeZone && (
          <div className="bg-white/5 rounded-xl p-2.5 flex items-center justify-between text-xs text-indigo-200 border border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Nearest Safe Haven: <strong>{nearestSafeZone.name}</strong></span>
            </div>
            <a
              href={`tel:${nearestSafeZone.phone}`}
              className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[12px]">call</span>
              Call Hub
            </a>
          </div>
        )}

        {/* Progress and Step Navigation Controls */}
        <div className="flex items-center justify-between pt-1 border-t border-indigo-900/80 gap-2">
          <button
            onClick={prevStep}
            disabled={currentStepIndex === 0}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none text-xs font-semibold text-white transition-all flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Prev
          </button>

          <button
            onClick={onTriggerSOS}
            className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-xs font-extrabold text-white transition-all flex items-center gap-1.5 shadow-md animate-pulse"
          >
            <span className="material-symbols-outlined text-[16px]">emergency</span>
            Instant SOS
          </button>

          <button
            onClick={nextStep}
            disabled={currentStepIndex === steps.length - 1}
            className="px-3 py-1.5 rounded-xl bg-[#5d3fd3] hover:bg-[#451ebb] disabled:opacity-30 disabled:pointer-events-none text-xs font-bold text-white transition-all flex items-center gap-1"
          >
            Next
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
