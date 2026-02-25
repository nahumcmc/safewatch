export enum IncidentLevel {
  GREEN = 1,
  YELLOW = 2,
  RED = 3,
}

export enum IncidentStatus {
  ACTIVE = 'active',
  ASSIGNED = 'assigned',
  RESOLVED = 'resolved',
  CANCELLED = 'cancelled',
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface Incident {
  id: string;
  userId: string;
  level: IncidentLevel;
  status: IncidentStatus;
  location: GeoPoint;
  address?: string;
  mediaUrl?: string;
  notes?: string;
  weight: number;
  assignedOfficerId?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface CreateIncidentDto {
  level: IncidentLevel;
  location: GeoPoint;
  address?: string;
  notes?: string;
}

export interface IncidentQueryDto {
  page?: number;
  limit?: number;
  status?: IncidentStatus;
  from?: string;
  to?: string;
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  weight: number;
}

export interface HeatmapQueryDto {
  bbox: {
    minLng: number;
    minLat: number;
    maxLng: number;
    maxLat: number;
  };
  from?: string;
  to?: string;
}
