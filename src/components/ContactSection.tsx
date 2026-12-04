import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteConfig, servicesData } from '../config/site';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    service: 'Mechanical Repair & Suspension',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setStatus('error');
      return;
    }

    // Compose formatted WhatsApp inquiry
    const text = `*New Service Booking Request - GM AUTO*\n\n` +
      `👤 *Customer Name:* ${formData.name.trim()}\n` +
      `📞 *Contact Number:* ${formData.phone.trim()}\n` +
      `🚗 *Vehicle / Model:* ${formData.carModel.trim() || 'Not specified'}\n` +
      `🔧 *Service Required:* ${formData.service}\n` +
      `📝 *Details / Symptoms:* ${formData.message.trim() || 'General inquiry'}`;

    const waUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
    
    // Redirect directly to verified WhatsApp
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setStatus('success');
  };

  return (
    <section id="contact" className="py-20 bg-[#0B0D11] border-t border-[#181E27] scroll-mt-20" aria-label="Contact and Workshop Location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181E27] border border-[#283241] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#25D366]">
              Verified Workshop Line
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Schedule Your Visit or Get a Direct Quote
          </h2>
          <p className="mt-3 text-base text-[#CBD5E1]">
            Contact GM AUTO directly on WhatsApp or voice call at our verified number.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Verified Phone Card */}
            <div className="bg-[#12161D] rounded-2xl border border-[#283241] p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E0B547]/5 rounded-bl-full pointer-events-none" />
              <h3 className="text-lg font-bold text-white mb-4">Direct Contact Information</h3>

              <div className="space-y-4">
                {/* Phone Call */}
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#181E27] border border-[#283241] hover:border-[#E0B547]/60 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#E0B547]/10 text-[#E0B547] group-hover:bg-[#E0B547] group-hover:text-black transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#8E9BAE] uppercase tracking-wider font-semibold">Direct Call / Voice Line</div>
                    <div className="text-lg font-bold text-white group-hover:text-[#E0B547] transition-colors">
                      {siteConfig.contact.phoneDisplay}
                    </div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#181E27] border border-[#283241] hover:border-green-500/60 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-green-500/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#8E9BAE] uppercase tracking-wider font-semibold">Instant WhatsApp Chat</div>
                    <div className="text-lg font-bold text-white group-hover:text-[#25D366] transition-colors">
                      {siteConfig.contact.phoneDisplay}
                    </div>
                  </div>
                </a>

                {/* Hours */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#181E27]/50 border border-[#283241]/70">
                  <div className="p-3 rounded-lg bg-[#283241] text-[#CBD5E1]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#8E9BAE] uppercase tracking-wider font-semibold">Operating Hours</div>
                    <div className="text-xs sm:text-sm text-[#CBD5E1] mt-0.5 leading-snug">
                      {siteConfig.contact.hoursPlaceholder}
                    </div>
                  </div>
                </div>

                {/* Location Note */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#181E27]/50 border border-[#283241]/70">
                  <div className="p-3 rounded-lg bg-[#283241] text-[#CBD5E1]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#8E9BAE] uppercase tracking-wider font-semibold">Workshop Location</div>
                    <div className="text-xs sm:text-sm text-[#CBD5E1] mt-0.5 leading-snug">
                      Contact via WhatsApp to receive the exact live Google Maps workshop pin and bay reservation before arrival.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quality Commitment note */}
            <div className="p-4 rounded-xl bg-[#181E27]/40 border border-[#283241] text-xs text-[#8E9BAE] leading-relaxed">
              <strong className="text-white block mb-1">Authentic Workshop Policy:</strong>
              We do not fabricate ratings, fake awards, or artificial discounts. Every estimate is given honestly upon inspecting the vehicle.
            </div>
          </div>

          {/* Right Column: Direct Quote Generator */}
          <div className="lg:col-span-7">
            <div className="bg-[#12161D] rounded-2xl border border-[#283241] p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-2">Request an Upfront Repair Estimate</h3>
              <p className="text-xs sm:text-sm text-[#8E9BAE] mb-6">
                Fill in your car details below. Clicking submit will automatically connect you to our verified WhatsApp line with all details pre-filled.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Tariq Mehmood"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1.5">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 0300 1234567"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1.5">
                      Car Make & Model
                    </label>
                    <input
                      type="text"
                      value={formData.carModel}
                      onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                      placeholder="e.g. 2018 Toyota Corolla Altis"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1.5">
                      Service Category
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547] transition-colors"
                    >
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="General Inspection / Not Sure">General Inspection / Not Sure</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider mb-1.5">
                    Problem Description / Symptoms
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe any warning lights, abnormal noises, AC cooling drop, or dent/bodywork required..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#181E27] border border-[#283241] text-white text-sm focus:outline-none focus:border-[#E0B547] transition-colors"
                  />
                </div>

                {status === 'error' && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-xs text-red-400">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Please enter your name and contact phone number.</span>
                  </div>
                )}

                {status === 'success' && (
                  <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-2 text-xs text-green-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Redirecting to WhatsApp to send your inquiry directly to our workshop!</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#E0B547] to-[#B88A24] hover:from-[#F3D27A] hover:to-[#C6922C] text-black font-bold text-sm sm:text-base shadow-lg hover:shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry to Verified WhatsApp ({siteConfig.contact.phoneDisplay})</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
