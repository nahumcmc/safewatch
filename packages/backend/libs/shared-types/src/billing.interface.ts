export enum PlanId {
  FREE = 'free',
  STANDARD = 'standard',
  PRO = 'pro',
  ENTERPRISE = 'enterprise',
}

export interface IPlan {
  id: PlanId;
  name: string;
  priceMonthly: number | null;
  priceYearly: number | null;
  escortQuota: number | null;
  stripePriceIdMonthly?: string;
  stripePriceIdYearly?: string;
}

export const PLAN_ESCORT_QUOTA: Record<PlanId, number | null> = {
  [PlanId.FREE]: 3,
  [PlanId.STANDARD]: 15,
  [PlanId.PRO]: null,
  [PlanId.ENTERPRISE]: null,
};
