'use client';

import { formatCurrency } from '@/lib/utils';
import { DollarSign, ShieldAlert, PieChart } from 'lucide-react';

export default function BudgetCard() {
  const budget = 23000;
  const paid = 5500;
  const escrow = 17500;

  // Circular progress calculations for SVG ring
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const paidPercentage = (paid / budget) * 100;
  const strokeDashoffset = circumference - (paidPercentage / 100) * circumference;

  return (
    <div id="budget-section" className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 flex flex-col justify-between h-48 relative overflow-hidden">
      {/* Glow bubble */}
      <div className="absolute top-[-20%] right-[-20%] w-[100px] h-[100px] bg-indigo-500/10 blur-[40px] rounded-full" />

      {/* Header Info */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Total Working Capital Pool
          </span>
          <div className="text-3xl font-extrabold text-white tracking-tight">
            {formatCurrency(budget)}
          </div>
        </div>

        {/* Info Icon Badge */}
        <div className="flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg text-xs font-bold text-indigo-400">
          <PieChart className="w-3.5 h-3.5" />
          <span>Capital</span>
        </div>
      </div>

      {/* Visual ring & statistics breakdown */}
      <div className="flex items-end justify-between mt-auto">
        <div className="space-y-2">
          {/* Released */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
            <div className="text-[11px] text-slate-400 font-medium">
              Released: <strong className="text-white font-bold">{formatCurrency(paid)}</strong>
            </div>
          </div>
          {/* Secured in Escrow */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0" />
            <div className="text-[11px] text-slate-400 font-medium">
              Escrow Secured: <strong className="text-white font-bold">{formatCurrency(escrow)}</strong>
            </div>
          </div>
        </div>

        {/* Circular SVG Ring Chart */}
        <div className="relative w-16 h-16 mr-2 flex items-center justify-center">
          <svg className="w-16 h-16 transform -rotate-90">
            {/* Background Circle (Escrow) */}
            <circle 
              cx="32" 
              cy="32" 
              r={radius} 
              fill="transparent" 
              stroke="#6366f1" 
              strokeWidth="6" 
            />
            {/* Foreground circle (Paid) */}
            <circle 
              cx="32" 
              cy="32" 
              r={radius} 
              fill="transparent" 
              stroke="#34d399" 
              strokeWidth="6" 
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          {/* Visual Percentage text inside */}
          <div className="absolute text-[10px] font-extrabold text-white">
            {Math.round(paidPercentage)}%
          </div>
        </div>
      </div>
    </div>
  );
}
