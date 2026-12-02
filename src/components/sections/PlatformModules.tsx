import React from 'react';
import { Section } from '../ui/Section';
import { MODULES_LIST } from '../../data';
import {
  AlertTriangle,
  Rocket,
  GitBranch,
  CheckSquare,
  Boxes,
  BarChart3,
  LifeBuoy,
  FileText,
  Users,
  Grid,
} from 'lucide-react';

export const PlatformModules: React.FC = () => {
  const getIcon = (iconName: string, colorClass: string) => {
    switch (iconName) {
      case 'AlertTriangle':
        return <AlertTriangle className={`w-5 h-5 ${colorClass}`} />;
      case 'Rocket':
        return <Rocket className={`w-5 h-5 ${colorClass}`} />;
      case 'GitBranch':
        return <GitBranch className={`w-5 h-5 ${colorClass}`} />;
      case 'CheckSquare':
        return <CheckSquare className={`w-5 h-5 ${colorClass}`} />;
      case 'Boxes':
        return <Boxes className={`w-5 h-5 ${colorClass}`} />;
      case 'BarChart3':
        return <BarChart3 className={`w-5 h-5 ${colorClass}`} />;
      case 'LifeBuoy':
        return <LifeBuoy className={`w-5 h-5 ${colorClass}`} />;
      case 'FileText':
        return <FileText className={`w-5 h-5 ${colorClass}`} />;
      case 'Users':
      default:
        return <Users className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  const getTintStyle = (tint: string) => {
    switch (tint) {
      case 'red':
        return {
          bg: 'bg-[#FDECEC]',
          iconColor: 'text-[#DC2626]',
          border: 'border-red-100 dark:border-red-950',
        };
      case 'teal':
        return {
          bg: 'bg-[#E1F7F3]',
          iconColor: 'text-[#0D9488]',
          border: 'border-teal-100 dark:border-teal-950',
        };
      case 'indigo':
        return {
          bg: 'bg-[#EAEAFB]',
          iconColor: 'text-[#6366F1]',
          border: 'border-indigo-100 dark:border-indigo-950',
        };
      case 'orange':
        return {
          bg: 'bg-[#FFF1E0]',
          iconColor: 'text-[#D97706]',
          border: 'border-amber-100 dark:border-amber-950',
        };
      case 'blue':
      default:
        return {
          bg: 'bg-[#E6F2FB]',
          iconColor: 'text-[#0284C7]',
          border: 'border-blue-100 dark:border-blue-950',
        };
    }
  };

  return (
    <Section id="platform" className="bg-[#F4F6FA] dark:bg-[#0A1227]">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F2FB] dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
          <Grid className="w-3.5 h-3.5" />
          Modular Architecture
        </div>

        <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-[#0F172A] dark:text-white leading-[1.15] tracking-tight">
          Enterprise Engineering Platform Modules
        </h2>

        <p className="text-[17px] text-[#64748B] dark:text-slate-300 leading-relaxed">
          Specialized functional modules configured from the sidebar to power your entire product realization lifecycle.
        </p>
      </div>

      {/* Grid: 3 or 4 cols desktop, 2 tablet, 1 mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MODULES_LIST.map((mod) => {
          const tint = getTintStyle(mod.tint);
          return (
            <div
              key={mod.id}
              className="bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-2xl p-6 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl ${tint.bg} flex items-center justify-center shrink-0 border ${tint.border}`}
                  >
                    {getIcon(mod.icon, tint.iconColor)}
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {mod.name}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {mod.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                <span>Enterprise Grade</span>
                <span className="text-[#0284C7] dark:text-[#38BDF8]">
                  Available in Sidebar
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

