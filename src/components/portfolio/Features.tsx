'use client';

import { Shield, Clock, Award, MessageSquare, CheckCircle } from 'lucide-react';

const FEATURES_LIST = [
  {
    icon: Shield,
    title: 'Milestone-Backed Escrow System',
    description: 'Never pay upfront for incomplete work. Funds are secured in escrow per milestone and only released when you inspect and sign off on completed phases.'
  },
  {
    icon: Clock,
    title: 'Visual Live Chronological Steppers',
    description: 'Track progress live. Contractors log milestones (demolition, rough-ins, wiring, finishes) and upload photographic evidence directly to the shared board.'
  },
  {
    icon: Award,
    title: '100% Pre-Vetted Professional Network',
    description: 'We do the heavy lifting. Every vendor profile undergoes rigorous validation: background checks, active state licensing validation, and strict reviews.'
  },
  {
    icon: MessageSquare,
    title: 'Integrated Real-time Workspaces',
    description: 'Centralized collaboration hub. Exchange high-res blueprints, request adjustments, and chat immediately without jumping through separate text channels.'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-950 text-white relative">
      {/* Dynamic ambient grid overlay or glowing bubbles */}
      <div className="absolute bottom-[10%] left-[-10%] w-[380px] h-[380px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
        {/* Left Side Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 uppercase tracking-widest">
            Key Mechanics
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How BuildLink Guarantees Project Perfection
          </h2>
          <p className="text-slate-400 font-light leading-relaxed">
            We reimagined the entire service-hiring pipeline from the ground up. By embedding milestone escrow and live timelines into the core workflow, we eliminated payment stress, delays, and communication drops.
          </p>

          <ul className="space-y-3 pt-2">
            {[
              'No upfront financial exposure for clients',
              'Fast payments and secure cashflows for vendors',
              'Cryptographically secured data rooms for plans',
              'Dispute protection mechanisms integrated'
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                <CheckCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side Cards */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          {FEATURES_LIST.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 transition-all hover:bg-slate-900/80"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-5 text-indigo-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
