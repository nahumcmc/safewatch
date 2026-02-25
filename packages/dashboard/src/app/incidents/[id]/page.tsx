'use client';

import { useParams } from 'next/navigation';
import { IncidentDetail } from '@/components/incidents/IncidentDetail';
import { IncidentTimeline } from '@/components/incidents/IncidentTimeline';
import { IncidentMedia } from '@/components/incidents/IncidentMedia';

/**
 * Incident Detail — Single incident view with timeline, media, officer assignment.
 */
export default function IncidentDetailPage() {
  const params = useParams();
  const incidentId = params.id as string;

  return (
    <div className="p-6 space-y-6">
      <IncidentDetail incidentId={incidentId} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncidentTimeline incidentId={incidentId} />
        <IncidentMedia incidentId={incidentId} />
      </div>
    </div>
  );
}
