import React from 'react';
import { Container } from '../ui/Container';
import { HONEST_STATS } from '../../data';
import { Shield, Network, RefreshCw, Cpu } from 'lucide-react';

export const StatsBand: React.FC = () => {
  const getIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Network className="w-6 h-6 text-[#38BDF8]" />;
      case 1:
        return <Shield className="w-6 h-6 text-[#A5B4FC]" />;
      case 2:
        return <RefreshCw className="w-6 h-6 text-teal-400" />;
      case 3:
      default:
        return <Cpu className="w-6 h-6 text-sky-400" />;
    }
  };

  return (
    <div className="w-full bg-[#07122B] border-y border-white/10 py-16 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-32 bg-sky-500/10 blur-[100px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HONEST_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-brand-sky/40 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-4">
                {getIcon(idx)}
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-white mb-1.5 tracking-tight">
                  {stat.label}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {stat.detail}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-semibold text-[#38BDF8]">
                <span>Validated Capability</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

