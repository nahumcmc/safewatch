'use client';

import { OfficerMap } from '@/components/map/OfficerMap';
import { MapControls } from '@/components/map/MapControls';
import { OfficerList } from '@/components/map/OfficerList';

/**
 * IRT Officer Map — Full-screen MapLibre GL with real-time officer positions.
 */
export default function MapPage() {
  return (
    <div className="flex h-full">
      {/* Map area */}
      <div className="flex-1 relative">
        <OfficerMap />
        <MapControls />
      </div>

      {/* Officer sidebar panel */}
      <div className="w-80 bg-surface border-l border-border overflow-y-auto">
        <div className="p-4 border-b border-border">
          <h2 className="text-lg font-bold text-slate-100">Online Officers</h2>
        </div>
        <OfficerList />
      </div>
    </div>
  );
}
