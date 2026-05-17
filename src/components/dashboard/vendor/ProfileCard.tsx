'use client';

import { MOCK_VENDOR_PROFILE } from '@/lib/api';
import { Star, ShieldCheck, Sparkles, Award } from 'lucide-react';

export default function ProfileCard() {
  const profile = MOCK_VENDOR_PROFILE;

  return (
    <div id="profile-section" className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 flex flex-col justify-between h-48 relative overflow-hidden">
      {/* Header Profile Details */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Gold Member Profile
          </span>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white tracking-tight">Dave Miller</h3>
            <ShieldCheck className="w-5 h-5 text-indigo-400" />
          </div>
        </div>

        {/* Dynamic Rating */}
        <div className="flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg text-xs font-bold text-indigo-400">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>{profile.rating} / 5.0</span>
        </div>
      </div>

      {/* Specialties */}
      <div className="space-y-1.5 mt-2">
        <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block">
          Platform Specialties
        </span>
        <div className="flex flex-wrap gap-1">
          {profile.specialties.map((spec, idx) => (
            <span 
              key={idx}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-semibold text-slate-400"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Stats and Tier Progress */}
      <div className="flex items-center justify-between border-t border-slate-900/60 pt-4 mt-auto">
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
          <div>
            <span className="text-[10px] text-slate-500 block">Completed</span>
            <span className="text-sm font-bold text-white">{profile.completedJobs} Jobs</span>
          </div>
          <div className="w-px h-6 bg-slate-900" />
          <div>
            <span className="text-[10px] text-slate-500 block">Verification</span>
            <span className="text-sm font-bold text-indigo-400 flex items-center gap-0.5">
              Verified
            </span>
          </div>
        </div>

        {/* Tier badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px] font-bold text-amber-400">
          <Award className="w-4 h-4" />
          <span>{profile.activeTier} Tier</span>
        </div>
      </div>
    </div>
  );
}
