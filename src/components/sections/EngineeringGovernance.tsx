import React from 'react';
import { Section } from '../ui/Section';
import { StageGates } from '../mockup/StageGates';
import { AuditLog } from '../mockup/AuditLog';
import { ShieldCheck, GitBranch, FileCheck, CheckCircle2 } from 'lucide-react';

export const EngineeringGovernance: React.FC = () => {
  return (
    <Section id="governance" contrast className="border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#38BDF8] uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          Strict Engineering Governance
        </div>

        <h2 className="text-[clamp(30px,3.4vw,46px)] font-extrabold text-white leading-[1.15] tracking-tight">
          Stage-Gate Sign-offs & Compliance Workflows
        </h2>

        <p className="text-[17px] text-slate-300 leading-relaxed">
          Never deploy capital into prototyping or tooling without verified prerequisites. Netlink locks phase advancement until every technical sign-off and compliance checklist is validated.
        </p>
      </div>

      {/* Stage Gates Interactive Flow */}
      <div className="mb-10">
        <StageGates />
      </div>

      {/* Two columns below stage gate: Governance Pillars & Live Loop Audit Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 3 Governance Safeguard Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card p-5 rounded-xl border border-white/15">
            <div className="w-9 h-9 rounded-lg bg-sky-500/20 text-[#38BDF8] flex items-center justify-center mb-3">
              <GitBranch className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white mb-1.5">
              Automated Stage Mover
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Enforces sequential gate approvals. Teams cannot bypass G2 build reviews without locked CAD releases.
            </p>
          </div>

          <div className="glass-card p-5 rounded-xl border border-white/15">
            <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-[#A5B4FC] flex items-center justify-center mb-3">
              <FileCheck className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white mb-1.5">
              Formal Design Reviews
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Standardized APQP and DFMEA templates ensuring engineering standards before procurement commitments.
            </p>
          </div>

          <div className="glass-card p-5 rounded-xl border border-white/15">
            <div className="w-9 h-9 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white mb-1.5">
              Auditable Sign-offs
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Role-based approvals with digital timestamping, revision locking, and permanent traceability.
            </p>
          </div>
        </div>

        {/* Right: Live Loop Audit Log Mockup */}
        <div className="lg:col-span-5">
          <div className="glass-card p-2 rounded-2xl border border-white/15">
            <AuditLog />
          </div>
        </div>
      </div>
    </Section>
  );
};

