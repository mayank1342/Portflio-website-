import React, { useState } from 'react';
import { AlertCircle, FileText, Camera, MapPin, Send, CheckCircle2, Clock, ShieldCheck, Search, MessageSquare } from 'lucide-react';
import { SmartComplaint, CityName } from '../types';
import { INITIAL_COMPLAINTS } from '../data/mockTransportData';

interface SmartComplaintSectionProps {
  selectedCity: CityName;
}

export const SmartComplaintSection: React.FC<SmartComplaintSectionProps> = ({ selectedCity }) => {
  const [complaints, setComplaints] = useState<SmartComplaint[]>(INITIAL_COMPLAINTS);
  
  // Form State
  const [category, setCategory] = useState<SmartComplaint['category']>('Late Bus');
  const [busNumber, setBusNumber] = useState('DL-01-PC-5341');
  const [routeCode, setRouteCode] = useState('DTC-534A');
  const [location, setLocation] = useState('Central Silk Board, Bengaluru');
  const [description, setDescription] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('+91 98100 12345');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [submittedTrackingId, setSubmittedTrackingId] = useState<string | null>(null);
  const [searchTrackingId, setSearchTrackingId] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    const trackingId = `YATRA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newComplaint: SmartComplaint = {
      id: `cmp-${Date.now()}`,
      trackingId,
      category,
      busNumber,
      routeCode,
      description,
      location,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'SUBMITTED',
      assignedOfficer: `Depot Manager - ${selectedCity} Transport Division`,
      passengerPhone,
    };

    setComplaints([newComplaint, ...complaints]);
    setSubmittedTrackingId(trackingId);
    setDescription('');
    setImagePreview(null);
  };

  const trackedComplaint = complaints.find((c) => c.trackingId.toLowerCase() === searchTrackingId.toLowerCase());

  return (
    <div className="bg-slate-950 text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Title */}
        <div className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-red-500 to-amber-500 text-white font-bold">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Smart Passenger Complaint & Grievance Redressal Portal
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Submit grievances regarding delays, driver behavior, safety, cleanliness, or breakdowns with image proof and live status tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Complaint Submission Form */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
            <h3 className="text-base font-extrabold text-white flex items-center justify-between">
              <span>Lodge New Grievance</span>
              <span className="text-xs font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                SLA: 24h Resolution
              </span>
            </h3>

            {submittedTrackingId && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-xs text-emerald-300 space-y-1">
                <div className="font-extrabold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Complaint Successfully Lodged!</span>
                </div>
                <p>Your Grievance Tracking ID is: <strong className="text-white font-mono">{submittedTrackingId}</strong></p>
                <p className="text-[10px] text-slate-400">Assigned to Depot Quality Manager for immediate investigation.</p>
              </div>
            )}

            <form onSubmit={handleSubmitComplaint} className="space-y-4 text-xs">
              {/* Category */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Grievance Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Late Bus',
                    'Driver Misbehavior',
                    'Conductor Complaint',
                    'Vehicle Cleanliness',
                    'Safety Concern',
                    'Overcrowding',
                    'Bus Breakdown',
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat as any)}
                      className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all ${
                        category === cat
                          ? 'bg-red-500 text-white border-red-400 shadow'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bus & Route */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Bus Vehicle Number</label>
                  <input
                    type="text"
                    required
                    value={busNumber}
                    onChange={(e) => setBusNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Route Code</label>
                  <input
                    type="text"
                    required
                    value={routeCode}
                    onChange={(e) => setRouteCode(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Incident Location / Stop</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-red-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what happened..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-red-500 resize-none"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Attach Incident Photo (Optional)</label>
                <div className="flex items-center gap-3">
                  <label className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 cursor-pointer flex items-center gap-2">
                    <Camera className="w-4 h-4 text-red-400" />
                    <span>Upload Image</span>
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </label>
                  {imagePreview && (
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-700">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Phone */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Passenger Phone Number</label>
                <input
                  type="text"
                  required
                  value={passengerPhone}
                  onChange={(e) => setPassengerPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg shadow-red-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Grievance to Transport Authority</span>
              </button>
            </form>
          </div>

          {/* Right: Complaint Tracking Timeline & History */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
            <h3 className="text-base font-extrabold text-white flex items-center justify-between">
              <span>Track Complaint Status</span>
              <span className="text-xs font-bold text-slate-400">Live Resolution SLA</span>
            </h3>

            {/* Tracking Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchTrackingId}
                onChange={(e) => setSearchTrackingId(e.target.value)}
                placeholder="Enter Tracking ID e.g. YATRA-2026-8901..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            {/* Tracked Complaint Details */}
            {trackedComplaint ? (
              <div className="bg-slate-950 p-5 rounded-2xl border border-red-500/30 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-red-400">{trackedComplaint.trackingId}</span>
                    <h4 className="text-sm font-extrabold text-white">{trackedComplaint.category}</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-[10px] border border-amber-500/30">
                    {trackedComplaint.status}
                  </span>
                </div>

                <div className="text-xs text-slate-300 space-y-1">
                  <div>Bus: <strong className="text-white">{trackedComplaint.busNumber}</strong> ({trackedComplaint.routeCode})</div>
                  <div>Location: {trackedComplaint.location}</div>
                  <p className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-slate-300 italic mt-2">
                    "{trackedComplaint.description}"
                  </p>
                </div>

                {/* Timeline Progress */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase">Resolution Timeline</h5>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>1. Complaint Registered ({trackedComplaint.submittedAt})</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>2. Assigned to: {trackedComplaint.assignedOfficer}</span>
                    </div>
                    {trackedComplaint.resolutionNote ? (
                      <div className="flex items-center gap-2 text-emerald-300 font-bold bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <div>
                          <div>3. Action Taken:</div>
                          <p className="text-[11px] font-normal text-slate-200 mt-0.5">{trackedComplaint.resolutionNote}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-amber-400 font-medium">
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>3. Depot Inspection in progress...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Recent Grievances Log ({complaints.length})
                </div>
                {complaints.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => setSearchTrackingId(c.trackingId)}
                    className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 cursor-pointer hover:border-red-500/40 transition-colors flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-2">
                        <span>{c.category}</span>
                        <span className="text-[10px] font-mono text-red-400 bg-slate-900 px-1.5 py-0.2 rounded border border-slate-800">
                          {c.trackingId}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400">{c.busNumber} • {c.location}</div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
