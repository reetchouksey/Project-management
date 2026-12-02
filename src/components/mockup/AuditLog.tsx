import React from 'react';
import { MOCKUP_AUDIT_LOG, AuditLogItem } from '../../data';
import { ShieldCheck, FileCode, CheckCircle2, AlertTriangle } from 'lucide-react';

interface AuditLogProps {
  logs?: AuditLogItem[];
  compact?: boolean;
  horizontal?: boolean;
}

export const AuditLog: React.FC<AuditLogProps> = ({
  logs = MOCKUP_AUDIT_LOG,
  compact = false,
  horizontal = false,
}) => {
  const getBadge = (type: AuditLogItem['type']) => {
    switch (type) {
      case 'governance':
        return {
          icon: <ShieldCheck className="w-3.5 h-3.5 text-[#0284C7]" />,
          bg: 'bg-[#E6F2FB]',
        };
      case 'bom':
        return {
          icon: <FileCode className="w-3.5 h-3.5 text-[#6366F1]" />,
          bg: 'bg-[#EAEAFB]',
        };
      case 'approval':
        return {
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />,
          bg: 'bg-[#E1F7F3]',
        };
      case 'risk':
      default:
        return {
          icon: <AlertTriangle className="w-3.5 h-3.5 text-[#DC2626]" />,
          bg: 'bg-[#FDECEC]',
        };
    }
  };

  return (
    <div className={`w-full bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] ${compact ? 'rounded-lg p-2.5' : 'rounded-xl p-3 sm:p-3.5'} shadow-sm flex flex-col justify-between`}>
      <div className={`flex items-center justify-between ${compact ? 'pb-1.5 mb-1.5' : 'pb-2 mb-2'} border-b border-[#E3E8F0] dark:border-[#1E2D5A] shrink-0`}>
        <h4 className={`${compact ? 'text-[10px]' : 'text-[11px] sm:text-xs'} font-bold text-[#0F172A] dark:text-[#F8FAFC] uppercase tracking-wider`}>
          Business Audit Trail
        </h4>
        <span className={`${compact ? 'text-[8.5px] px-1.5 py-0.2' : 'text-[9px] sm:text-[10px] px-2 py-0.5'} text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/40 rounded-full`}>
          Immutable Log
        </span>
      </div>

      <div className={`${horizontal ? 'grid grid-cols-1 sm:grid-cols-3 gap-2' : compact ? 'space-y-1' : 'space-y-2'} flex-1`}>
        {logs.map((item) => {
          const badge = getBadge(item.type);
          return (
            <div
              key={item.id}
              className={`flex items-start gap-1.5 rounded-lg transition-colors ${
                horizontal
                  ? 'p-2 bg-slate-50/80 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800'
                  : 'p-1 hover:bg-slate-50 dark:hover:bg-slate-800/40'
              } ${compact ? 'text-[11px]' : 'text-xs'}`}
            >
              <div
                className={`rounded-md ${badge.bg} flex items-center justify-center shrink-0 mt-0.5 ${compact ? 'w-5 h-5' : 'w-5 h-5 sm:w-6 sm:h-6'}`}
              >
                {badge.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`font-semibold text-slate-800 dark:text-slate-200 leading-tight truncate ${compact ? 'text-[10px]' : 'text-[11px]'}`}>
                  {item.action}
                </div>
                <div className={`text-slate-500 leading-tight truncate ${compact ? 'text-[9px] mt-0.5' : 'text-[10px] mt-0.5'}`}>
                  <span className="text-slate-600 dark:text-slate-400 font-medium">
                    {item.target}
                  </span>{' '}
                  • {item.actor}
                </div>
                {horizontal && (
                  <div className="text-[8.5px] text-slate-400 font-medium mt-0.5">
                    {item.time}
                  </div>
                )}
              </div>
              {!horizontal && (
                <span className={`text-slate-400 shrink-0 font-medium ml-1 ${compact ? 'text-[8.5px]' : 'text-[9px]'}`}>
                  {item.time}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
