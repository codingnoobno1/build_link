'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Briefcase, 
  Layers, 
  DollarSign, 
  User, 
  ArrowLeft,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

const VENDOR_LINKS = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard/vendor' },
  { label: 'Jobs Feed', icon: Briefcase, href: '#jobs-section' },
  { label: 'Active Projects', icon: Layers, href: '#projects-section' },
  { label: 'Earnings Details', icon: DollarSign, href: '#earnings-section' },
  { label: 'Profile Settings', icon: User, href: '#profile-section' },
];

export default function VendorSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-slate-950 border-r border-slate-900 text-slate-400 flex flex-col justify-between p-6 shrink-0">
      <div className="space-y-8">
        {/* Brand/Platform Header */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-base shadow-md">
              B
            </div>
            <span className="text-lg font-bold tracking-tight">BuildLink</span>
          </Link>
          <div className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-bold text-amber-400 uppercase tracking-widest">
            PRO
          </div>
        </div>

        {/* Home Redirection */}
        <Link 
          href="/" 
          className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home Page
        </Link>

        {/* Navigation Menu */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block px-3">
            Vendor Portal
          </span>
          <nav className="space-y-1">
            {VENDOR_LINKS.map((link, idx) => {
              const Icon = link.icon;
              // For demonstration purposes, dashboard link is always active on this pathname
              const isActive = idx === 0; 
              
              return (
                <a
                  key={idx}
                  href={link.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all group ${
                    isActive 
                      ? 'bg-slate-900 border border-slate-800 text-indigo-400 shadow-sm shadow-indigo-500/5' 
                      : 'hover:bg-slate-900/60 hover:text-white border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-white'
                    }`} />
                    <span>{link.label}</span>
                  </div>
                  {!isActive && (
                    <ChevronRight className="w-3 h-3 text-slate-700 group-hover:text-slate-400 transition-colors" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Profile Indicator */}
      <div className="pt-6 border-t border-slate-900/80 space-y-4">
        <div className="flex items-center gap-3">
          <img 
            className="w-10 h-10 rounded-xl object-cover border border-slate-800"
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100" 
            alt="Vendor Avatar" 
          />
          <div>
            <div className="text-sm font-bold text-white leading-tight">Dave Miller</div>
            <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              Apex Electrics
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-900 text-[10px] text-slate-500 flex items-start gap-2 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <span>Completed 42 jobs. Verified Tier: Gold Contractor.</span>
        </div>
      </div>
    </aside>
  );
}
