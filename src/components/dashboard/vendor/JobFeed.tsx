'use client';

import { useState } from 'react';
import { MOCK_JOBS } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';
import { 
  MapPin, 
  Calendar, 
  ChevronRight, 
  UserCheck, 
  Send,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export default function JobFeed() {
  const [bids, setBids] = useState<{ [key: string]: boolean }>({});
  const [proposalText, setProposalText] = useState<{ [key: string]: string }>({});
  const [proposalAmount, setProposalAmount] = useState<{ [key: string]: string }>({});
  const [activeBidId, setActiveBidId] = useState<string | null>(null);

  const handleOpenBid = (jobId: string, minBudget: number) => {
    setActiveBidId(jobId);
    if (!proposalAmount[jobId]) {
      setProposalAmount(prev => ({ ...prev, [jobId]: minBudget.toString() }));
    }
  };

  const handleSubmitBid = (e: React.FormEvent, jobId: string) => {
    e.preventDefault();
    setBids(prev => ({ ...prev, [jobId]: true }));
    setActiveBidId(null);
  };

  return (
    <section id="jobs-section" className="space-y-6">
      {/* Feed Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            Available Jobs Pool
            <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
              {MOCK_JOBS.length} New
            </span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-0.5">
            Bids submitted here are backed by BuildLink secure escrow framework.
          </p>
        </div>

        {/* Small badge */}
        <div className="text-xs text-indigo-400 font-semibold flex items-center gap-1.5 bg-indigo-500/5 px-3 py-1.5 rounded-lg border border-indigo-500/15">
          <Sparkles className="w-3.5 h-3.5" />
          Pre-matched for Gold Tier
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="space-y-6">
        {MOCK_JOBS.map((job) => {
          const hasBid = bids[job.id];
          const isBidding = activeBidId === job.id;

          return (
            <div 
              key={job.id}
              className={`p-6 rounded-2xl bg-slate-950/60 border transition-all duration-200 ${
                hasBid 
                  ? 'border-emerald-500/20 bg-slate-950/80 shadow-md shadow-emerald-950/5' 
                  : isBidding 
                    ? 'border-indigo-500/40 shadow-lg shadow-indigo-500/5' 
                    : 'border-slate-900 hover:border-slate-800'
              }`}
            >
              {/* Header: Client & Urgency */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    className="w-10 h-10 rounded-full object-cover border border-slate-800"
                    src={job.clientAvatar} 
                    alt={job.clientName} 
                  />
                  <div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      {job.clientName}
                      <span className="w-1 h-1 rounded-full bg-slate-700" />
                      <span className="text-[10px] text-slate-500 font-normal">Client</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        {formatDate(job.postedAt)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Urgency Badge */}
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  job.urgency === 'high' 
                    ? 'bg-rose-500/10 border border-rose-500/20 text-rose-400' 
                    : job.urgency === 'medium'
                      ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                      : 'bg-slate-800 border border-slate-700 text-slate-400'
                }`}>
                  {job.urgency} Urgency
                </span>
              </div>

              {/* Title & Desc */}
              <div className="mt-4 space-y-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {job.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {job.description}
                </p>
              </div>

              {/* Tags & Budget */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-900/60 mt-5">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {job.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800/80 text-[10px] font-medium text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Budget & Action */}
                <div className="flex items-center gap-6">
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest text-right">Est. Budget</div>
                    <div className="text-sm font-extrabold text-white">
                      {formatCurrency(job.budgetMin)} - {formatCurrency(job.budgetMax)}
                    </div>
                  </div>

                  {hasBid ? (
                    <div className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400">
                      <UserCheck className="w-4 h-4" />
                      Proposal Submitted
                    </div>
                  ) : isBidding ? (
                    <button 
                      onClick={() => setActiveBidId(null)}
                      className="text-xs font-semibold text-slate-400 hover:text-white px-3 py-2 transition-colors"
                    >
                      Cancel
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleOpenBid(job.id, job.budgetMin)}
                      className="group flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 font-bold text-white text-xs transition-all transform hover:-translate-y-0.5 shadow-md shadow-indigo-500/15"
                    >
                      <span>Bid on Job</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Bid Form Expansion */}
              {isBidding && (
                <form 
                  onSubmit={(e) => handleSubmitBid(e, job.id)} 
                  className="mt-6 p-5 rounded-xl bg-slate-950/80 border border-indigo-500/20 space-y-4"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 border-b border-slate-900 pb-2 mb-2">
                    <AlertCircle className="w-4 h-4" />
                    Bidding details under escrow validation rules
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1 space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bid Amount ($)</label>
                      <input 
                        type="number" 
                        required
                        value={proposalAmount[job.id] || ''}
                        onChange={(e) => setProposalAmount(prev => ({ ...prev, [job.id]: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                        min={job.budgetMin}
                        max={job.budgetMax * 1.5}
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Proposal Message</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Explain your approach, tools and readiness..."
                        value={proposalText[job.id] || ''}
                        onChange={(e) => setProposalText(prev => ({ ...prev, [job.id]: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      type="submit" 
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 font-bold text-white text-xs transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Submit Final Proposal
                    </button>
                  </div>
                </form>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
