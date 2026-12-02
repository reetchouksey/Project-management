import React, { useState } from 'react';
import { HERO_DATA, THREE_PILLARS } from '../../data';
import { DEMO_URL, PLATFORM_URL } from '../../config';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { DashboardMock } from '../mockup/DashboardMock';
import { EngineeringCockpit } from '../mockup/EngineeringCockpit';
import {
  CalendarRange,
  ShieldCheck,
  Workflow,
  ArrowRight,
  CheckCircle2,
  Terminal,
  LayoutDashboard,
  Cpu,
} from 'lucide-react';

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeView, setActiveView] = useState<'cockpit' | 'dashboard'>('cockpit');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Subtle tilt calculation (-4deg to +4deg)
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width - 0.5) * 6;
    const y = ((clientY - top) / height - 0.5) * -6;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'CalendarRange':
        return <CalendarRange className="w-5 h-5 text-[#38BDF8]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#A5B4FC]" />;
      case 'Workflow':
      default:
        return <Workflow className="w-5 h-5 text-teal-400" />;
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[100svh] bg-gradient-to-b from-[#07122B] via-[#0B1F4D] to-[#12175A] text-white flex flex-col justify-between pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-hidden"
    >
      {/* Background ambient lighting glows with slow subtle drift */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-sky-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-1/4 w-[650px] h-[650px] bg-indigo-500/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10 flex-1 flex flex-col justify-center my-auto">
        {/* Two-column layout: Left text 5/12, Right mockup 7/12 (Top aligned side-by-side with breathing room below navbar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-6 sm:pt-8 lg:pt-12">
          {/* Left Column (5/12): Starts directly with Project Management Headline */}
          <div className="lg:col-span-5 flex flex-col justify-start space-y-5 sm:space-y-6 pt-1">
            {/* Headline */}
            <h1 className="text-[clamp(28px,4.2vw,68px)] font-extrabold leading-[1.08] tracking-tight text-white">
              {HERO_DATA.headlineWhite}{' '}
              <span className="text-gradient-sky-lavender block mt-1">
                {HERO_DATA.headlineGradient}
              </span>
            </h1>

            {/* Sub-text */}
            <p className="text-[15px] sm:text-[17px] leading-relaxed text-slate-300 max-w-xl">
              {HERO_DATA.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asLink
                href={DEMO_URL}
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                className="shadow-lg shadow-sky-500/25"
              >
                {HERO_DATA.primaryCta}
              </Button>
              <Button
                asLink
                href={PLATFORM_URL}
                variant="glass"
                size="md"
              >
                {HERO_DATA.secondaryCta}
              </Button>
            </div>

            {/* Micro assurance badges */}
            <div className="flex items-center gap-4 sm:gap-6 pt-1 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Native ERPNext Sync</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Stage-Gate Governance</span>
              </span>
            </div>
          </div>

          {/* Right Column (7/12): Interactive Engineering Centerpiece aligned with Headline */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            {/* View Mode Switcher Header */}
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-white/15 backdrop-blur-md shadow-lg">
                <button
                  type="button"
                  onClick={() => setActiveView('cockpit')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeView === 'cockpit'
                      ? 'bg-[#0284C7] text-white shadow-md shadow-sky-500/30'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Mission Control HUD</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('dashboard')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeView === 'dashboard'
                      ? 'bg-[#0284C7] text-white shadow-md shadow-sky-500/30'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-slate-300" />
                  <span>Executive PMO View</span>
                </button>
              </div>

              <div className="text-[11px] font-mono text-[#38BDF8] hidden sm:flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
                <span>Deterministic Telemetry Active</span>
              </div>
            </div>

            <div
              className="w-full transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(1000px) rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
              }}
            >
              {activeView === 'cockpit' ? <EngineeringCockpit /> : <DashboardMock />}
            </div>
          </div>
        </div>

        {/* Three Pillar Cards in a Row (from login page) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 lg:mt-14">
          {THREE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="glass-card glass-card-hover p-5 sm:p-6 rounded-[16px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    {getPillarIcon(pillar.iconName)}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {pillar.description}
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-white/10">
                {pillar.bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="text-[#38BDF8] font-bold mt-0.5">•</span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
