import React, { useState } from 'react';
import { Ticket as TicketIcon, QrCode, CreditCard, ShieldCheck, Download, CheckCircle2, ArrowRight, Bus, RefreshCw, Smartphone, Sparkles, MapPin } from 'lucide-react';
import { CityName, Ticket } from '../types';

interface TicketBookingSectionProps {
  selectedCity: CityName;
}

export const TicketBookingSection: React.FC<TicketBookingSectionProps> = ({ selectedCity }) => {
  const [ticketType, setTicketType] = useState<'Single Journey' | 'Daily Pass' | 'Weekly Pass' | 'Monthly Pass'>('Single Journey');
  const [passengerName, setPassengerName] = useState('Ankit Verma');
  const [sourceStop, setSourceStop] = useState('Anand Vihar ISBT');
  const [destinationStop, setDestinationStop] = useState('Nehru Place Bus Terminal');
  const [passengerCount, setPassengerCount] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Transit Wallet'>('UPI');
  const [upiProvider, setUpiProvider] = useState<'Google Pay' | 'PhonePe' | 'Paytm' | 'BHIM'>('Google Pay');

  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState<Ticket | null>(null);

  const calculateFare = () => {
    let base = 25;
    if (ticketType === 'Daily Pass') base = 70;
    if (ticketType === 'Weekly Pass') base = 350;
    if (ticketType === 'Monthly Pass') base = 1100;
    return base * passengerCount;
  };

  const handleBookTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const newTicket: Ticket = {
        id: `TKT-${Math.floor(100000 + Math.random() * 900000)}`,
        passengerName,
        routeCode: 'DTC-534A',
        routeName: `${sourceStop} ➔ ${destinationStop}`,
        city: selectedCity,
        sourceStop,
        destinationStop,
        fareAmountRs: calculateFare(),
        ticketType,
        busNumber: 'DL-01-PC-5341',
        bookingTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        validUntil: 'Today 11:59 PM',
        qrCodeData: `YATRA-QR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        status: 'ACTIVE',
        passengerCount,
        paymentMethod,
      };

      setGeneratedTicket(newTicket);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Title */}
        <div className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-bold">
              <TicketIcon className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Instant Digital Ticket & Pass Booking Engine
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Book single tickets, daily passes, or monthly subscriptions across state transport buses & metro lines with UPI payments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Ticket Booking Form */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
            <h3 className="text-base font-extrabold text-white flex items-center justify-between">
              <span>Select Journey & Ticket Details</span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                {selectedCity} Transit
              </span>
            </h3>

            <form onSubmit={handleBookTicket} className="space-y-4 text-xs">
              {/* Ticket Type Selector */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Ticket / Pass Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Single Journey', 'Daily Pass', 'Weekly Pass', 'Monthly Pass'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setTicketType(cat)}
                      className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all ${
                        ticketType === cat
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Passenger Name */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Passenger Full Name</label>
                <input
                  type="text"
                  required
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  placeholder="Enter Name"
                />
              </div>

              {/* Origin & Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Boarding Stop</label>
                  <input
                    type="text"
                    required
                    value={sourceStop}
                    onChange={(e) => setSourceStop(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Destination Stop</label>
                  <input
                    type="text"
                    required
                    value={destinationStop}
                    onChange={(e) => setDestinationStop(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Passenger Count */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Number of Passengers</label>
                <div className="flex items-center gap-3 bg-slate-950 p-2 rounded-xl border border-slate-800 w-fit">
                  <button
                    type="button"
                    onClick={() => setPassengerCount(Math.max(1, passengerCount - 1))}
                    className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700"
                  >
                    -
                  </button>
                  <span className="text-sm font-extrabold text-white px-2">{passengerCount}</span>
                  <button
                    type="button"
                    onClick={() => setPassengerCount(Math.min(6, passengerCount + 1))}
                    className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Select Instant Payment</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'UPI', label: '📱 UPI Payment' },
                    { id: 'Credit Card', label: '💳 Credit/Debit Card' },
                    { id: 'Transit Wallet', label: '👛 Transit Wallet (₹450)' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentMethod(p.id as any)}
                      className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all ${
                        paymentMethod === p.id
                          ? 'bg-blue-600 text-white border-blue-400 shadow'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'UPI' && (
                  <div className="mt-3 bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-400 font-medium">Select UPI Provider:</span>
                    <div className="flex gap-1.5">
                      {(['Google Pay', 'PhonePe', 'Paytm', 'BHIM'] as const).map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setUpiProvider(app)}
                          className={`px-2 py-1 rounded text-[10px] font-bold ${
                            upiProvider === app ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Total Fare Breakdown */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-slate-400 text-xs">Total Amount Payable</span>
                  <div className="text-2xl font-black text-emerald-400">₹{calculateFare()}</div>
                </div>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs shadow-xl shadow-emerald-500/20 transition-all flex items-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generating QR Pass...</span>
                    </>
                  ) : (
                    <>
                      <QrCode className="w-4 h-4" />
                      <span>Pay ₹{calculateFare()} & Issue QR Ticket</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right: Issued Digital Ticket Pass Display */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative space-y-6">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <QrCode className="w-5 h-5 text-emerald-400" />
              <span>Digital QR Ticket Pass Preview</span>
            </h3>

            {generatedTicket ? (
              <div className="bg-slate-950 border-2 border-dashed border-emerald-500/50 rounded-2xl p-6 space-y-6 relative overflow-hidden shadow-2xl">
                {/* Top Pass Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-black text-xs">
                      YA
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white">YatraAI Digital Pass</h4>
                      <p className="text-[10px] text-slate-400">{generatedTicket.city} Transport Corp</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                    ● ACTIVE PASS
                  </span>
                </div>

                {/* Simulated QR Code Graphic */}
                <div className="flex flex-col items-center justify-center space-y-2 py-2">
                  <div className="w-44 h-44 bg-white p-3 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-slate-800 relative">
                    <svg className="w-full h-full text-slate-950" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="#ffffff" />
                      {/* Corner Position Detection Patterns */}
                      <rect x="5" y="5" width="30" height="30" fill="#020617" />
                      <rect x="10" y="10" width="20" height="20" fill="#ffffff" />
                      <rect x="15" y="15" width="10" height="10" fill="#020617" />

                      <rect x="65" y="5" width="30" height="30" fill="#020617" />
                      <rect x="70" y="10" width="20" height="20" fill="#ffffff" />
                      <rect x="75" y="15" width="10" height="10" fill="#020617" />

                      <rect x="5" y="65" width="30" height="30" fill="#020617" />
                      <rect x="10" y="70" width="20" height="20" fill="#ffffff" />
                      <rect x="15" y="75" width="10" height="10" fill="#020617" />

                      {/* Data Pattern Modules */}
                      <rect x="40" y="10" width="10" height="10" fill="#020617" />
                      <rect x="50" y="25" width="10" height="15" fill="#020617" />
                      <rect x="40" y="45" width="20" height="10" fill="#020617" />
                      <rect x="65" y="40" width="15" height="15" fill="#020617" />
                      <rect x="10" y="40" width="20" height="15" fill="#020617" />
                      <rect x="45" y="65" width="20" height="20" fill="#020617" />
                      <rect x="70" y="70" width="20" height="20" fill="#020617" />
                    </svg>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-emerald-400 tracking-wider">
                    {generatedTicket.id}
                  </span>
                </div>

                {/* Ticket Details Matrix */}
                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <div>
                    <span className="text-slate-400">Passenger:</span>
                    <div className="font-bold text-white">{generatedTicket.passengerName}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Category:</span>
                    <div className="font-bold text-emerald-400">{generatedTicket.ticketType}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Route Code:</span>
                    <div className="font-bold text-white">{generatedTicket.routeCode}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Amount Paid:</span>
                    <div className="font-bold text-emerald-300">₹{generatedTicket.fareAmountRs} ({generatedTicket.paymentMethod})</div>
                  </div>
                  <div className="col-span-2 border-t border-slate-800 pt-2">
                    <span className="text-slate-400">Journey Segment:</span>
                    <div className="font-bold text-white">{generatedTicket.routeName}</div>
                  </div>
                </div>

                {/* Print / Download Button */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => alert(`Downloading Digital QR Ticket PDF for Pass ${generatedTicket.id}...`)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>Download PDF Ticket</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
                <QrCode className="w-12 h-12 text-slate-600 mx-auto" />
                <h4 className="text-sm font-bold text-slate-300">No Active Ticket Booked</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Fill in your travel details on the left form to generate an instant digital QR ticket pass.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
