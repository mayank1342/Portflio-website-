import React, { useState } from 'react';
import { Ticket as TicketIcon, QrCode, Wallet, Clock, Star, Bell, ShieldCheck, Zap, ArrowRight, CheckCircle2, Plus } from 'lucide-react';
import { CityName, Ticket } from '../types';

interface PassengerPortalProps {
  selectedCity: CityName;
  onNavigateTab: (tab: string) => void;
}

export const PassengerPortal: React.FC<PassengerPortalProps> = ({ selectedCity, onNavigateTab }) => {
  const [walletBalance, setWalletBalance] = useState(450);

  const activeTickets: Ticket[] = [
    {
      id: 'TKT-884102',
      passengerName: 'Ankit Verma',
      routeCode: 'DTC-534A',
      routeName: 'Anand Vihar ISBT ➔ Nehru Place Bus Terminal',
      city: selectedCity,
      sourceStop: 'Anand Vihar ISBT',
      destinationStop: 'Nehru Place Bus Terminal',
      fareAmountRs: 25,
      ticketType: 'Single Journey',
      busNumber: 'DL-01-PC-5341',
      bookingTime: '07:45 AM',
      validUntil: 'Today 11:59 PM',
      qrCodeData: 'YATRA-QR-884102',
      status: 'ACTIVE',
      passengerCount: 1,
      paymentMethod: 'Transit Wallet',
    }
  ];

  const travelHistory = [
    { id: 'h-1', date: '22 Jul 2026', route: 'Silk Board ➔ ITPL Whitefield (BMTC-500A)', fare: '₹35', status: 'Completed' },
    { id: 'h-2', date: '20 Jul 2026', route: 'Colaba ➔ Santacruz West (BEST-C12)', fare: '₹20', status: 'Completed' },
    { id: 'h-3', date: '18 Jul 2026', route: 'Koti ➔ Ameerpet Metro Line (TSRTC)', fare: '₹30', status: 'Completed' },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Portal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-0.5 shadow-xl shadow-emerald-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <TicketIcon className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-white tracking-tight">Passenger Mobility Hub</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                  {selectedCity}
                </span>
              </div>
              <p className="text-xs text-slate-400">Welcome back, Ankit Verma • Digital Pass & Transit Wallet</p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('book-ticket')}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 w-fit"
          >
            <TicketIcon className="w-4 h-4" />
            <span>Book New Ticket / Pass</span>
          </button>
        </div>

        {/* Top Cards: Transit Wallet & Green Rewards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Wallet */}
          <div className="bg-gradient-to-tr from-slate-900 to-slate-900/90 border border-emerald-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <Wallet className="w-4 h-4 text-emerald-400" />
                <span>Yatra Transit Wallet</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                UPI Linked
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Available Balance</div>
              <div className="text-3xl font-black text-emerald-400 mt-1">₹{walletBalance}</div>
            </div>

            <button
              onClick={() => setWalletBalance(walletBalance + 200)}
              className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs border border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Quick Top Up +₹200 via UPI</span>
            </button>
          </div>

          {/* Active Ticket Quick Badge */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-blue-400" />
                <span>Active Digital Pass</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                1 ACTIVE
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
              <div className="font-bold text-white">{activeTickets[0].routeName}</div>
              <div className="text-[11px] text-emerald-400 mt-1">{activeTickets[0].routeCode} • Bus {activeTickets[0].busNumber}</div>
            </div>

            <button
              onClick={() => onNavigateTab('book-ticket')}
              className="text-xs text-blue-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>View Full QR Pass Code</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Eco Carbon Savings */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-teal-400" />
                <span>Green Commuter Rewards</span>
              </span>
              <span className="text-[10px] text-amber-400 font-bold">Level 4 Hero</span>
            </div>

            <div>
              <div className="text-xs text-slate-400">Total CO2 Emissions Saved</div>
              <div className="text-2xl font-black text-teal-300 mt-1">42.8 kg CO2</div>
            </div>

            <div className="text-[11px] text-slate-400">
              Equivalent to planting <strong>2.4 urban trees</strong> by choosing Electric Buses!
            </div>
          </div>
        </div>

        {/* Travel History Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <h3 className="text-base font-extrabold text-white border-b border-slate-800 pb-3">
            Recent Travel History & Receipts
          </h3>

          <div className="space-y-2">
            {travelHistory.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-white">{item.route}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{item.date}</div>
                </div>

                <div className="text-right">
                  <div className="font-extrabold text-emerald-400">{item.fare}</div>
                  <div className="text-[10px] text-slate-400">{item.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
