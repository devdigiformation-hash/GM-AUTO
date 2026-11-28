import React, { useState, useEffect } from 'react';
import { X, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { siteConfig, servicesData } from '../config/site';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, preselectedService }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    service: preselectedService || 'Mechanical Repair & Suspension',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setStatus('error');
      return;
    }

    const text = `*New Quote Request - GM AUTO*\n\n` +
      `👤 *Customer Name:* ${formData.name.trim()}\n` +
      `📞 *Phone Number:* ${formData.phone.trim()}\n` +
      `🚗 *Car Make/Year:* ${formData.carModel.trim() || 'Not specified'}\n` +
      `🔧 *Selected Service:* ${formData.service}\n` +
      `📝 *Notes/Issues:* ${formData.message.trim() || 'Requesting estimate'}`;

    const waUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setStatus('success');
    setTimeout(() => {
      onClose();
      setStatus('idle');
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-[#12161D] rounded-2xl border border-[#283241] shadow-2xl p-6 sm:p-8">
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-bold text-[#E0B547] uppercase tracking-wider">Fast Estimate</span>
            <h3 className="text-xl font-bold text-white">Request a Workshop Quote</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8E9BAE] hover:text-white hover:bg-[#181E27]"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Asad Khan"
              className="w-full px-3.5 py-2 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1">
              Contact / WhatsApp Phone Number *
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="e.g. 0321 9876543"
              className="w-full px-3.5 py-2 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1">
                Vehicle Model / Year
              </label>
              <input
                type="text"
                value={formData.carModel}
                onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                placeholder="e.g. 2019 Honda City"
                className="w-full px-3.5 py-2 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1">
                Required Service
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547]"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
                <option value="General Inspection">General Inspection</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1">
              Issues or Symptoms
            </label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Brief details about what needs fixing..."
              className="w-full px-3.5 py-2 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547]"
            />
          </div>

          {status === 'error' && (
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-xs text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Please fill in your name and phone number.</span>
            </div>
          )}

          {status === 'success' && (
            <div className="p-2.5 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-2 text-xs text-green-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Opening WhatsApp directly with your quote request...</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E0B547] to-[#B88A24] hover:from-[#F3D27A] hover:to-[#C6922C] text-black font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Send Directly to Workshop WhatsApp</span>
          </button>
        </form>

      </div>
    </div>
  );
};
