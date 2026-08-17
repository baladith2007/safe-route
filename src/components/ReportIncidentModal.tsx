import React, { useState } from 'react';
import { IncidentCategory, IncidentReport } from '../types';

interface ReportIncidentModalProps {
  onClose: () => void;
  onSubmitReport: (report: Omit<IncidentReport, 'id' | 'hoursAgo' | 'upvotes' | 'status'>) => void;
  defaultCoords: [number, number];
}

export const ReportIncidentModal: React.FC<ReportIncidentModalProps> = ({
  onClose,
  onSubmitReport,
  defaultCoords
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [category, setCategory] = useState<IncidentCategory>('harassment');
  const [address, setAddress] = useState('N Clark St & W Addison St Corridor');
  const [coords, setCoords] = useState<[number, number]>(defaultCoords);
  const [severity, setSeverity] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [description, setDescription] = useState('');
  const [happenedNow, setHappenedNow] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories: {
    id: IncidentCategory;
    title: string;
    desc: string;
    icon: string;
    bgColor: string;
    textColor: string;
  }[] = [
    {
      id: 'harassment',
      title: 'Harassment',
      desc: 'Verbal, physical, catcalling, or stalking',
      icon: 'record_voice_over',
      bgColor: 'bg-red-50 text-red-700 border-red-200',
      textColor: 'text-red-700'
    },
    {
      id: 'lighting',
      title: 'Poor Lighting',
      desc: 'Broken streetlights, blind corners, unlit paths',
      icon: 'lightbulb',
      bgColor: 'bg-amber-50 text-amber-700 border-amber-200',
      textColor: 'text-amber-700'
    },
    {
      id: 'suspicious',
      title: 'Suspicious Activity',
      desc: 'Unusual loitering, following, or vehicle trailing',
      icon: 'visibility',
      bgColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      textColor: 'text-[#451ebb]'
    },
    {
      id: 'isolation',
      title: 'Deserted / Isolated Zone',
      desc: 'Zero pedestrian traffic, blocked exits, broken phone',
      icon: 'person_off',
      bgColor: 'bg-slate-100 text-slate-700 border-slate-200',
      textColor: 'text-slate-700'
    }
  ];

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmitReport({
        category,
        title: `${category.charAt(0).toUpperCase() + category.slice(1)} reported at ${address.split(',')[0]}`,
        description: description || `Reported ${category} safety concern in this corridor.`,
        lat: coords[0],
        lng: coords[1],
        timestamp: new Date().toISOString(),
        severity,
        address,
        timeOfDay: 'night'
      });
      setIsSubmitting(false);
      onClose();
    }, 900);
  };

  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                report_problem
              </span>
            </div>
            <div>
              <h2 className="font-extrabold text-base text-slate-900">Report Safety Hazard</h2>
              <p className="text-[11px] text-slate-500 font-medium">100% Anonymous • Cryptographically Unlinked</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1.5">
          <div
            className="bg-[#451ebb] h-1.5 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* Step 1: Category */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">What did you observe?</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Select a category to help calculate updated safety scores for fellow walkers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((cat) => {
                  const isSelected = category === cat.id;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => setCategory(cat.id)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#451ebb] bg-indigo-50/50 shadow-md ring-1 ring-[#451ebb]/30'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.bgColor}`}>
                          <span className="material-symbols-outlined text-[22px]">{cat.icon}</span>
                        </div>
                        {isSelected && (
                          <span className="material-symbols-outlined text-[#451ebb] text-[20px]">check_circle</span>
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">{cat.title}</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">{cat.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Confirm Location</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Pinpoint where the incident occurred so the route planner can route pedestrians away.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-3">
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-xs">
                  <span className="material-symbols-outlined text-slate-400 text-[18px]">search</span>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Search address or landmark..."
                    className="w-full text-xs font-semibold text-slate-800 border-none focus:outline-none"
                  />
                </div>

                <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-xl p-4 text-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-[20px]">pin_drop</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-indigo-300 font-bold uppercase">Current Target Pin</span>
                      <p className="text-xs font-bold text-white">{address}</p>
                      <p className="text-[10px] text-slate-300 font-mono">
                        GPS: {coords[0].toFixed(4)}° N, {coords[1].toFixed(4)}° W
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-indigo-600">info</span>
                  Location has been synchronized with the live map canvas.
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Details & Severity */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Add Details & Severity</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Provide context to fine-tune route safety penalties.
                </p>
              </div>

              {/* Severity Scale 1-5 */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Severity Level (Impact on Routing)</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {([1, 2, 3, 4, 5] as const).map((sev) => {
                    const isSelected = severity === sev;
                    const label =
                      sev === 1 ? 'Minor' : sev === 2 ? 'Low' : sev === 3 ? 'Moderate' : sev === 4 ? 'High' : 'Critical';
                    return (
                      <button
                        key={sev}
                        type="button"
                        onClick={() => setSeverity(sev)}
                        className={`py-2 rounded-xl border flex flex-col items-center gap-0.5 transition-all ${
                          isSelected
                            ? sev >= 4
                              ? 'bg-red-600 text-white border-red-700 shadow-md font-bold'
                              : 'bg-[#451ebb] text-white border-[#451ebb] shadow-md font-bold'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span className="text-sm font-extrabold">{sev}</span>
                        <span className="text-[9px] uppercase tracking-wider">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">Description (Optional)</label>
                  <span className="text-[10px] text-slate-400">{description.length}/500</span>
                </div>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe lighting condition, individuals, or physical obstacles..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:ring-2 focus:ring-[#451ebb] focus:bg-white focus:outline-none resize-none transition-colors"
                />
              </div>

              {/* Time Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-slate-500 text-[18px]">schedule</span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Happened within the last hour?</p>
                    <p className="text-[10px] text-slate-500">
                      Recent reports have 100% mathematical weight and decay gracefully over 48h.
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={happenedNow}
                  onChange={(e) => setHappenedNow(e.target.checked)}
                  className="w-4 h-4 text-[#451ebb] rounded focus:ring-[#451ebb]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as any)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as any)}
              className="px-5 py-2.5 rounded-xl bg-[#451ebb] hover:bg-[#3816a0] text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all"
            >
              <span>Continue</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5 transition-all active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                  <span>Syncing Anonymous Report...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px]">send</span>
                  <span>Submit Anonymous Report</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
