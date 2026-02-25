'use client';

import { useState } from 'react';
import { IncidentTable } from '@/components/incidents/IncidentTable';
import { IncidentFilters } from '@/components/incidents/IncidentFilters';

/**
 * Incidents List — Table with filtering, sorting, and pagination.
 */
export default function IncidentsPage() {
  const [filters, setFilters] = useState({
    status: 'all',
    level: 'all',
    dateFrom: '',
    dateTo: '',
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100">Incidents</h1>
      </div>

      <IncidentFilters filters={filters} onFiltersChange={setFilters} />
      <IncidentTable filters={filters} />
    </div>
  );
}
