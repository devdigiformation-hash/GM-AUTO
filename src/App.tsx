import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSequence } from './components/HeroSequence';
import { ServicesOverview } from './components/ServicesOverview';
import { ZigzagSection } from './components/ZigzagSection';
import { TrustProcess } from './components/TrustProcess';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { QuoteModal } from './components/QuoteModal';
import { ServiceModal } from './components/ServiceModal';
import { PrivacyModal } from './components/PrivacyModal';
import { servicesData } from './config/site';

export const App: React.FC = () => {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedQuoteService, setSelectedQuoteService] = useState<string | undefined>();
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const heroService = servicesData[0]; // VIDEO_01 Mechanical Repair & Suspension
  const zigzagServices = servicesData.slice(1); // VIDEO_02 through VIDEO_05

  const handleOpenQuote = (serviceTitle?: string) => {
    setSelectedQuoteService(serviceTitle);
    setQuoteModalOpen(true);
  };

  const activeService = servicesData.find((s) => s.id === activeServiceId) || null;

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#E2E8F0] selection:bg-[#E0B547] selection:text-black">
      {/* Global Header */}
      <Header onOpenQuote={handleOpenQuote} />

      {/* Main Content Area */}
      <main>
        {/* Full Viewport Autoplay Hero (VIDEO_01) */}
        <HeroSequence
          videoUrl={heroService.videoUrl}
          posterUrl={heroService.posterUrl}
          onOpenQuote={() => handleOpenQuote(heroService.title)}
        />

        {/* Services Portfolio Grid */}
        <ServicesOverview
          onOpenQuote={handleOpenQuote}
          onSelectServiceModal={(id) => setActiveServiceId(id)}
        />

        {/* 4 Zigzag Scroll Sequences (VIDEO_02 through VIDEO_05) */}
        {zigzagServices.map((service, index) => (
          <ZigzagSection
            key={service.id}
            service={service}
            index={index}
            onOpenQuote={handleOpenQuote}
          />
        ))}

        {/* 4-Step Honest Workshop Standard */}
        <TrustProcess />

        {/* Contact, Booking & Verified Hotline */}
        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer onOpenPrivacy={() => setPrivacyModalOpen(true)} />

      {/* Persistent Floating WhatsApp CTA */}
      <WhatsAppButton />

      {/* Quote Booking Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedService={selectedQuoteService}
      />

      {/* Deep Technical Service Specs Modal */}
      <ServiceModal
        service={activeService}
        onClose={() => setActiveServiceId(null)}
        onOpenQuote={handleOpenQuote}
      />

      {/* Privacy Policy Modal */}
      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
};

export default App;
