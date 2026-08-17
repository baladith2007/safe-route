import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { IncidentReport, RouteOption, SafeZone, TimeOfDay } from '../types';

interface MapViewProps {
  center: [number, number];
  zoom: number;
  origin: [number, number];
  destination: [number, number];
  routes: RouteOption[];
  selectedRouteId: string;
  onSelectRoute: (id: string) => void;
  safeZones: SafeZone[];
  incidents: IncidentReport[];
  timeOfDay: TimeOfDay;
  showHeatmap: boolean;
  showSafeZones: boolean;
  showStreetlights: boolean;
  showIncidents: boolean;
  userLiveCoords?: [number, number];
  isSOSActive?: boolean;
  isReportingLocation?: boolean;
  reportingCoords?: [number, number];
  onPickReportingLocation?: (coords: [number, number]) => void;
  onUpvoteIncident?: (id: string) => void;
}

export const MapView: React.FC<MapViewProps> = ({
  center,
  zoom,
  origin,
  destination,
  routes,
  selectedRouteId,
  onSelectRoute,
  safeZones,
  incidents,
  timeOfDay,
  showHeatmap,
  showSafeZones,
  showStreetlights,
  showIncidents,
  userLiveCoords,
  isSOSActive,
  isReportingLocation,
  reportingCoords,
  onPickReportingLocation,
  onUpvoteIncident
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: center,
        zoom: zoom,
        zoomControl: false
      });

      L.control.zoom({ position: 'topleft' }).addTo(map);

      // Clean Light CartoDB tile layer for crisp modern navigation feel
      const tileUrl = timeOfDay === 'night' 
        ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png' 
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
      }).addTo(map);

      layerGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;

      // Handle map click for incident location picking
      map.on('click', (e: L.LeafletMouseEvent) => {
        if (onPickReportingLocation) {
          onPickReportingLocation([e.latlng.lat, e.latlng.lng]);
        }
      });
    }

    return () => {
      // Keep map instance alive across rerenders for smooth panning
    };
  }, []);

  // Update center/zoom when city changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(center, zoom, { animate: true, duration: 1 });
    }
  }, [center, zoom]);

  // Redraw overlays (routes, markers, safe zones, hazards, heatmap)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layers = layerGroupRef.current;
    if (!map || !layers) return;

    layers.clearLayers();

    // 1. Heatmap / Risk Contours (for Admin or Heatmap toggle)
    if (showHeatmap) {
      // Render simulated risk density bubbles
      incidents.forEach(inc => {
        const radius = inc.severity * 65;
        const color = inc.severity >= 4 ? '#ba1a1a' : inc.severity === 3 ? '#ea580c' : '#eab308';
        
        L.circle([inc.lat, inc.lng], {
          radius: radius,
          color: color,
          fillColor: color,
          fillOpacity: 0.28,
          weight: 1,
          dashArray: '4, 4'
        }).addTo(layers);
      });

      // Safe Corridor buffers (Emerald green glowing buffers)
      safeZones.forEach(sz => {
        L.circle([sz.lat, sz.lng], {
          radius: 120,
          color: '#10b981',
          fillColor: '#10b981',
          fillOpacity: 0.18,
          weight: 1.5
        }).addTo(layers);
      });
    }

    // 2. Streetlight Density Layer (if toggled)
    if (showStreetlights) {
      routes.forEach(r => {
        const lightColor = r.type === 'safest' ? '#10b981' : r.type === 'balanced' ? '#eab308' : '#ef4444';
        L.polyline(r.coordinates, {
          color: lightColor,
          weight: 14,
          opacity: 0.22,
          lineCap: 'round'
        }).addTo(layers);
      });
    }

    // 3. Render Route Polylines
    routes.forEach(route => {
      const isSelected = route.id === selectedRouteId;
      const polyline = L.polyline(route.coordinates, {
        color: route.color,
        weight: isSelected ? 6 : 4,
        opacity: isSelected ? 1 : 0.45,
        dashArray: isSelected ? undefined : '6, 6',
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(layers);

      polyline.on('click', () => {
        onSelectRoute(route.id);
      });

      // Glow effect for selected safe route
      if (isSelected) {
        L.polyline(route.coordinates, {
          color: route.type === 'safest' ? '#5d3fd3' : route.color,
          weight: 10,
          opacity: 0.25,
          lineCap: 'round'
        }).addTo(layers);
      }
    });

    // 4. Origin & Destination Markers
    const startIcon = L.divIcon({
      className: 'custom-map-icon',
      html: `
        <div class="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
          <div class="w-8 h-8 rounded-full bg-[#451ebb] border-2 border-white shadow-lg flex items-center justify-center text-white">
            <span class="material-symbols-outlined text-[16px]">person</span>
          </div>
          <div class="absolute -bottom-5 bg-white text-[#191c1e] text-[10px] font-bold px-1.5 py-0.5 rounded shadow-md whitespace-nowrap border border-slate-200">Start</div>
        </div>
      `,
      iconSize: [32, 32]
    });
    L.marker(origin, { icon: startIcon }).addTo(layers);

    const destIcon = L.divIcon({
      className: 'custom-map-icon',
      html: `
        <div class="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
          <div class="w-8 h-8 rounded-full bg-[#ba1a1a] border-2 border-white shadow-lg flex items-center justify-center text-white">
            <span class="material-symbols-outlined text-[16px]">flag</span>
          </div>
          <div class="absolute -bottom-5 bg-white text-[#191c1e] text-[10px] font-bold px-1.5 py-0.5 rounded shadow-md whitespace-nowrap border border-slate-200">Destination</div>
        </div>
      `,
      iconSize: [32, 32]
    });
    L.marker(destination, { icon: destIcon }).addTo(layers);

    // 5. Safe Zones
    if (showSafeZones) {
      safeZones.forEach(sz => {
        const iconType = 
          sz.type === 'police' ? 'local_police' :
          sz.type === 'hospital' ? 'local_hospital' :
          sz.type === 'campus_security' ? 'security' : 'store';
        
        const bgColor = 
          sz.type === 'police' ? 'bg-[#004f26]' :
          sz.type === 'hospital' ? 'bg-blue-700' :
          sz.type === 'campus_security' ? 'bg-[#451ebb]' : 'bg-emerald-700';

        const safeZoneIcon = L.divIcon({
          className: 'custom-safe-zone-icon',
          html: `
            <div class="relative group cursor-pointer flex flex-col items-center -translate-x-1/2 -translate-y-1/2">
              <div class="w-8 h-8 rounded-full ${bgColor} text-white border-2 border-white shadow-md flex items-center justify-center animate-safe-pulse hover:scale-110 transition-transform">
                <span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">${iconType}</span>
              </div>
            </div>
          `,
          iconSize: [32, 32]
        });

        const marker = L.marker([sz.lat, sz.lng], { icon: safeZoneIcon }).addTo(layers);

        marker.bindPopup(`
          <div class="space-y-1.5 p-1 text-slate-800">
            <div class="flex items-center gap-1.5">
              <span class="text-xs px-1.5 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800 uppercase tracking-wider text-[10px]">Verified Safe Zone</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900">${sz.name}</h4>
            <p class="text-xs text-slate-600 flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px] text-slate-500">pin_drop</span> ${sz.address}
            </p>
            <p class="text-xs text-slate-600 flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px] text-slate-500">call</span> ${sz.phone}
            </p>
            <div class="pt-1.5 border-t border-slate-100 flex items-center justify-between">
              <span class="text-[11px] font-semibold text-emerald-700">🟢 24/7 Illuminated Hub</span>
              <a href="tel:${sz.phone}" class="text-[11px] bg-emerald-600 text-white px-2 py-1 rounded font-bold hover:bg-emerald-700">Call Hub</a>
            </div>
          </div>
        `);
      });
    }

    // 6. Hazard / Incident Markers
    if (showIncidents) {
      incidents.forEach(inc => {
        const isCritical = inc.severity >= 4;
        const iconName = 
          inc.category === 'harassment' ? 'record_voice_over' :
          inc.category === 'lighting' ? 'lightbulb' :
          inc.category === 'suspicious' ? 'visibility' : 'warning';

        const hazardIcon = L.divIcon({
          className: 'custom-hazard-icon',
          html: `
            <div class="relative cursor-pointer flex flex-col items-center -translate-x-1/2 -translate-y-1/2">
              <div class="w-7 h-7 rounded-md rotate-45 ${isCritical ? 'bg-[#ba1a1a]' : 'bg-amber-600'} text-white border-2 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                <span class="material-symbols-outlined -rotate-45 text-[15px]">${iconName}</span>
              </div>
            </div>
          `,
          iconSize: [28, 28]
        });

        const marker = L.marker([inc.lat, inc.lng], { icon: hazardIcon }).addTo(layers);

        marker.bindPopup(`
          <div class="space-y-2 p-1 text-slate-800">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${isCritical ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'} uppercase">
                ${inc.category.replace('_', ' ')} • Sev ${inc.severity}/5
              </span>
              <span class="text-[10px] text-slate-500">${inc.hoursAgo}h ago</span>
            </div>
            <h4 class="font-bold text-xs text-slate-900 leading-snug">${inc.title}</h4>
            <p class="text-[11px] text-slate-600">${inc.description}</p>
            <div class="text-[10px] bg-slate-50 p-1.5 rounded border border-slate-200 flex justify-between items-center text-slate-600">
              <span>Time-Decay Factor: <strong>${Math.round(Math.exp(- (Math.LN2 / 48) * inc.hoursAgo) * 100)}%</strong> active</span>
              <span class="font-semibold">👍 ${inc.upvotes} confirmed</span>
            </div>
          </div>
        `);
      });
    }

    // 7. Live User Location / SOS Animated Marker
    if (userLiveCoords) {
      const userIcon = L.divIcon({
        className: 'custom-user-icon',
        html: `
          <div class="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
            <div class="absolute -inset-4 ${isSOSActive ? 'bg-red-500/40 animate-sos-pulse' : 'bg-blue-500/30 animate-ping'} rounded-full"></div>
            <div class="w-6 h-6 rounded-full ${isSOSActive ? 'bg-red-600' : 'bg-[#451ebb]'} border-2 border-white shadow-xl flex items-center justify-center text-white z-10">
              <span class="material-symbols-outlined text-[13px]">${isSOSActive ? 'emergency' : 'my_location'}</span>
            </div>
          </div>
        `,
        iconSize: [24, 24]
      });
      L.marker(userLiveCoords, { icon: userIcon }).addTo(layers);
    }

    // 8. Incident Location Picker Marker
    if (isReportingLocation && reportingCoords) {
      const pickerIcon = L.divIcon({
        className: 'custom-picker-icon',
        html: `
          <div class="relative flex flex-col items-center -translate-x-1/2 -translate-y-1/2 animate-bounce">
            <div class="w-10 h-10 rounded-full bg-red-600 text-white border-2 border-white shadow-2xl flex items-center justify-center">
              <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">report</span>
            </div>
            <div class="bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded shadow mt-1 whitespace-nowrap">Tap map to move pin</div>
          </div>
        `,
        iconSize: [40, 40]
      });
      L.marker(reportingCoords, { icon: pickerIcon }).addTo(layers);
    }
  }, [
    routes,
    selectedRouteId,
    safeZones,
    incidents,
    showHeatmap,
    showSafeZones,
    showStreetlights,
    showIncidents,
    userLiveCoords,
    isSOSActive,
    isReportingLocation,
    reportingCoords,
    timeOfDay
  ]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
