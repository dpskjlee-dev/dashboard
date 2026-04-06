import type {
  KPIData,
  TimeSeriesPoint,
  ChannelData,
  CohortRow,
  FeatureUsage,
  PlanDistribution,
  FunnelStep,
} from '../types';

// ─── Dashboard KPIs ───────────────────────────────────────
export const dashboardKPIs: KPIData[] = [
  { label: 'MRR', value: '$48,250', change: 12.5, changeLabel: 'vs last month', prefix: '' },
  { label: 'ARR', value: '$579,000', change: 18.2, changeLabel: 'vs last year', prefix: '' },
  { label: 'DAU', value: '1,847', change: 8.3, changeLabel: 'vs last week', prefix: '' },
  { label: 'MAU', value: '12,430', change: 5.1, changeLabel: 'vs last month', prefix: '' },
  { label: 'Churn Rate', value: '3.2%', change: -0.8, changeLabel: 'vs last month', prefix: '' },
  { label: 'Growth Rate', value: '15.7%', change: 2.3, changeLabel: 'vs last month', prefix: '' },
];

// ─── MRR Trend ────────────────────────────────────────────
export const mrrTrend: TimeSeriesPoint[] = [
  { date: 'Jul', mrr: 28500, newMrr: 4200, expansion: 1800, churn: -1200 },
  { date: 'Aug', mrr: 31200, newMrr: 4800, expansion: 2100, churn: -1400 },
  { date: 'Sep', mrr: 33800, newMrr: 5100, expansion: 2300, churn: -1100 },
  { date: 'Oct', mrr: 36400, newMrr: 5500, expansion: 2600, churn: -1500 },
  { date: 'Nov', mrr: 39100, newMrr: 5800, expansion: 2800, churn: -1300 },
  { date: 'Dec', mrr: 41500, newMrr: 6200, expansion: 3000, churn: -1600 },
  { date: 'Jan', mrr: 42900, newMrr: 5400, expansion: 2700, churn: -1800 },
  { date: 'Feb', mrr: 44200, newMrr: 5600, expansion: 2900, churn: -1400 },
  { date: 'Mar', mrr: 46100, newMrr: 6100, expansion: 3200, churn: -1500 },
  { date: 'Apr', mrr: 48250, newMrr: 6500, expansion: 3400, churn: -1700 },
];

// ─── User Growth Trend ────────────────────────────────────
export const userGrowthTrend: TimeSeriesPoint[] = [
  { date: 'Jul', dau: 980, wau: 3200, mau: 8100 },
  { date: 'Aug', dau: 1050, wau: 3500, mau: 8700 },
  { date: 'Sep', dau: 1180, wau: 3900, mau: 9400 },
  { date: 'Oct', dau: 1290, wau: 4200, mau: 10100 },
  { date: 'Nov', dau: 1420, wau: 4600, mau: 10800 },
  { date: 'Dec', dau: 1510, wau: 4900, mau: 11300 },
  { date: 'Jan', dau: 1580, wau: 5100, mau: 11600 },
  { date: 'Feb', dau: 1650, wau: 5400, mau: 11900 },
  { date: 'Mar', dau: 1760, wau: 5700, mau: 12200 },
  { date: 'Apr', dau: 1847, wau: 6000, mau: 12430 },
];

// ─── Acquisition ──────────────────────────────────────────
export const channelData: ChannelData[] = [
  { channel: 'Organic Search', visitors: 45200, signups: 2712, conversionRate: 6.0, cac: 0 },
  { channel: 'Direct', visitors: 28100, signups: 1686, conversionRate: 6.0, cac: 0 },
  { channel: 'Social Media', visitors: 18700, signups: 748, conversionRate: 4.0, cac: 12 },
  { channel: 'Paid Search', visitors: 15300, signups: 1071, conversionRate: 7.0, cac: 45 },
  { channel: 'Referral', visitors: 12400, signups: 992, conversionRate: 8.0, cac: 15 },
  { channel: 'Email', visitors: 8900, signups: 623, conversionRate: 7.0, cac: 8 },
  { channel: 'Content / Blog', visitors: 7200, signups: 432, conversionRate: 6.0, cac: 5 },
];

