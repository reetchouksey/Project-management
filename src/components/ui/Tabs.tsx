import React, { useState } from 'react';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  variant?: 'pill' | 'underline';
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeId,
  onChange,
  className = '',
  variant = 'pill',
}) => {
  return (
    <div
      role="tablist"
      aria-label="Selection tabs"
      className={`flex flex-wrap gap-2 p-1.5 rounded-xl ${
        variant === 'pill'
          ? 'bg-slate-200/80 dark:bg-slate-800/80 backdrop-blur-sm'
          : 'border-b border-[#E3E8F0] dark:border-[#1E2D5A]'
      } ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-sky/50 ${
              variant === 'pill'
                ? isActive
                  ? 'bg-white dark:bg-[#0284C7] text-[#0284C7] dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                : isActive
                ? 'border-b-2 border-[#0284C7] text-[#0284C7] dark:text-[#38BDF8]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

