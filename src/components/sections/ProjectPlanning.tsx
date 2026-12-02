import React from 'react';
import { Section } from '../ui/Section';
import { GanttMock } from '../mockup/GanttMock';
import { CheckCircle2, CalendarRange, Network, ArrowUpRight } from 'lucide-react';

export const ProjectPlanning: React.FC = () => {
  return (
    <Section id="planning" className="bg-[#F4F6FA] dark:bg-[#081024]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column (5/12) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F2FB] dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
            <CalendarRange className="w-3.5 h-3.5" />
            Deterministic Scheduling
          </div>

          <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-[#0F172A] dark:text-white leading-[1.15] tracking-tight">
            Multi-Level WBS & Dynamic Gantt Tracking
          </h2>

          <p className="text-[17px] text-[#64748B] dark:text-slate-300 leading-relaxed">
            Eliminate scheduling blind spots in complex multi-disciplinary programs. Netlink calculates critical paths in real-time and models sub-tier dependencies down to individual part assemblies.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-[#E6F2FB] flex items-center justify-center shrink-0 mt-0.5">
                <Network className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Multi-level Work Breakdown Structure (WBS)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
                  Decompose complex engineering vehicles into systems, subsystems, CAD packages, and manufacturing runs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-[#EAEAFB] flex items-center justify-center shrink-0 mt-0.5">
                <CalendarRange className="w-4 h-4 text-[#6366F1]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Dynamic Critical Path Highlights
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
                  Zero-float activities automatically illuminate in red, alerting project directors before milestone slippage cascades.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-[#E1F7F3] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Automated Baseline Buffering
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
                  Compare current execution against freeze baselines and simulate delivery dates under component lead time variations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7/12): Gantt Mockup */}
        <div className="lg:col-span-7">
          <GanttMock />
        </div>
      </div>
    </Section>
  );
};

