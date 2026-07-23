import React, { useState, useEffect } from 'react';
import { BusFleetItem, CityName } from '../types';
import { Bus, MapPin, Compass, ShieldCheck, Zap, AlertTriangle, Layers, Search, RefreshCw, Users, Gauge, Clock, Eye } from 'lucide-react';

interface LiveTrackingMapProps {
  fleet: BusFleetItem[];
  selectedCity: CityName;
  onSelectBusForBooking?: (bus: BusFleetItem) => void;
}

export const LiveTrackingMap: React.FC<LiveTrackingMapProps> = ({
  fleet,
  selectedCity,
  onSelectBusForBooking,
}) => {
  const cityBuses = fleet.filter((b) => b.city === selectedCity || selectedCity === 'Delhi NCR');
  const [selectedBusId, setSelectedBusId] = useState<string>(cityBuses[0]?.id || fleet[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Map Layer Toggles
  const [showTraffic, setShowTraffic] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showMetroLines, setShowMetroLines] = useState(true);
  const [showStops, setShowStops] = useState(true);

  // Simulated GPS movement animation step
  const [simulationStep, setSimulationStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSimulationStep((prev) => (prev + 1) % 100);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const currentBus = fleet.find((b) => b.id === selectedBusId) || cityBuses[0] || fleet[0];

  const filteredBuses = cityBuses.filter(
    (b) =>
      b.busNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.routeCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.routeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-slate-950 text-white min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h2 className="text-2xl font-black text-white tracking-tight">
                Live GPS Telematics Map & Bus Fleet Tracker
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                {selectedCity}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Sub-second GPS telemetry refresh with AI predictive ETA calculation and crowd density heatmaps.
            </p>
          </div>

          {/* Layer Controls */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400 px-2 font-semibold flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              <span>Layers:</span>
            </span>

            <button
              onClick={() => setShowTraffic(!showTraffic)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                showTraffic ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400'
              }`}
            >
              Traffic Congestion
            </button>

            <button
              onClick={() => setShowMetroLines(!showMetroLines)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                showMetroLines ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' : 'text-slate-400'
              }`}
            >
              Metro Lines
            </button>

            <button
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                showHeatmap ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400'
              }`}
            >
              Crowd Heatmap
            </button>

            <button
              onClick={() => setShowStops(!showStops)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                showStops ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40' : 'text-slate-400'
              }`}
            >
              Bus Stops
            </button>
          </div>
        </div>

        {/* Map Container + Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Simulation Visual Canvas Area */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 relative min-h-[520px] flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Simulated Map Visual Graphic */}
            <div className="absolute inset-0 bg-slate-950 overflow-hidden rounded-2xl">
              {/* Map Background Grid representing city roads */}
              <svg className="w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="roadGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#334155" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#roadGrid)" />

                {/* Main Arterial Highway Lines */}
                <path d="M 50 120 Q 250 180 500 150 T 800 350" stroke="#0284c7" strokeWidth="6" fill="none" opacity="0.6" />
                <path d="M 100 450 Q 350 250 700 200" stroke="#10b981" strokeWidth="8" fill="none" opacity="0.7" />

                {/* Metro Lines Layer */}
                {showMetroLines && (
                  <path d="M 80 50 L 750 480" stroke="#a855f7" strokeWidth="4" strokeDasharray="8 6" fill="none" opacity="0.8" />
                )}

                {/* Traffic Congestion Highlight Overlays */}
                {showTraffic && (
                  <>
                    <path d="M 320 220 L 450 180" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
                    <path d="M 180 300 L 280 280" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
                  </>
                )}
              </svg>

              {/* Crowd Density Heatmap Simulation Blobs */}
              {showHeatmap && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/3 left-1/2 w-48 h-48 bg-red-500/25 rounded-full blur-2xl" />
                  <div className="absolute top-1/4 left-1/4 w-36 h-36 bg-amber-500/25 rounded-full blur-xl" />
                  <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-orange-500/20 rounded-full blur-xl" />
                </div>
              )}

              {/* Bus Stops Pins */}
              {showStops && currentBus?.stops && (
                <div className="absolute inset-0 pointer-events-none">
                  {currentBus.stops.map((stop, idx) => {
                    const posX = 15 + idx * 18;
                    const posY = 30 + (idx % 2 === 0 ? 15 : -10);
                    return (
                      <div
                        key={stop.id}
                        style={{ left: `${posX}%`, top: `${posY}%` }}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer pointer-events-auto"
                      >
                        <div className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                          stop.isPassed ? 'bg-slate-600' : 'bg-teal-400 animate-pulse'
                        }`}>
                          <div className="w-1 h-1 bg-slate-900 rounded-full" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-200 bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 rounded shadow mt-1 whitespace-nowrap">
                          {stop.name} ({stop.estimatedArrivalMin}m)
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Live Animated Buses on Map */}
              {filteredBuses.map((bus, idx) => {
                const isSelected = bus.id === currentBus?.id;
                // Compute moving offset based on simulation step
                const offset = (simulationStep + idx * 20) % 100;
                const leftPos = 15 + idx * 22 + (offset / 100) * 8;
                const topPos = 25 + (idx % 2 === 0 ? 20 : 35) + Math.sin((offset + idx * 10) / 10) * 5;

                return (
                  <div
                    key={bus.id}
                    onClick={() => setSelectedBusId(bus.id)}
                    style={{ left: `${leftPos}%`, top: `${topPos}%` }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-1000 z-20 ${
                      isSelected ? 'scale-125 z-30' : 'hover:scale-110 opacity-90'
                    }`}
                  >
                    {/* Live Pulse Ring */}
                    {isSelected && (
                      <div className="absolute -inset-2 bg-emerald-500/30 rounded-full animate-ping" />
                    )}

                    <div className={`p-2 rounded-xl shadow-2xl border flex items-center gap-1.5 backdrop-blur-md ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 border-white font-extrabold shadow-emerald-500/50'
                        : bus.isEV
                        ? 'bg-slate-900/95 text-emerald-400 border-emerald-500/50'
                        : 'bg-slate-900/95 text-blue-400 border-blue-500/50'
                    }`}>
                      <Bus className="w-4 h-4" />
                      <span className="text-xs font-black tracking-tight">{bus.busNumber.split('-').slice(0, 2).join('-')}</span>
                    </div>

                    {/* ETA Label Flag */}
                    <div className="mt-1 bg-slate-950/90 text-[10px] text-slate-200 font-bold px-1.5 py-0.5 rounded border border-slate-800 shadow text-center whitespace-nowrap">
                      {bus.nextStopEtaMin} min ETA • {bus.speedKmH} km/h
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Floating Live Telematics Status Bar overlay */}
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-950/90 backdrop-blur-md p-3 rounded-xl border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Compass className="w-5 h-5 animate-spin" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>GPS Telemetry Satellite Lock</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      LIVE 20Hz
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    City Region: <strong className="text-slate-200">{selectedCity}</strong> • Active Fleet: {filteredBuses.length} Vehicles
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Smooth Traffic</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Moderate</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  <span>Heavy Traffic</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar: Selected Bus Telematics Details + Fleet Search List */}
          <div className="space-y-4">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Bus Number or Route..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Selected Bus Telematics Card */}
            {currentBus && (
              <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-5 shadow-xl space-y-4 relative">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {currentBus.routeCode}
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-1">{currentBus.busNumber}</h3>
                    <p className="text-xs text-slate-400">{currentBus.routeName}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-black text-emerald-400">{currentBus.speedKmH} km/h</div>
                    <div className="text-[10px] text-slate-400">{currentBus.type}</div>
                  </div>
                </div>

                {/* Live Speed & Battery Telematics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs">
                    <div className="text-[10px] text-slate-400 flex items-center justify-between">
                      <span>Seat Availability</span>
                      <Users className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                    <div className="text-sm font-extrabold text-white mt-1">
                      {currentBus.availableSeats} / {currentBus.totalSeats} <span className="text-xs font-normal text-slate-400">Seats</span>
                    </div>
                    <div className="text-[10px] text-amber-400 mt-0.5">+ {currentBus.standingCount} Standing</div>
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs">
                    <div className="text-[10px] text-slate-400 flex items-center justify-between">
                      <span>{currentBus.isEV ? 'Battery State' : 'Fuel Level'}</span>
                      <Zap className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-sm font-extrabold text-emerald-400 mt-1">
                      {currentBus.batteryOrFuelPercent}%
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Status: {currentBus.maintenanceStatus}</div>
                  </div>
                </div>

                {/* AI Delay Risk Banner */}
                <div className={`p-3 rounded-xl border text-xs ${
                  currentBus.aiDelayRisk === 'On Time'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }`}>
                  <div className="flex items-center gap-1.5 font-bold">
                    <Clock className="w-4 h-4" />
                    <span>AI Risk Status: {currentBus.aiDelayRisk}</span>
                  </div>
                  {currentBus.aiDelayReason && (
                    <p className="text-[11px] text-slate-300 mt-1">{currentBus.aiDelayReason}</p>
                  )}
                  <div className="text-[10px] text-slate-400 mt-1">
                    AI Calculation Confidence: {currentBus.aiConfidencePercent}%
                  </div>
                </div>

                {/* Driver Info */}
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <div>
                    <div className="text-[10px] text-slate-400">Assigned Driver</div>
                    <div className="font-semibold text-slate-200">{currentBus.driverName}</div>
                  </div>
                  <div className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                    {currentBus.driverPhone}
                  </div>
                </div>

                {/* Action button */}
                {onSelectBusForBooking && (
                  <button
                    onClick={() => onSelectBusForBooking(currentBus)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Book Ticket on This Bus ({currentBus.routeCode})</span>
                  </button>
                )}
              </div>
            )}

            {/* Bus Fleet Selection List */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 max-h-[220px] overflow-y-auto space-y-2">
              <div className="text-[11px] uppercase font-bold text-slate-400 mb-2">
                Available Smart Buses ({filteredBuses.length})
              </div>
              {filteredBuses.map((bus) => (
                <div
                  key={bus.id}
                  onClick={() => setSelectedBusId(bus.id)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedBusId === bus.id
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold flex items-center gap-2">
                      <span>{bus.busNumber}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-emerald-300">
                        {bus.routeCode}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 truncate max-w-[180px]">{bus.routeName}</div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-400">{bus.nextStopEtaMin}m ETA</span>
                    <div className="text-[10px] text-slate-400">{bus.availableSeats} seats left</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
