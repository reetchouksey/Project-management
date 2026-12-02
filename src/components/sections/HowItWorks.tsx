import React from 'react';
import { Section } from '../ui/Section';
import { HOW_IT_WORKS_STEPS } from '../../data';
import { Milestone, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <Section id="how-it-works" className="bg-[#F4F6FA] dark:bg-[#071128] border-t border-[#E3E8F0] dark:border-[#1E2D5A]">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F2FB] dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
          <Milestone className="w-3.5 h-3.5" />
          Disciplined Delivery Framework
        </div>

        <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-[#0F172A] dark:text-white leading-[1.15] tracking-tight">
          How Netlink Powers Engineering Delivery
        </h2>

        <p className="text-[17px] text-[#64748B] dark:text-slate-300 leading-relaxed">
          A continuous, four-stage lifecycle uniting initial work breakdown structure with flawless ERPNext manufacturing handover.
        </p>
      </div>

      {/* 4 Steps with connecting line */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {HOW_IT_WORKS_STEPS.map((step, idx) => (
          <div
            key={step.step}
            className="bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-2xl p-6 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative group"
          >
            <div>
              {/* Step number badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-2xl font-black text-[#0284C7] dark:text-[#38BDF8]">
                  {step.step}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#E6F2FB] dark:bg-blue-950/60 text-[#0284C7] dark:text-[#38BDF8] flex items-center justify-center font-bold text-xs">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] gap-1 group-hover:gap-2 transition-all">
              <span>Phase {step.step} Governance</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

