import React, { useState } from 'react';
import { UserCheck, Bus, Navigation, Clock, ShieldCheck, Zap, AlertTriangle, PhoneCall, Gauge, CheckCircle2, Flame, Award, MapPin } from 'lucide-react';
import { CityName } from '../types';

interface DriverDashboardProps {
  selectedCity: CityName;
}

export const DriverDashboard: React.FC<DriverDashboardProps> = ({ selectedCity }) => {
  const [isCheckedIn, setIsCheckedIn] = useState(true);
  const [currentSpeed, setCurrentSpeed] = useState(38);
  const [isSosActive, setIsSosActive] = useState(false);

  const driverInfo = {
    name: 'Rajesh Kumar Sharma',
    driverId: 'DVR-88420',
    busNumber: 'DL-01-PC-5341',
    routeCode: 'DTC-534A',
    routeName: 'Anand Vihar ISBT ➔ Nehru Place Bus Terminal',
    shift: 'Morning Shift (06:00 AM - 02:30 PM)',
    batteryLevel: 78,
    passengerCount: 29,
    capacity: 45,
    aiSafetyScore: 94,
    smoothBrakingScore: 96,
    speedComplianceScore: 92,
  };

  const scheduleStops = [
    { stop: 'Anand Vihar ISBT', scheduled: '07:00 AM', status: 'Completed', delay: 'On Time' },
    { stop: 'IP Extension', scheduled: '07:15 AM', status: 'Completed', delay: 'On Time' },
    { stop: 'Mayur Vihar Phase-1', scheduled: '07:30 AM', status: 'Completed', delay: 'On Time' },
    { stop: 'Lajpat Nagar Metro Station', scheduled: '07:50 AM', status: 'NEXT STOP', delay: '+2 mins' },
    { stop: 'Nehru Place Bus Terminal', scheduled: '08:10 AM', status: 'Upcoming', delay: 'Scheduled' },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5 shadow-xl shadow-blue-600/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-white tracking-tight">{driverInfo.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30 text-xs font-mono font-bold">
                  {driverInfo.driverId}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Assigned Vehicle: <strong className="text-white">{driverInfo.busNumber}</strong> ({driverInfo.routeCode}) • {selectedCity}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* SOS Emergency Trigger */}
            <button
              onClick={() => setIsSosActive(!isSosActive)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${
                isSosActive
                  ? 'bg-red-600 text-white animate-pulse shadow-lg shadow-red-600/50'
                  : 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>{isSosActive ? 'SOS ALERT SENT TO CONTROL CENTER' : 'TRIGGER EMERGENCY SOS'}</span>
            </button>

            {/* Attendance Toggle */}
            <button
              onClick={() => setIsCheckedIn(!isCheckedIn)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isCheckedIn
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {isCheckedIn ? '● Duty Checked In' : 'Check In Duty'}
            </button>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400 font-medium">Live Vehicle Speed</div>
              <div className="text-2xl font-black text-white mt-1">{currentSpeed} <span className="text-xs text-slate-400 font-normal">km/h</span></div>
              <div className="text-[10px] text-emerald-400 mt-0.5">Speed Limit: 50 km/h (Compliant)</div>
            </div>
            <Gauge className="w-8 h-8 text-blue-400 opacity-80" />
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400 font-medium">EV Battery Charge</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">{driverInfo.batteryLevel}%</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Estimated Range: 142 km</div>
            </div>
            <Zap className="w-8 h-8 text-emerald-400 opacity-80" />
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400 font-medium">Passenger Counter</div>
              <div className="text-2xl font-black text-white mt-1">{driverInfo.passengerCount} / {driverInfo.capacity}</div>
              <div className="text-[10px] text-blue-300 mt-0.5">Door Sensor Auto Counter</div>
            </div>
            <Bus className="w-8 h-8 text-blue-400 opacity-80" />
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400 font-medium">AI Telematics Driving Score</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">{driverInfo.aiSafetyScore} / 100</div>
              <div className="text-[10px] text-teal-300 mt-0.5">Eligible for Monthly Safety Bonus</div>
            </div>
            <Award className="w-8 h-8 text-amber-400 opacity-80" />
          </div>
        </div>

        {/* Main Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Route Turn-by-Turn Stop Schedule */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-blue-400" />
                  <span>Route Navigation & Stop Timetable</span>
                </h3>
                <p className="text-xs text-slate-400">{driverInfo.routeName}</p>
              </div>
              <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 font-bold text-xs border border-blue-500/30">
                {driverInfo.shift}
              </span>
            </div>

            <div className="space-y-3">
              {scheduleStops.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border flex items-center justify-between text-xs transition-all ${
                    item.status === 'NEXT STOP'
                      ? 'bg-blue-600/20 border-blue-500/60 text-white ring-2 ring-blue-500/30'
                      : item.status === 'Completed'
                      ? 'bg-slate-950/60 border-slate-800 text-slate-400'
                      : 'bg-slate-950 border-slate-800 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${
                      item.status === 'Completed'
                        ? 'bg-emerald-500 text-slate-950'
                        : item.status === 'NEXT STOP'
                        ? 'bg-blue-500 text-white animate-pulse'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                      <div className="font-extrabold text-white text-sm">{item.stop}</div>
                      <div className="text-[11px] text-slate-400">Scheduled Arrival: {item.scheduled}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.status === 'NEXT STOP'
                        ? 'bg-blue-500 text-white'
                        : item.status === 'Completed'
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-teal-500/20 text-teal-300'
                    }`}>
                      {item.status}
                    </span>
                    <div className="text-[10px] text-emerald-400 font-semibold mt-1">{item.delay}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Driver Safety Score Breakdown & Telematics */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>AI Telematics & Driving Safety Score</span>
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Smooth Braking Compliance</span>
                  <span className="font-bold text-emerald-400">{driverInfo.smoothBrakingScore}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-emerald-500 h-full" style={{ width: `${driverInfo.smoothBrakingScore}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Speed Limit Adherence</span>
                  <span className="font-bold text-blue-400">{driverInfo.speedComplianceScore}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-blue-500 h-full" style={{ width: `${driverInfo.speedComplianceScore}%` }} />
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Driver Safety Status: OPTIMAL</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                No harsh acceleration or overspeeding detected during current shift. Battery regenerative braking efficiency is +12%.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
