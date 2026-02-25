'use client';

import { clsx } from 'clsx';

interface HeatmapControlsProps {
  timeRange: '7d' | '30d' | '90d' | 'all';
  onTimeRangeChange: (range: '7d' | '30d' | '90d' | 'all') => void;
}

export function HeatmapControls({ timeRange, onTimeRangeChange }: HeatmapControlsProps) {
  const ranges = [
    { value: '7d' as const, label: 'Last 7 days' },
    { value: '30d' as const, label: 'Last 30 days' },
    { value: '90d' as const, label: 'Last 90 days' },
    { value: 'all' as const, label: 'All time' },
  ];

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 bg-surface/90 backdrop-blur border border-border rounded-xl p-2">
      {ranges.map((range) => (
        <button
          key={range.value}
          onClick={() => onTimeRangeChange(range.value)}
          className={clsx(
            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            timeRange === range.value
              ? 'bg-primary text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-surface-light',
          )}
        >
          {range.label}
        </button>
      ))}

      {/* Color scale legend */}
      <div className="flex items-center gap-2 pl-4 border-l border-border">
        <div className="flex h-3 w-24 rounded-sm overflow-hidden">
          <div className="flex-1 bg-panic-green" />
          <div className="flex-1 bg-panic-yellow" />
          <div className="flex-1 bg-panic-red" />
          <div className="flex-1 bg-purple-600" />
        </div>
        <span className="text-xs text-slate-500">Density</span>
      </div>
    </div>
  );
}
