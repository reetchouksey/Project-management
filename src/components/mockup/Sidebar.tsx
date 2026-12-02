import React from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  AlertTriangle,
  Rocket,
  GitBranch,
  CheckSquare,
  Boxes,
  BarChart3,
  LifeBuoy,
  FileText,
  ShieldCheck,
  ChevronDown,
  Layers,
} from 'lucide-react';

interface SidebarProps {
  activeModule?: string;
  onSelect?: (module: string) => void;
  compact?: boolean;
  variant?: 'full' | 'executive';
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule = 'Dashboard',
  onSelect,
  compact = false,
  variant = 'full',
}) => {
  const isExecutive = variant === 'executive';

  const fullMenuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true },
    {
      name: 'Projects',
      icon: FolderKanban,
      subItems: [
        'All Projects',
        'Project Details',
        'Project Charter',
        'Timing Status',
        'Gantt Tab',
        'Team Allocation',
      ],
    },
    { name: 'Risk Assessment', icon: AlertTriangle },
    { name: 'Flawless Launch', icon: Rocket },
    { name: 'Stage Mover', icon: GitBranch },
    { name: 'Task Management', icon: CheckSquare },
    { name: 'Warehouse and Materials', icon: Boxes },
    { name: 'Planning and Gantt', icon: BarChart3 },
    { name: 'Open Issues', icon: LifeBuoy },
    { name: 'Documents', icon: FileText },
    { name: 'Governance and Quality', icon: ShieldCheck },
  ];

  const executiveMenuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, badge: undefined },
    { name: 'Projects', icon: FolderKanban, badge: '4' },
    { name: 'Stage Mover', icon: GitBranch, badge: undefined },
    { name: 'Warehouse & BOM', icon: Boxes, badge: undefined },
    { name: 'Governance & Quality', icon: ShieldCheck, badge: undefined },
  ];

  const menuItems = isExecutive ? executiveMenuItems : fullMenuItems;

  return (
    <aside
      className={`bg-white dark:bg-[#0D1836] border-r border-[#E3E8F0] dark:border-[#1E2D5A] flex flex-col shrink-0 select-none ${
        compact ? 'w-16' : isExecutive ? 'w-44 lg:w-46' : 'w-56 lg:w-60'
      }`}
    >
      {/* Brand Header inside mockup */}
      <div
        className={`px-3 flex items-center gap-2 border-b border-[#E3E8F0] dark:border-[#1E2D5A] shrink-0 ${
          isExecutive ? 'h-10' : 'h-14 px-4'
        }`}
      >
        <div className="w-6 h-6 rounded-md bg-white shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
          <span className="font-extrabold text-[#0284C7] text-xs leading-none">N</span>
        </div>
        {!compact && (
          <div className="flex flex-col min-w-0">
            <span className="text-[9px] font-bold tracking-wider text-[#0284C7] uppercase leading-none">
              NETLINK
            </span>
            <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100 truncate leading-tight">
              {isExecutive ? 'DIRECTORATE' : 'PROJECT MGMT'}
            </span>
          </div>
        )}
      </div>

      {/* Navigation List */}
      <div className={`p-1.5 space-y-0.5 overflow-hidden flex-1 ${isExecutive ? '' : 'overflow-y-auto max-h-[500px]'}`}>
        {menuItems.map((item) => {
          const isActive = item.name === activeModule;
          const Icon = item.icon;
          const badge = 'badge' in item ? (item as any).badge : undefined;
          const subItems = 'subItems' in item ? (item as any).subItems : undefined;

          return (
            <div key={item.name}>
              <div
                onClick={() => onSelect?.(item.name)}
                className={`flex items-center gap-2 rounded-md font-medium cursor-pointer transition-colors ${
                  isExecutive ? 'px-2 py-1.5 text-[11px]' : 'px-3 py-2 text-xs'
                } ${
                  isActive
                    ? 'bg-[#0284C7] text-white shadow-sm font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900'
                }`}
                title={compact ? item.name : undefined}
              >
                <Icon className={`shrink-0 ${isExecutive ? 'w-3.5 h-3.5' : 'w-4 h-4'} ${isActive ? 'text-white' : 'text-slate-500'}`} />
                {!compact && (
                  <span className="truncate flex-1">{item.name}</span>
                )}
                {!compact && badge && (
                  <span className={`text-[9px] font-mono px-1 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                    {badge}
                  </span>
                )}
                {!compact && !isExecutive && subItems && (
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                )}
              </div>

              {/* Sub items for Projects if expanded */}
              {!compact && !isExecutive && item.name === 'Projects' && activeModule === 'Projects' && (
                <div className="ml-7 pl-2 my-1 border-l border-slate-200 dark:border-slate-700 space-y-1">
                  {subItems?.map((sub: string) => (
                    <div
                      key={sub}
                      className="text-[11px] py-1 px-1.5 rounded text-slate-500 dark:text-slate-400 hover:text-[#0284C7] cursor-pointer"
                    >
                      {sub}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Integration Pill */}
      {!compact && (
        <div className={`mt-auto border-t border-[#E3E8F0] dark:border-[#1E2D5A] shrink-0 ${isExecutive ? 'p-2' : 'p-3'}`}>
          <div className={`bg-[#E6F2FB] dark:bg-slate-800/80 rounded-lg flex items-center gap-2 ${isExecutive ? 'p-1.5' : 'p-2'}`}>
            <Layers className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
            <div className="text-[10px] leading-tight min-w-0">
              <span className="font-semibold text-slate-800 dark:text-slate-200 block truncate">
                ERPNext Sync
              </span>
              <span className="text-emerald-600 font-medium text-[9px]">● Connected Live</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

