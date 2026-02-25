'use client';

import { clsx } from 'clsx';

const levelColors: Record<number, string> = {
  1: 'bg-panic-green',
  2: 'bg-panic-yellow',
  3: 'bg-panic-red',
};

const levelLabels: Record<number, string> = {
  1: 'Green',
  2: 'Yellow',
  3: 'Red',
};

export function RecentIncidents() {
  // TODO: Fetch from API with React Query
  const incidents: Array<{
    id: string;
    level: number;
    status: string;
    createdAt: string;
    userId: string;
  }> = [];

  return (
    <div className="bg-surface rounded-xl border border-border">
      <div className="p-5 border-b border-border">
        <h2 className="text-lg font-bold text-slate-100">Recent Incidents</h2>
      </div>

      <div className="divide-y divide-border">
        {incidents.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No recent incidents
          </div>
        ) : (
          incidents.map((incident) => (
            <div
              key={incident.id}
              className="p-4 flex items-center gap-4 hover:bg-surface-light transition-colors"
            >
              <div
                className={clsx(
                  'w-3 h-3 rounded-full',
                  levelColors[incident.level],
                )}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {levelLabels[incident.level]} Alert — {incident.id.slice(0, 8)}
                </p>
                <p className="text-xs text-slate-500">{incident.createdAt}</p>
              </div>
              <span
                className={clsx(
                  'px-2 py-0.5 rounded text-xs font-medium',
                  incident.status === 'active'
                    ? 'bg-panic-red/20 text-panic-red'
                    : incident.status === 'resolved'
                      ? 'bg-panic-green/20 text-panic-green'
                      : 'bg-panic-yellow/20 text-panic-yellow',
                )}
              >
                {incident.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
