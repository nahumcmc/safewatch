'use client';

import { AlertTriangle, Shield, Clock, TrendingUp } from 'lucide-react';

interface StatCard {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ElementType;
  color: string;
}

const stats: StatCard[] = [
  {
    label: 'Active Incidents',
    value: '—',
    change: 'Real-time',
    trend: 'up',
    icon: AlertTriangle,
    color: 'text-panic-red',
  },
  {
    label: 'Online Officers',
    value: '—',
    change: 'Real-time',
    trend: 'up',
    icon: Shield,
    color: 'text-officer-online',
  },
  {
    label: 'Avg Response Time',
    value: '—',
    change: 'Last 24h',
    trend: 'down',
    icon: Clock,
    color: 'text-secondary',
  },
  {
    label: 'Incidents Today',
    value: '—',
    change: 'vs yesterday',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-primary',
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="bg-surface rounded-xl p-5 border border-border"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-400">{stat.label}</span>
              <Icon size={20} className={stat.color} />
            </div>
            <p className="text-3xl font-bold text-slate-100">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.change}</p>
          </div>
        );
      })}
    </div>
  );
}
