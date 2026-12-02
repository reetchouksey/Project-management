import React, { useState, useEffect } from 'react';
import {
  Activity,
  Cpu,
  Layers,
  ShieldCheck,
  Database,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Radio,
  ArrowRight,
  Maximize2,
  Sparkles,
  Zap,
} from 'lucide-react';

export const EngineeringCockpit: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'radar' | 'bom' | 'gates'>('radar');
  const [selectedNode, setSelectedNode] = useState<string>('valves');
  const [pulsePos, setPulsePos] = useState(0);

  // Animated laser data pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePos((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    {
      id: 'spec',
      name: '1.1 System Architecture Baseline',
      code: 'WBS 1.1',
      status: 'Verified & Frozen',
      detail: 'Requirements rev 3.4 locked by Systems Architect',
      float: '+12d Float',
      critical: false,
      color: '#38BDF8',
      x: 15,
      y: 35,
    },
    {
      id: 'cad',
      name: '1.2 CAD Solids & FEA Stress Lock',
      code: 'WBS 1.2',
      status: 'DFMEA Passed',
      detail: 'Inconel 718 thermal structural analysis verified',
      float: '+4d Float',
      critical: false,
      color: '#818CF8',
      x: 42,
      y: 20,
    },
    {
      id: 'valves',
      name: '1.3 Cryogenic Valve Manifold CNC',
      code: 'WBS 1.3',
      status: 'Zero Float — Critical Path',
      detail: '5-Axis CNC Milling @ Machine Center Bay 2',
      float: '0d Float (Critical)',
      critical: true,
      color: '#F43F5E',
      x: 45,
      y: 65,
    },
    {
      id: 'gate',
      name: '1.4 Stage Gate G2 Authorization',
      code: 'GATE G2',
      status: 'Sign-off in Progress',
      detail: 'PMO signature pending ERPNext Requisition MR #4092',
      float: 'Critical Checkpoint',
      critical: true,
      color: '#FB7185',
      x: 75,
      y: 45,
    },
  ];

  const activeNodeData = nodes.find((n) => n.id === selectedNode) || nodes[2];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-b from-[#061029]/95 via-[#091538]/95 to-[#050C1F]/95 backdrop-blur-xl shadow-2xl shadow-black/70">
      {/* Top Cockpit Telemetry Bar */}
      <div className="h-10 bg-slate-900/90 border-b border-white/10 px-4 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono font-bold text-slate-200 tracking-wider">
              NETLINK MISSION CONTROL
            </span>
          </div>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-[10px] font-mono text-[#38BDF8] hidden sm:inline">
            PROGRAM: GEN-IV CRYOGENIC [PRJ-901]
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Database className="w-3 h-3 text-emerald-400" />
            <span>ERPNext Synced</span>
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-300 bg-white/10 px-2 py-0.5 rounded border border-white/15">
            Live Interactive View
          </span>
        </div>
      </div>

      {/* Cockpit Mode Switcher Bar */}
      <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab('radar')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'radar'
                ? 'bg-[#0284C7] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Critical Path Radar</span>
          </button>
          <button
            onClick={() => setActiveTab('bom')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'bom'
                ? 'bg-[#0284C7] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Exploded BOM Stream</span>
          </button>
          <button
            onClick={() => setActiveTab('gates')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${activeTab === 'gates'
                ? 'bg-[#0284C7] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
              }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Stage-Gate HUD</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-300">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="text-rose-400 font-bold">Critical Path: Valve Milling (0d)</span>
        </div>
      </div>

      {/* Main Cockpit Display Canvas */}
      <div className="relative p-5 sm:p-6 min-h-[460px] flex flex-col justify-between">
        {/* Ambient Grid Lines Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Dynamic Canvas Viewports */}
        {activeTab === 'radar' && (
          <div className="relative w-full flex-1 flex flex-col justify-between">
            {/* Top Interactive Node Map */}
            <div className="relative w-full rounded-xl bg-slate-950/70 border border-white/10 overflow-hidden p-4 sm:p-5">
              {/* Telemetry Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 mb-3 border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold tracking-wider">
                    CRITICAL PATH DEPENDENCY GRAPH
                  </span>
                  <span className="text-slate-600 hidden sm:inline">•</span>
                  <span className="text-[10px] text-slate-400 hidden sm:inline">
                    CPM Network (WBS Level 3)
                  </span>
                </div>
                <div className="flex items-center gap-4 text-[10px]">
                  <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                    <span className="w-3 h-0.5 bg-[#38BDF8] rounded-full inline-block" />
                    <span>Nominal Stream (+Float)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-rose-400 font-semibold">
                    <span className="w-3 h-1 bg-rose-500 rounded-full inline-block shadow-[0_0_8px_#f43f5e]" />
                    <span>Critical Path (0d Float)</span>
                  </span>
                </div>
              </div>

              {/* 3-Stage Branching DAG Canvas */}
              <div className="relative w-full h-[230px] overflow-x-auto overflow-y-hidden select-none">
                <div className="flex items-center justify-between w-full min-w-[620px] h-full px-2">
                  {/* Stage 1: Left Node (Architecture Baseline) */}
                  <div className="w-[185px] shrink-0">
                    <div
                      onClick={() => setSelectedNode('spec')}
                      className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 relative ${
                        selectedNode === 'spec'
                          ? 'bg-white/15 border-[#38BDF8] shadow-lg shadow-sky-500/25 ring-1 ring-sky-400'
                          : 'bg-slate-900/90 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {/* Output Port Pin */}
                      <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#38BDF8] ring-2 ring-[#0284C7] shadow-[0_0_8px_#38BDF8] z-20" />
                      
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono font-bold text-[#38BDF8]">
                          WBS 1.1
                        </span>
                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20">
                          +12d Float
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white leading-tight">
                        System Architecture
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 truncate">
                        Baseline v3.4 Locked
                      </div>
                    </div>
                  </div>

                  {/* Channel 1 Connectors: Stage 1 -> Stage 2 */}
                  <div className="flex-1 h-full relative mx-1 pointer-events-none">
                    <svg
                      viewBox="0 0 100 230"
                      preserveAspectRatio="none"
                      className="w-full h-full"
                    >
                      <defs>
                        <linearGradient id="critGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#FB7185" />
                          <stop offset="100%" stopColor="#F43F5E" />
                        </linearGradient>
                      </defs>

                      {/* Upper Nominal wire: Card 1 (mid: 115) -> CAD (top: 73) */}
                      <path
                        d="M 0 115 C 50 115, 50 73, 100 73"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="2"
                        className="opacity-75"
                      />

                      {/* Lower Critical wire underlayer glow */}
                      <path
                        d="M 0 115 C 50 115, 50 157, 100 157"
                        fill="none"
                        stroke="#F43F5E"
                        strokeWidth="6"
                        opacity="0.35"
                      />
                      {/* Lower Critical wire main: Card 1 (mid: 115) -> Valve CNC (bot: 157) */}
                      <path
                        d="M 0 115 C 50 115, 50 157, 100 157"
                        fill="none"
                        stroke="url(#critGrad1)"
                        strokeWidth="2.5"
                      />

                      {/* Animated Laser Pulse (travels along critical path in first half) */}
                      {pulsePos <= 50 && (
                        <circle
                          cx={pulsePos * 2}
                          cy={115 + (42 * (pulsePos * 2)) / 100}
                          r="4"
                          fill="#FFFFFF"
                          className="drop-shadow-[0_0_8px_#F43F5E]"
                        />
                      )}
                    </svg>
                  </div>

                  {/* Stage 2: Middle Parallel Stream (CAD Top & Valve CNC Bottom) */}
                  <div className="w-[215px] shrink-0 space-y-3">
                    {/* Upper Card: CAD Solids */}
                    <div
                      onClick={() => setSelectedNode('cad')}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all duration-200 relative ${
                        selectedNode === 'cad'
                          ? 'bg-white/15 border-indigo-400 shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400'
                          : 'bg-slate-900/90 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {/* Input & Output Port Pins */}
                      <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#818CF8] ring-2 ring-indigo-950 shadow-[0_0_6px_#818CF8] z-20" />
                      <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#818CF8] ring-2 ring-indigo-950 shadow-[0_0_6px_#818CF8] z-20" />

                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono font-bold text-[#818CF8]">
                          WBS 1.2
                        </span>
                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                          +4d Float
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white leading-tight">
                        CAD Solids & FEA Stress
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                        DFMEA Passed • Inconel
                      </div>
                    </div>

                    {/* Lower Card: Valve Manifold (CRITICAL PATH) */}
                    <div
                      onClick={() => setSelectedNode('valves')}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all duration-200 relative ${
                        selectedNode === 'valves'
                          ? 'bg-rose-950/40 border-rose-400 shadow-lg shadow-rose-500/30 ring-1 ring-rose-400'
                          : 'bg-rose-950/20 border-rose-500/40 hover:border-rose-400'
                      }`}
                    >
                      {/* Input & Output Port Pins */}
                      <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#F43F5E] ring-2 ring-rose-950 shadow-[0_0_8px_#F43F5E] z-20" />
                      <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#F43F5E] ring-2 ring-rose-950 shadow-[0_0_8px_#F43F5E] z-20" />

                      <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-rose-500 text-[8px] font-extrabold text-white uppercase tracking-wider animate-pulse shadow-md">
                        Critical
                      </span>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono font-bold text-rose-400">
                          WBS 1.3
                        </span>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                          0d Float
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white leading-tight">
                        Cryo Valve CNC Milling
                      </div>
                      <div className="text-[10px] text-rose-300/80 mt-0.5 truncate">
                        Zero Slack • Bay 2 Machine
                      </div>
                    </div>
                  </div>

                  {/* Channel 2 Connectors: Stage 2 -> Stage 3 */}
                  <div className="flex-1 h-full relative mx-1 pointer-events-none">
                    <svg
                      viewBox="0 0 100 230"
                      preserveAspectRatio="none"
                      className="w-full h-full"
                    >
                      <defs>
                        <linearGradient id="critGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#F43F5E" />
                          <stop offset="100%" stopColor="#FB7185" />
                        </linearGradient>
                      </defs>

                      {/* Upper Nominal wire: CAD (top: 73) -> Gate G2 (mid: 115) */}
                      <path
                        d="M 0 73 C 50 73, 50 115, 100 115"
                        fill="none"
                        stroke="#818CF8"
                        strokeWidth="2"
                        className="opacity-75"
                      />

                      {/* Lower Critical wire underlayer glow */}
                      <path
                        d="M 0 157 C 50 157, 50 115, 100 115"
                        fill="none"
                        stroke="#F43F5E"
                        strokeWidth="6"
                        opacity="0.35"
                      />
                      {/* Lower Critical wire main: Valve CNC (bot: 157) -> Gate G2 (mid: 115) */}
                      <path
                        d="M 0 157 C 50 157, 50 115, 100 115"
                        fill="none"
                        stroke="url(#critGrad2)"
                        strokeWidth="2.5"
                      />

                      {/* Animated Laser Pulse (travels along critical path in second half) */}
                      {pulsePos > 50 && (
                        <circle
                          cx={(pulsePos - 50) * 2}
                          cy={157 - (42 * ((pulsePos - 50) * 2)) / 100}
                          r="4"
                          fill="#FFFFFF"
                          className="drop-shadow-[0_0_8px_#F43F5E]"
                        />
                      )}
                    </svg>
                  </div>

                  {/* Stage 3: Right Node (Stage Gate G2) */}
                  <div className="w-[170px] shrink-0">
                    <div
                      onClick={() => setSelectedNode('gate')}
                      className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 relative ${
                        selectedNode === 'gate'
                          ? 'bg-white/15 border-rose-400 shadow-lg shadow-rose-500/25 ring-1 ring-rose-400'
                          : 'bg-slate-900/90 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {/* Input Port Pin */}
                      <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#FB7185] ring-2 ring-rose-950 shadow-[0_0_8px_#FB7185] z-20" />

                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono font-bold text-amber-400">
                          GATE G2
                        </span>
                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          Sign-off
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white leading-tight">
                        Stage Gate Release
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 truncate">
                        Pending MR #4092
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Node Inspector Drawer */}
            <div className="mt-4 p-4 rounded-xl bg-white/[0.04] border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#0284C7]/20 text-[#38BDF8] border border-sky-400/30">
                    {activeNodeData.code}
                  </span>
                  <span className="text-sm font-bold text-white">
                    {activeNodeData.name}
                  </span>
                </div>
                <p className="text-xs text-slate-300 max-w-lg">
                  {activeNodeData.detail}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right text-xs">
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">
                    Deterministic Status
                  </span>
                  <span
                    className={`font-bold ${activeNodeData.critical ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                  >
                    {activeNodeData.status}
                  </span>
                </div>
                <button
                  onClick={() => setActiveTab('bom')}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-all border border-white/15 flex items-center gap-1"
                >
                  <span>Inspect BOM</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bom' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold">
                Exploded Bill of Materials Telemetry
              </span>
              <span className="text-xs text-emerald-400 font-mono">
                ● ERPNext Item Master Synchronized
              </span>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="p-3 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white block">
                    ASY-9002-D • Cryogenic Valve Cluster
                  </span>
                  <span className="text-slate-400 text-[11px]">
                    Parent Assembly: WBS 1.3 • Material: Titanium Grade 5
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                  Allocated: 4/4 Units
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white block">
                    PRT-4401-A • Inconel 718 Combustion Liner
                  </span>
                  <span className="text-slate-400 text-[11px]">
                    Sub-component: WBS 1.2 • Drawing Revision F Locked
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-[#38BDF8] text-[10px] font-bold border border-sky-500/30">
                  ERPNext Linked
                </span>
              </div>

              <div className="p-3 rounded-xl bg-rose-500/[0.08] border border-rose-500/30 flex items-center justify-between">
                <div>
                  <span className="font-bold text-rose-200 block">
                    VLV-8820-C • High-Pressure Cryo Solenoid Valve
                  </span>
                  <span className="text-slate-300 text-[11px]">
                    Requisition Trigger: MR #4092 Pending PMO Signature
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 text-[10px] font-bold border border-rose-500/40 animate-pulse">
                  Requisition Active
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold">
                Stage Mover Gate Enforcer
              </span>
              <span className="text-xs text-amber-400 font-mono">
                Gate G2: 2 of 3 Sign-offs Recorded
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-emerald-500/30">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold mb-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>CAD & Structural Lock</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Signed: Chief Structural Eng • Rev D Locked
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-emerald-500/30">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold mb-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>DFMEA Risk Clearance</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Zero open high-severity items in register
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/30">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold mb-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span>PMO Final Release</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Awaiting ERPNext Requisition batch confirmation
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Floating Telemetry Badges at bottom */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
              <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" />
              Multi-Level WBS Engine
            </span>
            <span className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A5B4FC]" />
              Immutable Audit Trace
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Telemetry Frequency: 120Hz Synchronized</span>
          </div>
        </div>
      </div>
    </div>
  );
};
