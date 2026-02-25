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

export interface IIncident {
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
  resolvedAt?: Date;
  createdAt: Date;
}
