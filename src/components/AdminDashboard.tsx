import React, { useState } from 'react';
import { LayoutDashboard, Bus, Users, IndianRupee, Activity, ShieldCheck, AlertCircle, Wrench, BarChart3, TrendingUp, Layers, CheckCircle2 } from 'lucide-react';
import { CityName, BusFleetItem } from '../types';

interface AdminDashboardProps {
  fleet: BusFleetItem[];
  selectedCity: CityName;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ fleet, selectedCity }) => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'revenue' | 'complaints' | 'maintenance'>('overview');

  return (
    <div className="bg-slate-950 text-white min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Command Center Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-600 to-indigo-600 p-0.5 shadow-xl shadow-purple-600/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-white tracking-tight">
                  State Transport Operations Command Center
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 text-xs font-bold">
                  {selectedCity} Division
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Integrated Smart City Telematics, Fleet Dispatch, Revenue Operations, and AI Analytics Dashboard.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              onClick={() => setSelectedTab('overview')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                selectedTab === 'overview' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Fleet Overview
            </button>
            <button
              onClick={() => setSelectedTab('revenue')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                selectedTab === 'revenue' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Revenue Analytics
            </button>
            <button
              onClick={() => setSelectedTab('complaints')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                selectedTab === 'complaints' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Grievance SLA
            </button>
            <button
              onClick={() => setSelectedTab('maintenance')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                selectedTab === 'maintenance' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              AI Maintenance
            </button>
          </div>
        </div>

        {/* Executive KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] text-slate-400 font-semibold">Total Fleet</div>
            <div className="text-2xl font-black text-white mt-1">1,240</div>
            <div className="text-[10px] text-emerald-400 mt-0.5">1,180 Active En Route</div>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] text-slate-400 font-semibold">Daily Passengers</div>
            <div className="text-2xl font-black text-emerald-400 mt-1">4.82 M</div>
            <div className="text-[10px] text-emerald-300 mt-0.5">+14% YoY Growth</div>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] text-slate-400 font-semibold">Daily Revenue</div>
            <div className="text-2xl font-black text-purple-300 mt-1">₹1.84 Cr</div>
            <div className="text-[10px] text-purple-400 mt-0.5">88% Digital UPI / Pass</div>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] text-slate-400 font-semibold">On-Time Index</div>
            <div className="text-2xl font-black text-blue-400 mt-1">94.2%</div>
            <div className="text-[10px] text-blue-300 mt-0.5">AI Delay Prediction</div>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] text-slate-400 font-semibold">CO2 Offset</div>
            <div className="text-2xl font-black text-teal-300 mt-1">340 Tons</div>
            <div className="text-[10px] text-teal-400 mt-0.5">Zero-Emission Fleet</div>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="text-[11px] text-slate-400 font-semibold">Complaint SLA</div>
            <div className="text-2xl font-black text-amber-400 mt-1">98.6%</div>
            <div className="text-[10px] text-amber-300 mt-0.5">Resolved in &lt; 24 hrs</div>
          </div>
        </div>

        {/* TAB CONTENT: Overview */}
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Passenger Demand per Hour Chart Visualizer */}
            <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-purple-400" />
                    <span>Hourly Commuter Traffic Curve ({selectedCity})</span>
                  </h3>
                  <p className="text-xs text-slate-400">Peak morning and evening congestion vs. bus dispatch deployment.</p>
                </div>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  Peak AM: 9 AM • Peak PM: 6 PM
                </span>
              </div>

              {/* Bar Chart Simulation */}
              <div className="h-56 flex items-end justify-between gap-2 pt-6 px-2">
                {[
                  { time: '6 AM', val: 25 },
                  { time: '7 AM', val: 55 },
                  { time: '8 AM', val: 85 },
                  { time: '9 AM', val: 100 },
                  { time: '10 AM', val: 78 },
                  { time: '11 AM', val: 50 },
                  { time: '12 PM', val: 42 },
                  { time: '1 PM', val: 38 },
                  { time: '2 PM', val: 45 },
                  { time: '3 PM', val: 52 },
                  { time: '4 PM', val: 68 },
                  { time: '5 PM', val: 92 },
                  { time: '6 PM', val: 98 },
                  { time: '7 PM', val: 88 },
                  { time: '8 PM', val: 60 },
                  { time: '9 PM', val: 35 },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="text-[9px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                      {bar.val}%
                    </div>
                    <div className="w-full bg-slate-950 rounded-t-lg overflow-hidden h-40 flex items-end">
                      <div
                        className="w-full bg-gradient-to-t from-purple-600 via-pink-500 to-emerald-400 rounded-t-lg transition-all group-hover:brightness-125"
                        style={{ height: `${bar.val}%` }}
                      />
                    </div>
                    <span className="text-[9px] font-mono text-slate-400">{bar.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Route Efficiency Ranking */}
            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <h3 className="text-base font-extrabold text-white flex items-center justify-between border-b border-slate-800 pb-3">
                <span>Route Efficiency Ranking</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </h3>

              <div className="space-y-3">
                {[
                  { route: 'DTC-534A (Delhi)', name: 'Anand Vihar ➔ Nehru Place', eff: '98.2%', riders: '84,000/day' },
                  { route: 'BMTC-500A (Bengaluru)', name: 'Silk Board ➔ ITPL', eff: '96.8%', riders: '112,000/day' },
                  { route: 'BEST-C12 (Mumbai)', name: 'Colaba ➔ Santacruz', eff: '95.4%', riders: '98,000/day' },
                  { route: 'TSRTC-222 (Hyderabad)', name: 'Koti ➔ Patancheru', eff: '94.1%', riders: '72,000/day' },
                ].map((r, idx) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-purple-600 text-white font-extrabold text-[10px] flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span>{r.route}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{r.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-emerald-400">{r.eff}</div>
                      <div className="text-[10px] text-slate-400">{r.riders}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: Revenue */}
        {selectedTab === 'revenue' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <h3 className="text-lg font-extrabold text-white">Digital Ticket & Fare Collection Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs text-slate-400">UPI / QR Pass Payments</div>
                <div className="text-2xl font-black text-emerald-400">₹1.42 Cr</div>
                <div className="text-xs text-slate-400">77% share of total daily collection</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs text-slate-400">Transit Wallet & Smart Cards</div>
                <div className="text-2xl font-black text-blue-400">₹31.2 Lakh</div>
                <div className="text-xs text-slate-400">17% share of total daily collection</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs text-slate-400">Cash / Conductor POS</div>
                <div className="text-2xl font-black text-amber-400">₹10.8 Lakh</div>
                <div className="text-xs text-slate-400">6% share (Target: &lt; 2% by Q4)</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: Grievances */}
        {selectedTab === 'complaints' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-white">Grievance Redressal SLA Performance</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span>Total Grievances Registered Today: <strong>42 Complaints</strong></span>
                <span className="text-emerald-400 font-bold">39 Resolved within SLA</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span>Average Resolution Time: <strong>3.4 Hours</strong></span>
                <span className="text-purple-300 font-bold">Target SLA: 24 Hours</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: Maintenance */}
        {selectedTab === 'maintenance' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-white">Predictive Maintenance Depot Servicing Schedule</h3>
            <div className="space-y-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="font-bold text-white">Bus TN-01-N-3788 (Brake Pad Wear)</span>
                  <div className="text-[10px] text-slate-400">Scheduled for Depot Shift #2 at 11:00 PM tonight</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-red-500/20 text-red-400 font-bold">High Priority</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
