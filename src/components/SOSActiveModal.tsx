import React, { useState, useEffect } from 'react';
import { EmergencyContact } from '../types';
import { playEmergencyAlarm, playWhistleSound, stopEmergencyAlarm } from '../utils/audioAlarm';

interface SOSActiveModalProps {
  contacts: EmergencyContact[];
  userCoords: [number, number];
  onStopSOS: () => void;
}

export const SOSActiveModal: React.FC<SOSActiveModalProps> = ({
  contacts,
  userCoords,
  onStopSOS
}) => {
  const [secondsActive, setSecondsActive] = useState(0);
  const [isSirenPlaying, setIsSirenPlaying] = useState(false);
  const [showReceiverPreview, setShowReceiverPreview] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [dispatchStatus, setDispatchStatus] = useState<'connecting' | 'assigned' | 'en_route'>('connecting');

  // Elapsed timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsActive(prev => prev + 1);
    }, 1000);

    const dispatchTimer1 = setTimeout(() => setDispatchStatus('assigned'), 4000);
    const dispatchTimer2 = setTimeout(() => setDispatchStatus('en_route'), 8000);

    return () => {
      clearInterval(timer);
      clearTimeout(dispatchTimer1);
      clearTimeout(dispatchTimer2);
      stopEmergencyAlarm();
    };
  }, []);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggleSiren = () => {
    if (isSirenPlaying) {
      stopEmergencyAlarm();
      setIsSirenPlaying(false);
    } else {
      playEmergencyAlarm();
      setIsSirenPlaying(true);
    }
  };

  const handleWhistle = () => {
    playWhistleSound();
  };

  const handleCopyLink = () => {
    const mockLink = `https://saferoute.app/track/sos-${Math.floor(100000 + Math.random() * 900000)}`;
    navigator.clipboard?.writeText(mockLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border-2 border-red-500 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Urgent Header */}
        <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center animate-pulse">
              <span className="material-symbols-outlined text-[24px]">emergency</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-lg tracking-tight">SOS PROTOCOL ACTIVE</h2>
                <span className="bg-white/20 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  Live GPS
                </span>
              </div>
              <p className="text-xs text-red-100">Broadcasting live coordinates & alerting contacts</p>
            </div>
          </div>

          <div className="text-right">
            <div className="font-mono text-xl font-black bg-black/30 px-3 py-1 rounded-xl border border-white/20 text-yellow-300">
              {formatTimer(secondsActive)}
            </div>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* Live Tracking Link Card */}
          <div className="bg-red-50/70 border border-red-200 rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-900 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                Public Live Tracking Link (Zero Install Required)
              </span>
              <button
                onClick={() => setShowReceiverPreview(!showReceiverPreview)}
                className="text-xs font-bold text-[#451ebb] hover:underline flex items-center gap-0.5"
              >
                <span>{showReceiverPreview ? 'Hide Receiver View' : 'Preview Receiver View'}</span>
                <span className="material-symbols-outlined text-[14px]">visibility</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={`https://saferoute.app/track/sos-live-gps?lat=${userCoords[0].toFixed(4)}&lng=${userCoords[1].toFixed(4)}`}
                className="bg-white border border-red-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-700 w-full focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1 shrink-0 transition-all"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {copiedLink ? 'check' : 'content_copy'}
                </span>
                <span>{copiedLink ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            {/* Receiver Preview simulation */}
            {showReceiverPreview && (
              <div className="bg-slate-900 text-white rounded-xl p-3 text-xs space-y-2 border border-slate-700">
                <div className="flex items-center justify-between border-b border-slate-700 pb-1.5">
                  <span className="font-bold text-red-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">phone_iphone</span>
                    Receiver Screen (No App Needed)
                  </span>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded">
                    🔋 86% Battery • 4G Connected
                  </span>
                </div>
                <p className="text-slate-300">
                  "🚨 Maya's Emergency Beacon is Active! Current GPS Pin: <strong>{userCoords[0].toFixed(5)}, {userCoords[1].toFixed(5)}</strong> (Updated 2s ago)"
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <a
                    href="tel:911"
                    className="flex-1 bg-red-600 text-white font-bold py-1.5 rounded-lg text-center flex items-center justify-center gap-1 hover:bg-red-700"
                  >
                    <span className="material-symbols-outlined text-[14px]">call</span>
                    Call Emergency 911
                  </a>
                  <a
                    href={`https://maps.google.com/?q=${userCoords[0]},${userCoords[1]}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-indigo-600 text-white font-bold py-1.5 rounded-lg text-center flex items-center justify-center gap-1 hover:bg-indigo-700"
                  >
                    <span className="material-symbols-outlined text-[14px]">map</span>
                    Open in Maps
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Sound & Deterrent Controls */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleToggleSiren}
              className={`p-3 rounded-2xl border-2 flex items-center justify-center gap-2 font-bold text-xs transition-all ${
                isSirenPlaying
                  ? 'bg-red-600 text-white border-red-700 shadow-lg animate-bounce'
                  : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isSirenPlaying ? 'volume_up' : 'campaign'}
              </span>
              <span>{isSirenPlaying ? 'Stop Loud Siren' : 'Play Loud Siren (85dB)'}</span>
            </button>

            <button
              onClick={handleWhistle}
              className="p-3 rounded-2xl border-2 border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center gap-2 font-bold text-xs transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">sports</span>
              <span>Blow Ultrasonic Whistle</span>
            </button>
          </div>

          {/* Emergency Dispatch & Notified Contacts */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                Notified Contacts & Authorities
              </h4>
              <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                SMS & WhatsApp Sent
              </span>
            </div>

            <div className="space-y-2">
              {/* Police Dispatch Status */}
              <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#451ebb] text-white flex items-center justify-center font-bold text-xs">
                    <span className="material-symbols-outlined text-[16px]">local_police</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-slate-900">Campus & Metro Police Dispatch</h5>
                    <p className="text-[11px] text-slate-500">
                      {dispatchStatus === 'connecting'
                        ? 'Broadcasting telemetry...'
                        : dispatchStatus === 'assigned'
                        ? 'Patrol Unit #14 Assigned'
                        : 'Patrol Car #14 En Route (ETA 3 mins)'}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-[#451ebb]">
                  {dispatchStatus === 'en_route' ? 'En Route' : 'Alerted'}
                </span>
              </div>

              {/* Personal Emergency Contacts */}
              {contacts.map((c) => (
                <div
                  key={c.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs">
                      {c.avatarInitials}
                    </div>
                    <div>
                      <h5 className="font-bold text-xs text-slate-900">{c.name}</h5>
                      <p className="text-[11px] text-slate-500">{c.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">check_circle</span>
                      {c.status === 'viewing' ? 'Viewing Map' : 'Delivered'}
                    </span>
                    <a
                      href={`tel:${c.phone}`}
                      className="p-1.5 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-700"
                    >
                      <span className="material-symbols-outlined text-[14px]">call</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Stop SOS Button */}
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() => {
              stopEmergencyAlarm();
              onStopSOS();
            }}
            className="w-full bg-white border-2 border-red-600 hover:bg-red-50 text-red-600 font-extrabold py-3 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 text-sm"
          >
            <span className="material-symbols-outlined text-[20px]">cancel</span>
            <span>STOP SOS / I AM SAFE NOW</span>
          </button>
        </div>
      </div>
    </div>
  );
};
