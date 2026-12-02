import React, { useState } from 'react';
import { Calendar, Play, AlertCircle, CheckCircle, ChevronRight } from 'lucide-react';

interface GanttTask {
  id: string;
  wbs: string;
  name: string;
  start: number; // 0 to 100 percentage
  duration: number; // percentage
  progress: number;
  critical?: boolean;
  milestone?: boolean;
  stage: string;
}

export const GanttMock: React.FC = () => {
  const [highlightCritical, setHighlightCritical] = useState(true);

  const tasks: GanttTask[] = [
    {
      id: 'T-1',
      wbs: '1.1',
      name: 'System Specs & Architecture Baseline',
      start: 5,
      duration: 22,
      progress: 100,
      stage: 'Concept',
    },
    {
      id: 'T-2',
      wbs: '1.2',
      name: 'Detailed CAD Solids & FEA Structural Sim',
      start: 24,
      duration: 28,
      progress: 85,
      critical: true,
      stage: 'Design',
    },
    {
      id: 'T-3',
      wbs: '1.3',
      name: 'Critical Path Valve Manifold CNC Milling',
      start: 50,
      duration: 25,
      progress: 60,
      critical: true,
      stage: 'Build',
    },
    {
      id: 'M-1',
      wbs: '1.4',
      name: 'Stage-Gate G2: Proto Material Sign-off',
      start: 75,
      duration: 3,
      progress: 100,
      critical: true,
      milestone: true,
      stage: 'Build',
    },
    {
      id: 'T-4',
      wbs: '1.5',
      name: 'Cryogenic Chamber Pressure & Thermal Soak',
      start: 77,
      duration: 18,
      progress: 20,
      critical: true,
      stage: 'Test',
    },
    {
      id: 'T-5',
      wbs: '2.1',
      name: 'Secondary Telemetry Harness & Enclosure (Float: +14d)',
      start: 35,
      duration: 20,
      progress: 90,
      critical: false,
      stage: 'Design',
    },
  ];

  const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];

  return (
    <div className="w-full bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-2xl p-4 sm:p-6 shadow-card overflow-hidden">
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#E6F2FB] flex items-center justify-center">
            <Calendar className="w-5 h-5 text-[#0284C7]" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Dynamic Critical Path & WBS Schedule
            </h4>
            <p className="text-xs text-slate-500">
              Deterministic float calculation with live milestone buffering
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setHighlightCritical(!highlightCritical)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              highlightCritical
                ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-900'
                : 'bg-slate-100 text-slate-600 border-slate-200'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                highlightCritical ? 'bg-rose-600 animate-pulse' : 'bg-slate-400'
              }`}
            />
            {highlightCritical ? 'Critical Path Highlighted' : 'Show All Floats'}
          </button>
          <span className="text-[11px] font-mono text-slate-400 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 hidden sm:inline">
            Baseline: Ver 3.2
          </span>
        </div>
      </div>

      {/* Gantt Timeline View */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[620px]">
          {/* Timeline Header */}
          <div className="grid grid-cols-12 gap-1 border-b border-slate-200 dark:border-slate-700 pb-2 mb-3 text-center">
            <div className="col-span-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider pl-2">
              WBS Task Hierarchy
            </div>
            <div className="col-span-7 grid grid-cols-12 text-[11px] font-semibold text-slate-400">
              {weeks.map((w) => (
                <div key={w} className="text-center">
                  {w}
                </div>
              ))}
            </div>
          </div>

          {/* Task Rows */}
          <div className="space-y-3">
            {tasks.map((task) => {
              const isCrit = highlightCritical && task.critical;

              return (
                <div
                  key={task.id}
                  className={`grid grid-cols-12 gap-1 items-center p-2 rounded-lg transition-all ${
                    isCrit
                      ? 'bg-rose-50/40 dark:bg-rose-950/20 border-l-4 border-rose-500'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  {/* Left Column: Task Name & WBS */}
                  <div className="col-span-5 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-slate-400">
                        {task.wbs}
                      </span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {task.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-[10px]">
                      <span className="text-slate-400">{task.stage}</span>
                      {isCrit && (
                        <span className="text-rose-600 font-bold">● Critical Path (0 Float)</span>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Timeline Bar */}
                  <div className="col-span-7 relative h-7 flex items-center bg-slate-50 dark:bg-slate-800/40 rounded px-1">
                    {/* Background grid lines */}
                    <div className="absolute inset-0 grid grid-cols-12 pointer-events-none opacity-20 divide-x divide-slate-300 dark:divide-slate-700" />

                    {task.milestone ? (
                      /* Milestone Diamond */
                      <div
                        className="absolute -translate-x-1/2 flex flex-col items-center z-10"
                        style={{ left: `${task.start}%` }}
                      >
                        <div
                          className={`w-5 h-5 rotate-45 border-2 shadow-sm ${
                            isCrit
                              ? 'bg-rose-500 border-rose-700 text-white'
                              : 'bg-[#0284C7] border-sky-600 text-white'
                          } flex items-center justify-center`}
                        />
                        <span className="text-[9px] font-bold mt-1 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          Gate G2
                        </span>
                      </div>
                    ) : (
                      /* Bar */
                      <div
                        className={`absolute h-5 rounded-md flex items-center px-2 text-[10px] font-bold text-white shadow-sm overflow-hidden transition-all duration-300 ${
                          isCrit
                            ? 'bg-gradient-to-r from-rose-500 to-rose-600 ring-2 ring-rose-400/50'
                            : 'bg-gradient-to-r from-[#0284C7] to-sky-500'
                        }`}
                        style={{
                          left: `${task.start}%`,
                          width: `${task.duration}%`,
                        }}
                      >
                        <span className="truncate drop-shadow-sm">{task.progress}%</span>
                        <div
                          className="absolute bottom-0 left-0 h-1 bg-white/40"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

