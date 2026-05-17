'use client';

import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, User, Briefcase } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-white min-h-[90vh] flex flex-col justify-between">
      {/* Decorative background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] bg-violet-600/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Top Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/20">
            B
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            BuildLink
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard/client" 
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Client Login
          </Link>
          <Link 
            href="/dashboard/vendor" 
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-sm font-medium transition-all hover:bg-slate-800/80 shadow-md"
          >
            Vendor Hub
          </Link>
        </div>
      </header>

      {/* Hero Body */}
      <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-12 gap-12 items-center flex-1 z-10">
        <div className="md:col-span-7 space-y-8 text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 uppercase tracking-wider animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering Vetted Construction & Services
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            The Elite Gateway <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              For Contractors & Clients
            </span>
          </h1>

          <p className="text-slate-300 text-lg sm:text-xl max-w-xl font-light leading-relaxed">
            Eliminate stress with BuildLink. Hire highly rated pre-vetted professionals, set milestones, secure payments through escrow, and track daily progress on a state-of-the-art interactive workspace.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link 
              href="/dashboard/client" 
              className="group flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 font-semibold text-white transition-all transform hover:-translate-y-0.5 shadow-lg shadow-indigo-500/20"
            >
              <User className="w-5 h-5" />
              I want to Hire (Client)
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link 
              href="/dashboard/vendor" 
              className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/60 font-semibold text-slate-200 transition-all transform hover:-translate-y-0.5 shadow-md"
            >
              <Briefcase className="w-5 h-5" />
              I am a Contractor (Vendor)
            </Link>
          </div>

          {/* Visual trust stats */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-900/60 max-w-lg">
            <div>
              <div className="text-3xl font-extrabold text-white">42+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Verified Pros</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white">99%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white">$2.4M</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Escrow Managed</div>
            </div>
          </div>
        </div>

        {/* Hero Interactive App Preview */}
        <div className="md:col-span-5 relative w-full h-[380px] md:h-[480px] flex items-center justify-center">
          {/* Ambient light ring */}
          <div className="absolute w-[300px] h-[300px] bg-violet-500/10 rounded-full blur-[60px] animate-pulse" />

          {/* Premium mockup card */}
          <div className="relative w-full max-w-sm p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-2xl flex flex-col gap-6">
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Secure Escrow</div>
                  <div className="text-sm font-semibold text-slate-100">Milestone Activated</div>
                </div>
              </div>
              <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
                Active
              </div>
            </div>

            {/* Middle preview progress */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-medium text-slate-400">
                <span>Phase 1: Framing Completed</span>
                <span>$3,500</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full w-[100%] rounded-full" />
              </div>

              <div className="flex justify-between text-xs font-medium text-slate-400 pt-2">
                <span>Phase 2: Plumb & Electric Wiring</span>
                <span>$2,500</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full w-[45%] rounded-full animate-pulse" />
              </div>
            </div>

            {/* Bottom active contractor */}
            <div className="bg-slate-950/60 border border-slate-800/60 p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  className="w-10 h-10 rounded-full object-cover border border-indigo-500/30"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                  alt="Contractor Avatar" 
                />
                <div>
                  <div className="text-xs text-slate-400">Contractor Partner</div>
                  <div className="text-sm font-semibold text-white">Apex Electrics</div>
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>

            {/* Small decorative statistics badge */}
            <div className="absolute top-[-20px] right-[-20px] p-3 rounded-xl bg-slate-900 border border-indigo-500/20 shadow-xl flex items-center gap-2 transform rotate-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Total Escrow Pool</div>
                <div className="text-xs font-bold text-white">$24,500 SECURED</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
