import { GeoPoint, IncidentLevel } from './incident';

// ─── WebSocket Event Names ─────────────────────────────────────────
export const WS_EVENTS = {
  // Incident events
  INCIDENT_CREATED: 'incident:created',
  INCIDENT_ACCEPTED: 'incident:accepted',
  INCIDENT_RESOLVED: 'incident:resolved',

  // Officer position events
  OFFICER_POSITION: 'officer:position',
  OFFICER_POSITION_UPDATE: 'officer:position:update',
  OFFICER_ONLINE: 'officer:online',
  OFFICER_OFFLINE: 'officer:offline',

  // Escort events
  ESCORT_REQUESTED: 'escort:requested',
  ESCORT_ACCEPTED: 'escort:accepted',

  // VoIP signaling events
  VOIP_OFFER: 'voip:offer',
  VOIP_ANSWER: 'voip:answer',
  VOIP_ICE: 'voip:ice',
  VOIP_HANGUP: 'voip:hangup',
} as const;

// ─── Event Payloads ────────────────────────────────────────────────

export interface IncidentCreatedPayload {
  incidentId: string;
  level: IncidentLevel;
  location: GeoPoint;
  userId: string;
}

export interface IncidentAcceptedPayload {
  officerId: string;
  eta: number; // minutes
  officerLocation: GeoPoint;
}

export interface IncidentResolvedPayload {
  incidentId: string;
}

export interface OfficerPositionPayload {
  lat: number;
  lng: number;
  heading?: number;
}

export interface OfficerPositionUpdatePayload {
  officerId: string;
  lat: number;
  lng: number;
}

export interface OfficerOnlinePayload {
  officerId: string;
  location: GeoPoint;
}

export interface OfficerOfflinePayload {
  officerId: string;
}

export interface EscortRequestedPayload {
  escortId: string;
  userId: string;
  origin: GeoPoint;
}

export interface EscortAcceptedPayload {
  officerId: string;
  eta: number; // minutes
}

export interface VoIPOfferPayload {
  sdp: string;
  type: 'offer';
}

export interface VoIPAnswerPayload {
  sdp: string;
  type: 'answer';
}

export interface VoIPIcePayload {
  candidate: RTCIceCandidateInit;
}

// RTCIceCandidateInit for environments without WebRTC types
interface RTCIceCandidateInit {
  candidate?: string;
  sdpMid?: string | null;
  sdpMLineIndex?: number | null;
  usernameFragment?: string | null;
}
