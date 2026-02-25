'use client';

import { OfficerGrid } from '@/components/officers/OfficerGrid';

/**
 * Officers Management — Grid view of all officers with status.
 */
export default function OfficersPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">Officers</h1>
      </div>
      <OfficerGrid />
    </div>
  );
}
