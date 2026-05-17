'use client';

import { Search, Bell, Sparkles, Filter, Plus, ShieldCheck } from 'lucide-react';

export default function ClientHeader() {
  return (
    <header className="sticky top-0 z-20 w-full bg-slate-950/80 border-b border-indigo-950/20 backdrop-blur-md px-8 py-4 flex items-center justify-between">
      {/* Greetings block */}
      <div className="space-y-1">
        <h1 className="text-xl font-bold text-white flex items-center gap-2 tracking-tight">
          Welcome Back, Sarah!
          <Sparkles className="w-4 h-4 text-indigo-400" />
        </h1>
        <p className="text-xs text-slate-400 font-light font-sans">
          Track project milestones, process escrow releases, and find verified local contractors in Austin.
        </p>
      </div>

      {/* Action Utilities */}
      <div className="flex items-center gap-6">
        {/* Mock Search Bar */}
        <div className="relative hidden lg:block w-72">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input 
            type="text" 
            placeholder="Search specialties, quotes, or invoices..." 
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>

        {/* Create Project Button */}
        <button className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold text-white shadow-md shadow-indigo-500/10 transition-all transform hover:-translate-y-0.5">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>

        {/* Notifications Icon with Badge */}
        <div className="relative cursor-pointer group">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center transition-colors text-slate-300 group-hover:text-white">
            <Bell className="w-4.5 h-4.5" />
          </div>
          <span className="absolute top-[-2px] right-[-2px] w-3 h-3 rounded-full bg-indigo-500 border-2 border-slate-950 flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />
          </span>
        </div>

        {/* Direct Action Indicator */}
        <div className="hidden sm:flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-xl text-[11px] font-bold text-emerald-400">
          <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>Escrow Bonded</span>
        </div>
      </div>
    </header>
  );
}
