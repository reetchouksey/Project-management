import React, { useState } from 'react';
import { Layers, ChevronRight, ChevronDown, CheckCircle2, Box, RefreshCw } from 'lucide-react';

interface BomNode {
  id: string;
  name: string;
  partNumber: string;
  qty: number;
  unit: string;
  status: 'ERPNext Linked' | 'In Stock' | 'MR Created' | 'Revision Pending';
  tier: number;
  children?: BomNode[];
}

export const BomTree: React.FC = () => {
  const [expandedNodes, setExpandedNodes] = useState<string[]>([
    'BOM-1',
    'BOM-1.2',
  ]);

  const toggle = (id: string) => {
    setExpandedNodes((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const bomData: BomNode = {
    id: 'BOM-1',
    name: 'Gen-IV Cryogenic Thrust Chamber Assembly',
    partNumber: 'ASY-9002-REV.D',
    qty: 1,
    unit: 'EA',
    status: 'ERPNext Linked',
    tier: 0,
    children: [
      {
        id: 'BOM-1.1',
        name: 'Inconel 718 Regenerative Cooling Liner',
        partNumber: 'PRT-4401-A',
        qty: 1,
        unit: 'EA',
        status: 'In Stock',
        tier: 1,
      },
      {
        id: 'BOM-1.2',
        name: 'Dual-Inlet Cryo Manifold Sub-Assembly',
        partNumber: 'ASY-9008-B',
        qty: 2,
        unit: 'SET',
        status: 'ERPNext Linked',
        tier: 1,
        children: [
          {
            id: 'BOM-1.2.1',
            name: 'High-Pressure Cryo Solenoid Valve',
            partNumber: 'VLV-8820-C',
            qty: 4,
            unit: 'EA',
            status: 'MR Created',
            tier: 2,
          },
          {
            id: 'BOM-1.2.2',
            name: 'Cryogenic Kel-F Flange Gaskets',
            partNumber: 'GSK-1104-E',
            qty: 8,
            unit: 'EA',
            status: 'In Stock',
            tier: 2,
          },
        ],
      },
      {
        id: 'BOM-1.3',
        name: 'Thrust Vectoring Gimbal Mount Bracket',
        partNumber: 'PRT-7729-A',
        qty: 1,
        unit: 'EA',
        status: 'Revision Pending',
        tier: 1,
      },
    ],
  };

  const renderNode = (node: BomNode) => {
    const isExpanded = expandedNodes.includes(node.id);
    const hasChildren = node.children && node.children.length > 0;

    const statusStyle = {
      'ERPNext Linked': 'bg-sky-50 text-[#0284C7] border-sky-200 dark:bg-sky-950/40',
      'In Stock': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40',
      'MR Created': 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40',
      'Revision Pending': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40',
    }[node.status];

    return (
      <div key={node.id} className="w-full">
        <div
          className={`flex items-center justify-between p-2.5 sm:p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${node.tier === 0 ? 'bg-slate-50/70 dark:bg-slate-800/60 font-semibold' : ''
            }`}
          style={{ marginLeft: `${node.tier * 20}px` }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {hasChildren ? (
              <button
                onClick={() => toggle(node.id)}
                className="w-5 h-5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            ) : (
              <span className="w-5 h-5 flex items-center justify-center text-slate-300">
                •
              </span>
            )}
            <Box className="w-4 h-4 text-[#0284C7] shrink-0" />
            <div className="truncate">
              <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 block truncate">
                {node.name}
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono text-slate-400">
                {node.partNumber} • Qty: {node.qty} {node.unit}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusStyle}`}
            >
              {node.status}
            </span>
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1 relative">
            <div
              className="absolute left-[10px] top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700"
              style={{ left: `${node.tier * 20 + 9}px` }}
            />
            {node.children!.map((child) => renderNode(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-2xl p-4 sm:p-6 shadow-card">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#0284C7]" />
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Multi-tier Engineering BOM Structure
            </h4>
            <p className="text-xs text-slate-500">
              Live bi-directional synchronization with ERPNext Item & BOM Masters
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-900 flex items-center gap-1">
            <RefreshCw className="w-3 h-3 animate-spin text-emerald-600" />
            ERPNext Synced
          </span>
        </div>
      </div>

      <div className="space-y-1.5 overflow-x-auto">
        {renderNode(bomData)}
      </div>
    </div>
  );
};

