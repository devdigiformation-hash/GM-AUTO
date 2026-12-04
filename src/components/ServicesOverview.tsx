import React from 'react';
import { servicesData, siteConfig } from '../config/site';
import { Wrench, Cpu, Snowflake, Hammer, Paintbrush, ArrowUpRight, HelpCircle, MessageCircle } from 'lucide-react';

interface ServicesOverviewProps {
  onOpenQuote: (serviceTitle: string) => void;
  onSelectServiceModal: (serviceId: string) => void;
}

const serviceIcons: Record<string, React.ReactNode> = {
  mechanical: <Wrench className="w-6 h-6 text-[#E0B547]" />,
  diagnostics: <Cpu className="w-6 h-6 text-[#E0B547]" />,
  'ac-repair': <Snowflake className="w-6 h-6 text-[#E0B547]" />,
  denting: <Hammer className="w-6 h-6 text-[#E0B547]" />,
  painting: <Paintbrush className="w-6 h-6 text-[#E0B547]" />,
};

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({ onOpenQuote, onSelectServiceModal }) => {
  return (
    <section id="services" className="py-20 bg-[#0B0D11] border-t border-[#181E27] scroll-mt-20" aria-label="Services Index">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181E27] border border-[#283241] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E0B547]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#E0B547]">
              Complete Workshop Portfolio
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Comprehensive Automotive Services
          </h2>
          <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">
            Every service at GM AUTO is carried out using dedicated diagnostics, genuine OEM specifications, and transparent customer approvals before any bolt is turned.
          </p>
        </div>

        {/* 5-Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((svc) => (
            <div
              key={svc.id}
              className="group relative bg-[#12161D] rounded-2xl border border-[#283241] p-6 hover:border-[#E0B547]/60 transition-all duration-300 hover:shadow-xl hover:shadow-black/50 flex flex-col justify-between"
            >
              <div>
                {/* Still preview thumbnail */}
                <div className="relative aspect-video rounded-xl overflow-hidden mb-5 border border-[#283241]/70">
                  <img
                    src={svc.posterUrl}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-sm text-[11px] font-semibold text-[#E0B547] border border-[#E0B547]/30">
                    {svc.badge}
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-[#181E27] border border-[#283241]">
                    {serviceIcons[svc.id]}
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#E0B547] transition-colors">
                    {svc.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#8E9BAE] leading-relaxed mb-4 line-clamp-3">
                  {svc.description}
                </p>

                {/* Highlights tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {svc.highlights.slice(0, 2).map((hl, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium bg-[#181E27] text-[#CBD5E1] px-2.5 py-1 rounded-md border border-[#283241]"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-[#283241]/80 flex items-center justify-between">
                <a
                  href={`#${svc.id === 'mechanical' ? 'hero' : svc.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBD5E1] hover:text-[#E0B547] transition-colors"
                >
                  <span>View Cinematic Reel</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => onSelectServiceModal(svc.id)}
                  className="text-xs font-bold text-[#E0B547] hover:underline"
                >
                  Technical Scope &rarr;
                </button>
              </div>
            </div>
          ))}

          {/* Quick Consultation Card: Matched Structure & Zero Empty Void */}
          <div className="group relative bg-gradient-to-br from-[#181E27] to-[#12161D] rounded-2xl border border-[#E0B547]/50 p-6 hover:border-[#E0B547] transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 flex flex-col justify-between">
            <div>
              {/* Thumbnail matching other service cards */}
              <div className="relative aspect-video rounded-xl overflow-hidden mb-5 border border-[#283241]/70 bg-black">
                <img
                  src="/images/workshop-advisory.webp"
                  alt="GM AUTO Master Diagnostic Bay"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-sm text-[11px] font-semibold text-[#E0B547] border border-[#E0B547]/30">
                  Instant Advisory
                </div>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-[#E0B547]/10 border border-[#E0B547]/30">
                  <HelpCircle className="w-6 h-6 text-[#E0B547]" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#E0B547] transition-colors">
                  Unsure What Your Car Needs?
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mb-4">
                Send us a short video or audio clip of the strange noise or warning light. Our master technicians will assess the problem before you drive in.
              </p>

              {/* Highlights tags matching structure */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                <span className="text-[11px] font-medium bg-[#181E27] text-[#CBD5E1] px-2.5 py-1 rounded-md border border-[#283241]">
                  WhatsApp Symptom Assessment
                </span>
                <span className="text-[11px] font-medium bg-[#181E27] text-[#CBD5E1] px-2.5 py-1 rounded-md border border-[#283241]">
                  Zero Obligation Upfront Estimate
                </span>
              </div>
            </div>

            {/* Card Footer Actions matching other cards */}
            <div className="pt-4 border-t border-[#283241]/80 flex items-center justify-between gap-3">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#25D366] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-[#25D366] text-[#25D366]" />
                <span>Ask on WhatsApp</span>
              </a>

              <button
                onClick={() => onOpenQuote("General Technical Consultation")}
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#E0B547] to-[#B88A24] text-black text-xs font-bold shadow hover:from-[#F3D27A] hover:to-[#C6922C] transition-all"
              >
                Book Inspection
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
