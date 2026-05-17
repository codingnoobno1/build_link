import ClientSidebar from "@/components/dashboard/client/ClientSidebar";
import ClientHeader from "@/components/dashboard/client/ClientHeader";
import BudgetCard from "@/components/dashboard/client/BudgetCard";
import ProjectOverview from "@/components/dashboard/client/ProjectOverview";
import Timeline from "@/components/dashboard/client/Timeline";
import ServicesList from "@/components/dashboard/client/ServicesList";
import { Sparkles, Calendar, Heart } from 'lucide-react';

export default function ClientDashboard() {
  return (
    <div className="flex bg-slate-950 text-white min-h-screen font-sans">
      {/* Sidebar */}
      <ClientSidebar />

      {/* Main Panel */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <ClientHeader />

        {/* Dashboard Content */}
        <main className="p-8 space-y-8 max-w-7xl w-full mx-auto">
          {/* Quick Metrics */}
          <div className="grid md:grid-cols-2 gap-6">
            <BudgetCard />

            {/* Decorative Account Stats Card */}
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 flex flex-col justify-between h-48 relative overflow-hidden">
              <div className="absolute top-[-20%] right-[-20%] w-[100px] h-[100px] bg-violet-500/10 blur-[40px] rounded-full" />
              
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    Platform Standing
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-1.5">
                    Trust Rating: A+
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                  </h3>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>VIP Client</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase tracking-widest font-bold">Account Rep</span>
                  <span className="text-xs font-bold text-slate-200">Clarissa K. (Austin Hub)</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block uppercase tracking-widest font-bold">Active SLA</span>
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 mt-0.5 justify-end">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Premium Support
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Panels Grid */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Projects and Timeline */}
            <div className="lg:col-span-7 space-y-8">
              <ProjectOverview />
              <Timeline />
            </div>

            {/* Right Column: Service directory hiring cards */}
            <div className="lg:col-span-5">
              <ServicesList />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
