import React from 'react';
import { X, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { ServiceItem } from '../types';
import { siteConfig } from '../config/site';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenQuote: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onOpenQuote }) => {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-[#12161D] rounded-2xl border border-[#283241] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header with image */}
        <div className="relative h-48 sm:h-56 w-full">
          <img
            src={service.firstFrame}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12161D] via-[#12161D]/50 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-[#E0B547]"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="text-xs uppercase font-bold text-[#E0B547] tracking-wider mb-1 block">
              {service.badge}
            </span>
            <h3 className="text-2xl font-extrabold text-white font-heading">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-[#CBD5E1]">
          <div>
            <h4 className="text-xs font-semibold text-[#8E9BAE] uppercase tracking-wider mb-1.5">
              Overview
            </h4>
            <p className="leading-relaxed text-[#CBD5E1]">
              {service.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#8E9BAE] uppercase tracking-wider mb-1.5">
              Technical Scope of Work
            </h4>
            <p className="leading-relaxed text-[#CBD5E1] bg-[#181E27] p-3.5 rounded-xl border border-[#283241]">
              {service.detailedScope}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#8E9BAE] uppercase tracking-wider mb-2">
              Verified Procedures
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E0B547] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#CBD5E1]">{hl}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#8E9BAE] uppercase tracking-wider mb-1">
              Vehicle Compatibility
            </h4>
            <p className="text-xs text-[#8E9BAE] italic">
              {service.vehicleFocus}
            </p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-6 bg-[#0B0D11] border-t border-[#283241] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-[#8E9BAE]">
            <ShieldCheck className="w-4 h-4 text-[#E0B547]" />
            <span>Tested & Inspected Prior to Handover</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=Inquiring%20about%20${encodeURIComponent(service.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onOpenQuote(service.title);
              }}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E0B547] to-[#B88A24] text-black text-xs font-bold transition-all"
            >
              Book Service
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
