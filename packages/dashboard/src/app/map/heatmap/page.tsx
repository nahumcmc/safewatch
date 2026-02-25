'use client';

import { useState } from 'react';
import { HeatmapView } from '@/components/map/HeatmapView';
import { HeatmapControls } from '@/components/map/HeatmapControls';

/**
 * Incident Heat Map — deck.gl HeatmapLayer over MapLibre.
 */
export default function HeatmapPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  return (
    <div className="h-full relative">
      <HeatmapView timeRange={timeRange} />
      <HeatmapControls timeRange={timeRange} onTimeRangeChange={setTimeRange} />
    </div>
  );
}
