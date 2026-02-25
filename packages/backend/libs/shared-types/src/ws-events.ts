export const WS_EVENTS = {
  INCIDENT_CREATED: 'incident:created',
  INCIDENT_ACCEPTED: 'incident:accepted',
  INCIDENT_RESOLVED: 'incident:resolved',
  OFFICER_POSITION: 'officer:position',
  OFFICER_POSITION_UPDATE: 'officer:position:update',
  OFFICER_ONLINE: 'officer:online',
  OFFICER_OFFLINE: 'officer:offline',
  ESCORT_REQUESTED: 'escort:requested',
  ESCORT_ACCEPTED: 'escort:accepted',
  VOIP_OFFER: 'voip:offer',
  VOIP_ANSWER: 'voip:answer',
  VOIP_ICE: 'voip:ice',
  VOIP_HANGUP: 'voip:hangup',
} as const;

export type WsEventName = (typeof WS_EVENTS)[keyof typeof WS_EVENTS];
