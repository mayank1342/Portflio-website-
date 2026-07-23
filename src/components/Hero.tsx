import React, { useState } from 'react';
import { Bus, Navigation, Sparkles, Play, FileText, ArrowRight, Activity, Cpu, ShieldCheck, Zap, Users, Clock, Flame } from 'lucide-react';
import { CityName } from '../types';

interface HeroProps {
  onOpenDemoModal: () => void;
  onNavigateTab: (tab: string) => void;
  selectedCity: CityName;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal, onNavigateTab, selectedCity }) => {
  const [source, setSource] = useState('Anand Vihar ISBT');
  const [destination, setDestination] = useState('Nehru Place');
  const [transportType, setTransportType] = useState('Electric Bus');

  return (
    <div className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-20 border-b border-slate-800">
      {/* Background Animated Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-teal-500/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Grid Overlay Line Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs text-emerald-300 font-medium shadow-xl shadow-emerald-950/50 backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-bold text-white">YatraAI Enterprise v4.2</span>
            <span className="text-slate-500">|</span>
            <span className="text-emerald-400">Next-Gen Mobility Engine for Indian Cities</span>
          </div>
        </div>

        {/* Hero Main Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
            AI-Powered Smart Public Transport Platform for{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
              India
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            Transforming buses, metro systems, and public transportation with Artificial Intelligence, real-time GPS tracking, predictive analytics, and smart passenger experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenDemoModal}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Book a Demo</span>
            </button>

            <button
              onClick={onOpenDemoModal}
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-100 font-bold text-sm border border-slate-700 hover:border-slate-600 transition-all flex items-center gap-2 shadow-lg"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              <span>Request Proposal</span>
            </button>

            <button
              onClick={() => onNavigateTab('live-tracking')}
              className="px-6 py-3.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 font-bold text-sm border border-blue-500/30 hover:border-blue-500/50 transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-blue-300" />
              <span>Watch Live Demo</span>
            </button>
          </div>
        </div>

        {/* Quick Search & AI Route Planner Card */}
        <div className="mt-10 max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl relative z-10">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Instant AI Transit Planner ({selectedCity})
              </span>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
              Live ETA Precision: 98.4%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 font-semibold block mb-1">Boarding From</label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                placeholder="Source Stop / Metro Station"
              />
            </div>

            <div>
              <label className="text-[11px] text-slate-400 font-semibold block mb-1">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                placeholder="Destination"
              />
            </div>

            <div>
              <label className="text-[11px] text-slate-400 font-semibold block mb-1">Transit Mode</label>
              <select
                value={transportType}
                onChange={(e) => setTransportType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-semibold focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="Electric Bus">Electric Bus (Zero Emission)</option>
                <option value="City Bus">AC City Express Bus</option>
                <option value="Metro">Metro Rail Line</option>
                <option value="BRTS">BRTS Express Corridor</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between pt-2 border-t border-slate-800/80">
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Next EV Bus arriving in <strong className="text-emerald-400">4 mins</strong> (Seats Available: 16)</span>
            </div>

            <button
              onClick={() => onNavigateTab('book-ticket')}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-emerald-400 transition-colors shadow-md shadow-emerald-500/20"
            >
              <span>Search & Book Pass</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Visual Section with Animated Bus Cards & GPS Telematics */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Live Fleet Simulation */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 relative overflow-hidden group hover:border-emerald-500/50 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Bus className="w-4 h-4 animate-bounce" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Active Bus DL-01-PC-5341</h4>
                  <p className="text-[10px] text-slate-400">DTC-534A ➔ Ring Road Express</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Live GPS 34 km/h
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Next Stop:</span>
                <span className="font-semibold text-white">Lajpat Nagar Metro</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">ETA Calculation:</span>
                <span className="font-bold text-emerald-400">4 mins (Precise)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Seat Occupancy:</span>
                <span className="text-blue-300 font-medium">Medium (29 / 45 Occupied)</span>
              </div>
            </div>
          </div>

          {/* Card 2: AI Delay Prediction */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 relative overflow-hidden group hover:border-blue-500/50 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">AI Delay Predictor Engine</h4>
                  <p className="text-[10px] text-slate-400">Weather & Traffic Model</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                96% Confidence
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Signal Bottleneck:</span>
                <span className="text-amber-400 font-semibold">Bellandur Junction</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Predicted Delay:</span>
                <span className="text-amber-300 font-bold">+5 mins (Flyover Work)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Auto Reroute:</span>
                <span className="text-emerald-400 font-medium">Eco Lane Bypassed</span>
              </div>
            </div>
          </div>

          {/* Card 3: Smart City Carbon Savings */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 relative overflow-hidden group hover:border-teal-500/50 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Impact Analytics ({selectedCity})</h4>
                  <p className="text-[10px] text-slate-400">Public Transport Telematics</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                Real-Time KPI
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Daily Passengers:</span>
                <span className="text-white font-bold">4.8 Million</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Diesel Saved:</span>
                <span className="text-emerald-400 font-bold">142,000 Liters / Day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">CO2 Offsets:</span>
                <span className="text-teal-300 font-bold">340 Tons Daily</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Ticker */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-extrabold text-white">14,200+</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Smart Buses & Metro Cars Tracked</div>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-emerald-400">98.4%</div>
            <div className="text-xs text-slate-400 font-medium mt-1">ETA Calculation Precision</div>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-blue-400">4.8M+</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Daily Indian Passengers Served</div>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-teal-300">28.4%</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Fleet Fuel & Battery Saved</div>
          </div>
        </div>
      </div>
    </div>
  );
};
