import { GeoPoint } from './incident';

export enum EscortStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface EscortRequest {
  id: string;
  userId: string;
  officerId?: string;
  status: EscortStatus;
  origin: GeoPoint;
  destination?: GeoPoint;
  createdAt: string;
  completedAt?: string;
}

export interface CreateEscortDto {
  origin: GeoPoint;
  destination?: GeoPoint;
}

export interface EscortQuota {
  used: number;
  limit: number | null; // null = unlimited
  plan: string;
}

export interface EscortQuotaExceededError {
  code: 'ESCORT_QUOTA_EXCEEDED';
  used: number;
  limit: number;
  upgradeUrl: string;
}
