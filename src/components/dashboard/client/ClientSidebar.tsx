'use client';

import Link from 'next/link';
import { 
  Home, 
  Layers, 
  Grid, 
  CreditCard, 
  HelpCircle,
  ArrowLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const CLIENT_LINKS = [
  { label: 'Overview Dashboard', icon: Home, href: '/dashboard/client' },
  { label: 'My Project Status', icon: Layers, href: '#projects-section' },
  { label: 'Browse Services', icon: Grid, href: '#services-section' },
  { label: 'Milestone Payments', icon: CreditCard, href: '#budget-section' },
  { label: 'Disputes & Support', icon: HelpCircle, href: '#support-section' },
];

export default function ClientSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-indigo-950 border-r border-indigo-900/60 text-indigo-300 flex flex-col justify-between p-6 shrink-0">
      <div className="space-y-8">
        {/* Brand Header */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-white to-indigo-100 flex items-center justify-center font-bold text-indigo-950 shadow-md">
              B
            </div>
            <span className="text-lg font-bold tracking-tight text-white">BuildLink</span>
          </Link>
          <div className="px-2 py-0.5 rounded bg-indigo-500/30 border border-indigo-400/20 text-[9px] font-bold text-white uppercase tracking-widest">
            Client
          </div>
        </div>

        {/* Back navigation */}
        <Link 
          href="/" 
          className="flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home Page
        </Link>

        {/* Navigation Menu */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 block px-3">
            Client Workspace
          </span>
          <nav className="space-y-1">
            {CLIENT_LINKS.map((link, idx) => {
              const Icon = link.icon;
              const isActive = idx === 0;

              return (
                <a
                  key={idx}
                  href={link.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all group ${
                    isActive 
                      ? 'bg-indigo-900/50 border border-indigo-800 text-white shadow-sm shadow-indigo-950/10' 
                      : 'hover:bg-indigo-900/30 hover:text-white border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-white' : 'text-indigo-400 group-hover:text-white'
                    }`} />
                    <span>{link.label}</span>
                  </div>
                  {!isActive && (
                    <ChevronRight className="w-3 h-3 text-indigo-800 group-hover:text-indigo-300 transition-colors" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Profile summary */}
      <div className="pt-6 border-t border-indigo-900/60 space-y-4">
        <div className="flex items-center gap-3">
          <img 
            className="w-10 h-10 rounded-xl object-cover border border-indigo-900"
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" 
            alt="Client Avatar" 
          />
          <div>
            <div className="text-sm font-bold text-white leading-tight">Sarah Jenkins</div>
            <div className="text-[10px] text-indigo-400 font-semibold flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              Verified Client
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-indigo-900/20 border border-indigo-900/40 text-[10px] text-indigo-300/80 flex items-start gap-2 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>All contracts verified. Escrow balance is actively collateralized.</span>
        </div>
      </div>
    </aside>
  );
}
