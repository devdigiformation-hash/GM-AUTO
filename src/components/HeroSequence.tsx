import React, { useRef, useEffect, useState } from 'react';
import { ArrowDown, MessageCircle, Wrench, ShieldCheck } from 'lucide-react';
import { ScrollSequence } from './ScrollSequence';
import { siteConfig } from '../config/site';

interface HeroSequenceProps {
  frames: string[];
  firstFrame: string;
  onOpenQuote: () => void;
}

export const HeroSequence: React.FC<HeroSequenceProps> = ({ frames, firstFrame, onOpenQuote }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const totalScrollableDistance = container.offsetHeight - window.innerHeight;

      if (totalScrollableDistance <= 0) return;

      const currentScroll = window.scrollY - containerTop;
      const calculatedProgress = Math.min(1, Math.max(0, currentScroll / totalScrollableDistance));
      setProgress(calculatedProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full"
      style={{ height: '260vh' }}
      aria-label="Hero - Mechanical Repair & Suspension"
    >
      {/* Sticky pinned viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#0B0D11]">
        {/* Full-viewport Canvas sequence */}
        <div className="absolute inset-0 w-full h-full">
          <ScrollSequence
            frames={frames}
            firstFrame={firstFrame}
            progress={progress}
            altText="GM AUTO mechanics working on engine overhaul, suspension, and vehicle maintenance"
            className="w-full h-full"
          />
        </div>

        {/* Dual gradient overlay: Keeps copy crystal-clear on the left without obscuring right car visuals */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D11]/95 via-[#0B0D11]/60 to-transparent pointer-events-none md:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-transparent to-[#0B0D11]/50 pointer-events-none" />

        {/* Hero Content Overlay */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-32 pb-16 flex flex-col justify-center h-full">
          <div className="max-w-2xl">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181E27]/90 border border-[#E0B547]/40 shadow-lg mb-4 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#E0B547] animate-pulse" />
              <span className="text-xs uppercase tracking-widest font-semibold text-[#E0B547]">
                Pakistani Automotive Specialists
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] font-heading drop-shadow-md">
              Reliable Car Care, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3D27A] via-[#E0B547] to-[#CBD5E1]">
                From Engine to Finish.
              </span>
            </h1>

            {/* Subtext */}
            <p className="mt-4 text-sm sm:text-base md:text-lg text-[#CBD5E1] leading-relaxed max-w-xl font-normal drop-shadow">
              Honest diagnostics, engine overhauls, suspension tuning, nitrogen leak-tested AC systems, paintless dent repair (PDR), and bake-cured body spray painting built for Pakistani road demands.
            </p>

            {/* CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm sm:text-base shadow-xl hover:shadow-green-500/25 transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                <span>WhatsApp Quote</span>
              </a>

              <button
                onClick={onOpenQuote}
                className="flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#E0B547] to-[#B88A24] hover:from-[#F3D27A] hover:to-[#C6922C] text-black font-bold text-sm sm:text-base shadow-lg hover:shadow-amber-500/20 transition-all transform hover:-translate-y-0.5"
              >
                <span>Book Inspection</span>
              </button>

              <a
                href="#services"
                className="flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-[#181E27]/90 hover:bg-[#283241] text-[#E2E8F0] hover:text-white font-semibold text-sm sm:text-base border border-[#283241] hover:border-[#E0B547]/50 backdrop-blur-sm transition-all"
              >
                <Wrench className="w-4 h-4 text-[#E0B547]" />
                <span>Explore Services</span>
              </a>
            </div>

            {/* Value Indicators */}
            <div className="mt-8 pt-6 border-t border-[#283241]/60 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#CBD5E1]">
                <ShieldCheck className="w-4 h-4 text-[#E0B547] shrink-0" />
                <span>Genuine Grade Parts</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#CBD5E1]">
                <ShieldCheck className="w-4 h-4 text-[#E0B547] shrink-0" />
                <span>Transparent Quotes</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#CBD5E1]">
                <ShieldCheck className="w-4 h-4 text-[#E0B547] shrink-0" />
                <span>Certified AC Recovery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator Prompt */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 pointer-events-none text-xs text-[#8E9BAE]">
          <span className="tracking-widest uppercase font-medium text-[10px] text-[#CBD5E1]">Scroll Down To Explore</span>
          <ArrowDown className="w-4 h-4 text-[#E0B547] animate-bounce" />
        </div>
      </div>
    </section>
  );
};
