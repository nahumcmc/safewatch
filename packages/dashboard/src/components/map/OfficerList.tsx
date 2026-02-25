'use client';

/**
 * Officer List — Sidebar showing online officers with status.
 * Connected to WebSocket for real-time updates.
 */
export function OfficerList() {
  // TODO: Connect to WebSocket and fetch officers via React Query
  const officers: Array<{
    id: string;
    fullName: string;
    badgeNumber: string;
    isOnline: boolean;
    distanceKm?: number;
  }> = [];

  return (
    <div className="divide-y divide-border">
      {officers.length === 0 ? (
        <div className="p-8 text-center text-slate-500 text-sm">
          No officers online
        </div>
      ) : (
        officers.map((officer) => (
          <div
            key={officer.id}
            className="p-4 hover:bg-surface-light transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  officer.isOnline ? 'bg-officer-online' : 'bg-slate-600'
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {officer.fullName}
                </p>
                <p className="text-xs text-slate-500">
                  Badge #{officer.badgeNumber}
                </p>
              </div>
              {officer.distanceKm !== undefined && (
                <span className="text-xs text-slate-400">
                  {officer.distanceKm.toFixed(1)} km
                </span>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