export const signupTrend: TimeSeriesPoint[] = [
  { date: 'Jul', signups: 620, visitors: 18200 },
  { date: 'Aug', signups: 710, visitors: 19800 },
  { date: 'Sep', signups: 780, visitors: 21500 },
  { date: 'Oct', signups: 850, visitors: 23100 },
  { date: 'Nov', signups: 920, visitors: 25400 },
  { date: 'Dec', signups: 870, visitors: 24800 },
  { date: 'Jan', signups: 950, visitors: 26200 },
  { date: 'Feb', signups: 1020, visitors: 28100 },
  { date: 'Mar', signups: 1100, visitors: 30500 },
  { date: 'Apr', signups: 1180, visitors: 32400 },
];

export const acquisitionKPIs: KPIData[] = [
  { label: 'Total Visitors', value: '135,800', change: 14.2, changeLabel: 'vs last month' },
  { label: 'New Signups', value: '8,264', change: 11.8, changeLabel: 'vs last month' },
  { label: 'Signup Conv. Rate', value: '6.1%', change: 0.4, changeLabel: 'vs last month' },
  { label: 'Avg CAC', value: '$18.50', change: -2.1, changeLabel: 'vs last month' },
];

// ─── Activation ───────────────────────────────────────────
export const activationFunnel: FunnelStep[] = [
  { name: 'Signed Up', value: 1180, fill: '#3b82f6' },
  { name: 'Email Verified', value: 1062, fill: '#60a5fa' },
  { name: 'Profile Completed', value: 826, fill: '#93c5fd' },
  { name: 'First Workflow Created', value: 614, fill: '#10b981' },
  { name: 'First Automation Run', value: 461, fill: '#059669' },
];

export const activationKPIs: KPIData[] = [
  { label: 'Onboarding Rate', value: '70.0%', change: 3.2, changeLabel: 'vs last month' },
  { label: 'Time to First Action', value: '23 min', change: -12.0, changeLabel: 'vs last month' },
  { label: 'First Workflow Rate', value: '52.0%', change: 4.1, changeLabel: 'vs last month' },
  { label: 'First Automation Rate', value: '39.1%', change: 2.8, changeLabel: 'vs last month' },
];

export const timeToFirstAction: TimeSeriesPoint[] = [
  { date: 'Jul', minutes: 42 },
  { date: 'Aug', minutes: 38 },
  { date: 'Sep', minutes: 35 },
  { date: 'Oct', minutes: 32 },
  { date: 'Nov', minutes: 29 },
  { date: 'Dec', minutes: 28 },
  { date: 'Jan', minutes: 27 },
  { date: 'Feb', minutes: 26 },
  { date: 'Mar', minutes: 24 },
  { date: 'Apr', minutes: 23 },
];

export const onboardingSteps: { step: string; completion: number; dropoff: number }[] = [
  { step: 'Account Created', completion: 100, dropoff: 0 },
  { step: 'Email Verified', completion: 90, dropoff: 10 },
  { step: 'Profile Setup', completion: 70, dropoff: 20 },
  { step: 'Workspace Created', completion: 62, dropoff: 8 },
  { step: 'First Workflow', completion: 52, dropoff: 10 },
  { step: 'First Automation', completion: 39, dropoff: 13 },
];

// ─── Engagement ───────────────────────────────────────────
export const engagementKPIs: KPIData[] = [
  { label: 'DAU/MAU Ratio', value: '14.9%', change: 1.2, changeLabel: 'vs last month' },
  { label: 'Avg Sessions/Day', value: '3.4', change: 0.3, changeLabel: 'vs last month' },
  { label: 'Avg Session Duration', value: '8.2 min', change: 5.1, changeLabel: 'vs last month' },
  { label: 'Weekly Active Rate', value: '48.3%', change: 2.1, changeLabel: 'vs last month' },
];

export const stickinessTrend: TimeSeriesPoint[] = [
  { date: 'Jul', ratio: 12.1 },
  { date: 'Aug', ratio: 12.1 },
  { date: 'Sep', ratio: 12.6 },
  { date: 'Oct', ratio: 12.8 },
  { date: 'Nov', ratio: 13.1 },
  { date: 'Dec', ratio: 13.4 },
  { date: 'Jan', ratio: 13.6 },
  { date: 'Feb', ratio: 13.9 },
  { date: 'Mar', ratio: 14.4 },
  { date: 'Apr', ratio: 14.9 },
];

