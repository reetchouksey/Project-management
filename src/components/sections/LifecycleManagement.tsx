import React from 'react';
import { Section } from '../ui/Section';
import { BomTree } from '../mockup/BomTree';
import { SyncDiagram } from '../mockup/SyncDiagram';
import { Layers, Database, ShieldCheck, ArrowRight } from 'lucide-react';

export const LifecycleManagement: React.FC = () => {
  return (
    <Section id="lifecycle" className="bg-[#F4F6FA] dark:bg-[#071128]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
        {/* Left Column (5/12): Narrative */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E1F7F3] dark:bg-teal-950/50 border border-teal-200 dark:border-teal-900 text-xs font-bold text-[#0D9488] dark:text-teal-300 uppercase tracking-wider">
            <Database className="w-3.5 h-3.5" />
            ERPNext Enterprise Integration
          </div>

          <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-[#0F172A] dark:text-white leading-[1.15] tracking-tight">
            End-to-End BOM Tracking & ERPNext Synchronization
          </h2>

          <p className="text-[17px] text-[#64748B] dark:text-slate-300 leading-relaxed">
            Bridge the gap between engineering design and supply chain execution. When engineering bills of materials reach release gates, material requisitions automatically synchronize with ERPNext.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A]">
              <div className="w-7 h-7 rounded-lg bg-[#E6F2FB] flex items-center justify-center shrink-0 mt-0.5 text-[#0284C7] font-bold text-xs">
                01
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Multi-tier BOM Tracking
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Track deep parent-child assemblies, drawing revisions, and unit allocations across all variants.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A]">
              <div className="w-7 h-7 rounded-lg bg-[#E1F7F3] flex items-center justify-center shrink-0 mt-0.5 text-[#0D9488] font-bold text-xs">
                02
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Automated Material Requests
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Generate ERPNext Material Requisitions directly from approved prototype and production milestones.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A]">
              <div className="w-7 h-7 rounded-lg bg-[#EAEAFB] flex items-center justify-center shrink-0 mt-0.5 text-[#6366F1] font-bold text-xs">
                03
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Closed-loop Auditability
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Every engineering change notice (ECN) is cryptographically tracked to verify procurement compliance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7/12): BOM Tree Mockup */}
        <div className="lg:col-span-7">
          <BomTree />
        </div>
      </div>

      {/* Sync Diagram Full Width Band */}
      <div className="w-full">
        <SyncDiagram />
      </div>
    </Section>
  );
};

