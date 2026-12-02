import React from 'react';
import { Container } from '../ui/Container';
import { TRUST_CHIPS } from '../../data';
import { Check } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  return (
    <div className="w-full bg-[#0B1533] border-y border-white/10 py-5 overflow-hidden select-none">
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 hidden md:inline">
            Platform Capabilities:
          </span>
          {TRUST_CHIPS.map((chip) => (
            <div
              key={chip}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-slate-200 hover:border-brand-sky/40 hover:bg-white/[0.09] transition-all"
            >
              <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{chip}</span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

