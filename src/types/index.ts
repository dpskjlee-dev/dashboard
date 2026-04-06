export interface KPIData {
  label: string;
  value: string | number;
  change: number;
  changeLabel: string;
  prefix?: string;
  suffix?: string;
}

export interface TimeSeriesPoint {
  date: string;
  [key: string]: string | number;
}

export interface ChannelData {
  channel: string;
  visitors: number;
  signups: number;
  conversionRate: number;
  cac: number;
}

export interface CohortRow {
  cohort: string;
  users: number;
  retention: number[];
}

export interface FeatureUsage {
  feature: string;
  users: number;
  sessions: number;
  avgPerUser: number;
}

export type DateRange = '7d' | '30d' | '90d' | '12m' | 'custom';

export interface PlanDistribution {
  name: string;
  value: number;
  color: string;
}

export interface FunnelStep {
  name: string;
  value: number;
  fill: string;
}
