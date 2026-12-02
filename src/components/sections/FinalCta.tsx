import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { DEMO_URL, PLATFORM_URL } from '../../config';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const FinalCta: React.FC = () => {
  return (
    <div className="w-full bg-gradient-to-r from-[#07122B] via-[#0B1F4D] to-[#0284C7] text-white py-20 lg:py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-400/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10 text-center max-w-4xl mx-auto space-y-7">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            Enterprise Ready
          </span>
        </div>

        <h2 className="text-[clamp(32px,4vw,56px)] font-extrabold text-white leading-tight tracking-tight">
          Deliver engineering programs with control.
        </h2>

        <p className="text-[18px] text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Join aerospace, automotive, and defense leaders who rely on Netlink to unify planning, stage-gate governance, and ERPNext material execution.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <Button
            asLink
            href={DEMO_URL}
            variant="primary"
            size="lg"
            icon={<ArrowRight className="w-5 h-5" />}
            className="!bg-white !text-[#0F172A] hover:!bg-slate-100 shadow-xl"
          >
            Request a demo
          </Button>
          <Button
            asLink
            href={PLATFORM_URL}
            variant="outline"
            size="lg"
            className="border-white/40 hover:bg-white/10"
          >
            See the platform
          </Button>
        </div>
      </Container>
    </div>
  );
};

