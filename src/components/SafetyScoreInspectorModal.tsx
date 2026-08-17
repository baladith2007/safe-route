import React from 'react';
import { RouteOption, ScoringWeights, TimeOfDay } from '../types';
import { DEFAULT_SCORING_WEIGHTS } from '../utils/safetyScoring';

interface SafetyScoreInspectorModalProps {
  route: RouteOption;
  weights: ScoringWeights;
  onChangeWeights: (newWeights: ScoringWeights) => void;
  timeOfDay: TimeOfDay;
  onClose: () => void;
}

export const SafetyScoreInspectorModal: React.FC<SafetyScoreInspectorModalProps> = ({
  route,
  weights,
  onChangeWeights,
  timeOfDay,
  onClose
}) => {
  const b = route.breakdown;

  const handleSliderChange = (key: keyof ScoringWeights, value: number) => {
    onChangeWeights({
      ...weights,
      [key]: value
    });
  };

  const handleResetWeights = () => {
    onChangeWeights(DEFAULT_SCORING_WEIGHTS);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-[#451ebb] flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </div>
            <div>
              <h2 className="font-extrabold text-base text-slate-900">Safety Scoring Algorithm</h2>
              <p className="text-[11px] text-slate-500">Live Mathematical Weights & Score Decomposition</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 flex-1 text-xs">
          {/* Selected Route Score Banner */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 flex items-center justify-between border border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-bold text-indigo-300">Target Route</span>
              <h3 className="font-extrabold text-sm text-white">{route.name}</h3>
              <p className="text-[11px] text-slate-400">
                Evaluation: {timeOfDay === 'night' ? '🌙 Night Mode Active' : timeOfDay === 'dusk' ? '🌆 Dusk' : '☀️ Day'}
              </p>
            </div>

            <div className="text-right">
              <div className="text-3xl font-black text-emerald-400">{route.score.toFixed(1)}</div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Composite Index / 10.0</span>
            </div>
          </div>

          {/* Breakdown Cards */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              Sub-Score Decomposition
            </h4>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-amber-900">Streetlight Density</span>
                  <span className="font-extrabold text-amber-700">{b.streetlightDensityScore}%</span>
                </div>
                <div className="w-full bg-amber-200/60 rounded-full h-1.5">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${b.streetlightDensityScore}%` }} />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Weight: {(weights.w1_streetlight * 100).toFixed(0)}%</p>
              </div>

              <div className="p-3 bg-red-50/70 border border-red-200 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-red-900">Incident Penalty</span>
                  <span className="font-extrabold text-red-700">-{b.incidentRecencyDecayPenalty} pts</span>
                </div>
                <div className="w-full bg-red-200/60 rounded-full h-1.5">
                  <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, b.incidentRecencyDecayPenalty)}%` }} />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Weight: {(weights.w2_incidentDecay * 100).toFixed(0)}%</p>
              </div>

              <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-emerald-900">Safe Zone Proximity</span>
                  <span className="font-extrabold text-emerald-700">{b.distanceToSafeZoneScore}%</span>
                </div>
                <div className="w-full bg-emerald-200/60 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${b.distanceToSafeZoneScore}%` }} />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Weight: {(weights.w3_safeZoneDistance * 100).toFixed(0)}%</p>
              </div>

              <div className="p-3 bg-indigo-50/70 border border-indigo-200 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-indigo-900">Time-of-Day Risk</span>
                  <span className="font-extrabold text-indigo-700">{b.timeOfDayRiskFactor}%</span>
                </div>
                <div className="w-full bg-indigo-200/60 rounded-full h-1.5">
                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${b.timeOfDayRiskFactor}%` }} />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Weight: {(weights.w4_timeRisk * 100).toFixed(0)}%</p>
              </div>
            </div>
          </div>

          {/* Interactive Weight Tuning Sliders */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900">Tune Algorithm Hyperparameters</h4>
              <button
                onClick={handleResetWeights}
                className="text-[11px] font-bold text-[#451ebb] hover:underline"
              >
                Reset Defaults
              </button>
            </div>

            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                  <span>Streetlight Density Weight (w₁)</span>
                  <span>{(weights.w1_streetlight).toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.80"
                  step="0.05"
                  value={weights.w1_streetlight}
                  onChange={(e) => handleSliderChange('w1_streetlight', parseFloat(e.target.value))}
                  className="w-full accent-[#451ebb]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                  <span>Incident Decay Penalty Weight (w₂)</span>
                  <span>{(weights.w2_incidentDecay).toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.80"
                  step="0.05"
                  value={weights.w2_incidentDecay}
                  onChange={(e) => handleSliderChange('w2_incidentDecay', parseFloat(e.target.value))}
                  className="w-full accent-[#451ebb]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                  <span>Safe Zone Proximity Weight (w₃)</span>
                  <span>{(weights.w3_safeZoneDistance).toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.80"
                  step="0.05"
                  value={weights.w3_safeZoneDistance}
                  onChange={(e) => handleSliderChange('w3_safeZoneDistance', parseFloat(e.target.value))}
                  className="w-full accent-[#451ebb]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                  <span>Incident Half-Life Decay Window: {weights.decayHalfLifeHours} Hours</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="120"
                  step="12"
                  value={weights.decayHalfLifeHours}
                  onChange={(e) => handleSliderChange('decayHalfLifeHours', parseInt(e.target.value))}
                  className="w-full accent-[#451ebb]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#451ebb] hover:bg-[#3816a0] text-white font-bold text-xs shadow-sm"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
