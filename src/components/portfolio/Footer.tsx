'use client';

import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Brand Block */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-sm">
              B
            </div>
            <span className="text-lg font-bold tracking-tight">BuildLink</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-light max-w-sm">
            BuildLink is the premium escrow and collaboration platform for vetted contractors and project owners. Accelerate project delivery and eliminate payment uncertainty.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a href="#" className="hover:text-white transition-colors" aria-label="X / Twitter">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="GitHub">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Blocks */}
        <div className="md:col-span-2 space-y-3 text-xs">
          <h4 className="text-white font-bold uppercase tracking-wider">Product</h4>
          <ul className="space-y-2">
            <li><a href="#features" className="hover:text-white transition-colors">Escrow Protection</a></li>
            <li><a href="#features" className="hover:text-white transition-colors">Milestones</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Integrations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Security Audit</a></li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3 text-xs">
          <h4 className="text-white font-bold uppercase tracking-wider">Resources</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Developer API</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contractor Guides</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Tax Forms</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Support Desk</a></li>
          </ul>
        </div>

        {/* Newsletter Form */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-white font-bold uppercase tracking-wider text-xs">Stay Informed</h4>
          <p className="text-xs text-slate-500 font-light leading-relaxed">
            Subscribe to receive our latest updates, industry tips, and new feature alerts.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input 
              type="email" 
              placeholder="you@example.com" 
              className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 flex-1"
            />
            <button 
              type="submit" 
              className="w-10 h-10 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition-colors flex items-center justify-center text-white shadow-lg shadow-indigo-500/10"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-slate-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500">
        <div>
          &copy; {new Date().getFullYear()} BuildLink Systems, Inc. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">CCPA Request</a>
        </div>
      </div>
    </footer>
  );
}
