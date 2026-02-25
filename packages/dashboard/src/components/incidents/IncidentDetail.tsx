'use client';

import { clsx } from 'clsx';

interface IncidentDetailProps {
  incidentId: string;
}

export function IncidentDetail({ incidentId }: IncidentDetailProps) {
  // TODO: Fetch incident detail with React Query

  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">
            Incident Detail
          </h1>
          <p className="text-sm text-slate-400 font-mono mt-1">{incidentId}</p>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary rounded-lg text-sm font-medium text-white hover:bg-primary/90 transition-colors">
            Assign Officer
          </button>
          <button className="px-4 py-2 bg-panic-green/20 border border-panic-green rounded-lg text-sm font-medium text-panic-green hover:bg-panic-green/30 transition-colors">
            Mark Resolved
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <p className="text-xs text-slate-500 uppercase mb-1">Level</p>
          <p className="text-sm font-medium text-slate-200">—</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase mb-1">Status</p>
          <p className="text-sm font-medium text-slate-200">—</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase mb-1">Created</p>
          <p className="text-sm font-medium text-slate-200">—</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase mb-1">Assigned Officer</p>
          <p className="text-sm font-medium text-slate-200">—</p>
        </div>
      </div>
    </div>
  );
}
