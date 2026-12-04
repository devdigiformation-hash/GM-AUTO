import React from 'react';
import { Search, FileText, Wrench, CheckCircle, Shield } from 'lucide-react';

const steps = [
  {
    step: "01",
    icon: <Search className="w-6 h-6 text-[#E0B547]" />,
    title: "1. Systematic Inspection",
    desc: "Diagnostic computer scan, physical undercarriage review, and fluid/pressure testing to identify true root causes rather than guessing."
  },
  {
    step: "02",
    icon: <FileText className="w-6 h-6 text-[#E0B547]" />,
    title: "2. Transparent Scope & Approval",
    desc: "We clearly explain what needs urgent attention versus what can wait, providing an upfront parts and labor estimate before touching your car."
  },
  {
    step: "03",
    icon: <Wrench className="w-6 h-6 text-[#E0B547]" />,
    title: "3. Precision Craftsmanship",
    desc: "Engine reassembly to manufacturer torque specs, nitrogen-tested AC charging, dry PDR metal restoration, and dust-controlled spray painting."
  },
  {
    step: "04",
    icon: <CheckCircle className="w-6 h-6 text-[#E0B547]" />,
    title: "4. Verification & Road Test",
    desc: "Multi-point post-repair quality check: computer fault cleared, AC temperature logged, suspension road tested, and vehicle wiped down clean."
  }
];

export const TrustProcess: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-[#12161D] border-t border-[#181E27] scroll-mt-20" aria-label="Our Workshop Process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181E27] border border-[#283241] mb-3">
            <Shield className="w-3.5 h-3.5 text-[#E0B547]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#E0B547]">
              Integrity & Method
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Our 4-Step Repair Standard
          </h2>
          <p className="mt-3 text-base text-[#CBD5E1]">
            No fabricated claims or sales gimmicks — just disciplined mechanical procedures practiced on every vehicle entering GM AUTO.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="relative bg-[#0B0D11] rounded-2xl border border-[#283241] p-6 flex flex-col justify-between hover:border-[#E0B547]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-[#181E27] border border-[#283241]">
                    {s.icon}
                  </div>
                  <span className="font-mono text-3xl font-black text-[#283241]/80 select-none">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[#8E9BAE] leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#181E27] flex items-center gap-2 text-[11px] font-semibold text-[#E0B547]">
                <span>Quality Gate Verified</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
