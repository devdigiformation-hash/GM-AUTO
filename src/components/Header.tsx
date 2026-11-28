import React, { useState, useEffect, useRef } from 'react';
import { Phone, Menu, X, ChevronRight, ChevronDown, Wrench, Cpu, Snowflake, Hammer, Paintbrush } from 'lucide-react';
import { siteConfig, servicesData } from '../config/site';

interface HeaderProps {
  onOpenQuote: (service?: string) => void;
}

const serviceIcons: Record<string, React.ReactNode> = {
  mechanical: <Wrench className="w-4 h-4 text-[#E0B547]" />,
  diagnostics: <Cpu className="w-4 h-4 text-[#E0B547]" />,
  'ac-repair': <Snowflake className="w-4 h-4 text-[#E0B547]" />,
  denting: <Hammer className="w-4 h-4 text-[#E0B547]" />,
  painting: <Paintbrush className="w-4 h-4 text-[#E0B547]" />,
};

export const Header: React.FC<HeaderProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0D11]/95 backdrop-blur-md border-b border-[#283241]/80 shadow-2xl py-2'
          : 'bg-gradient-to-b from-[#0B0D11]/95 via-[#0B0D11]/70 to-transparent py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-4">
          
          {/* Logo at upper-left using the exact approved logo */}
          <a
            href="#hero"
            className="flex items-center gap-3 shrink-0 focus:outline-none focus:ring-2 focus:ring-[#E0B547] rounded-lg p-0.5"
            aria-label="GM AUTO Home"
          >
            <img
              src="/gm-auto-logo.jpg"
              alt="GM AUTO"
              className="h-10 sm:h-12 w-auto object-contain rounded-md border border-[#283241] shadow-md"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Main Navigation">
            <a
              href="#hero"
              className="text-sm font-medium text-[#CBD5E1] hover:text-[#E0B547] px-3 py-2 rounded-lg transition-colors hover:bg-white/5"
            >
              Home
            </a>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                onMouseEnter={() => setServicesDropdownOpen(true)}
                className="flex items-center gap-1 text-sm font-medium text-[#CBD5E1] hover:text-[#E0B547] px-3 py-2 rounded-lg transition-colors hover:bg-white/5 focus:outline-none"
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-[#E0B547]' : ''}`} />
              </button>

              {servicesDropdownOpen && (
                <div
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-64 rounded-xl bg-[#12161D] border border-[#283241] shadow-2xl p-2 space-y-1 animate-fadeIn backdrop-blur-xl z-50"
                >
                  <a
                    href="#services"
                    onClick={() => setServicesDropdownOpen(false)}
                    className="block px-3 py-2 text-xs font-bold text-[#E0B547] uppercase tracking-wider border-b border-[#283241]/70 hover:bg-[#181E27] rounded-lg"
                  >
                    View All Services Overview
                  </a>
                  {servicesData.map((svc) => (
                    <a
                      key={svc.id}
                      href={`#${svc.id === 'mechanical' ? 'hero' : svc.id}`}
                      onClick={() => setServicesDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white hover:bg-[#181E27] rounded-lg transition-colors"
                    >
                      <div className="p-1 rounded bg-[#181E27] border border-[#283241]">
                        {serviceIcons[svc.id]}
                      </div>
                      <span className="truncate">{svc.title}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#process"
              className="text-sm font-medium text-[#CBD5E1] hover:text-[#E0B547] px-3 py-2 rounded-lg transition-colors hover:bg-white/5"
            >
              Our Process
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-[#CBD5E1] hover:text-[#E0B547] px-3 py-2 rounded-lg transition-colors hover:bg-white/5"
            >
              Contact
            </a>
          </nav>

          {/* Action CTAs: Matching Height, Single-Line Phone, Cohesive Button Language */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Phone Call Button: Guaranteed Single Line (No wrapping 0324) */}
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="h-10 flex items-center gap-2 px-3.5 rounded-xl border border-[#283241] hover:border-[#E0B547]/60 bg-[#12161D] text-xs font-semibold text-white whitespace-nowrap shadow-sm hover:shadow-black/50 transition-all shrink-0"
              title="Direct Workshop Call"
            >
              <Phone className="w-3.5 h-3.5 text-[#E0B547] shrink-0" />
              <span className="tracking-wide font-mono">{siteConfig.contact.phoneDisplay}</span>
            </a>

            {/* WhatsApp CTA: Sleek Official Styled Button matching Get Quote height */}
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 flex items-center gap-2 px-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold shadow-md hover:shadow-green-500/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
              <span>WhatsApp</span>
            </a>

            {/* Get a Quote Button: Matching Height & Radii */}
            <button
              onClick={() => onOpenQuote()}
              className="h-10 flex items-center gap-1.5 px-4 rounded-xl bg-gradient-to-r from-[#E0B547] to-[#B88A24] hover:from-[#F3D27A] hover:to-[#C6922C] text-black text-xs font-bold shadow-md hover:shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-[#E0B547]"
            >
              <span>Get Quote</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Action Group */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#25D366] text-white shadow-sm"
              aria-label="WhatsApp"
            >
              <svg className="w-5 h-5 fill-white" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#CBD5E1] hover:text-white bg-[#12161D] border border-[#283241] focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#E0B547]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0B0D11]/98 border-b border-[#283241] px-4 pt-3 pb-6 space-y-2 backdrop-blur-xl animate-fadeIn">
          <a
            href="#hero"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-[#E2E8F0] hover:text-[#E0B547] hover:bg-[#181E27] px-3 py-2 rounded-lg"
          >
            Home
          </a>

          <div className="pt-1 pb-1 border-y border-[#283241]/50 space-y-1">
            <span className="block text-[11px] font-bold text-[#8E9BAE] uppercase tracking-wider px-3 py-1">
              Workshop Services
            </span>
            {servicesData.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id === 'mechanical' ? 'hero' : svc.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-1.5 text-xs text-[#CBD5E1] hover:text-white"
              >
                {serviceIcons[svc.id]}
                <span>{svc.title}</span>
              </a>
            ))}
          </div>

          <a
            href="#process"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-[#E2E8F0] hover:text-[#E0B547] hover:bg-[#181E27] px-3 py-2 rounded-lg"
          >
            Our Process
          </a>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-[#E2E8F0] hover:text-[#E0B547] hover:bg-[#181E27] px-3 py-2 rounded-lg"
          >
            Contact & Booking
          </a>

          <div className="pt-3 border-t border-[#283241] flex flex-col gap-2">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-[#283241] bg-[#12161D] text-xs font-semibold text-white"
            >
              <Phone className="w-3.5 h-3.5 text-[#E0B547]" />
              <span>Call: {siteConfig.contact.phoneDisplay}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#E0B547] to-[#B88A24] text-black text-xs font-bold shadow-lg"
            >
              <span>Request Detailed Quote</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
