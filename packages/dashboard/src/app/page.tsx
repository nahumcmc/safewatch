import { StatsCards } from '@/components/dashboard/StatsCards';
import { RecentIncidents } from '@/components/dashboard/RecentIncidents';
import { OfficerStatusSummary } from '@/components/dashboard/OfficerStatusSummary';

/**
 * Dashboard Home — Overview with KPI cards, recent incidents, officer summary.
 */
export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-400">
          Real-time officer dispatch overview
        </p>
      </div>

      {/* KPI Stats */}
      <StatsCards />

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentIncidents />
        <OfficerStatusSummary />
      </div>
    </div>
  );
}
