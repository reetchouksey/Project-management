import React, { useState } from 'react';
import { Check, Lock, ShieldCheck, ChevronRight, AlertCircle, FileCheck2 } from 'lucide-react';
import { STAGE_GATES_DATA } from '../../data';

export const StageGates: React.FC = () => {
  const [activeGate, setActiveGate] = useState(2); // G2 Build active

  return (
    <div className="w-full">
      {/* Horizontal Gate Sequence Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 mb-8">
        {STAGE_GATES_DATA.map((gate, idx) => {
          const isPassed = idx < activeGate;
          const isCurrent = idx === activeGate;
          const isLocked = idx > activeGate;

          return (
            <div
              key={gate.code}
              onClick={() => setActiveGate(idx)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                isCurrent
                  ? 'bg-white/10 border-brand-sky shadow-lg shadow-sky-500/10 ring-2 ring-brand-sky/40 scale-[1.02]'
                  : isPassed
                  ? 'bg-white/5 border-emerald-500/30 hover:border-emerald-500/60'
                  : 'bg-white/[0.03] border-white/10 opacity-70 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono font-bold text-slate-400">
                  {gate.code} • Gate {gate.number}
                </span>
                {isPassed ? (
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                ) : isCurrent ? (
                  <span className="w-5 h-5 rounded-full bg-sky-500/20 text-brand-sky border border-sky-400/50 flex items-center justify-center text-xs animate-pulse">
                    ●
                  </span>
                ) : (
                  <span className="w-5 h-5 rounded-full bg-white/10 text-slate-400 flex items-center justify-center">
                    <Lock className="w-3 h-3" />
                  </span>
                )}
              </div>
              <div className="text-base font-bold text-white mb-1">{gate.name}</div>
              <div className="text-[11px] text-slate-300 truncate">{gate.signoff}</div>
            </div>
          );
        })}
      </div>

      {/* Gate Detail & Sign-off Card */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/15">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-[#0284C7] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                Active Gate Review
              </span>
              <span className="text-xs font-mono text-brand-sky">
                {STAGE_GATES_DATA[activeGate].code} : {STAGE_GATES_DATA[activeGate].name} Phase
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {STAGE_GATES_DATA[activeGate].signoff}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right text-xs">
              <div className="text-slate-400">Governance Status</div>
              <div className="font-bold text-amber-400">2 of 3 Sign-offs Logged</div>
            </div>
            <button className="px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-sky-600 text-white font-semibold text-xs transition-colors shadow-md">
              Authorize Gate Mover
            </button>
          </div>
        </div>

        {/* 3 Verification Cards inside Gate */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-emerald-400">
              <FileCheck2 className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Design Review</span>
            </div>
            <div className="text-sm font-semibold text-white">CAD Solids & FEA Stress Sign-off</div>
            <p className="text-xs text-slate-300 mt-1">
              Signed by Chief Structural Engineer • Revision D Locked
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Quality & Compliance</span>
            </div>
            <div className="text-sm font-semibold text-white">DFMEA Risk Mitigation Matrix</div>
            <p className="text-xs text-slate-300 mt-1">
              Zero open high-severity failure modes in register
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/[0.08] border border-amber-500/30">
            <div className="flex items-center gap-2 mb-2 text-amber-400">
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">ERPNext Material Req</span>
            </div>
            <div className="text-sm font-semibold text-white">BOM Requisition Sync Pending</div>
            <p className="text-xs text-slate-300 mt-1">
              Requires PMO Administrator final verification signature
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

