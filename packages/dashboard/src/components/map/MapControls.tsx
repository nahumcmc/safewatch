'use client';

import { Locate, ZoomIn, ZoomOut, Layers } from 'lucide-react';

export function MapControls() {
  return (
    <div className="absolute top-4 right-4 flex flex-col gap-2">
      <button className="bg-surface border border-border rounded-lg p-2.5 hover:bg-surface-light transition-colors">
        <Locate size={18} className="text-slate-300" />
      </button>
      <button className="bg-surface border border-border rounded-lg p-2.5 hover:bg-surface-light transition-colors">
        <ZoomIn size={18} className="text-slate-300" />
      </button>
      <button className="bg-surface border border-border rounded-lg p-2.5 hover:bg-surface-light transition-colors">
        <ZoomOut size={18} className="text-slate-300" />
      </button>
      <button className="bg-surface border border-border rounded-lg p-2.5 hover:bg-surface-light transition-colors">
        <Layers size={18} className="text-slate-300" />
      </button>
    </div>
  );
}
