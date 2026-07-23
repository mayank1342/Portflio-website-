import React, { useState } from 'react';
import {
  Cpu, Zap, Users, Compass, AlertTriangle, ShieldCheck, RefreshCw, Sparkles, CheckCircle2,
  ArrowRight, Activity, Wrench, Train, Bus, Footprints, Ticket, QrCode, GitMerge, ChevronDown,
  ChevronUp, Check, Clock, MapPin, X, Sliders
} from 'lucide-react';
import { AIRouteOption, CityName, RouteLeg } from '../types';
import { MOCK_AI_ROUTES } from '../data/mockTransportData';

interface AIModulesPanelProps {
  selectedCity: CityName;
}

export const AIModulesPanel: React.FC<AIModulesPanelProps> = ({ selectedCity }) => {
  const [activeSubTab, setActiveSubTab] = useState<'delay' | 'crowd' | 'route' | 'maintenance'>('delay');

  // Simulator State: Delay Prediction
  const [weather, setWeather] = useState('Heavy Rain');
  const [traffic, setTraffic] = useState('Heavy');
  const [festival, setFestival] = useState('Ganesh Chaturthi Procession');
  const [timeOfDay, setTimeOfDay] = useState('Peak Evening (5 PM - 8 PM)');
  const [isPredictingDelay, setIsPredictingDelay] = useState(false);
  const [predictedDelayResult, setPredictedDelayResult] = useState<any>({
    predictedDelayMin: 14,
    delaySeverity: 'High',
    riskFactors: ['Heavy Monsoonal Rain', 'Ganesh Festival Procession Congestion', 'Peak Evening Hour'],
    aiAdvice: 'Recommend rerouting Bus 534A via Eastern Peripheral Expressway bypass lane.',
    confidencePercent: 96,
  });

  // Simulator State: AI Route Recommendation
  const [origin, setOrigin] = useState('Anand Vihar ISBT');
  const [destination, setDestination] = useState('Nehru Place');
  const [routePreference, setRoutePreference] = useState<'FASTEST' | 'CHEAPEST' | 'LEAST_CROWDED' | 'ECO_FRIENDLY' | 'MULTI_MODAL'>('MULTI_MODAL');
  const [allowMetro, setAllowMetro] = useState(true);
  const [allowBus, setAllowBus] = useState(true);
  const [allowAuto, setAllowAuto] = useState(true);
  const [routeOptions, setRouteOptions] = useState<AIRouteOption[]>(MOCK_AI_ROUTES);
  const [isOptimizingRoute, setIsOptimizingRoute] = useState(false);
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>('r-1');
  const [unifiedPassModalRoute, setUnifiedPassModalRoute] = useState<AIRouteOption | null>(null);
  const [isBookingPass, setIsBookingPass] = useState(false);
  const [passBookedSuccess, setPassBookedSuccess] = useState(false);

  // Run Delay Prediction API Call
  const handleRunDelayPrediction = async () => {
    setIsPredictingDelay(true);
    try {
      const res = await fetch('/api/ai/predict-delay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          busNumber: 'DL-01-PC-5341',
          routeCode: 'DTC-534A',
          weather,
          trafficLevel: traffic,
          festivalEvent: festival,
          timeOfDay,
        }),
      });
      const data = await res.json();
      setPredictedDelayResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsPredictingDelay(false);
    }
  };

  // Run Route Optimizer API Call
  const handleRunRouteOptimizer = async () => {
    setIsOptimizingRoute(true);
    try {
      const res = await fetch('/api/ai/optimize-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin,
          destination,
          city: selectedCity,
          preference: routePreference,
          allowMetro,
          allowBus,
          allowAuto,
        }),
      });
      const data = await res.json();
      if (data.recommendedRoute) {
        const newRoute: AIRouteOption = {
          id: `r-ai-${Date.now()}`,
          title: data.recommendedRoute.title || 'AI Multi-Modal Journey',
          tag: data.recommendedRoute.tag || (routePreference as any),
          routeSummary: `${origin} ➔ ${destination}`,
          durationMin: data.recommendedRoute.durationMin || 28,
          transfers: data.recommendedRoute.transfers ?? 1,
          fareRs: data.recommendedRoute.fareRs || 35,
          crowdLevel: data.recommendedRoute.crowdLevel || 'Low',
          co2SavingsKg: data.recommendedRoute.co2SavedKg || 3.5,
          isMultiModal: data.recommendedRoute.isMultiModal ?? true,
          modesUsed: data.recommendedRoute.modesUsed || ['Metro', 'Walk', 'Bus'],
          interchangeHub: data.recommendedRoute.interchangeHub || `${origin} Multi-Modal Transport Hub`,
          steps: data.recommendedRoute.steps || [
            `Board Metro at ${origin}`,
            `Transfer via covered skywalk`,
            `Board Electric Bus to ${destination}`
          ],
          legs: data.recommendedRoute.legs
        };
        setRouteOptions([newRoute, ...MOCK_AI_ROUTES]);
        setExpandedRouteId(newRoute.id);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsOptimizingRoute(false);
    }
  };

  const renderModeIcon = (mode: string) => {
    switch (mode) {
      case 'Metro':
        return <Train className="w-3.5 h-3.5 text-indigo-400" />;
      case 'Bus':
        return <Bus className="w-3.5 h-3.5 text-emerald-400" />;
      case 'Walk':
        return <Footprints className="w-3.5 h-3.5 text-sky-400" />;
      case 'Auto':
        return <span className="text-xs">🛺</span>;
      case 'BRTS':
        return <Zap className="w-3.5 h-3.5 text-teal-400" />;
      default:
        return <Compass className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const renderModeBadgeStyle = (mode: string) => {
    switch (mode) {
      case 'Metro':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
      case 'Bus':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'Walk':
        return 'bg-sky-500/20 text-sky-300 border-sky-500/30';
      case 'Auto':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'BRTS':
        return 'bg-teal-500/20 text-teal-300 border-teal-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-bold">
                <Cpu className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                AI Transport Intelligence & Predictive Engines
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Live algorithmic simulations for delay predictions, overcrowding detection, route recommendations, and fleet maintenance.
            </p>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveSubTab('delay')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeSubTab === 'delay' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Delay Predictor
            </button>
            <button
              onClick={() => setActiveSubTab('crowd')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeSubTab === 'crowd' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Overcrowding AI
            </button>
            <button
              onClick={() => setActiveSubTab('route')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeSubTab === 'route' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Route Recommender
            </button>
            <button
              onClick={() => setActiveSubTab('maintenance')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeSubTab === 'maintenance' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Predictive Maintenance
            </button>
          </div>
        </div>

        {/* SUB TAB 1: AI Delay & Traffic Predictor */}
        {activeSubTab === 'delay' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>Simulate Delay Conditions</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Weather Condition</label>
                  <select
                    value={weather}
                    onChange={(e) => setWeather(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Clear">Clear Sky</option>
                    <option value="Heavy Rain">Heavy Monsoonal Rain</option>
                    <option value="Dense Fog">Dense Winter Fog</option>
                    <option value="Waterlogging">Waterlogged Underpass</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Road Traffic Level</label>
                  <select
                    value={traffic}
                    onChange={(e) => setTraffic(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Normal">Normal Smooth Traffic</option>
                    <option value="Moderate">Moderate Congestion</option>
                    <option value="Heavy">Heavy Peak Hour Gridlock</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Festival / Public Event</label>
                  <select
                    value={festival}
                    onChange={(e) => setFestival(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="None">None (Regular Day)</option>
                    <option value="Ganesh Chaturthi Procession">Ganesh Chaturthi Procession</option>
                    <option value="Diwali Shopping Rush">Diwali Shopping Rush</option>
                    <option value="Marathon / VIP Movement">Marathon / VIP Road Closure</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Time of Day</label>
                  <select
                    value={timeOfDay}
                    onChange={(e) => setTimeOfDay(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Morning Peak (8 AM - 11 AM)">Morning Peak (8 AM - 11 AM)</option>
                    <option value="Midday (12 PM - 4 PM)">Midday (12 PM - 4 PM)</option>
                    <option value="Peak Evening (5 PM - 8 PM)">Peak Evening (5 PM - 8 PM)</option>
                    <option value="Late Night (9 PM - 12 AM)">Late Night (9 PM - 12 AM)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleRunDelayPrediction}
                disabled={isPredictingDelay}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
              >
                {isPredictingDelay ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Running AI Neural Network...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Calculate AI Delay Prediction</span>
                  </>
                )}
              </button>
            </div>

            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-base font-extrabold text-white">AI Prediction Output</h3>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                    Confidence: {predictedDelayResult?.confidencePercent || 96}%
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400">Predicted Delay Duration</div>
                    <div className="text-3xl font-black text-amber-400 mt-1">
                      +{predictedDelayResult?.predictedDelayMin || 14} <span className="text-sm font-normal text-slate-300">mins</span>
                    </div>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400">Delay Risk Level</div>
                    <div className="text-xl font-extrabold text-red-400 mt-2">
                      {predictedDelayResult?.delaySeverity || 'High Delay'}
                    </div>
                  </div>
                </div>

                {/* Risk Factors */}
                <div className="mt-6 space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Identified Risk Factors</h4>
                  <div className="space-y-1.5">
                    {predictedDelayResult?.riskFactors?.map((rf: string, i: number) => (
                      <div key={i} className="text-xs text-slate-200 bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                        <span>{rf}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Advice */}
                <div className="mt-6 bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-xs text-emerald-300">
                  <div className="font-extrabold flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span>AI Recommended Action for Transport Authority</span>
                  </div>
                  <p>{predictedDelayResult?.aiAdvice}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB TAB 2: AI Overcrowding Detection Engine */}
        {activeSubTab === 'crowd' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-white">AI Camera & Door Sensor Overcrowding Detector</h3>
                <p className="text-xs text-slate-400">Computer vision telemetry tracking passenger density in real-time across fleet doors.</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/30 text-xs font-bold">
                Auto Alert Threshold: &gt; 85% Capacity
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { status: 'Empty', occupancy: '12%', count: '5 Passengers', color: 'text-slate-400 border-slate-800 bg-slate-950' },
                { status: 'Low', occupancy: '35%', count: '16 Passengers', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
                { status: 'High', occupancy: '82%', count: '48 Passengers', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
                { status: 'Full / Overcrowded', occupancy: '98%', count: '64 Passengers', color: 'text-red-400 border-red-500/40 bg-red-500/15' },
              ].map((c, i) => (
                <div key={i} className={`p-4 rounded-2xl border ${c.color} space-y-2`}>
                  <div className="text-xs font-bold uppercase tracking-wider">{c.status}</div>
                  <div className="text-2xl font-black">{c.occupancy}</div>
                  <div className="text-xs text-slate-300">{c.count}</div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
                    <div className="bg-current h-full" style={{ width: c.occupancy }} />
                  </div>
                </div>
              ))}
            </div>

            {/* AI Action Alert Simulation */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-white">Overcrowding Trigger: Bus BEST-C12 (Dadar Station)</div>
                  <p className="text-xs text-slate-400">Standing capacity exceeded by 35%. AI auto-dispatched standby Bus BEST-C12B from Depot #4.</p>
                </div>
              </div>

              <span className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs whitespace-nowrap">
                Standby Bus Deployed
              </span>
            </div>
          </div>
        )}

        {/* SUB TAB 3: AI Route Recommendation Engine */}
        {activeSubTab === 'route' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                  <GitMerge className="w-4 h-4 text-emerald-400" />
                  <span>AI Multi-Modal Route Recommender</span>
                </h3>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                  Bus + Metro Combined
                </span>
              </div>

              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Origin Terminal / Station</label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                      placeholder="e.g. Anand Vihar ISBT"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Destination Hub</label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-teal-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                      placeholder="e.g. Nehru Place"
                    />
                  </div>
                </div>

                {/* Multi-Modal Transit Mode Toggles */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                  <div className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Allowed Multi-Modal Networks</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setAllowMetro(!allowMetro)}
                      className={`py-1.5 px-2 rounded-lg border flex items-center justify-center gap-1 font-bold text-[11px] transition-all ${
                        allowMetro ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50' : 'bg-slate-900 border-slate-800 text-slate-500 line-through'
                      }`}
                    >
                      <Train className="w-3 h-3" />
                      <span>Metro</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAllowBus(!allowBus)}
                      className={`py-1.5 px-2 rounded-lg border flex items-center justify-center gap-1 font-bold text-[11px] transition-all ${
                        allowBus ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50' : 'bg-slate-900 border-slate-800 text-slate-500 line-through'
                      }`}
                    >
                      <Bus className="w-3 h-3" />
                      <span>Bus</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAllowAuto(!allowAuto)}
                      className={`py-1.5 px-2 rounded-lg border flex items-center justify-center gap-1 font-bold text-[11px] transition-all ${
                        allowAuto ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-slate-900 border-slate-800 text-slate-500 line-through'
                      }`}
                    >
                      <span>🛺</span>
                      <span>Auto</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Priority Strategy</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'MULTI_MODAL', label: '🔀 Multi-Modal' },
                      { id: 'FASTEST', label: '⚡ Fastest' },
                      { id: 'CHEAPEST', label: '💰 Cheapest' },
                      { id: 'ECO_FRIENDLY', label: '🌱 Eco-Friendly' },
                    ].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setRoutePreference(p.id as any)}
                        className={`py-2 px-2.5 rounded-xl border font-bold text-xs transition-colors ${
                          routePreference === p.id
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={handleRunRouteOptimizer}
                disabled={isOptimizingRoute}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
              >
                {isOptimizingRoute ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Calculating Multi-Modal AI Path...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Suggest Optimal Multi-Modal Journey</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Side: Route Suggestions List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Suggested Multi-Modal & Direct Options ({routeOptions.length})
                </h4>
                <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Real-time Transit Connection Sync</span>
                </span>
              </div>

              {routeOptions.map((route) => {
                const isExpanded = expandedRouteId === route.id;

                return (
                  <div
                    key={route.id}
                    className={`bg-slate-900 border rounded-2xl p-5 space-y-4 transition-all ${
                      route.isMultiModal
                        ? 'border-slate-800 hover:border-emerald-500/60'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Route Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10px] border ${
                              route.tag === 'MULTI_MODAL'
                                ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                                : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                            }`}
                          >
                            {route.tag === 'MULTI_MODAL' ? '🔀 MULTI-MODAL' : route.tag}
                          </span>

                          {route.isMultiModal && (
                            <span className="px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 text-[10px] font-semibold">
                              {route.transfers} Transfer Hub
                            </span>
                          )}

                          <h4 className="text-sm font-extrabold text-white">{route.title}</h4>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <div className="text-right">
                          <span className="text-lg font-black text-emerald-400">₹{route.fareRs}</span>
                          <span className="text-xs text-slate-400 ml-1.5 font-medium">{route.durationMin} mins</span>
                        </div>
                      </div>
                    </div>

                    {/* Multi-Modal Modes Flow Banner */}
                    {route.modesUsed && route.modesUsed.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap bg-slate-950/70 p-2.5 rounded-xl border border-slate-800">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mr-1">Journey Flow:</span>
                        {route.modesUsed.map((m, mIdx) => (
                          <React.Fragment key={mIdx}>
                            <span className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border flex items-center gap-1 ${renderModeBadgeStyle(m)}`}>
                              {renderModeIcon(m)}
                              <span>{m}</span>
                            </span>
                            {mIdx < route.modesUsed!.length - 1 && (
                              <ArrowRight className="w-3 h-3 text-slate-600 shrink-0" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    )}

                    {/* Interchange Hub Callout */}
                    {route.interchangeHub && (
                      <div className="text-xs text-indigo-300 bg-indigo-950/40 border border-indigo-500/30 p-2.5 rounded-xl flex items-center gap-2">
                        <GitMerge className="w-4 h-4 text-indigo-400 shrink-0" />
                        <div>
                          <strong className="text-white">Seamless Transfer Hub:</strong> {route.interchangeHub}
                        </div>
                      </div>
                    )}

                    {/* Leg Breakdown Timeline */}
                    {route.legs && route.legs.length > 0 ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-slate-400 font-bold border-b border-slate-800/60 pb-1">
                          <span>Multi-Modal Segment Legs ({route.legs.length})</span>
                          <button
                            onClick={() => setExpandedRouteId(isExpanded ? null : route.id)}
                            className="text-emerald-400 hover:underline text-[11px] flex items-center gap-1"
                          >
                            <span>{isExpanded ? 'Hide Details' : 'Show Detailed Timeline'}</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        </div>

                        {isExpanded && (
                          <div className="space-y-2.5 pt-1">
                            {route.legs.map((leg, legIdx) => (
                              <div
                                key={leg.id || legIdx}
                                className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 relative"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border flex items-center gap-1 ${renderModeBadgeStyle(leg.mode)}`}>
                                      {renderModeIcon(leg.mode)}
                                      <span>{leg.mode}</span>
                                    </span>
                                    <span className="text-xs font-bold text-white">{leg.title}</span>
                                    {leg.routeNumberOrLine && (
                                      <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                                        {leg.routeNumberOrLine}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-emerald-400 font-bold">
                                    {leg.fareRs > 0 ? `₹${leg.fareRs}` : 'Free Transfer'} • {leg.durationMin} mins
                                  </div>
                                </div>

                                <div className="text-xs text-slate-300 flex items-center gap-2 pl-1">
                                  <span className="text-slate-400">{leg.fromStop}</span>
                                  <ArrowRight className="w-3 h-3 text-emerald-400 shrink-0" />
                                  <span className="text-white font-semibold">{leg.toStop}</span>
                                </div>

                                {leg.frequencyOrEta && (
                                  <div className="text-[11px] text-teal-300 flex items-center gap-1.5 pl-1 font-medium">
                                    <Clock className="w-3 h-3 text-teal-400" />
                                    <span>{leg.frequencyOrEta}</span>
                                  </div>
                                )}

                                {leg.instructions && (
                                  <div className="text-[11px] text-slate-400 bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
                                    💡 {leg.instructions}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Fallback Simple Steps */
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs text-slate-300">
                        {route.steps.map((step, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full bg-slate-800 text-[10px] font-bold text-emerald-400 flex items-center justify-center shrink-0">
                              {sIdx + 1}
                            </span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Card Footer Actions */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 text-[11px] text-slate-400 border-t border-slate-800/80">
                      <div className="flex items-center gap-3">
                        <span>Transfers: <strong className="text-white">{route.transfers}</strong></span>
                        <span>Crowd: <strong className="text-white">{route.crowdLevel}</strong></span>
                        <span className="text-teal-300 font-bold">🌱 Saves {route.co2SavingsKg} kg CO2</span>
                      </div>

                      <button
                        onClick={() => {
                          setUnifiedPassModalRoute(route);
                          setPassBookedSuccess(false);
                        }}
                        className="py-2 px-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow transition-all flex items-center justify-center gap-1.5"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                        <span>Book Multi-Modal Single Pass (₹{route.fareRs})</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUB TAB 4: Predictive Fleet Maintenance Diagnostics */}
        {activeSubTab === 'maintenance' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-amber-400" />
                  <span>AI Predictive Fleet Maintenance Diagnostic</span>
                </h3>
                <p className="text-xs text-slate-400">Sensor analytics predicting mechanical component wear before vehicle breakdowns occur.</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                Zero Mid-Route Failure SLA
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { component: 'Front Brake Pads', bus: 'TN-01-N-3788', health: 42, failureDays: 3, urgency: 'High', action: 'Replace pads in night shift' },
                { component: 'Engine Cooling Unit', bus: 'MH-01-CV-1204', health: 68, failureDays: 8, urgency: 'Medium', action: 'Coolant flush & filter swap' },
                { component: 'EV Battery Cells', bus: 'DL-01-PC-5341', health: 88, failureDays: 24, urgency: 'Low', action: 'Thermal balance check' },
                { component: 'Air Conditioner', bus: 'KA-01-F-8890', health: 71, failureDays: 5, urgency: 'Medium', action: 'Compressor gas line service' },
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-white">{item.component}</span>
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      item.urgency === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {item.urgency} Urgency
                    </span>
                  </div>

                  <div className="text-xs text-slate-400">Vehicle: <strong className="text-slate-200">{item.bus}</strong></div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">Health Score</span>
                      <span className="font-bold text-white">{item.health}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.health < 50 ? 'bg-red-500' : item.health < 75 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                        style={{ width: `${item.health}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-[11px] text-amber-300 font-semibold bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                    Predicted failure in {item.failureDays} days: {item.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* UNIFIED MULTI-MODAL QR PASS BOOKING MODAL */}
      {unifiedPassModalRoute && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setUnifiedPassModalRoute(null)}
              className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-bold">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white">Unified Multi-Modal Pass</h3>
                <p className="text-xs text-slate-400">Single digital QR pass valid across both Metro & Bus networks.</p>
              </div>
            </div>

            {!passBookedSuccess ? (
              <div className="space-y-4 text-xs">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <div className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">Journey Summary</div>
                  <div className="text-sm font-extrabold text-white">{unifiedPassModalRoute.title}</div>
                  <div className="text-emerald-400 font-semibold">{unifiedPassModalRoute.routeSummary}</div>

                  {unifiedPassModalRoute.interchangeHub && (
                    <div className="text-[11px] text-indigo-300 bg-indigo-950/40 p-2 rounded-lg border border-indigo-500/20 mt-1">
                      🔁 Interchange: {unifiedPassModalRoute.interchangeHub}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 text-slate-300">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Total Journey Fare</span>
                    <strong className="text-emerald-400 text-base font-black">₹{unifiedPassModalRoute.fareRs}</strong>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Estimated Duration</span>
                    <strong className="text-white text-base font-black">{unifiedPassModalRoute.durationMin} Mins</strong>
                  </div>
                </div>

                <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-300 text-[11px]">
                  ✨ Includes unlimited transfer entry at all connected Metro gates & Bus turnstiles within 90 minutes.
                </div>

                <button
                  onClick={() => {
                    setIsBookingPass(true);
                    setTimeout(() => {
                      setIsBookingPass(false);
                      setPassBookedSuccess(true);
                    }, 1200);
                  }}
                  disabled={isBookingPass}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  {isBookingPass ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generating Unified QR Pass...</span>
                    </>
                  ) : (
                    <>
                      <QrCode className="w-4 h-4" />
                      <span>Confirm & Issue Combined QR Ticket (₹{unifiedPassModalRoute.fareRs})</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="text-center space-y-4 py-4">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-black text-white">Unified Multi-Modal Pass Issued!</h4>
                  <p className="text-xs text-slate-400 mt-1">Pass ID: YATRA-MULTI-2026-9042</p>
                </div>

                {/* QR Code Graphic Simulation */}
                <div className="bg-white p-4 rounded-2xl w-44 h-44 mx-auto flex flex-col items-center justify-center space-y-1 shadow-xl">
                  <QrCode className="w-32 h-32 text-slate-950" />
                  <span className="text-[9px] font-black tracking-widest text-slate-900">YATRA-PASS-VALID</span>
                </div>

                <p className="text-xs text-emerald-400 font-semibold">
                  Valid for 1 Metro Entry + 1 Bus Entry + Skywalk Gate Pass
                </p>

                <button
                  onClick={() => setUnifiedPassModalRoute(null)}
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs transition-all"
                >
                  Close & View Active Tickets
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
