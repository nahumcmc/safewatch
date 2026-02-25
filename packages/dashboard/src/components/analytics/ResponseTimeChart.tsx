'use client';

/**
 * Response Time Chart — Bar chart showing avg officer response times.
 */
export function ResponseTimeChart() {
  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Response Times</h3>

      <div className="h-64 flex items-center justify-center text-slate-500 text-sm">
        {/* Recharts BarChart would go here */}
        <p>Connect to API for response time data</p>
      </div>
    </div>
  );
}
