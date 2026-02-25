import { IncidentLevel } from '../types/incident';

export interface PanicLevelConfig {
  level: IncidentLevel;
  label: string;
  color: string;
  alertCode: string;
  dispatchAction: string;
  sla: string;
  levelMultiplier: number;
}

export const PANIC_LEVELS: Record<IncidentLevel, PanicLevelConfig> = {
  [IncidentLevel.GREEN]: {
    level: IncidentLevel.GREEN,
    label: 'Level 1 - Green',
    color: '#22C55E',
    alertCode: 'LEVEL_1',
    dispatchAction: 'Nearest officer notified',
    sla: '< 5 min ETA',
    levelMultiplier: 1.0,
  },
  [IncidentLevel.YELLOW]: {
    level: IncidentLevel.YELLOW,
    label: 'Level 2 - Yellow',
    color: '#EAB308',
    alertCode: 'LEVEL_2',
    dispatchAction: 'Nearest + backup officer dispatched',
    sla: '< 3 min ETA',
    levelMultiplier: 2.5,
  },
  [IncidentLevel.RED]: {
    level: IncidentLevel.RED,
    label: 'Level 3 - Red',
    color: '#EF4444',
    alertCode: 'LEVEL_3',
    dispatchAction: 'ALL nearby officers + emergency escalation',
    sla: 'Immediate',
    levelMultiplier: 5.0,
  },
};

// Heatmap weight constants
export const HEATMAP_RECENCY_LAMBDA = 0.05; // half-life ~14 days
export const CAMERA_CAPTURE_BONUS = 0.5;
export const OFFICER_DISPATCH_BONUS = 1.0;
