'use client';

import { Zap, Droplet, Hammer, Smartphone, Wind, ShieldAlert, Award } from 'lucide-react';

const CATEGORIES = [
  {
    title: 'Smart Automation Solutions',
    icon: Smartphone,
    avgPriceRange: '$5,000 - $12,000',
    availableVendors: 14,
    grade: 'Elite pre-vetted',
    leadTime: 'Immediate start'
  },
  {
    title: 'Licensed Electrical Engineering',
    icon: Zap,
    avgPriceRange: '$1,200 - $4,500',
    availableVendors: 9,
    grade: 'Licensed Master',
    leadTime: 'Same-day emergency'
  },
  {
    title: 'Emergency Sewer & Main Line',
    icon: Droplet,
    avgPriceRange: '$2,500 - $6,000',
    availableVendors: 6,
    grade: 'Excavation certified',
    leadTime: 'Immediate dispatch'
  },
  {
    title: 'Advanced HVAC Systems & Heat Pumps',
    icon: Wind,
    avgPriceRange: '$6,000 - $14,000',
    availableVendors: 11,
    grade: 'EPA certified',
    leadTime: '1-2 Days lead'
  }
];

export default function ServicesList() {
  return (
    <section id="services-section" className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            Hire Pre-Vetted Services
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              Verified
            </span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-0.5 font-sans">
            Instantly request quotes from pre-validated professionals in your district.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 hover:border-slate-800 transition-all flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex items-center gap-1 text-[9px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  <Award className="w-3 h-3" />
                  {cat.grade}
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <h3 className="text-sm font-bold text-white tracking-tight">{cat.title}</h3>
                <div className="flex justify-between text-[11px] text-slate-400 pt-2 font-sans">
                  <span>Avg Contract Budget</span>
                  <span className="text-slate-300 font-semibold">{cat.avgPriceRange}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 font-sans">
                  <span>Available local Pros</span>
                  <span className="text-indigo-400 font-bold">{cat.availableVendors} Contractors</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 font-sans">
                  <span>Operational SLA</span>
                  <span className="text-emerald-400 font-semibold">{cat.leadTime}</span>
                </div>
              </div>

              <button className="w-full mt-6 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-xs font-bold text-slate-200 transition-all">
                Request Quick Quotation
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
