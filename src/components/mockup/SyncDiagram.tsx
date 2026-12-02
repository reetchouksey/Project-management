import React from 'react';
import { ArrowRight, CheckCircle2, RefreshCw, Database, Layers, ShieldCheck } from 'lucide-react';

export const SyncDiagram: React.FC = () => {
  return (
    <div className="w-full bg-slate-900/60 border border-slate-700/60 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
      {/* Glow pulse */}
      <div className="absolute -top-24 -left-24 w-60 h-60 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="text-center mb-6">
        <span className="text-[11px] font-bold text-[#38BDF8] tracking-widest uppercase bg-sky-950/60 border border-sky-800/60 px-3 py-1 rounded-full">
          ERPNext Enterprise Integration Engine
        </span>
        <h4 className="text-lg font-bold text-white mt-2">
          Automated Engineering-to-Procurement Pipeline
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
        {/* Step 1: Netlink BOM */}
        <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2 text-[#38BDF8]">
            <Layers className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Netlink Platform</span>
          </div>
          <div className="font-semibold text-white text-sm">Engineering BOM Revision</div>
          <p className="text-xs text-slate-400 mt-1">
            Engineers lock CAD structure, drawing revisions & item quantities.
          </p>
          <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
            <span>Source: WBS 1.3</span>
            <span className="text-emerald-400 font-bold">● Released</span>
          </div>
        </div>

        {/* Step 2: Governance Gate */}
        <div className="bg-slate-800/80 border border-indigo-500/40 rounded-xl p-4 flex flex-col justify-between relative shadow-lg shadow-indigo-900/20">
          <div className="flex items-center gap-2 mb-2 text-indigo-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Stage Mover Gate</span>
          </div>
          <div className="font-semibold text-white text-sm">Stage Gate Sign-off Verification</div>
          <p className="text-xs text-slate-400 mt-1">
            Enforces PMO signature and DFMEA clearance before procurement trigger.
          </p>
          <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
            <span>Gate G2 Sign-off</span>
            <span className="text-indigo-400 font-bold">● Validated</span>
          </div>
        </div>

        {/* Step 3: ERPNext Requisition */}
        <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2 text-emerald-400">
            <Database className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">ERPNext Instance</span>
          </div>
          <div className="font-semibold text-white text-sm">Material Requisition Created</div>
          <p className="text-xs text-slate-400 mt-1">
            Automated PR creation, stock allocation, and supplier RFQ pipeline.
          </p>
          <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
            <span>MR #4092 Live</span>
            <span className="text-emerald-400 font-bold">● Synced</span>
          </div>
        </div>
      </div>
    </div>
  );
};

