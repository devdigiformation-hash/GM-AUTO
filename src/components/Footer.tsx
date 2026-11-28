import React from 'react';
import { Phone, MessageCircle, ShieldCheck, ArrowUp } from 'lucide-react';
import { siteConfig, servicesData } from '../config/site';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08090C] text-[#8E9BAE] border-t border-[#181E27] relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <a href="#hero" className="inline-block">
              <img
                src="/gm-auto-logo.jpg"
                alt="GM AUTO"
                className="h-12 w-auto object-contain rounded-md border border-[#283241]"
              />
            </a>
            <p className="text-xs sm:text-sm text-[#8E9BAE] leading-relaxed">
              Pakistani automotive workshop specializing in honest diagnostics, mechanical repairs, suspension overhauls, car AC systems, and showroom-standard body refinishing.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
              <ShieldCheck className="w-4 h-4 text-[#E0B547]" />
              <span>Owner Verified Assets & Craftsmanship</span>
            </div>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {servicesData.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={`#${svc.id === 'mechanical' ? 'hero' : svc.id}`}
                    className="hover:text-[#E0B547] transition-colors"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#hero" className="hover:text-[#E0B547] transition-colors">
                  Home (Mechanical Reel)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E0B547] transition-colors">
                  Services Overview
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#E0B547] transition-colors">
                  Our 4-Step Standard
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E0B547] transition-colors">
                  Contact & Booking
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenPrivacy}
                  className="hover:text-[#E0B547] transition-colors text-left"
                >
                  Privacy & Data Handling
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Verified Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-heading">
              Verified Helpline
            </h4>
            <div className="space-y-2.5">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-white hover:text-[#E0B547] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E0B547]" />
                <span>Call: {siteConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs sm:text-sm text-white hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp: {siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="text-[11px] text-[#8E9BAE] pt-2 border-t border-[#181E27]">
              Operating Mon–Sat, 9:00 AM – 8:00 PM. <br />
              Booking recommended for diagnostic scanning and AC leak testing.
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#181E27] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-center sm:text-left text-[#8E9BAE]">
            &copy; {new Date().getFullYear()} GM AUTO. All rights reserved. Cinematic footage and workshop visual identity are owner-approved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181E27] border border-[#283241] text-[#CBD5E1] hover:text-[#E0B547] transition-colors"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#E0B547]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
