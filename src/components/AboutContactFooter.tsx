import React, { useState } from 'react';
import { Building2, Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Bus, Globe, Heart, ChevronDown } from 'lucide-react';
import { CityName } from '../types';

interface AboutContactFooterProps {
  onOpenDemoModal: () => void;
  selectedCity: CityName;
}

export const AboutContactFooter: React.FC<AboutContactFooterProps> = ({ onOpenDemoModal, selectedCity }) => {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does YatraAI integrate with existing State Transport Corporation buses?',
      a: 'YatraAI interfaces via standardized AIS-140 GPS telematics hardware devices retrofitted on buses, connecting directly to our Cloud telematics stream in sub-seconds.',
    },
    {
      q: 'Does YatraAI support multi-language regional passenger interfaces?',
      a: 'Yes, YatraAI features natural language AI support across 8 Indian regional languages including Hindi, Marathi, Tamil, Bengali, Telugu, Kannada, Gujarati, and English.',
    },
    {
      q: 'How does the digital QR ticket pass validation work offline?',
      a: 'Tickets are cryptographically signed with offline TOTP verification, allowing conductor hand scanners to validate tickets even inside underground Metro tunnels or low-signal areas.',
    },
  ];

  return (
    <div className="bg-slate-950 text-white pt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* About Mission Section */}
        <div id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/30">
              <Building2 className="w-3.5 h-3.5" />
              <span>NATIONAL SMART MOBILITY MISSION</span>
            </div>

            <h2 className="text-3xl font-black text-white tracking-tight">
              Powering Next-Gen Smart Transit Across <span className="text-emerald-400">Indian Metros & Cities</span>
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              YatraAI is purpose-built to revolutionize public transit in India. By fusing satellite GPS tracking, computer vision crowd telemetry, and Gemini AI reasoning, we empower state transport departments to reduce congestion, cut diesel consumption, and provide seamless commuter journeys.
            </p>

            <div className="grid grid-cols-2 gap-4 text-xs font-bold text-slate-200 pt-2">
              <div className="flex items-center gap-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>MoHUA AIS-140 Standard Compliant</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>UPI & NCMC Card Integration</span>
              </div>
            </div>
          </div>

          {/* State Corporation Partners Grid */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Trusted Partner Corporations & Smart Cities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-bold text-slate-200">
              {[
                'DTC Delhi NCR',
                'BEST Mumbai',
                'BMTC Bengaluru',
                'TSRTC Hyderabad',
                'MTC Chennai',
                'MSRTC Maharashtra',
                'PMPML Pune',
                'KSRTC Karnataka',
                'Delhi Metro (DMRC)',
              ].map((corp, idx) => (
                <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center hover:border-emerald-500/40 transition-colors">
                  {corp}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-black text-white">Frequently Asked Questions</h3>
            <p className="text-xs text-slate-400">Everything you need to know about YatraAI Smart Transport Platform.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-4 font-bold text-xs text-white flex items-center justify-between hover:bg-slate-800/50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-emerald-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-4 pt-0 text-xs text-slate-300 border-t border-slate-800/80 leading-relaxed bg-slate-950/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form & Office Locations */}
        <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl">
            <h3 className="text-xl font-black text-white">Contact Solution Team</h3>
            <p className="text-xs text-slate-400">
              Have questions regarding city deployment, API documentation, or private fleet licensing? Reach out directly.
            </p>

            {contactSubmitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-xs text-emerald-300 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Message Sent Successfully</span>
                </div>
                <p>Our transport engineering team will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="email@organization.com"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Message / Inquiry</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="How can we assist your transport organization?"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Offices */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xl font-black text-white">YatraAI Innovation Hubs</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>New Delhi (HQ)</span>
                </div>
                <p className="text-slate-300">CGO Complex, Pragati Vihar, New Delhi 110003</p>
                <div className="text-[10px] text-slate-400 pt-1">Phone: +91 11 2436 0000</div>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Bengaluru Tech Center</span>
                </div>
                <p className="text-slate-300">Electronics City Ph-1, Bengaluru 560100</p>
                <div className="text-[10px] text-slate-400 pt-1">Phone: +91 80 4100 8800</div>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Mumbai Regional Hub</span>
                </div>
                <p className="text-slate-300">Bandra Kurla Complex (BKC), Mumbai 400051</p>
                <div className="text-[10px] text-slate-400 pt-1">Phone: +91 22 6100 2200</div>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Hyderabad Innovation Lab</span>
                </div>
                <p className="text-slate-300">HITEC City Cyberabad, Hyderabad 500081</p>
                <div className="text-[10px] text-slate-400 pt-1">Phone: +91 40 4400 9900</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <footer className="pt-12 pb-8 border-t border-slate-800 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bus className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-white">YatraAI Smart Public Transport Platform</span>
            <span>© 2026. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-400 font-medium">
            <a href="#" className="hover:text-emerald-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-emerald-300 transition-colors">API Docs</a>
            <a href="#" className="hover:text-emerald-300 transition-colors">Careers</a>
            <button onClick={onOpenDemoModal} className="text-emerald-400 font-bold hover:underline">
              Request RFP
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
