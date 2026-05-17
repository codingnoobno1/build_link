'use client';

import { CheckCircle2, Clock, PlayCircle, ShieldCheck, HelpCircle } from 'lucide-react';

const TIMELINE_STEPS = [
  {
    title: 'Milestone 1: Wiring & Rough-in Architecture',
    description: 'Contractor sets routing grids, mounts electrical framework and secures initial cabling layouts.',
    status: 'completed',
    date: 'Completed May 12, 2026'
  },
  {
    title: 'Milestone 2: Hardware Mounting & System Calibration',
    description: 'Switches, speakers, panels, and environmental controls are mounted and physically tested.',
    status: 'active',
    date: 'Targeting May 20, 2026'
  },
  {
    title: 'Milestone 3: Software Sync, Calibration & Handover',
    description: 'Final calibration, testing network protocols, training homeowners, and official sign-off.',
    status: 'pending',
    date: 'Targeting May 28, 2026'
  }
];

export default function Timeline() {
  return (
    <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 space-y-6">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Smart Home Installation Timeline
        </h3>
        <p className="text-[11px] text-slate-400 font-light mt-0.5">
          Real-time tracking of contracted deliverables.
        </p>
      </div>

      {/* Timeline Tree */}
      <div className="relative border-l-2 border-slate-900 pl-6 ml-3 space-y-8 py-2">
        {TIMELINE_STEPS.map((step, idx) => {
          const isCompleted = step.status === 'completed';
          const isActive = step.status === 'active';

          return (
            <div key={idx} className="relative">
              {/* Stepper Dot Indicator */}
              <span className={`absolute left-[-32px] top-0 w-5 h-5 rounded-full flex items-center justify-center border-2 ${
                isCompleted 
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                  : isActive 
                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 animate-pulse'
                    : 'bg-slate-950 border-slate-800 text-slate-600'
              }`}>
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 fill-current" />
                ) : isActive ? (
                  <PlayCircle className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Clock className="w-3.5 h-3.5 fill-current" />
                )}
              </span>

              {/* Step info card */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <h4 className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                    {step.title}
                  </h4>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest ${
                    isCompleted 
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                      : isActive 
                        ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 animate-pulse' 
                        : 'bg-slate-900 border border-slate-800 text-slate-500'
                  }`}>
                    {step.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-light leading-relaxed max-w-lg">
                  {step.description}
                </p>
                <div className="text-[9px] font-semibold text-slate-500">
                  {step.date}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
