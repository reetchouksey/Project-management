import React from 'react';
import { Section } from '../ui/Section';
import { Accordion } from '../ui/Accordion';
import { FAQ_DATA } from '../../data';
import { HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const accordionItems = FAQ_DATA.map((faq, index) => ({
    id: `faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <Section id="faq" className="bg-[#F4F6FA] dark:bg-[#071128]">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F2FB] dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          Technical FAQ
        </div>

        <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-[#0F172A] dark:text-white leading-[1.15] tracking-tight">
          Frequently Asked Questions
        </h2>

        <p className="text-[17px] text-[#64748B] dark:text-slate-300 leading-relaxed">
          Detailed technical insights regarding Netlink's architecture, stage-gate governance engine, and ERPNext integration.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <Accordion items={accordionItems} />
      </div>
    </Section>
  );
};

