'use client';

import { Camera, Video, Mic } from 'lucide-react';

interface IncidentMediaProps {
  incidentId: string;
}

export function IncidentMedia({ incidentId }: IncidentMediaProps) {
  // TODO: Fetch media attachments for incident

  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Media Evidence</h3>

      <div className="grid grid-cols-2 gap-3">
        {/* Placeholder media thumbnails */}
        <div className="aspect-video bg-surface-light rounded-lg flex items-center justify-center border border-border">
          <Camera size={24} className="text-slate-500" />
        </div>
        <div className="aspect-video bg-surface-light rounded-lg flex items-center justify-center border border-border">
          <Video size={24} className="text-slate-500" />
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-4 text-center">
        No media attachments yet
      </p>
    </div>
  );
}
