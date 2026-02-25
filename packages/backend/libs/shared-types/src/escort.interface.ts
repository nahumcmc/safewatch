import { GeoPoint } from './incident.interface';

export enum EscortStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface IEscortRequest {
  id: string;
  userId: string;
  officerId?: string;
  status: EscortStatus;
  origin: GeoPoint;
  destination?: GeoPoint;
  createdAt: Date;
  completedAt?: Date;
}