export const featureUsageData: FeatureUsage[] = [
  { feature: 'Workflow Builder', users: 8420, sessions: 34200, avgPerUser: 4.1 },
  { feature: 'Automation Engine', users: 6180, sessions: 28900, avgPerUser: 4.7 },
  { feature: 'Dashboard & Reports', users: 5940, sessions: 18700, avgPerUser: 3.1 },
  { feature: 'Team Collaboration', users: 4210, sessions: 12800, avgPerUser: 3.0 },
  { feature: 'API Integration', users: 3150, sessions: 15600, avgPerUser: 5.0 },
  { feature: 'Template Library', users: 2890, sessions: 7200, avgPerUser: 2.5 },
  { feature: 'Analytics', users: 2640, sessions: 9100, avgPerUser: 3.4 },
  { feature: 'Notifications', users: 2100, sessions: 5400, avgPerUser: 2.6 },
];

export const sessionFrequencyDist: { bucket: string; users: number }[] = [
  { bucket: '1x/week', users: 2400 },
  { bucket: '2-3x/week', users: 3800 },
  { bucket: '4-5x/week', users: 2900 },
  { bucket: 'Daily', users: 1847 },
  { bucket: 'Multiple/day', users: 1200 },
];

export const engagementHeatmap: { day: string; hour: string; value: number }[] = (() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['6am', '8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm', '10pm'];
  const data: { day: string; hour: string; value: number }[] = [];
  days.forEach((day) => {
    hours.forEach((hour) => {
      const isWeekend = day === 'Sat' || day === 'Sun';
      const isPeak = ['10am', '12pm', '2pm', '4pm'].includes(hour);
      const base = isWeekend ? 20 : isPeak ? 80 : 40;
      data.push({ day, hour, value: base + Math.floor(Math.random() * 30) });
    });
  });
  return data;
})();

// ─── Revenue ──────────────────────────────────────────────
export const revenueKPIs: KPIData[] = [
  { label: 'MRR', value: '$48,250', change: 12.5, changeLabel: 'vs last month' },
  { label: 'ARPU', value: '$38.80', change: 3.2, changeLabel: 'vs last month' },
  { label: 'Free→Paid Conv.', value: '8.4%', change: 1.1, changeLabel: 'vs last month' },
  { label: 'Net Revenue Retention', value: '112%', change: 2.0, changeLabel: 'vs last month' },
];

export const mrrBreakdown: TimeSeriesPoint[] = [
  { date: 'Jul', newMrr: 4200, expansion: 1800, contraction: -600, churn: -1200 },
  { date: 'Aug', newMrr: 4800, expansion: 2100, contraction: -500, churn: -1400 },
  { date: 'Sep', newMrr: 5100, expansion: 2300, contraction: -700, churn: -1100 },
  { date: 'Oct', newMrr: 5500, expansion: 2600, contraction: -400, churn: -1500 },
  { date: 'Nov', newMrr: 5800, expansion: 2800, contraction: -600, churn: -1300 },
  { date: 'Dec', newMrr: 6200, expansion: 3000, contraction: -500, churn: -1600 },
  { date: 'Jan', newMrr: 5400, expansion: 2700, contraction: -700, churn: -1800 },
  { date: 'Feb', newMrr: 5600, expansion: 2900, contraction: -400, churn: -1400 },
  { date: 'Mar', newMrr: 6100, expansion: 3200, contraction: -600, churn: -1500 },
  { date: 'Apr', newMrr: 6500, expansion: 3400, contraction: -500, churn: -1700 },
];

export const planDistribution: PlanDistribution[] = [
  { name: 'Free', value: 8420, color: '#94a3b8' },
  { name: 'Starter ($19/mo)', value: 2480, color: '#3b82f6' },
  { name: 'Pro ($49/mo)', value: 1120, color: '#8b5cf6' },
  { name: 'Business ($99/mo)', value: 340, color: '#10b981' },
  { name: 'Enterprise', value: 70, color: '#f59e0b' },
];

