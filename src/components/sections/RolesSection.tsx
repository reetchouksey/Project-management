import React, { useState } from 'react';
import { Section } from '../ui/Section';
import { Tabs } from '../ui/Tabs';
import { ROLES_DATA } from '../../data';
import { Users, CheckCircle2, UserCheck, Shield, Wrench, Boxes } from 'lucide-react';

export const RolesSection: React.FC = () => {
  const [activeRole, setActiveRole] = useState(ROLES_DATA[0].id);

  const tabs = [
    { id: 'pmo', label: 'PMO Administrator', icon: <Shield className="w-4 h-4" /> },
    { id: 'pm', label: 'Project Manager', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'engineer', label: 'Lead Engineer', icon: <Wrench className="w-4 h-4" /> },
    { id: 'materials', label: 'Warehouse & Materials', icon: <Boxes className="w-4 h-4" /> },
  ];

  const currentRole = ROLES_DATA.find((r) => r.id === activeRole) || ROLES_DATA[0];

  return (
    <Section id="roles" className="bg-[#F4F6FA] dark:bg-[#0A1227] border-t border-[#E3E8F0] dark:border-[#1E2D5A]">
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F2FB] dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
          <Users className="w-3.5 h-3.5" />
          Cross-Functional Personas
        </div>

        <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-[#0F172A] dark:text-white leading-[1.15] tracking-tight">
          Engineered for Every Engineering Discipline
        </h2>

        <p className="text-[17px] text-[#64748B] dark:text-slate-300 leading-relaxed">
          From program directorship to the warehouse floor, Netlink provides role-tailored clarity without informational silos.
        </p>

        {/* Roles Tab Bar */}
        <div className="flex justify-center pt-2">
          <Tabs
            tabs={tabs}
            activeId={activeRole}
            onChange={setActiveRole}
          />
        </div>
      </div>

      {/* Role Benefits Card */}
      <div className="max-w-4xl mx-auto bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-2xl p-7 sm:p-9 shadow-card">
        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
            Role Objective
          </span>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {currentRole.title}
          </h3>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            {currentRole.tagline}
          </p>
        </div>

        <div className="space-y-4">
          {currentRole.benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 transition-all hover:border-[#0284C7]/40"
            >
              <div className="w-8 h-8 rounded-lg bg-[#E6F2FB] dark:bg-blue-900/40 text-[#0284C7] dark:text-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

