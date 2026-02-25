'use client';

interface IncidentFiltersProps {
  filters: {
    status: string;
    level: string;
    dateFrom: string;
    dateTo: string;
  };
  onFiltersChange: (filters: IncidentFiltersProps['filters']) => void;
}

export function IncidentFilters({ filters, onFiltersChange }: IncidentFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4">
      <select
        value={filters.status}
        onChange={(e) => onFiltersChange({ ...filters, status: e.target.value })}
        className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="all">All Statuses</option>
        <option value="active">Active</option>
        <option value="assigned">Assigned</option>
        <option value="resolved">Resolved</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <select
        value={filters.level}
        onChange={(e) => onFiltersChange({ ...filters, level: e.target.value })}
        className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="all">All Levels</option>
        <option value="1">Green (Level 1)</option>
        <option value="2">Yellow (Level 2)</option>
        <option value="3">Red (Level 3)</option>
      </select>

      <input
        type="date"
        value={filters.dateFrom}
        onChange={(e) => onFiltersChange({ ...filters, dateFrom: e.target.value })}
        placeholder="From"
        className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary"
      />

      <input
        type="date"
        value={filters.dateTo}
        onChange={(e) => onFiltersChange({ ...filters, dateTo: e.target.value })}
        placeholder="To"
        className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
