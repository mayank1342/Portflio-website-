import React, { useState } from 'react';
import { Bus, MapPin, ShieldCheck, UserCheck, LayoutDashboard, Ticket, MessageSquare, PhoneCall, ChevronDown, Sparkles, Building2, Globe } from 'lucide-react';
import { CityName } from '../types';

interface HeaderProps {
  activeRole: 'passenger' | 'driver' | 'admin';
  setActiveRole: (role: 'passenger' | 'driver' | 'admin') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCity: CityName;
  setSelectedCity: (city: CityName) => void;
  onOpenDemoModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRole,
  setActiveRole,
  activeTab,
  setActiveTab,
  selectedCity,
  setSelectedCity,
  onOpenDemoModal,
}) => {
  const [selectedLang, setSelectedLang] = useState<'English' | 'Hindi' | 'Marathi' | 'Tamil' | 'Bengali'>('English');
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);

  const cities: CityName[] = [
    'Delhi NCR',
    'Mumbai',
    'Bengaluru',
    'Hyderabad',
    'Chennai',
    'Pune',
    'Kolkata',
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      {/* Top Smart City Info Banner */}
      <div className="bg-gradient-to-r from-emerald-900/80 via-blue-900/80 to-slate-900 px-4 py-1.5 text-xs flex justify-between items-center text-slate-300 border-b border-emerald-500/20">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-medium border border-emerald-500/30 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Ministry of Housing & Urban Affairs Compliant
          </span>
          <span className="hidden md:inline text-slate-400">
            Deployed across 18 State Transport Corporations & Smart Cities
          </span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <div className="flex items-center gap-1.5 text-slate-300">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value as any)}
              className="bg-slate-800/80 text-xs text-emerald-300 rounded px-2 py-0.5 border border-slate-700 outline-none cursor-pointer focus:border-emerald-500"
            >
              <option value="English">English</option>
              <option value="Hindi">हिंदी (Hindi)</option>
              <option value="Marathi">मराठी (Marathi)</option>
              <option value="Tamil">தமிழ் (Tamil)</option>
              <option value="Bengali">বাংলা (Bengali)</option>
            </select>
          </div>

          <button
            onClick={onOpenDemoModal}
            className="hidden sm:flex items-center gap-1 hover:text-emerald-300 transition-colors"
          >
            <Building2 className="w-3.5 h-3.5 text-blue-400" />
            <span>RFP & Govt Procurement</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-blue-600 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bus className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-300 bg-clip-text text-transparent">
                Yatra<span className="text-emerald-400">AI</span>
              </span>
              <span className="px-1.5 py-0.2 text-[10px] font-bold uppercase tracking-wider rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                India
              </span>
            </div>
            <p className="text-[10px] text-slate-400 -mt-1 hidden sm:block">
              Smart Transport Engine
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {[
            { id: 'home', label: 'Home' },
            { id: 'live-tracking', label: 'Live Tracking' },
            { id: 'ai-modules', label: 'AI Engine' },
            { id: 'book-ticket', label: 'Book Ticket' },
            { id: 'complaints', label: 'Complaints' },
            { id: 'about', label: 'About' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === item.id
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm shadow-emerald-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* City Selector & Role Switcher */}
        <div className="flex items-center space-x-3">
          {/* City Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 hover:border-slate-600 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold text-emerald-300">{selectedCity}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isCityDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
                  Select Smart City Region
                </div>
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      setIsCityDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-slate-800 transition-colors flex items-center justify-between ${
                      selectedCity === city ? 'text-emerald-400 font-bold bg-emerald-500/10' : 'text-slate-300'
                    }`}
                  >
                    <span>{city}</span>
                    {selectedCity === city && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View Role Switcher Pills */}
          <div className="bg-slate-800/90 p-1 rounded-xl border border-slate-700/80 flex items-center space-x-1">
            <button
              onClick={() => {
                setActiveRole('passenger');
                if (activeTab === 'driver' || activeTab === 'admin') setActiveTab('passenger-portal');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                activeRole === 'passenger'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Passenger Portal View"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Passenger</span>
            </button>

            <button
              onClick={() => {
                setActiveRole('driver');
                setActiveTab('driver-workspace');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                activeRole === 'driver'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Driver Portal View"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Driver</span>
            </button>

            <button
              onClick={() => {
                setActiveRole('admin');
                setActiveTab('admin-suite');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                activeRole === 'admin'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Transport Authority Admin Dashboard"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>

          {/* Book Demo Button */}
          <button
            onClick={onOpenDemoModal}
            className="hidden xl:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Book Demo</span>
          </button>
        </div>
      </div>
    </header>
  );
};
