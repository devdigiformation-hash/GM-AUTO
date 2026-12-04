import React from 'react';
import { CheckCircle2, MessageCircle, ChevronRight, Car } from 'lucide-react';
import { AutoPlayVideo } from './AutoPlayVideo';
import { ServiceItem } from '../types';
import { siteConfig } from '../config/site';

interface ZigzagSectionProps {
  service: ServiceItem;
  index?: number;
  onOpenQuote: (serviceTitle: string) => void;
}

export const ZigzagSection: React.FC<ZigzagSectionProps> = ({ service, onOpenQuote }) => {
  const isLeft = service.layout === 'zigzag-left';
  const whatsappInquiryUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=Hello%20GM%20AUTO%2C%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service.`;

  return (
    <section
      id={service.id}
      className="relative w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#181E27] bg-[#0B0D11] scroll-mt-20"
      aria-label={service.title}
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Visual Column */}
        <div
          className={`w-full lg:col-span-7 ${
            isLeft ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="relative group rounded-2xl overflow-hidden border border-[#283241] shadow-2xl bg-[#12161D]">
            {/* Aspect ratio box for 16:9 automatic video */}
            <div className="aspect-video w-full relative">
              <AutoPlayVideo
                src={service.videoUrl}
                poster={service.posterUrl}
                altText={service.title}
                className="w-full h-full"
              />
              
              {/* Subtle vignette border */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
            </div>

            {/* Vehicle Focus Caption bar under visual */}
            <div className="bg-[#12161D]/90 border-t border-[#283241] px-4 py-2.5 flex items-center justify-between text-xs text-[#8E9BAE]">
              <div className="flex items-center gap-2 min-w-0">
                <Car className="w-3.5 h-3.5 text-[#E0B547] shrink-0" />
                <span className="font-medium text-[#CBD5E1] truncate max-w-[260px] sm:max-w-md">
                  {service.vehicleFocus}
                </span>
              </div>
              <span className="hidden sm:inline font-mono text-[11px] text-[#8E9BAE] shrink-0">
                16:9 Workshop Reel
              </span>
            </div>
          </div>
        </div>

        {/* Text Content Column */}
        <div
          className={`w-full lg:col-span-5 flex flex-col justify-center ${
            isLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {/* Service Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181E27] border border-[#283241] w-fit mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E0B547]" />
            <span className="text-xs uppercase tracking-wider font-semibold text-[#E0B547]">
              {service.badge}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-heading leading-tight">
            {service.title}
          </h2>

          {/* Subtitle */}
          <p className="mt-1 text-xs sm:text-sm font-medium text-[#E0B547]/90">
            {service.subtitle}
          </p>

          {/* Description */}
          <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
            {service.description}
          </p>

          {/* Highlights list */}
          <div className="mt-4 space-y-2">
            {service.highlights.map((highlight, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E0B547] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-[#CBD5E1] font-medium leading-tight">
                  {highlight}
                </span>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-green-500/20 transition-all focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp Query</span>
            </a>

            <button
              onClick={() => onOpenQuote(service.title)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#181E27] hover:bg-[#283241] text-[#E2E8F0] hover:text-white text-xs sm:text-sm font-semibold border border-[#283241] hover:border-[#E0B547]/50 transition-all"
            >
              <span>Request Pricing</span>
              <ChevronRight className="w-4 h-4 text-[#E0B547]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
