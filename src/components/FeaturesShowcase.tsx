import React, { useState } from 'react';
import { Bus, MapPin, Cpu, Users, Smartphone, MessageSquare, AlertCircle, UserCheck, LayoutDashboard, Sparkles, CheckCircle2, ShieldCheck, Zap, ArrowRight, Gauge } from 'lucide-react';

interface FeaturesShowcaseProps {
  onNavigateTab: (tab: string) => void;
}

export const FeaturesShowcase: React.FC<FeaturesShowcaseProps> = ({ onNavigateTab }) => {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);

  const features = [
    {
      id: 'live-tracking',
      title: 'Live Bus Tracking & Sub-Second GPS',
      icon: Bus,
      tagline: 'Real-time GPS telemetry, high-precision ETA calculation, speed meters, and stop history.',
      details: [
        'Real-time GPS satellite updates (refreshing every 2 seconds)',
        'Accurate ETA calculation factoring in live traffic speed',
        'Live vehicle speed & heading compass telematics',
        'Interactive route stop history and arrival timelines'
      ],
      ctaText: 'Open Live GPS Map',
      tabTarget: 'live-tracking'
    },
    {
      id: 'ai-route-opt',
      title: 'AI Route & Transit Optimization',
      icon: Cpu,
      tagline: 'Dynamic route planning that optimizes travel time, reduces traffic congestion, and cuts fuel usage.',
      details: [
        'Traffic-aware dynamic routing powered by Gemini AI algorithms',
        'Fuel and battery conservation recommendations for electric buses',
        'Reduced commuter travel time by up to 24% in peak hours',
        'Automatic green corridor signal priority integration'
      ],
      ctaText: 'Test AI Optimization',
      tabTarget: 'ai-modules'
    },
    {
      id: 'delay-prediction',
      title: 'AI Delay & Bottleneck Prediction',
      icon: Zap,
      tagline: 'Machine learning model predicting transit delays before they occur with clear confidence scores.',
      details: [
        'Considers weather (heavy rain, fog), festival traffic, and accidents',
        'Calculates predicted delay duration in minutes and confidence %',
        'Sends proactive passenger notifications prior to bus arrival',
        'Recommends instant alternative Metro/Bus transfer options'
      ],
      ctaText: 'Try Delay Simulator',
      tabTarget: 'ai-modules'
    },
    {
      id: 'crowd-prediction',
      title: 'AI Crowd Density & Heat Maps',
      icon: Users,
      tagline: 'Real-time passenger density classification: Empty, Low, Medium, High, and Full.',
      details: [
        'Visual heat maps for transport authorities to re-allocate buses',
        'AI camera sensor feed passenger counting at bus doors',
        'Alerts state transport operators during overcrowding spikes',
        'Helps passengers choose less crowded buses for a peaceful trip'
      ],
      ctaText: 'View Crowd Engine',
      tabTarget: 'ai-modules'
    },
    {
      id: 'smart-seats',
      title: 'Smart Seat & Standing Availability',
      icon: Gauge,
      tagline: 'Live seat meters displaying available, reserved, and standing passenger capacity.',
      details: [
        'Real-time total vs. available seats count updated live',
        'Dedicated breakdown for women, elderly, and reserved seats',
        'Standing passenger density indicators',
        'Live seat reservation integration via passenger app'
      ],
      ctaText: 'Book Available Seats',
      tabTarget: 'book-ticket'
    },
    {
      id: 'passenger-app',
      title: 'Passenger Mobile App & QR Tickets',
      icon: Smartphone,
      tagline: 'All-in-one digital transit app with UPI payments, digital QR tickets, and saved favorite routes.',
      details: [
        'Instant digital QR ticket pass with offline validator',
        'Seamless Indian UPI payments (Google Pay, PhonePe, Paytm, BHIM)',
        'Favorite route bookmarking & live arrival notifications',
        'Digital transit wallet balance & carbon footprint rewards'
      ],
      ctaText: 'Launch Passenger App',
      tabTarget: 'passenger-portal'
    },
    {
      id: 'ai-chatbot',
      title: 'Multilingual Gemini AI Assistant',
      icon: MessageSquare,
      tagline: 'Natural-language chatbot answering queries in English, Hindi, Marathi, Tamil, Bengali & Gujarati.',
      details: [
        'Answers: "When is my next bus?", "How to reach Connaught Place?"',
        'Explains delay causes and suggests alternative routes',
        'Provides instant fare breakdown and ticket booking links',
        'Available 24/7 via mobile app, web, and WhatsApp integration'
      ],
      ctaText: 'Ask AI Chatbot',
      tabTarget: 'ai-modules'
    },
    {
      id: 'smart-complaints',
      title: 'Smart Complaint & Grievance Engine',
      icon: AlertCircle,
      tagline: 'Passenger feedback portal with image upload, GPS location tagging, and status updates.',
      details: [
        'Categories: Late bus, driver misbehavior, cleanliness, AC failure, safety',
        'Auto-assigns grievances to depot managers with SLA tracking',
        'Live tracking timeline for passengers from submission to resolution',
        'AI sentiment audit for transport department quality control'
      ],
      ctaText: 'Lodge Complaint',
      tabTarget: 'complaints'
    },
    {
      id: 'driver-dashboard',
      title: 'Driver Telematics & Safety Score',
      icon: UserCheck,
      tagline: 'Empower bus drivers with turn-by-turn navigation, attendance, fuel score, and safety alerts.',
      details: [
        'Assigned route schedule & GPS navigation interface',
        'AI driving score based on smooth braking, acceleration & speed',
        'Passenger count sensor feed & duty attendance logs',
        'Instant Emergency SOS button connected to city control center'
      ],
      ctaText: 'Open Driver Workspace',
      tabTarget: 'driver-workspace'
    },
    {
      id: 'admin-dashboard',
      title: 'Transport Authority Operations Command',
      icon: LayoutDashboard,
      tagline: 'Executive Smart City dashboard for state transport corporations and metro authorities.',
      details: [
        'Overview of active fleet, daily ridership, revenue & route efficiency',
        'Live GPS map with fuel consumption and carbon emission savings',
        'Complaint resolution SLA analytics and depot rankings',
        'Predictive fleet maintenance diagnostics'
      ],
      ctaText: 'Open Admin Command',
      tabTarget: 'admin-suite'
    }
  ];

  const currentFeature = features[activeFeatureIndex];

  return (
    <section className="bg-slate-900/90 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ENTERPRISE MOBILITY PLATFORM</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Complete Suite of <span className="text-emerald-400">AI Public Transport</span> Solutions
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Designed to meet the stringent operational demands of Indian Smart Cities, State Transport Corporations, and Metro Authorities.
          </p>
        </div>

        {/* Feature Grid Selector + Detailed Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Feature List Buttons */}
          <div className="lg:col-span-5 space-y-2 bg-slate-950 p-3 rounded-2xl border border-slate-800 max-h-[580px] overflow-y-auto">
            {features.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeFeatureIndex === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveFeatureIndex(idx)}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 border ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border-emerald-500/50 text-white shadow-lg'
                      : 'bg-slate-900/50 border-slate-800/80 text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <div className={`p-2 rounded-lg mt-0.5 ${
                    isSelected ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{item.tagline}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Feature Spotlight Card */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[520px]">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-black shadow-lg shadow-emerald-500/20">
                  <currentFeature.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px] font-extrabold border border-emerald-500/20">
                    FEATURE SPOTLIGHT
                  </span>
                  <h3 className="text-2xl font-black text-white mt-1">{currentFeature.title}</h3>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed font-medium">
                {currentFeature.tagline}
              </p>

              {/* Bullet Highlights */}
              <div className="space-y-3 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Core Enterprise Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200">
                  {currentFeature.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Footer */}
            <div className="pt-6 border-t border-slate-800 flex items-center justify-between relative z-10 mt-6">
              <span className="text-xs text-slate-400 font-medium">
                Deployed & Tested for Indian Conditions
              </span>

              <button
                onClick={() => onNavigateTab(currentFeature.tabTarget)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-transform hover:scale-105"
              >
                <span>{currentFeature.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
