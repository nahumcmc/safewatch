'use client';

/**
 * Incident Trends Chart — Line chart showing incidents over time.
 * Uses recharts for visualization.
 */
export function IncidentTrends() {
  // TODO: Fetch analytics data
  // import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Incident Trends</h3>

      <div className="h-64 flex items-center justify-center text-slate-500 text-sm">
        {/* Recharts LineChart would go here */}
        <p>Connect to API for trend data</p>
      </div>
    </div>
  );
}
