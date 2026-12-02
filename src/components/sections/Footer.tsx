import React from 'react';
import { Container } from '../ui/Container';
import { BRAND_COMPANY, BRAND_SUBTITLE } from '../../config';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#050C1D] text-slate-400 py-8 border-t border-white/10 select-none">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white shadow-md border border-slate-200 flex items-center justify-center shrink-0">
              <span className="font-black text-[#0284C7] text-lg leading-none">N</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-extrabold tracking-widest text-[#38BDF8] uppercase">
                {BRAND_COMPANY}
              </span>
              <span className="text-xs font-bold text-white tracking-tight">
                {BRAND_SUBTITLE}
              </span>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-500">
            © {currentYear} {BRAND_COMPANY} {BRAND_SUBTITLE}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

