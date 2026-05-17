'use client';

import { useState } from 'react';
import { MOCK_PROJECTS } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';
import { 
  ShieldCheck, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  DollarSign,
  AlertCircle
} from 'lucide-react';

export default function ProjectOverview() {
  const [projects, setProjects] = useState(MOCK_PROJECTS);
  const [expandedProj, setExpandedProj] = useState<{ [key: string]: boolean }>({ 'proj-1': true });

  const toggleExpand = (projId: string) => {
    setExpandedProj(prev => ({ ...prev, [projId]: !prev[projId] }));
  };

  const handleReleaseEscrow = (projId: string, milestoneId: string) => {
    setProjects(prevProjects => 
      prevProjects.map(proj => {
        if (proj.id === projId) {
          const updatedMilestones = proj.milestones.map(m => {
            if (m.id === milestoneId) {
              return { ...m, status: m.status === 'completed' ? 'in-progress' : 'completed' as any };
            }
            return m;
          });

          const completedAmount = updatedMilestones
            .filter(m => m.status === 'completed')
            .reduce((sum, m) => sum + m.amount, 0);

          return {
            ...proj,
            milestones: updatedMilestones,
            paidAmount: completedAmount,
            escrowBalance: proj.budget - completedAmount
          };
        }
        return proj;
      })
    );
  };

  return (
    <section id="projects-section" className="space-y-6">
      {/* Feed Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            Active Construction Projects
            <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
              {projects.length} Active Contracts
            </span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-0.5 font-sans">
            Oversee schedules, inspect photo deliverables, and release escrow funds directly to verified contractors.
          </p>
        </div>
      </div>

      {/* Projects list */}
      <div className="space-y-6">
        {projects.map((proj) => {
          const isExpanded = expandedProj[proj.id];
          const completedCount = proj.milestones.filter(m => m.status === 'completed').length;
          const totalCount = proj.milestones.length;
          const progressPercent = Math.round((completedCount / totalCount) * 100);

          return (
            <div 
              key={proj.id}
              className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 hover:border-slate-800 transition-all"
            >
              {/* Top Row: Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                      {proj.status}
                    </span>
                    <span className="text-xs text-slate-500">
                      Initiated {formatDate(proj.startDate)}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    {proj.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => toggleExpand(proj.id)}
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="grid sm:grid-cols-12 gap-6 items-center pt-6 border-t border-slate-900/60 mt-5">
                <div className="sm:col-span-6 space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-400">
                    <span>Overall Project Progress</span>
                    <span>{progressPercent}% completed</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800/80">
                    <div 
                      className="bg-gradient-to-r from-emerald-400 to-indigo-500 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Financial overview */}
                <div className="sm:col-span-6 grid grid-cols-3 gap-4 border-l border-slate-900/60 pl-6">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Allocated Budget</span>
                    <span className="text-sm font-bold text-white">{formatCurrency(proj.budget)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Released Funds</span>
                    <span className="text-sm font-bold text-emerald-400">{formatCurrency(proj.paidAmount)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">Escrow Secured</span>
                    <span className="text-sm font-bold text-indigo-400">{formatCurrency(proj.escrowBalance)}</span>
                  </div>
                </div>
              </div>

              {/* Expandable MileStones details */}
              {isExpanded && (
                <div className="pt-6 border-t border-slate-900/40 mt-6 space-y-4">
                  {/* Contractor Profile card */}
                  <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img 
                        className="w-10 h-10 rounded-xl object-cover border border-indigo-500/20"
                        src={proj.vendorAvatar} 
                        alt={proj.vendorName} 
                      />
                      <div>
                        <div className="text-xs text-slate-400">Assigned Expert Contractor</div>
                        <div className="text-sm font-bold text-white">{proj.vendorName}</div>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 hover:bg-indigo-500/20 transition-all">
                      <span>View License</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-6">
                    Milestones Review & Escrow Release
                  </h4>

                  <div className="space-y-3">
                    {proj.milestones.map((milestone) => {
                      const isCompleted = milestone.status === 'completed';
                      return (
                        <div 
                          key={milestone.id}
                          className={`p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border transition-all ${
                            isCompleted 
                              ? 'bg-slate-950/80 border-emerald-500/10' 
                              : 'bg-slate-950/40 border-slate-900/60'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-bold text-white flex items-center gap-2">
                              {milestone.title}
                              {isCompleted && (
                                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-bold text-emerald-400 uppercase tracking-widest">
                                  Verified
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-1">
                              Milestone due {formatDate(milestone.dueDate)} • Allocated Escrow: <strong className="text-slate-300">{formatCurrency(milestone.amount)}</strong>
                            </div>
                          </div>

                          <div>
                            {isCompleted ? (
                              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/5 px-3 py-1.5 rounded border border-emerald-500/15">
                                <ShieldCheck className="w-4 h-4" />
                                Escrow Released to Vendor
                              </div>
                            ) : (
                              <button 
                                onClick={() => handleReleaseEscrow(proj.id, milestone.id)}
                                className="group flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 font-bold text-white text-xs transition-all shadow-md shadow-indigo-500/10"
                              >
                                <DollarSign className="w-3.5 h-3.5" />
                                Release Milestone Escrow
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Escrow note */}
                  <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-start gap-2.5 text-[10px] text-slate-400 leading-normal">
                    <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Releasing escrow releases the allocated funds instantly to the contractor. BuildLink ensures cryptographic escrow compliance throughout this transaction.</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
