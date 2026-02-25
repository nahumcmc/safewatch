'use client';

import Link from 'next/link';
import { clsx } from 'clsx';

interface IncidentTableProps {
  filters: {
    status: string;
    level: string;
    dateFrom: string;
    dateTo: string;
  };
}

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

export function IncidentTable({ filters }: IncidentTableProps) {
  // TODO: Fetch incidents with React Query using filters
  const incidents: Array<{
    id: string;
    level: number;
    status: string;
    latitude: number;
    longitude: number;
    createdAt: string;
    resolvedAt?: string;
    userId: string;
    officerId?: string;
  }> = [];

  return (
    <div className="bg-surface rounded-xl border border-border overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left p-4 text-xs font-medium text-slate-400 uppercase">Level</th>
            <th className="text-left p-4 text-xs font-medium text-slate-400 uppercase">ID</th>
            <th className="text-left p-4 text-xs font-medium text-slate-400 uppercase">Status</th>
            <th className="text-left p-4 text-xs font-medium text-slate-400 uppercase">Location</th>
            <th className="text-left p-4 text-xs font-medium text-slate-400 uppercase">Created</th>
            <th className="text-left p-4 text-xs font-medium text-slate-400 uppercase">Officer</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {incidents.length === 0 ? (
            <tr>
              <td colSpan={6} className="p-12 text-center text-slate-500">
                No incidents found
              </td>
            </tr>
          ) : (
            incidents.map((incident) => (
              <tr
                key={incident.id}
                className="hover:bg-surface-light transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className={clsx('w-2.5 h-2.5 rounded-full', levelColors[incident.level])} />
                    <span className="text-sm text-slate-300">{levelLabels[incident.level]}</span>
                  </div>
                </td>
                <td className="p-4">
                  <Link
                    href={`/incidents/${incident.id}`}
                    className="text-sm text-primary hover:underline font-mono"
                  >
                    {incident.id.slice(0, 8)}
                  </Link>
                </td>
                <td className="p-4">
                  <span
                    className={clsx(
                      'px-2 py-0.5 rounded text-xs font-medium',
                      incident.status === 'active' && 'bg-panic-red/20 text-panic-red',
                      incident.status === 'assigned' && 'bg-panic-yellow/20 text-panic-yellow',
                      incident.status === 'resolved' && 'bg-panic-green/20 text-panic-green',
                      incident.status === 'cancelled' && 'bg-slate-600/20 text-slate-400',
                    )}
                  >
                    {incident.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-slate-400">
                  {incident.latitude.toFixed(4)}, {incident.longitude.toFixed(4)}
                </td>
                <td className="p-4 text-sm text-slate-400">{incident.createdAt}</td>
                <td className="p-4 text-sm text-slate-400">
                  {incident.officerId ? incident.officerId.slice(0, 8) : '—'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
