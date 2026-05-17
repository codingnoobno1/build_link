import VendorSidebar from "@/components/dashboard/vendor/VendorSidebar";
import VendorHeader from "@/components/dashboard/vendor/VendorHeader";
import EarningsCard from "@/components/dashboard/vendor/EarningsCard";
import ProfileCard from "@/components/dashboard/vendor/ProfileCard";
import JobFeed from "@/components/dashboard/vendor/JobFeed";
import ActiveProjects from "@/components/dashboard/vendor/ActiveProjects";

export default function VendorDashboard() {
  return (
    <div className="flex bg-slate-950 text-white min-h-screen font-sans">
      {/* Sidebar */}
      <VendorSidebar />

      {/* Main Panel */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <VendorHeader />

        {/* Dashboard Workspace Content */}
        <main className="p-8 space-y-8 max-w-7xl w-full mx-auto">
          {/* Quick Metrics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <EarningsCard />
            <ProfileCard />
          </div>

          {/* Primary Workspace Panels */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Active Project Milestones (Left side, heavier weight) */}
            <div className="lg:col-span-7">
              <ActiveProjects />
            </div>

            {/* Bidding Feed & Matching Jobs (Right side) */}
            <div className="lg:col-span-5">
              <JobFeed />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
