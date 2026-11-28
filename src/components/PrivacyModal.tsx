import React from 'react';
import { X, Shield } from 'lucide-react';
import { siteConfig } from '../config/site';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xl bg-[#12161D] rounded-2xl border border-[#283241] shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#283241]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#E0B547]/10 text-[#E0B547]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white font-heading">Privacy & Data Handling</h3>
              <p className="text-xs text-[#8E9BAE]">GM AUTO Workshop Customer Data Transparency</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8E9BAE] hover:text-white hover:bg-[#181E27]"
            aria-label="Close privacy modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
          <p>
            At <strong>GM AUTO</strong>, we value the trust you place in us when sharing your automotive and contact details. We operate with straightforward integrity and do not engage in data harvesting, tracking, or marketing resale.
          </p>

          <h4 className="font-bold text-white text-sm pt-2">1. Information Collected</h4>
          <p>
            When you submit a quote request or reach out via WhatsApp/Call to <strong>{siteConfig.contact.phoneDisplay}</strong>, we receive your name, contact number, vehicle model, and repair description solely to provide accurate repair scopes and scheduling.
          </p>

          <h4 className="font-bold text-white text-sm pt-2">2. Direct WhatsApp Communication</h4>
          <p>
            Inquiries initiated on our website open a direct chat session via WhatsApp with our workshop. Communication is processed through end-to-end encrypted messaging supported by WhatsApp per their standard terms.
          </p>

          <h4 className="font-bold text-white text-sm pt-2">3. Zero Third-Party Sharing</h4>
          <p>
            We never sell, rent, or lease your phone number or vehicle registration details to third-party telemarketers, insurance brokers, or external advertising databases.
          </p>

          <h4 className="font-bold text-white text-sm pt-2">4. Contact & Rectification</h4>
          <p>
            If you wish to update or delete your service history or contact records from our workshop logs, please message us directly on WhatsApp at <strong>{siteConfig.contact.phoneDisplay}</strong>.
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#283241] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#181E27] hover:bg-[#283241] text-white text-xs font-semibold border border-[#283241] transition-colors"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
};
