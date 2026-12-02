import React from 'react';
import { MOCKUP_PROJECTS, ProjectRow } from '../../data';

interface ProjectTableProps {
  projects?: ProjectRow[];
  compact?: boolean;
}

export const ProjectTable: React.FC<ProjectTableProps> = ({
  projects = MOCKUP_PROJECTS,
  compact = false,
}) => {
  return (
    <div className={`w-full bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] ${compact ? 'rounded-lg' : 'rounded-xl'} overflow-hidden shadow-sm flex flex-col justify-between`}>
      <div className={`${compact ? 'px-2.5 py-1.5' : 'px-3 sm:px-4 py-2.5 sm:py-3'} border-b border-[#E3E8F0] dark:border-[#1E2D5A] flex items-center justify-between shrink-0`}>
        <div className="flex items-center gap-1.5">
          <h4 className={`${compact ? 'text-[10px]' : 'text-[11px] sm:text-xs'} font-bold text-[#0F172A] dark:text-[#F8FAFC] uppercase tracking-wider`}>
            Active Engineering Projects
          </h4>
          <span className={`bg-[#E6F2FB] text-[#0284C7] dark:bg-blue-900/40 ${compact ? 'text-[9px] px-1.5 py-0.2' : 'text-[10px] sm:text-[11px] px-2 py-0.5'} font-bold rounded-full`}>
            {projects.length}
          </span>
        </div>
        <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
          Stage-Gate Synced
        </span>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className={`bg-slate-50/80 dark:bg-slate-800/50 border-b border-[#E3E8F0] dark:border-[#1E2D5A] text-slate-500 font-semibold ${compact ? 'text-[10px]' : 'text-[11px]'}`}>
              <th className={`${compact ? 'py-1 px-2' : 'py-2 px-2.5 sm:px-3'}`}>Project & Program</th>
              <th className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'}`}>Stage</th>
              <th className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'}`}>Status</th>
              <th className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'}`}>Completion</th>
              {!compact && <th className="py-2 px-2 sm:px-3 hidden md:table-cell">ERPNext</th>}
              <th className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'} whitespace-nowrap`}>Due</th>
            </tr>
          </thead>
          <tbody className={`divide-y divide-slate-100 dark:divide-slate-800 ${compact ? 'text-[10px]' : 'text-[11px]'}`}>
            {projects.map((p) => {
              const statusPill = {
                'On Track': 'bg-emerald-50 text-[#16A34A] border-emerald-200 dark:bg-emerald-950/40',
                'At Risk': 'bg-amber-50 text-[#F59E0B] border-amber-200 dark:bg-amber-950/40',
                'Delayed': 'bg-rose-50 text-[#DC2626] border-rose-200 dark:bg-rose-950/40',
              }[p.status];

              return (
                <tr
                  key={p.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <td className={`${compact ? 'py-1 px-2' : 'py-2 px-2.5 sm:px-3'}`}>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 leading-tight truncate max-w-[150px] sm:max-w-[200px]">
                      {p.name}
                    </div>
                    <div className="text-[9px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <span className="font-mono text-slate-500">{p.id}</span>
                      <span>•</span>
                      <span className="truncate max-w-[90px]">{p.program}</span>
                    </div>
                  </td>
                  <td className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'} whitespace-nowrap`}>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {p.stage}
                    </span>
                  </td>
                  <td className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'} whitespace-nowrap`}>
                    <span
                      className={`inline-flex items-center px-1.5 py-0.5 rounded-full ${compact ? 'text-[8.5px]' : 'text-[9px] sm:text-[10px]'} font-bold border ${statusPill}`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'}`}>
                    <div className={`${compact ? 'w-14 sm:w-18' : 'w-16 sm:w-24'} flex items-center gap-1.5`}>
                      <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0284C7] rounded-full"
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <span className="font-bold text-[9px] text-slate-700 dark:text-slate-300 w-5 text-right">
                        {p.progress}%
                      </span>
                    </div>
                  </td>
                  {!compact && (
                    <td className="py-2 px-2 sm:px-3 hidden md:table-cell whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-600 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                        {p.materialsStatus}
                      </span>
                    </td>
                  )}
                  <td className={`${compact ? 'py-1 px-1.5' : 'py-2 px-2 sm:px-3'} text-slate-500 font-medium whitespace-nowrap text-[9.5px]`}>
                    {p.dueDate}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
