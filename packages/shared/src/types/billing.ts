export enum PlanId {
  FREE = 'free',
  STANDARD = 'standard',
  PRO = 'pro',
  ENTERPRISE = 'enterprise',
}

export interface Plan {
  id: PlanId;
  name: string;
  priceMonthly: number | null; // cents, null = custom
  priceYearly: number | null;  // cents, null = custom
  escortQuota: number | null;  // null = unlimited
  stripePriceIdMonthly?: string;
  stripePriceIdYearly?: string;
}

export interface PlanFeatures {
  id: PlanId;
  name: string;
  monthlyPrice: string;
  yearlyPrice: string;
  escortRequestsPerMonth: string;
  panicButtonLevels: string;
  voipCallToOfficer: string;
  cameraCapture: boolean;
  irtOfficerMap: string;
  incidentHeatMap: string;
  emergencyContacts: number | string; // number or "Unlimited"
  incidentHistory: string;
  priorityDispatch: string;
  sla: string;
  support: string;
  apiAccess: boolean;
}

export interface Subscription {
  id: string;
  planId: PlanId;
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

export interface CreateCheckoutSessionDto {
  planId: PlanId;
  interval: 'monthly' | 'yearly';
}
