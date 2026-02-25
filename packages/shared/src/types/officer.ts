import { GeoPoint } from './incident';

export interface Officer {
  id: string;
  badgeNumber: string;
  fullName: string;
  email: string;
  isOnline: boolean;
  currentLocation?: GeoPoint;
  lastSeen?: string;
  createdAt: string;
}

export interface OfficerGeoJSON {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number]; // [lng, lat]
  };
  properties: {
    officerId: string;
    badgeNumber: string;
    fullName: string;
    isOnline: boolean;
    lastSeen?: string;
  };
}

export interface OfficerGeoJSONCollection {
  type: 'FeatureCollection';
  features: OfficerGeoJSON[];
}

export interface UpdateOfficerLocationDto {
  lat: number;
  lng: number;
  heading?: number;
}

export interface UpdateOfficerStatusDto {
  isOnline: boolean;
}

export interface NearbyOfficersQueryDto {
  lat: number;
  lng: number;
  radiusKm?: number; // default: 5
}
