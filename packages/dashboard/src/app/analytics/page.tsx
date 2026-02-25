'use client';

import { IncidentTrends } from '@/components/analytics/IncidentTrends';
import { ResponseTimeChart } from '@/components/analytics/ResponseTimeChart';
import { LevelDistribution } from '@/components/analytics/LevelDistribution';

/**
 * Analytics Page — Charts and metrics for incident trends and response times.
 */
export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-100">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncidentTrends />
        <ResponseTimeChart />
      </div>

      <LevelDistribution />
    </div>
  );
}
