import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { KpiCard } from './KpiCard';
import { ProjectTable } from './ProjectTable';
import { AuditLog } from './AuditLog';
import { MOCKUP_KPIS, MOCKUP_PROJECTS, MOCKUP_AUDIT_LOG } from '../../data';
import { Search, Bell, Database } from 'lucide-react';

interface DashboardMockProps {
  className?: string;
}

export const DashboardMock: React.FC<DashboardMockProps> = ({ className = '' }) => {
  const [activeModule, setActiveModule] = useState('Dashboard');

  return (
    <div
      className={`relative w-full h-[525px] sm:h-[535px] max-h-[535px] rounded-2xl overflow-hidden border border-white/20 bg-white dark:bg-[#09132C] shadow-2xl shadow-black/50 flex flex-col select-none ${className}`}
    >
      {/* Window Title Bar */}
      <div className="h-8 shrink-0 bg-slate-900/95 border-b border-slate-700/70 px-3 sm:px-4 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-[10px] sm:text-[11px] font-mono text-slate-400 font-medium truncate max-w-[200px]">
            netlink.app/programs/dashboard
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-300 bg-white/10 px-2 py-0.5 rounded border border-white/15">
            Sample data
          </span>
          <span className="hidden sm:inline-block text-[9px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            ERPNext v15 Synced
          </span>
        </div>
      </div>

      {/* Main Dashboard Layout: Compact Executive View */}
      <div className="flex-1 flex flex-row min-h-0 bg-slate-50 dark:bg-[#071128] overflow-hidden">
        {/* Sidebar */}
        <div className="hidden md:flex shrink-0">
          <Sidebar variant="executive" activeModule={activeModule} onSelect={setActiveModule} />
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          {/* Top Bar with Search & Admin Card */}
          <header className="h-10 shrink-0 bg-white dark:bg-[#0B1736] border-b border-[#E3E8F0] dark:border-[#1E2D5A] px-3 sm:px-4 flex items-center justify-between gap-2.5">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                readOnly
                placeholder="Search programs, WBS, BOM parts..."
                className="w-full bg-slate-100 dark:bg-slate-800/80 text-[10px] sm:text-[11px] text-slate-700 dark:text-slate-200 pl-7 pr-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 focus:outline-none cursor-default truncate"
              />
            </div>

            {/* Administrator Role Profile Card */}
            <div className="flex items-center gap-2 sm:gap-2.5 ml-auto shrink-0">
              {/* ERPNext connection pill */}
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#E1F7F3] border border-teal-200 text-teal-800 text-[10px] font-semibold">
                <Database className="w-3 h-3 text-teal-600" />
                <span className="hidden sm:inline">ERPNext</span>
              </div>

              {/* Bell Icon */}
              <button className="w-6 h-6 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 relative">
                <Bell className="w-3 h-3" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] absolute top-0.5 right-0.5" />
              </button>

              {/* User Chip */}
              <div className="flex items-center gap-1.5 pl-1.5 border-l border-slate-200 dark:border-slate-700">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#0284C7] to-sky-400 text-white font-bold text-[10px] flex items-center justify-center shadow-sm">
                  PA
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-[10px] font-bold text-slate-800 dark:text-slate-200 leading-tight">
                    Administrator
                  </div>
                  <div className="text-[9px] text-slate-400 leading-none">
                    PMO Directorate
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Dashboard Workspace: Compact Single-Row KPIs + Full-Width Table + 3-Col Audit Strip */}
          <main className="flex-1 p-2.5 sm:p-3 flex flex-col gap-2.5 min-h-0 overflow-hidden justify-between">
            {/* 4 KPI Cards in a single row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 shrink-0">
              {MOCKUP_KPIS.map((kpi) => (
                <KpiCard
                  key={kpi.id}
                  title={kpi.title}
                  value={kpi.value}
                  change={kpi.change}
                  timeframe={kpi.timeframe}
                  trend={kpi.trend}
                  tint={kpi.tint}
                  icon={kpi.icon}
                  compact={true}
                />
              ))}
            </div>

            {/* Full-width Project Table (3 rows, zero horizontal clipping) */}
            <div className="shrink-0">
              <ProjectTable compact={true} projects={MOCKUP_PROJECTS.slice(0, 3)} />
            </div>

            {/* 3-Column Horizontal Business Audit Trail */}
            <div className="shrink-0">
              <AuditLog compact={true} horizontal={true} logs={MOCKUP_AUDIT_LOG.slice(0, 3)} />
            </div>

            {/* Micro Telemetry Status Bar */}
            <div className="h-6 shrink-0 bg-slate-900/90 border border-slate-700/60 rounded-md px-2.5 flex items-center justify-between text-[9px] font-mono text-slate-400">
              <span className="truncate">
                BI-DIRECTIONAL PIPELINE: <span className="text-emerald-400 font-semibold">ERPNext REST API v15.2 [HEALTHY]</span>
              </span>
              <span className="hidden sm:inline-block text-slate-400">
                AUDIT INTEGRITY: SHA-256 VERIFIED
              </span>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
