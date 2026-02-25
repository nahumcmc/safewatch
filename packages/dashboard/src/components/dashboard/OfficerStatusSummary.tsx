'use client';

export function OfficerStatusSummary() {
  // TODO: Fetch from API with React Query + WebSocket updates

  return (
    <div className="bg-surface rounded-xl border border-border">
      <div className="p-5 border-b border-border">
        <h2 className="text-lg font-bold text-slate-100">Officer Status</h2>
      </div>

      <div className="p-5 space-y-4">
        {/* Online */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-officer-online" />
            <span className="text-sm text-slate-300">Online</span>
          </div>
          <span className="text-lg font-bold text-slate-100">—</span>
        </div>

        {/* On Dispatch */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-panic-yellow" />
            <span className="text-sm text-slate-300">On Dispatch</span>
          </div>
          <span className="text-lg font-bold text-slate-100">—</span>
        </div>

        {/* Offline */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-slate-600" />
            <span className="text-sm text-slate-300">Offline</span>
          </div>
          <span className="text-lg font-bold text-slate-100">—</span>
        </div>
      </div>
    </div>
  );
}
