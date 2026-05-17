'use client';

import { MOCK_EARNINGS } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function EarningsCard() {
  const earnings = MOCK_EARNINGS;

  // Convert sparkline historical values into points for an SVG path
  const maxVal = Math.max(...earnings.history);
  const minVal = Math.min(...earnings.history);
  const range = maxVal - minVal || 1;
  const width = 160;
  const height = 45;
  
  const points = earnings.history.map((val, idx) => {
    const x = (idx / (earnings.history.length - 1)) * width;
    const y = height - ((val - minVal) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div id="earnings-section" className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 flex flex-col justify-between h-48 relative overflow-hidden">
      {/* Dynamic light glows */}
      <div className="absolute top-[-20%] right-[-20%] w-[100px] h-[100px] bg-emerald-500/10 blur-[40px] rounded-full" />

      {/* Header Info */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Total Net Earnings
          </span>
          <div className="text-3xl font-extrabold text-white tracking-tight">
            {formatCurrency(earnings.total)}
          </div>
        </div>

        {/* Dynamic Growth Indicator */}
        <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg text-xs font-bold text-emerald-400">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>+{earnings.monthlyChange}%</span>
        </div>
      </div>

      {/* Visual Sparkline & Quick Details */}
      <div className="flex items-end justify-between mt-auto">
        <div className="space-y-1">
          <div className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
            <span>Avg. invoice: $3,200</span>
          </div>
          <div className="text-[9px] text-slate-600 font-bold uppercase tracking-wider">
            7 Month Growth Curve
          </div>
        </div>

        {/* Mini SVG Sparkline */}
        <div className="relative">
          <svg className="w-40 h-12 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
            <defs>
              <linearGradient id="sparkline-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* Sparkline Gradient fill */}
            <path 
              d={`M0,${height} L${points} L${width},${height} Z`}
              fill="url(#sparkline-grad)"
            />
            {/* Sparkline Path */}
            <polyline 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              points={points}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Pulsing endpoint */}
            <circle 
              cx={width} 
              cy={height - ((earnings.history[earnings.history.length - 1] - minVal) / range) * height} 
              r="3" 
              fill="#10b981" 
              className="animate-pulse"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
