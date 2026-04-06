import { useState } from 'react';
import {
  LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import {
  DollarSign, Users, TrendingUp, TrendingDown, Activity,
  AlertTriangle, Zap, Target, Clock, ChevronRight,
  Rocket, Shield, Eye, ArrowRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import ChartCard from '../components/common/ChartCard';
import InsightCard from '../components/common/InsightCard';
import type { Insight } from '../components/common/InsightCard';
import {
  mrrTrend, userGrowthTrend, mrrForecast,
  userGrowthPaid, userGrowthFree, changeLog,
} from '../data/mockData';
import { exportToCSV } from '../utils/csvExport';
import { useTheme } from '../contexts/ThemeContext';

// ─── Types ────────────────────────────────────────────────

interface SubDetail {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
}

interface EnhancedKPI {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: React.ReactNode;
  anomaly?: boolean;
  context: string;
  contextType: 'positive' | 'warning' | 'negative';
  details: SubDetail[];
  goal?: { current: number; target: number; label: string; monthsElapsed: number; monthsTotal: number };
  navigateTo: string;
  group: 'leading' | 'lagging';
}

// ─── Data ─────────────────────────────────────────────────

const kpiCards: EnhancedKPI[] = [
  {
    id: 'activation',
    label: 'Activation Rate',
    value: '52%',
    change: 4.1,
    changeLabel: 'vs last month',
    icon: <Zap size={16} />,
    context: 'Onboarding v3 improved first-action rate',
    contextType: 'positive',
    details: [
      { label: 'First Workflow', value: '52%', change: '+4.1%', positive: true },
      { label: 'First Automation', value: '39.1%', change: '+2.8%', positive: true },
      { label: 'Time to Action', value: '23 min', change: '-12%', positive: true },
    ],
    goal: { current: 52, target: 65, label: '52% / 65%', monthsElapsed: 4, monthsTotal: 6 },
    navigateTo: '/activation',
    group: 'leading',
  },
  {
    id: 'engagement',
    label: 'DAU / MAU',
    value: '14.9%',
    change: 1.2,
    changeLabel: 'vs last month',
    icon: <Activity size={16} />,
    context: 'Stickiness improving, workflow usage up 18%',
    contextType: 'positive',
    details: [
      { label: 'DAU', value: '1,847', change: '+8.3%', positive: true },
      { label: 'MAU', value: '12,430', change: '+5.1%', positive: true },
      { label: 'Sessions/Day', value: '3.4', change: '+0.3', positive: true },
    ],
    goal: { current: 14.9, target: 20, label: '14.9% / 20%', monthsElapsed: 4, monthsTotal: 6 },
    navigateTo: '/engagement',
    group: 'leading',
  },
  {
    id: 'mrr',
    label: 'MRR',
    value: '$48,250',
    change: 12.5,
    changeLabel: 'vs last month',
    icon: <DollarSign size={16} />,
    context: 'Organic growth driving +12% (paid search +7%)',
    contextType: 'positive',
    details: [
      { label: 'New', value: '$6,500', change: '+18%', positive: true },
      { label: 'Expansion', value: '$3,400', change: '+12%', positive: true },
      { label: 'Churn', value: '-$1,700', change: '-6%', positive: true },
    ],
    goal: { current: 48250, target: 60000, label: '$48.2K / $60K', monthsElapsed: 4, monthsTotal: 6 },
    navigateTo: '/revenue',
    group: 'lagging',
  },
  {
    id: 'arr',
    label: 'ARR',
    value: '$579,000',
    change: 18.2,
    changeLabel: 'vs last year',
    icon: <DollarSign size={16} />,
    context: 'Pro plan upgrades accelerating ARR',
    contextType: 'positive',
    details: [
      { label: 'Target', value: '$650K' },
      { label: 'Attainment', value: '89.1%', change: '+4.2%', positive: true },
      { label: 'Runway', value: '3 months' },
    ],
    goal: { current: 579000, target: 650000, label: '$579K / $650K', monthsElapsed: 10, monthsTotal: 12 },
    navigateTo: '/revenue',
    group: 'lagging',
  },
  {
    id: 'churn',
    label: 'Churn Rate',
    value: '3.2%',
    change: -0.8,
    changeLabel: 'vs last month',
    icon: <AlertTriangle size={16} />,
    anomaly: true,
    context: 'Starter plan churn up — 62% never onboarded',
    contextType: 'warning',
    details: [
      { label: 'Paid', value: '2.1%', change: '-0.3%', positive: true },
      { label: 'Free', value: '4.8%', change: '+0.5%', positive: false },
      { label: 'Rev. Churn', value: '1.8%', change: '-0.2%', positive: true },
    ],
    goal: { current: 3.2, target: 2.0, label: '3.2% / 2.0%', monthsElapsed: 4, monthsTotal: 6 },
    navigateTo: '/retention',
    group: 'lagging',
  },
  {
    id: 'growth',
    label: 'Growth Rate',
    value: '15.7%',
    change: 2.3,
    changeLabel: 'vs last month',
    icon: <TrendingUp size={16} />,
    context: 'Exceeding monthly target, quarterly +12.4%',
    contextType: 'positive',
    details: [
      { label: 'vs Quarter', value: '+12.4%', change: '+3.3%', positive: true },
      { label: 'vs Year', value: '+8.9%', change: '+6.8%', positive: true },
      { label: 'Target', value: '20%' },
    ],
    goal: { current: 15.7, target: 20, label: '15.7% / 20%', monthsElapsed: 4, monthsTotal: 6 },
    navigateTo: '/acquisition',
    group: 'lagging',
  },
];

const actionInsights: (Insight & { actions: { label: string; href: string }[] })[] = [
  {
    type: 'positive',
    title: 'MRR growth accelerating',
    description: 'MRR increased 12.5% this month, up from 8.3% last month. Organic search is the primary driver.',
    actions: [
      { label: 'View Revenue', href: '/revenue' },
      { label: 'Channel Analysis', href: '/acquisition' },
    ],
  },
  {
    type: 'warning',
    title: 'Churn spike in Starter plan',
    description: 'Starter plan churn rose to 5.8%. 62% of churned users never completed onboarding.',
    actions: [
      { label: 'View Churn Users', href: '/retention' },
      { label: 'Analyze Onboarding', href: '/activation' },
    ],
  },
  {
    type: 'info',
    title: 'Activation improvement opportunity',
    description: 'Users who create their first workflow within 24h have 3x higher 90-day retention.',
    actions: [
      { label: 'View Inactive Users', href: '/engagement' },
    ],
  },
];

const mrrWithForecast = [
  ...mrrTrend,
  ...mrrForecast.filter((f) => f.date !== 'Apr').map((f) => ({ ...f, mrrForecast: f.mrr, mrr: undefined })),
];

const contextColors = {
  positive: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-600 dark:text-amber-400',
  negative: 'text-red-600 dark:text-red-400',
};

const changeLogColors = {
  product: 'bg-blue-500',
  marketing: 'bg-purple-500',
  pricing: 'bg-amber-500',
  system: 'bg-surface-400',
};

// ─── Health Score ─────────────────────────────────────────

function calcHealthScore() {
  const churnScore = Math.max(0, 100 - 3.2 * 15);
  const activationScore = 52 * 1.2;
  const engagementScore = 14.9 * 4;
  const score = Math.round((churnScore + activationScore + engagementScore) / 3);
  const status = score >= 70 ? 'healthy' : score >= 50 ? 'warning' : 'at-risk';
  return { score, status } as const;
}

// ─── Component ────────────────────────────────────────────

export default function Dashboard() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#334155' : '#e2e8f0';
  const tickFill = '#94a3b8';
  const tooltipStyle = {
    borderRadius: '8px',
    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
    backgroundColor: isDark ? '#1e293b' : '#fff',
    color: isDark ? '#e2e8f0' : '#0f172a',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  };
  const health = calcHealthScore();
  const [segment, setSegment] = useState<'all' | 'paid' | 'free'>('all');

  const userChartData = segment === 'paid'
    ? userGrowthPaid
    : segment === 'free'
    ? userGrowthFree
    : userGrowthTrend;

  const formatCurrency = (value: number) => `$${(value / 1000).toFixed(1)}k`;

  const leadingKPIs = kpiCards.filter((k) => k.group === 'leading');
  const laggingKPIs = kpiCards.filter((k) => k.group === 'lagging');

  function generateCausalInsights() {
    const activation = kpiCards.find((k) => k.id === 'activation')!;
    const engagement = kpiCards.find((k) => k.id === 'engagement')!;
    const churn = kpiCards.find((k) => k.id === 'churn')!;
    const mrr = kpiCards.find((k) => k.id === 'mrr')!;

    const insights: { lead: string; lag: string; leadColor: string; lagColor: string }[] = [];

    if (activation.change > 2) {
      insights.push({
        lead: `Activation ↑${activation.change}%`,
        lag: 'Churn ↓ expected',
        leadColor: 'text-emerald-600 dark:text-emerald-400',
        lagColor: 'text-emerald-600 dark:text-emerald-400',
      });
    } else if (activation.change < 0) {
      insights.push({
        lead: `Low activation (${activation.value})`,
        lag: 'Churn risk ↑',
        leadColor: 'text-red-500 dark:text-red-400',
        lagColor: 'text-red-500 dark:text-red-400',
      });
    }

    if (Math.abs(engagement.change) < 1) {
      insights.push({
        lead: 'Engagement flat',
        lag: 'MRR growth may slow',
        leadColor: 'text-amber-600 dark:text-amber-400',
        lagColor: 'text-amber-600 dark:text-amber-400',
      });
    } else if (engagement.change > 1) {
      insights.push({
        lead: `Engagement ↑${engagement.change}%`,
        lag: `MRR ↑${mrr.change}% follows`,
        leadColor: 'text-emerald-600 dark:text-emerald-400',
        lagColor: 'text-emerald-600 dark:text-emerald-400',
      });
    }

    if (churn.change > 0) {
      insights.push({
        lead: 'Onboarding gap detected',
        lag: `Churn spiked +${churn.change}%`,
        leadColor: 'text-amber-600 dark:text-amber-400',
        lagColor: 'text-red-500 dark:text-red-400',
      });
    }

    return insights.slice(0, 3);
  }

  function evaluateGoal(goal: { current: number; target: number; monthsElapsed: number; monthsTotal: number }) {
    const isReverse = goal.target < goal.current;

    let progressPct: number;
    if (isReverse) {
      progressPct = Math.max(0, Math.min(100, 100 - ((goal.current - goal.target) / goal.current) * 100));
    } else {
      progressPct = Math.min(100, (goal.current / goal.target) * 100);
    }

    const timePct = goal.monthsElapsed / goal.monthsTotal;
    const expectedPct = timePct * 100;
    const pace = progressPct / Math.max(expectedPct, 1);

    let status: 'on-track' | 'behind' | 'at-risk';
    let color: string;
    let barColor: string;
    let message: string;

    if (pace >= 0.8) {
      status = 'on-track';
      color = 'text-emerald-600 dark:text-emerald-400';
      barColor = 'bg-emerald-500';
      message = 'On track to reach goal';
    } else if (pace >= 0.6) {
      status = 'behind';
      color = 'text-amber-600 dark:text-amber-400';
      barColor = 'bg-amber-400';
      const needed = isReverse
        ? `need -${(goal.current - goal.target).toFixed(1)}% more`
        : goal.target >= 1000
        ? `need +$${((goal.target - goal.current) / 1000).toFixed(0)}K more`
        : `need +${(goal.target - goal.current).toFixed(1)} more`;
      message = `Behind schedule (${needed})`;
    } else {
      status = 'at-risk';
      color = 'text-red-600 dark:text-red-400';
      barColor = 'bg-red-500';
      const monthsLeft = goal.monthsTotal - goal.monthsElapsed;
      message = `At risk — ${monthsLeft}mo left to close gap`;
    }

    return { progressPct, status, color, barColor, message };
  }

  function renderKPICard(card: EnhancedKPI, i: number) {
    const isChurnLike = card.label.toLowerCase().includes('churn');
    const isPositiveGood = !isChurnLike;
    const isGood = isPositiveGood ? card.change > 0 : card.change < 0;
    const goal = card.goal ? evaluateGoal(card.goal) : null;

    return (
      <div
        key={card.id}
        className={`animate-fade-in animate-fade-in-delay-${(i % 6) + 1} cursor-pointer`}
        onClick={() => navigate(card.navigateTo)}
      >
        <div className={`group relative bg-white dark:bg-surface-900 rounded-xl border p-4 hover:shadow-lg transition-all duration-200 h-full flex flex-col ${
          goal?.status === 'at-risk'
            ? 'border-red-200 dark:border-red-800/50 hover:border-red-300 dark:hover:border-red-700'
            : 'border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-600'
        }`}>
          {card.anomaly && (
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center shadow-md animate-pulse">
              <AlertTriangle size={10} className="text-white" />
            </div>
          )}
          <div className="flex items-start justify-between mb-1.5">
            <span className="text-[10px] font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">{card.label}</span>
            <div className="flex items-center gap-1">
              <div className="text-surface-400 dark:text-surface-500 group-hover:text-primary-500 transition-colors">{card.icon}</div>
              <ChevronRight size={12} className="text-surface-300 dark:text-surface-600 group-hover:text-primary-400 transition-colors" />
            </div>
          </div>
          <div className="text-xl font-bold text-surface-900 dark:text-white tracking-tight leading-tight">{card.value}</div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
              isGood ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30' : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
            }`}>
              {card.change > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {card.change > 0 ? '+' : ''}{card.change}%
            </span>
            <span className="text-[10px] text-surface-400 dark:text-surface-500">{card.changeLabel}</span>
          </div>

          <p className={`text-[10px] mt-1.5 leading-snug ${contextColors[card.contextType]}`}>
            {card.context}
          </p>

          {/* Goal Progress with Urgency */}
          {card.goal && goal && (
            <div className="mt-2">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[10px] text-surface-400 dark:text-surface-500">{card.goal.label}</span>
                <span className="text-[10px] font-semibold text-surface-600 dark:text-surface-300">{goal.progressPct.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-surface-100 dark:bg-surface-800 rounded-full h-1.5 relative">
                <div className={`h-full rounded-full transition-all duration-700 ${goal.barColor} ${goal.status === 'at-risk' ? 'animate-pulse' : ''}`} style={{ width: `${goal.progressPct}%` }} />
                {/* Time marker */}
                <div
                  className="absolute top-0 h-full w-px bg-surface-400/50 dark:bg-surface-500/50"
                  style={{ left: `${(card.goal.monthsElapsed / card.goal.monthsTotal) * 100}%` }}
                  title={`${card.goal.monthsElapsed}/${card.goal.monthsTotal} months elapsed`}
                />
              </div>
              <p className={`text-[9px] mt-1 font-medium leading-snug ${goal.color}`}>
                {goal.message}
              </p>
            </div>
          )}

          <div className="border-t border-surface-100 dark:border-surface-800 pt-2 mt-2.5 space-y-1.5 flex-1">
            {card.details.map((d) => (
              <div key={d.label} className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-surface-500 dark:text-surface-400">{d.label}</span>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-surface-900 dark:text-white">{d.value}</span>
                  {d.change && (
                    <span className={`text-[10px] font-semibold ${d.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                      {d.change}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header title="Dashboard" subtitle="T FLOW growth overview" onExport={() => exportToCSV(mrrTrend.map((d) => ({ ...d })), 'dashboard_mrr')} />

      <div className="p-8 space-y-6">

        {/* ─── F8: Health Score + F3: North Star ─────────── */}
        <div className="flex items-stretch gap-4">
          {/* North Star */}
          <div className="flex-1 bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-700 dark:to-primary-900 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Rocket size={16} className="text-primary-200" />
                <span className="text-xs font-semibold text-primary-200 uppercase tracking-wider">North Star Metric</span>
              </div>
              <p className="text-3xl font-bold tracking-tight">2,847</p>
              <p className="text-sm text-primary-100 mt-0.5">Weekly Active Automations</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="inline-flex items-center gap-1 text-xs font-semibold bg-white/15 px-2 py-1 rounded-full">
                  <TrendingUp size={12} />+22.3% vs last week
                </span>
                <span className="text-xs text-primary-200">Target: 4,000</span>
              </div>
              <div className="mt-2 w-full bg-white/15 rounded-full h-1.5">
                <div className="h-full bg-white rounded-full" style={{ width: '71.2%' }} />
              </div>
            </div>
          </div>

          {/* Health Score */}
          <div className="w-48 bg-white dark:bg-surface-900 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 flex flex-col items-center justify-center text-center">
            <Shield size={20} className={health.status === 'healthy' ? 'text-emerald-500' : health.status === 'warning' ? 'text-amber-500' : 'text-red-500'} />
            <div className={`text-3xl font-bold mt-2 ${health.status === 'healthy' ? 'text-emerald-600 dark:text-emerald-400' : health.status === 'warning' ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>
              {health.score}
            </div>
            <p className="text-[10px] font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mt-1">Health Score</p>
            <span className={`mt-2 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              health.status === 'healthy' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                : health.status === 'warning' ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${health.status === 'healthy' ? 'bg-emerald-500' : health.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`} />
              {health.status === 'healthy' ? 'Healthy' : health.status === 'warning' ? 'Warning' : 'At Risk'}
            </span>
          </div>
        </div>

        {/* ─── F7: Leading Indicators ──────────────────── */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Eye size={14} className="text-blue-500" />
            <h2 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Leading Indicators</h2>
            <span className="text-[10px] text-surface-400 dark:text-surface-500">(Predictive)</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {leadingKPIs.map((card, i) => renderKPICard(card, i))}
          </div>
        </div>

        {/* ─── Leading → Lagging Connection Layer ───── */}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-surface-50 dark:bg-surface-800/50 border border-surface-200/60 dark:border-surface-700/60">
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="text-[10px] font-semibold text-surface-400 dark:text-surface-500 uppercase tracking-wider">Cause → Effect</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            {generateCausalInsights().map((insight, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 text-[11px] text-surface-600 dark:text-surface-300 font-medium">
                <span className={insight.leadColor}>{insight.lead}</span>
                <ArrowRight size={10} className="text-surface-400 dark:text-surface-500 shrink-0" />
                <span className={insight.lagColor}>{insight.lag}</span>
              </span>
            ))}
          </div>
        </div>

        {/* ─── F7: Lagging Indicators ──────────────────── */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target size={14} className="text-violet-500" />
            <h2 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Lagging Indicators</h2>
            <span className="text-[10px] text-surface-400 dark:text-surface-500">(Results)</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {laggingKPIs.map((card, i) => renderKPICard(card, i))}
          </div>
        </div>

        {/* ─── Charts: MRR (F10 forecast) + Users (F6 segment) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* MRR Trend + Forecast */}
          <ChartCard title="MRR Trend" subtitle="Monthly Recurring Revenue + 3-month forecast">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={mrrWithForecast}>
                <defs>
                  <linearGradient id="mrrGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <Tooltip formatter={(value: number) => [`$${value?.toLocaleString()}`, '']} contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="mrr" stroke="#3b82f6" strokeWidth={2.5} fill="url(#mrrGrad2)" name="MRR" />
                <Area type="monotone" dataKey="mrrForecast" stroke="#3b82f6" strokeWidth={2} strokeDasharray="6 4" fill="none" name="Forecast" connectNulls={false} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-surface-200 dark:border-surface-700">
                    <th className="text-left py-2 px-2 font-semibold text-surface-500 dark:text-surface-400" />
                    {mrrTrend.map((d) => (
                      <th key={d.date as string} className="text-center py-2 px-1 font-semibold text-surface-500 dark:text-surface-400">{d.date as string}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-1.5 px-2 font-bold text-surface-700 dark:text-surface-300"><div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" />MRR</div></td>
                    {mrrTrend.map((d) => <td key={d.date as string} className="text-center py-1.5 px-1 font-bold text-surface-900 dark:text-white">${((d.mrr as number) / 1000).toFixed(1)}k</td>)}
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 font-medium text-surface-500 dark:text-surface-400">MoM</td>
                    {mrrTrend.map((d, i) => {
                      if (i === 0) return <td key={d.date as string} className="text-center py-1.5 px-1 text-surface-400">—</td>;
                      const prev = mrrTrend[i - 1].mrr as number;
                      const curr = d.mrr as number;
                      const pct = ((curr - prev) / prev * 100).toFixed(1);
                      return <td key={d.date as string} className={`text-center py-1.5 px-1 font-semibold ${Number(pct) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>{Number(pct) >= 0 ? '+' : ''}{pct}%</td>;
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </ChartCard>

          {/* User Growth + Segment */}
          <ChartCard
            title="User Growth"
            subtitle="DAU / WAU / MAU trends"
            action={
              <div className="flex items-center gap-1.5">
                {/* F6: Segment Buttons */}
                <div className="flex items-center bg-surface-100 dark:bg-surface-800 rounded-lg p-0.5 mr-2">
                  {([['all', 'All'], ['paid', 'Paid'], ['free', 'Free']] as const).map(([val, lbl]) => (
                    <button
                      key={val}
                      onClick={() => setSegment(val)}
                      className={`px-2.5 py-1 text-[10px] font-semibold rounded-md transition-all cursor-pointer ${
                        segment === val
                          ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-white shadow-sm'
                          : 'text-surface-500 dark:text-surface-400'
                      }`}
                    >{lbl}</button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider">Total</p>
                    <p className="text-sm font-bold text-surface-900 dark:text-white leading-tight">24,582</p>
                  </div>
                  <div className="w-px h-8 bg-surface-200 dark:bg-surface-700" />
                  <div className="text-right">
                    <p className="text-[10px] font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider">Paid</p>
                    <p className="text-sm font-bold text-amber-600 dark:text-amber-400 leading-tight">4,010</p>
                  </div>
                  <div className="w-px h-8 bg-surface-200 dark:bg-surface-700" />
                  <div className="text-right">
                    <p className="text-[10px] font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider">Free</p>
                    <p className="text-sm font-bold text-surface-500 dark:text-surface-400 leading-tight">20,572</p>
                  </div>
                  <div className="w-px h-8 bg-surface-200 dark:bg-surface-700" />
                  <div className="text-right">
                    <p className="text-[10px] font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider">Today</p>
                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 leading-tight">+47</p>
                  </div>
                </div>
              </div>
            }
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Line type="monotone" dataKey="mau" stroke="#8b5cf6" strokeWidth={2} dot={false} name="MAU" />
                <Line type="monotone" dataKey="wau" stroke="#3b82f6" strokeWidth={2} dot={false} name="WAU" />
                <Line type="monotone" dataKey="dau" stroke="#10b981" strokeWidth={2} dot={false} name="DAU" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ─── MRR Movement + Insights (F2 actions) + Changelog (F9) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ChartCard title="MRR Movement" subtitle="New, Expansion, Churn breakdown" className="lg:col-span-2">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={mrrTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <Tooltip formatter={(value: number) => [`$${Math.abs(value).toLocaleString()}`]} contentStyle={tooltipStyle} />
                <Legend />
                <Area type="monotone" dataKey="newMrr" stackId="pos" stroke="#10b981" fill="#10b981" fillOpacity={0.6} name="New" />
                <Area type="monotone" dataKey="expansion" stackId="pos" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Expansion" />
                <Area type="monotone" dataKey="churn" stackId="neg" stroke="#ef4444" fill="#ef4444" fillOpacity={0.4} name="Churn" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-surface-200 dark:border-surface-700">
                    <th className="text-left py-2 px-2 font-semibold text-surface-500 dark:text-surface-400" />
                    {mrrTrend.map((d) => <th key={d.date as string} className="text-center py-2 px-1 font-semibold text-surface-500 dark:text-surface-400">{d.date as string}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { key: 'newMrr', label: 'New', color: 'bg-emerald-500', textColor: 'text-emerald-700 dark:text-emerald-400' },
                    { key: 'expansion', label: 'Expansion', color: 'bg-blue-500', textColor: 'text-blue-700 dark:text-blue-400' },
                    { key: 'churn', label: 'Churn', color: 'bg-red-500', textColor: 'text-red-600 dark:text-red-400' },
                  ].map((row) => (
                    <tr key={row.key} className="border-b border-surface-100 dark:border-surface-800">
                      <td className="py-1.5 px-2 font-semibold text-surface-700 dark:text-surface-300"><div className="flex items-center gap-1.5"><span className={`w-2 h-2 rounded-full ${row.color}`} />{row.label}</div></td>
                      {mrrTrend.map((d) => {
                        const val = d[row.key] as number;
                        return <td key={d.date as string} className={`text-center py-1.5 px-1 font-medium ${row.textColor}`}>{val < 0 ? '-' : ''}${(Math.abs(val) / 1000).toFixed(1)}k</td>;
                      })}
                    </tr>
                  ))}
                  <tr>
                    <td className="py-2 px-2 font-bold text-surface-900 dark:text-white">Net</td>
                    {mrrTrend.map((d) => {
                      const net = (d.newMrr as number) + (d.expansion as number) + (d.churn as number);
                      return <td key={d.date as string} className="text-center py-2 px-1 font-bold text-surface-900 dark:text-white">${(net / 1000).toFixed(1)}k</td>;
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </ChartCard>

          {/* Right Panel: Insights + Definitions + Changelog */}
          <div className="space-y-4 flex flex-col">
            {/* F2: Actionable Insights */}
            <h3 className="text-sm font-semibold text-surface-900 dark:text-white flex items-center gap-2">
              <Activity size={16} className="text-primary-500" />
              Auto Insights
            </h3>
            {actionInsights.map((insight, i) => (
              <div key={i}>
                <InsightCard insight={insight} />
                <div className="flex items-center gap-2 mt-2 ml-7">
                  {insight.actions.map((action) => (
                    <button
                      key={action.label}
                      onClick={() => navigate(action.href)}
                      className="text-[11px] font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/40 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Definitions */}
            <div className="rounded-lg border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50 p-4 space-y-2.5">
              <h4 className="text-[11px] font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Definitions</h4>
              {[
                { color: 'bg-emerald-500', term: 'New', desc: '신규 유료 가입자의 첫 매출' },
                { color: 'bg-blue-500', term: 'Expansion', desc: '기존 유저 플랜 업그레이드 추가 매출' },
                { color: 'bg-red-500', term: 'Churn', desc: '구독 해지/다운그레이드로 잃은 매출' },
              ].map((d) => (
                <div key={d.term} className="flex items-start gap-2">
                  <span className={`w-2 h-2 rounded-full ${d.color} mt-1 shrink-0`} />
                  <p className="text-[11px] text-surface-600 dark:text-surface-300 leading-relaxed">
                    <span className="font-semibold text-surface-800 dark:text-white">{d.term}</span> — {d.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* F9: Change Log */}
            <div className="rounded-lg border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 p-4 flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={14} className="text-surface-400" />
                <h4 className="text-[11px] font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Change Log</h4>
              </div>
              <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                {changeLog.map((entry, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="flex flex-col items-center">
                      <span className={`w-2 h-2 rounded-full ${changeLogColors[entry.type]} shrink-0 mt-1`} />
                      {i < changeLog.length - 1 && <div className="w-px h-full bg-surface-200 dark:bg-surface-700 mt-0.5" />}
                    </div>
                    <div className="pb-1">
                      <p className="text-[11px] font-medium text-surface-800 dark:text-surface-200 leading-snug">{entry.event}</p>
                      <p className="text-[10px] text-surface-400 dark:text-surface-500">{entry.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
