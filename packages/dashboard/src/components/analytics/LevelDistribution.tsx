'use client';

/**
 * Level Distribution — Pie chart showing incident level breakdown.
 */
export function LevelDistribution() {
  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Level Distribution</h3>

      <div className="flex items-center justify-center gap-12">
        {/* Recharts PieChart would go here */}
        <div className="h-48 w-48 rounded-full border-8 border-surface-light flex items-center justify-center">
          <span className="text-slate-500 text-sm">No data</span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-panic-green" />
            <span className="text-sm text-slate-300">Green (Level 1)</span>
            <span className="text-sm text-slate-500 ml-auto">—%</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-panic-yellow" />
            <span className="text-sm text-slate-300">Yellow (Level 2)</span>
            <span className="text-sm text-slate-500 ml-auto">—%</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-panic-red" />
            <span className="text-sm text-slate-300">Red (Level 3)</span>
            <span className="text-sm text-slate-500 ml-auto">—%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
