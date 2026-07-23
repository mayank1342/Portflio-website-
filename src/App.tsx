import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LiveTrackingMap } from './components/LiveTrackingMap';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { AIModulesPanel } from './components/AIModulesPanel';
import { TicketBookingSection } from './components/TicketBookingSection';
import { SmartComplaintSection } from './components/SmartComplaintSection';
import { DriverDashboard } from './components/DriverDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { PassengerPortal } from './components/PassengerPortal';
import { AIChatbotWidget } from './components/AIChatbotWidget';
import { AboutContactFooter } from './components/AboutContactFooter';
import { DemoModal } from './components/DemoModal';
import { CityName, BusFleetItem } from './types';
import { INITIAL_BUS_FLEET } from './data/mockTransportData';

export default function App() {
  const [activeRole, setActiveRole] = useState<'passenger' | 'driver' | 'admin'>('passenger');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCity, setSelectedCity] = useState<CityName>('Delhi NCR');
  const [fleet] = useState<BusFleetItem[]>(INITIAL_BUS_FLEET);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleSelectBusForBooking = (bus: BusFleetItem) => {
    setActiveTab('book-ticket');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Navbar Header */}
      <Header
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
      />

      {/* Main Page Views */}
      <main>
        {activeTab === 'home' && (
          <>
            <Hero
              onOpenDemoModal={() => setIsDemoModalOpen(true)}
              onNavigateTab={(tab) => setActiveTab(tab)}
              selectedCity={selectedCity}
            />
            <LiveTrackingMap
              fleet={fleet}
              selectedCity={selectedCity}
              onSelectBusForBooking={handleSelectBusForBooking}
            />
            <FeaturesShowcase onNavigateTab={(tab) => setActiveTab(tab)} />
            <AIModulesPanel selectedCity={selectedCity} />
            <TicketBookingSection selectedCity={selectedCity} />
            <SmartComplaintSection selectedCity={selectedCity} />
            <AboutContactFooter
              onOpenDemoModal={() => setIsDemoModalOpen(true)}
              selectedCity={selectedCity}
            />
          </>
        )}

        {activeTab === 'live-tracking' && (
          <LiveTrackingMap
            fleet={fleet}
            selectedCity={selectedCity}
            onSelectBusForBooking={handleSelectBusForBooking}
          />
        )}

        {activeTab === 'ai-modules' && (
          <AIModulesPanel selectedCity={selectedCity} />
        )}

        {activeTab === 'book-ticket' && (
          <TicketBookingSection selectedCity={selectedCity} />
        )}

        {activeTab === 'complaints' && (
          <SmartComplaintSection selectedCity={selectedCity} />
        )}

        {activeTab === 'passenger-portal' && (
          <PassengerPortal
            selectedCity={selectedCity}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'driver-workspace' && (
          <DriverDashboard selectedCity={selectedCity} />
        )}

        {activeTab === 'admin-suite' && (
          <AdminDashboard fleet={fleet} selectedCity={selectedCity} />
        )}

        {activeTab === 'about' && (
          <AboutContactFooter
            onOpenDemoModal={() => setIsDemoModalOpen(true)}
            selectedCity={selectedCity}
          />
        )}

        {activeTab === 'contact' && (
          <AboutContactFooter
            onOpenDemoModal={() => setIsDemoModalOpen(true)}
            selectedCity={selectedCity}
          />
        )}
      </main>

      {/* Floating Gemini AI Transport Assistant Chatbot */}
      <AIChatbotWidget selectedCity={selectedCity} />

      {/* Government & Enterprise Demo / Proposal Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        selectedCity={selectedCity}
      />
    </div>
  );
}