export const arpuTrend: TimeSeriesPoint[] = [
  { date: 'Jul', arpu: 31.20 },
  { date: 'Aug', arpu: 32.80 },
  { date: 'Sep', arpu: 33.50 },
  { date: 'Oct', arpu: 34.90 },
  { date: 'Nov', arpu: 35.60 },
  { date: 'Dec', arpu: 36.20 },
  { date: 'Jan', arpu: 36.80 },
  { date: 'Feb', arpu: 37.40 },
  { date: 'Mar', arpu: 38.10 },
  { date: 'Apr', arpu: 38.80 },
];

// ─── Retention ────────────────────────────────────────────
export const retentionKPIs: KPIData[] = [
  { label: 'Monthly Churn Rate', value: '3.2%', change: -0.8, changeLabel: 'vs last month' },
  { label: 'Revenue Churn', value: '2.1%', change: -0.5, changeLabel: 'vs last month' },
  { label: '30-Day Retention', value: '72%', change: 3.0, changeLabel: 'vs last month' },
  { label: '90-Day Retention', value: '51%', change: 2.4, changeLabel: 'vs last month' },
];

export const cohortData: CohortRow[] = [
  { cohort: 'Oct 2025', users: 850, retention: [100, 78, 64, 55, 49, 45, 42] },
  { cohort: 'Nov 2025', users: 920, retention: [100, 80, 66, 57, 51, 47] },
  { cohort: 'Dec 2025', users: 870, retention: [100, 76, 62, 54, 48] },
  { cohort: 'Jan 2026', users: 950, retention: [100, 82, 68, 59] },
  { cohort: 'Feb 2026', users: 1020, retention: [100, 84, 70] },
  { cohort: 'Mar 2026', users: 1100, retention: [100, 85] },
  { cohort: 'Apr 2026', users: 1180, retention: [100] },
];

export const churnTrend: TimeSeriesPoint[] = [
  { date: 'Jul', churnRate: 5.2 },
  { date: 'Aug', churnRate: 4.8 },
  { date: 'Sep', churnRate: 4.5 },
  { date: 'Oct', churnRate: 4.2 },
  { date: 'Nov', churnRate: 4.0 },
  { date: 'Dec', churnRate: 3.8 },
  { date: 'Jan', churnRate: 3.6 },
  { date: 'Feb', churnRate: 3.5 },
  { date: 'Mar', churnRate: 3.4 },
  { date: 'Apr', churnRate: 3.2 },
];

export const retentionCurve: TimeSeriesPoint[] = [
  { date: 'Week 0', rate: 100 },
  { date: 'Week 1', rate: 82 },
  { date: 'Week 2', rate: 71 },
  { date: 'Week 3', rate: 65 },
  { date: 'Week 4', rate: 60 },
  { date: 'Week 5', rate: 56 },
  { date: 'Week 6', rate: 53 },
  { date: 'Week 7', rate: 51 },
  { date: 'Week 8', rate: 49 },
  { date: 'Week 9', rate: 47 },
  { date: 'Week 10', rate: 46 },
  { date: 'Week 11', rate: 45 },
  { date: 'Week 12', rate: 44 },
];

// ─── Product Usage ────────────────────────────────────────
export const productUsageKPIs: KPIData[] = [
  { label: 'Workflows Created', value: '4,280', change: 18.5, changeLabel: 'this month' },
  { label: 'Automations Run', value: '28,940', change: 22.3, changeLabel: 'this month' },
  { label: 'API Calls', value: '1.2M', change: 15.1, changeLabel: 'this month' },
  { label: 'Templates Used', value: '1,840', change: 9.4, changeLabel: 'this month' },
];

export const workflowTrend: TimeSeriesPoint[] = [
  { date: 'Jul', created: 1800, executed: 12400 },
  { date: 'Aug', created: 2100, executed: 14200 },
  { date: 'Sep', created: 2400, executed: 16800 },
  { date: 'Oct', created: 2700, executed: 18900 },
  { date: 'Nov', created: 3000, executed: 21200 },
  { date: 'Dec', created: 3200, executed: 22800 },
  { date: 'Jan', created: 3400, executed: 24100 },
  { date: 'Feb', created: 3600, executed: 25600 },
  { date: 'Mar', created: 3900, executed: 27300 },
  { date: 'Apr', created: 4280, executed: 28940 },
];

