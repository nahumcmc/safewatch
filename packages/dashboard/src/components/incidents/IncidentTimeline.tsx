'use client';

interface IncidentTimelineProps {
  incidentId: string;
}

export function IncidentTimeline({ incidentId }: IncidentTimelineProps) {
  // TODO: Fetch incident timeline events

  const events = [
    { time: '--:--:--', label: 'Incident created', type: 'created' },
    { time: '--:--:--', label: 'Officer dispatched', type: 'dispatched' },
    { time: '--:--:--', label: 'Officer on scene', type: 'on_scene' },
    { time: '--:--:--', label: 'Incident resolved', type: 'resolved' },
  ];

  return (
    <div className="bg-surface rounded-xl border border-border p-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Timeline</h3>

      <div className="space-y-4">
        {events.map((event, idx) => (
          <div key={idx} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-primary" />
              {idx < events.length - 1 && (
                <div className="w-px h-full bg-border" />
              )}
            </div>
            <div className="pb-4">
              <p className="text-sm font-medium text-slate-200">{event.label}</p>
              <p className="text-xs text-slate-500">{event.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
