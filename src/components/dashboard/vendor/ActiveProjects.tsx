'use client';

import { useState } from 'react';
import { MOCK_PROJECTS } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';
import { 
  CheckCircle2, 
  Clock, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function ActiveProjects() {
  const [projects, setProjects] = useState(MOCK_PROJECTS);
  const [expandedProj, setExpandedProj] = useState<{ [key: string]: boolean }>({ 'proj-1': true });

  const toggleExpand = (projId: string) => {
    setExpandedProj(prev => ({ ...prev, [projId]: !prev[projId] }));
  };

  const handleMilestoneComplete = (projId: string, milestoneId: string) => {
    setProjects(prevProjects => 
      prevProjects.map(proj => {
        if (proj.id === projId) {
          const updatedMilestones = proj.milestones.map(m => {
            if (m.id === milestoneId) {
              return { ...m, status: m.status === 'completed' ? 'in-progress' : 'completed' as any };
            }
            return m;
          });
          
          // Recalculate budget paid vs escrow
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
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            Active Project Contracts
            <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
              {projects.length} Active
            </span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-0.5">
            Log milestone completions. Completion releases corresponding escrow funds after client verification.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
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
              {/* Top Details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                      {proj.status}
                    </span>
                    <span className="text-xs text-slate-500">
                      Started {formatDate(proj.startDate)}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    {proj.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  {/* Messages Button */}
                  <button className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  {/* Toggle Expansion */}
                  <button 
                    onClick={() => toggleExpand(proj.id)}
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Progress Bar & Escrow Tracker */}
              <div className="grid sm:grid-cols-12 gap-6 items-center pt-6 border-t border-slate-900/60 mt-5">
                {/* Progress bar */}
                <div className="sm:col-span-6 space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-400">
                    <span>Overall Milestones progress</span>
                    <span>{progressPercent}% ({completedCount}/{totalCount})</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800/80">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-violet-600 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="sm:col-span-6 grid grid-cols-3 gap-4 border-l border-slate-900/60 pl-6">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Budget</span>
                    <span className="text-sm font-bold text-white">{formatCurrency(proj.budget)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Paid Out</span>
                    <span className="text-sm font-bold text-emerald-400">{formatCurrency(proj.paidAmount)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block">In Escrow</span>
                    <span className="text-sm font-bold text-indigo-400">{formatCurrency(proj.escrowBalance)}</span>
                  </div>
                </div>
              </div>

              {/* Milestone Details Expansion */}
              {isExpanded && (
                <div className="pt-6 border-t border-slate-900/40 mt-6 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Milestones Stepper & Verification
                  </h4>

                  <div className="space-y-3">
                    {proj.milestones.map((milestone) => {
                      const isCompleted = milestone.status === 'completed';
                      return (
                        <div 
                          key={milestone.id}
                          className={`p-4 rounded-xl flex items-center justify-between border transition-all ${
                            isCompleted 
                              ? 'bg-slate-950/80 border-emerald-500/10' 
                              : 'bg-slate-950/40 border-slate-900/60 hover:border-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => handleMilestoneComplete(proj.id, milestone.id)}
                              className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                                isCompleted 
                                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                                  : 'border-slate-800 text-transparent hover:border-indigo-500'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4 fill-current" />
                            </button>
                            <div>
                              <div className={`text-xs font-semibold ${isCompleted ? 'text-slate-300 line-through' : 'text-white'}`}>
                                {milestone.title}
                              </div>
                              <div className="text-[10px] text-slate-500 mt-0.5">
                                Due {formatDate(milestone.dueDate)}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="text-xs font-bold text-slate-300">
                              {formatCurrency(milestone.amount)}
                            </span>
                            
                            {isCompleted ? (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/5 px-2.5 py-1 rounded border border-emerald-500/15">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                Secured & Paid
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 bg-indigo-500/5 px-2.5 py-1 rounded border border-indigo-500/15">
                                <Clock className="w-3.5 h-3.5" />
                                In Escrow
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Escrow Disclaimer */}
                  <div className="p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-2.5 text-[10px] text-slate-400 leading-normal">
                    <Zap className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5 animate-pulse" />
                    <span>Funds for incomplete milestones are already secured in escrow. Checking completed changes the milestone status and prepares it for client confirmation and subsequent bank payout routing.</span>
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
