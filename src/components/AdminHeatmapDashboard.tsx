import React, { useState } from 'react';
import { IncidentReport, SafeZone } from '../types';

interface AdminHeatmapDashboardProps {
  incidents: IncidentReport[];
  safeZones: SafeZone[];
  onDispatchUnit: (incidentId: string) => void;
  onBroadcastAlert: (message: string) => void;
  onClose: () => void;
}

export const AdminHeatmapDashboard: React.FC<AdminHeatmapDashboardProps> = ({
  incidents,
  safeZones,
  onDispatchUnit,
  onBroadcastAlert,
  onClose
}) => {
  const [timeFilter, setTimeFilter] = useState<'24h' | 'week' | 'night'>('24h');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dispatchedIds, setDispatchedIds] = useState<Record<string, boolean>>({});
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastText, setBroadcastText] = useState('Campus Advisory: Additional safety patrols dispatched to North Quad corridor.');
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  const filteredIncidents = incidents.filter((inc) => {
    if (categoryFilter !== 'all' && inc.category !== categoryFilter) return false;
    if (timeFilter === '24h' && inc.hoursAgo > 24) return false;
    if (timeFilter === 'night' && inc.timeOfDay !== 'night') return false;
    return true;
  });

  const handleDispatch = (id: string) => {
    setDispatchedIds((prev) => ({ ...prev, [id]: true }));
    onDispatchUnit(id);
  };

  const handleSendBroadcast = () => {
    onBroadcastAlert(broadcastText);
    setBroadcastSuccess(true);
    setTimeout(() => {
      setBroadcastSuccess(false);
      setShowBroadcastModal(false);
    }, 2000);
  };

  return (
    <div className="absolute inset-0 z-30 flex flex-col md:flex-row pointer-events-none">
      {/* Floating Top Title Bar for Admin */}
      <div className="absolute top-3 left-4 z-40 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-slate-200 p-3 pointer-events-auto flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">
          <span className="material-symbols-outlined text-[22px]">local_police</span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-extrabold text-sm text-slate-900">Authority Heatmap Command</h2>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              Live Feed
            </span>
          </div>
          <p className="text-[11px] text-slate-500">Law Enforcement & Campus Security Intelligence</p>
        </div>
      </div>

      {/* Floating Bottom Filter Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200 px-4 py-2.5 flex items-center gap-3 pointer-events-auto text-xs">
        <div className="flex items-center gap-1.5 font-bold text-slate-700">
          <span className="material-symbols-outlined text-[16px] text-[#451ebb]">schedule</span>
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value as any)}
            className="bg-slate-100 border-none rounded-lg px-2 py-1 font-semibold text-slate-800 focus:ring-1 focus:ring-[#451ebb] cursor-pointer"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="week">Past Week</option>
            <option value="night">Night Shift (8PM - 6AM)</option>
          </select>
        </div>

        <div className="w-px h-5 bg-slate-200" />

        <div className="flex items-center gap-1.5 font-bold text-slate-700">
          <span className="material-symbols-outlined text-[16px] text-amber-600">filter_alt</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-100 border-none rounded-lg px-2 py-1 font-semibold text-slate-800 focus:ring-1 focus:ring-[#451ebb] cursor-pointer"
          >
            <option value="all">All Incident Types</option>
            <option value="harassment">Harassment</option>
            <option value="lighting">Poor Lighting</option>
            <option value="suspicious">Suspicious Activity</option>
            <option value="isolation">Deserted Paths</option>
          </select>
        </div>
      </div>

      {/* Right Analytical Side Panel */}
      <aside className="w-full md:w-96 bg-white/95 backdrop-blur-md shadow-2xl border-l border-slate-200 flex flex-col z-30 pointer-events-auto ml-auto h-full overflow-hidden mt-16 md:mt-0">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900">Campus Safety Analytics</h3>
            <p className="text-xs text-slate-500">Real-time threat assessment</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 md:hidden"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {/* Bento Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-[#451ebb] text-[20px]">directions_car</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Patrolling
                </span>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-black text-slate-900">12</div>
                <p className="text-[11px] text-slate-500 font-semibold">Active Units on Beat</p>
              </div>
            </div>

            <div className="bg-red-50/60 border border-red-200 rounded-2xl p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-red-600 text-[20px]">emergency</span>
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
              </div>
              <div className="mt-2">
                <div className="text-2xl font-black text-red-700">{filteredIncidents.length}</div>
                <p className="text-[11px] text-red-900 font-semibold">Active Hazard Flags</p>
              </div>
            </div>
          </div>

          {/* High-Risk Zones Analytics */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">
              Priority Risk Zones (Decay-Weighted)
            </h4>
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 space-y-2.5">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-slate-800">N Sheffield Underpass</span>
                  <span className="text-red-600 font-extrabold">85% Risk Index</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-red-600 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-slate-800">Kenmore Back Alley</span>
                  <span className="text-orange-600 font-extrabold">64% Risk Index</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '64%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-slate-800">Library Quad (Night Section)</span>
                  <span className="text-amber-600 font-extrabold">42% Risk Index</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: '42%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Live Incident Dispatch Feed */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">
                Live Incident Queue ({filteredIncidents.length})
              </h4>
              <span className="text-[11px] font-bold text-[#451ebb]">Auto-Decaying</span>
            </div>

            <div className="space-y-2.5">
              {filteredIncidents.map((inc) => {
                const isDispatched = dispatchedIds[inc.id];
                return (
                  <div
                    key={inc.id}
                    className="p-3 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            inc.severity >= 4 ? 'bg-red-600' : 'bg-amber-500'
                          }`}
                        />
                        <h5 className="font-bold text-xs text-slate-900">{inc.title}</h5>
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold">{inc.hoursAgo}h ago</span>
                    </div>

                    <p className="text-[11px] text-slate-600 leading-relaxed">{inc.description}</p>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs">
                      <span className="text-[10px] font-semibold text-slate-500">
                        📍 {inc.address.split(',')[0]}
                      </span>

                      <button
                        onClick={() => handleDispatch(inc.id)}
                        disabled={isDispatched}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                          isDispatched
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-[#451ebb] hover:bg-[#3816a0] text-white active:scale-95 shadow-xs'
                        }`}
                      >
                        {isDispatched ? '✓ Unit Dispatched' : 'Dispatch Patrol'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Broadcast Alert CTA */}
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() => setShowBroadcastModal(true)}
            className="w-full bg-red-600 hover:bg-red-700 active:scale-95 text-white font-extrabold py-3 rounded-2xl shadow-md flex items-center justify-center gap-2 text-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">campaign</span>
            <span>Broadcast Campus / Public Alert</span>
          </button>
        </div>
      </aside>

      {/* Broadcast Modal */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 pointer-events-auto">
          <div className="bg-white rounded-3xl p-5 max-w-md w-full shadow-2xl border border-red-300 space-y-4">
            <div className="flex items-center gap-2 text-red-600 font-extrabold">
              <span className="material-symbols-outlined text-[24px]">campaign</span>
              <h3 className="text-base">Broadcast Safety Advisory</h3>
            </div>

            <p className="text-xs text-slate-600">
              This message will be broadcasted to all active SafeRoute app users in this municipal / campus radius.
            </p>

            <textarea
              rows={3}
              value={broadcastText}
              onChange={(e) => setBroadcastText(e.target.value)}
              className="w-full p-3 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none"
            />

            {broadcastSuccess ? (
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold text-center">
                ✓ Advisory broadcasted to 1,420 active users!
              </div>
            ) : (
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => setShowBroadcastModal(false)}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendBroadcast}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl shadow-md"
                >
                  Send Advisory Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