export const apiCallsTrend: TimeSeriesPoint[] = [
  { date: 'Jul', calls: 520000 },
  { date: 'Aug', calls: 610000 },
  { date: 'Sep', calls: 690000 },
  { date: 'Oct', calls: 780000 },
  { date: 'Nov', calls: 850000 },
  { date: 'Dec', calls: 910000 },
  { date: 'Jan', calls: 960000 },
  { date: 'Feb', calls: 1020000 },
  { date: 'Mar', calls: 1100000 },
  { date: 'Apr', calls: 1200000 },
];

export const featureAdoption: { feature: string; adoption: number; trend: number }[] = [
  { feature: 'Workflow Builder', adoption: 67.8, trend: 4.2 },
  { feature: 'Automation Engine', adoption: 49.7, trend: 6.1 },
  { feature: 'Dashboard & Reports', adoption: 47.8, trend: 2.8 },
  { feature: 'Team Collaboration', adoption: 33.9, trend: 5.5 },
  { feature: 'API Integration', adoption: 25.3, trend: 3.9 },
  { feature: 'Template Library', adoption: 23.3, trend: 1.2 },
  { feature: 'Analytics', adoption: 21.2, trend: 4.1 },
  { feature: 'Notifications', adoption: 16.9, trend: -0.5 },
];

// ─── Dashboard V2: Forecast ──────────────────────────────
export const mrrForecast: TimeSeriesPoint[] = [
  { date: 'Apr', mrr: 48250 },
  { date: 'May', mrr: 50800 },
  { date: 'Jun', mrr: 53500 },
  { date: 'Jul', mrr: 56400 },
];

// ─── Dashboard V2: Segment Comparison ────────────────────
export const userGrowthPaid: TimeSeriesPoint[] = [
  { date: 'Jul', dau: 310, wau: 1100, mau: 2800 },
  { date: 'Aug', dau: 340, wau: 1200, mau: 3000 },
  { date: 'Sep', dau: 380, wau: 1350, mau: 3250 },
  { date: 'Oct', dau: 410, wau: 1480, mau: 3500 },
  { date: 'Nov', dau: 450, wau: 1600, mau: 3650 },
  { date: 'Dec', dau: 480, wau: 1700, mau: 3750 },
  { date: 'Jan', dau: 510, wau: 1780, mau: 3850 },
  { date: 'Feb', dau: 540, wau: 1860, mau: 3920 },
  { date: 'Mar', dau: 580, wau: 1950, mau: 3970 },
  { date: 'Apr', dau: 612, wau: 2040, mau: 4010 },
];

export const userGrowthFree: TimeSeriesPoint[] = [
  { date: 'Jul', dau: 670, wau: 2100, mau: 5300 },
  { date: 'Aug', dau: 710, wau: 2300, mau: 5700 },
  { date: 'Sep', dau: 800, wau: 2550, mau: 6150 },
  { date: 'Oct', dau: 880, wau: 2720, mau: 6600 },
  { date: 'Nov', dau: 970, wau: 3000, mau: 7150 },
  { date: 'Dec', dau: 1030, wau: 3200, mau: 7550 },
  { date: 'Jan', dau: 1070, wau: 3320, mau: 7750 },
  { date: 'Feb', dau: 1110, wau: 3540, mau: 7980 },
  { date: 'Mar', dau: 1180, wau: 3750, mau: 8230 },
  { date: 'Apr', dau: 1235, wau: 3960, mau: 8420 },
];

// ─── Dashboard V2: Change Log ────────────────────────────
export const changeLog: { date: string; event: string; type: 'product' | 'marketing' | 'pricing' | 'system' }[] = [
  { date: '2 hours ago', event: 'Dashboard v2 deployed', type: 'product' },
  { date: '1 day ago', event: 'Email campaign sent (re-engagement)', type: 'marketing' },
  { date: '3 days ago', event: 'Pricing page A/B test started', type: 'pricing' },
  { date: '5 days ago', event: 'Onboarding flow v3 released', type: 'product' },
  { date: '1 week ago', event: 'Starter plan price: $15→$19', type: 'pricing' },
  { date: '2 weeks ago', event: 'API rate limit increased 2x', type: 'system' },
  { date: '3 weeks ago', event: 'Referral program launched', type: 'marketing' },
  { date: '1 month ago', event: 'Automation engine v2 shipped', type: 'product' },
];
