import { GeoPoint } from './incident.interface';

export interface IOfficer {
  id: string;
  badgeNumber: string;
  fullName: string;
  email: string;
  isOnline: boolean;
  currentLocation?: GeoPoint;
  lastSeen?: Date;
  createdAt: Date;
}

export interface OfficerGeoJSON {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
  properties: {
    officerId: string;
    badgeNumber: string;
    fullName: string;
    isOnline: boolean;
  };
}
