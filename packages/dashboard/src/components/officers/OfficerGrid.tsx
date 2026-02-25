'use client';

import { Shield, MapPin, Clock } from 'lucide-react';

export function OfficerGrid() {
  // TODO: Fetch officers with React Query
  const officers: Array<{
    id: string;
    fullName: string;
    badgeNumber: string;
    email: string;
    isOnline: boolean;
    lastSeen: string;
  }> = [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {officers.length === 0 ? (
        <div className="col-span-full bg-surface rounded-xl border border-border p-12 text-center text-slate-500">
          No officers registered
        </div>
      ) : (
        officers.map((officer) => (
          <div
            key={officer.id}
            className="bg-surface rounded-xl border border-border p-5 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield size={20} className="text-primary" />
              </div>
              <div>
                <p className="font-medium text-slate-200">{officer.fullName}</p>
                <p className="text-xs text-slate-500">Badge #{officer.badgeNumber}</p>
              </div>
              <div
                className={`ml-auto w-3 h-3 rounded-full ${
                  officer.isOnline ? 'bg-officer-online' : 'bg-slate-600'
                }`}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <MapPin size={12} />
                <span>Last known position</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock size={12} />
                <span>Last seen: {officer.lastSeen}</span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
