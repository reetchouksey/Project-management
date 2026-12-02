import React, { useState } from 'react';
import { Section } from '../ui/Section';
import { Tabs } from '../ui/Tabs';
import { ProjectTable } from '../mockup/ProjectTable';
import { KpiCard } from '../mockup/KpiCard';
import { AuditLog } from '../mockup/AuditLog';
import { BomTree } from '../mockup/BomTree';
import { MOCKUP_KPIS } from '../../data';
import { LayoutDashboard, CheckSquare, AlertOctagon, Boxes } from 'lucide-react';

export const DashboardShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState('portfolio');

  const tabs = [
    { id: 'portfolio', label: 'Portfolio Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'tasks', label: 'Execution Tasks', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'issues', label: 'Open Issues (8D)', icon: <AlertOctagon className="w-4 h-4" /> },
    { id: 'materials', label: 'ERPNext Materials', icon: <Boxes className="w-4 h-4" /> },
  ];

  return (
    <Section id="platform-showcase" className="bg-[#F4F6FA] dark:bg-[#071128] border-t border-[#E3E8F0] dark:border-[#1E2D5A]">
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F2FB] dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
          <LayoutDashboard className="w-3.5 h-3.5" />
          Interactive Dashboard Showcase
        </div>

        <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-[#0F172A] dark:text-white leading-[1.15] tracking-tight">
          Unified Visibility Across Engineering Programs
        </h2>

        <p className="text-[17px] text-[#64748B] dark:text-slate-300 leading-relaxed">
          Switch views to inspect how project directors, PMO leads, and supply chain coordinators monitor real-time program health.
        </p>

        {/* Tabs Control */}
        <div className="flex justify-center pt-2">
          <Tabs
            tabs={tabs}
            activeId={activeTab}
            onChange={setActiveTab}
          />
        </div>
      </div>

      {/* Dynamic Tab Panel */}
      <div className="bg-white dark:bg-[#0B1533] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-2xl p-5 sm:p-7 shadow-xl">
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {MOCKUP_KPIS.map((kpi) => (
                <KpiCard key={kpi.id} {...kpi} />
              ))}
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <ProjectTable />
              </div>
              <div className="xl:col-span-1">
                <AuditLog />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Work Package Execution Tasks
              </h4>
              <span className="text-xs font-mono text-slate-400">
                Active Sprints: 4 • 284 Total Tasks
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-500 uppercase">
                  <span>To Do (Engineering)</span>
                  <span className="bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full text-[10px]">18</span>
                </div>
                <div className="space-y-2.5">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs shadow-sm">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      Thermal FEA Boundary Validation
                    </span>
                    <span className="text-[10px] text-slate-400">Cryo Chamber • Due 2 days</span>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs shadow-sm">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      EMI Shielding Wire Harness Drawing
                    </span>
                    <span className="text-[10px] text-slate-400">Avionics • Due 4 days</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                <div className="flex items-center justify-between mb-3 text-xs font-bold text-[#0284C7] uppercase">
                  <span>In Progress (14 Active)</span>
                  <span className="bg-blue-200 dark:bg-blue-900 text-[#0284C7] px-2 py-0.5 rounded-full text-[10px]">14</span>
                </div>
                <div className="space-y-2.5">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-blue-200 dark:border-blue-800 text-xs shadow-sm">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      CNC 5-Axis Impeller Machining
                    </span>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                      <span className="text-[#0284C7] font-semibold">65% Machined</span>
                      <span>Lead: Manufacturing</span>
                    </div>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-blue-200 dark:border-blue-800 text-xs shadow-sm">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      Solenoid Valve Pressure Testing
                    </span>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                      <span className="text-[#0284C7] font-semibold">40% Validated</span>
                      <span>Lead: Fluidics</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900">
                <div className="flex items-center justify-between mb-3 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                  <span>Completed & Signed</span>
                  <span className="bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-2 py-0.5 rounded-full text-[10px]">252</span>
                </div>
                <div className="space-y-2.5">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-emerald-200 dark:border-emerald-800 text-xs shadow-sm">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      Preliminary Design Review (PDR)
                    </span>
                    <span className="text-[10px] text-emerald-600 font-medium">Stage Gate G1 Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'issues' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Open Issues & 8D Corrective Action Workflows
              </h4>
              <span className="text-xs text-rose-600 font-bold bg-rose-50 dark:bg-rose-950/50 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                7 Critical Registered
              </span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div className="py-3 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      ISS-302: Valve O-Ring Outgassing at -196°C
                    </span>
                    <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      High Impact
                    </span>
                  </div>
                  <p className="text-slate-500">
                    Material spec change requested: switch from standard Viton to Cryogenic Kel-F polymer.
                  </p>
                </div>
                <span className="text-xs font-semibold text-amber-600 shrink-0">8D Stage: D4 Root Cause</span>
              </div>
              <div className="py-3 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      ISS-289: Telemetry PCB Ground Loop Interference
                    </span>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Medium
                    </span>
                  </div>
                  <p className="text-slate-500">
                    Isolated DC-DC converter added to schematic rev 2.1 to dampen analog signal noise.
                  </p>
                </div>
                <span className="text-xs font-semibold text-emerald-600 shrink-0">8D Stage: D7 Preventive Action</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'materials' && (
          <div>
            <BomTree />
          </div>
        )}
      </div>
    </Section>
  );
};

