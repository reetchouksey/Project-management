import React from 'react';
import {
  FolderKanban,
  CheckCircle2,
  AlertOctagon,
  Layers,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string;
  change: string;
  timeframe: string;
  trend?: 'up' | 'down' | 'neutral';
  tint?: 'blue' | 'indigo' | 'teal' | 'red' | 'orange';
  icon?: string;
  compact?: boolean;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  change,
  timeframe,
  trend = 'up',
  tint = 'blue',
  icon = 'FolderKanban',
  compact = false,
}) => {
  const tintConfig = {
    blue: {
      bg: 'bg-[#E6F2FB]',
      iconColor: 'text-[#0284C7]',
    },
    indigo: {
      bg: 'bg-[#EAEAFB]',
      iconColor: 'text-[#6366F1]',
    },
    teal: {
      bg: 'bg-[#E1F7F3]',
      iconColor: 'text-[#0D9488]',
    },
    red: {
      bg: 'bg-[#FDECEC]',
      iconColor: 'text-[#DC2626]',
    },
    orange: {
      bg: 'bg-[#FFF1E0]',
      iconColor: 'text-[#D97706]',
    },
  }[tint];

  const renderIcon = () => {
    switch (icon) {
      case 'FolderKanban':
        return <FolderKanban className={`w-4 h-4 sm:w-4.5 sm:h-4.5 ${tintConfig.iconColor}`} />;
      case 'CheckCircle2':
        return <CheckCircle2 className={`w-4 h-4 sm:w-4.5 sm:h-4.5 ${tintConfig.iconColor}`} />;
      case 'AlertOctagon':
        return <AlertOctagon className={`w-4 h-4 sm:w-4.5 sm:h-4.5 ${tintConfig.iconColor}`} />;
      case 'Layers':
      default:
        return <Layers className={`w-4 h-4 sm:w-4.5 sm:h-4.5 ${tintConfig.iconColor}`} />;
    }
  };

  if (compact) {
    return (
      <div className="bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-lg px-2.5 py-2 shadow-sm flex flex-col justify-between min-w-0">
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 truncate">
            {title}
          </span>
          <div className={`w-5 h-5 rounded ${tintConfig.bg} flex items-center justify-center shrink-0`}>
            {renderIcon()}
          </div>
        </div>
        <div className="mt-1">
          <div className="text-[14px] font-extrabold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-tight whitespace-nowrap">
            {value}
          </div>
        </div>
        <div className="mt-1 pt-1 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-1 min-w-0">
          <span
            className={`text-[9px] font-semibold flex items-center gap-0.5 truncate ${
              trend === 'up'
                ? 'text-emerald-600'
                : trend === 'down'
                ? 'text-rose-600'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {trend === 'up' && <TrendingUp className="w-2.5 h-2.5 shrink-0" />}
            {trend === 'down' && <TrendingDown className="w-2.5 h-2.5 shrink-0" />}
            <span className="truncate">{change}</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-xl p-2.5 sm:p-3 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between gap-1">
        <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 dark:text-slate-300 leading-tight">
          {title}
        </span>
        <div
          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg ${tintConfig.bg} flex items-center justify-center shrink-0`}
        >
          {renderIcon()}
        </div>
      </div>

      <div className="my-1.5 sm:my-2">
        <div className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
          {value}
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] sm:text-[10px] pt-1 border-t border-slate-100 dark:border-slate-800">
        <span
          className={`font-semibold flex items-center gap-0.5 ${
            trend === 'up'
              ? 'text-emerald-600'
              : trend === 'down'
              ? 'text-rose-600'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {trend === 'up' && <TrendingUp className="w-2.5 h-2.5 shrink-0" />}
          {trend === 'down' && <TrendingDown className="w-2.5 h-2.5 shrink-0" />}
          <span>{change}</span>
        </span>
        <span className="text-slate-400 truncate max-w-[65px] text-right ml-1">{timeframe}</span>
      </div>
    </div>
  );
};
