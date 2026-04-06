import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Header from '../components/layout/Header';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import InsightCard from '../components/common/InsightCard';
import type { Insight } from '../components/common/InsightCard';
import { retentionKPIs, cohortData, churnTrend, retentionCurve } from '../data/mockData';
import { exportToCSV } from '../utils/csvExport';
import { useTheme } from '../contexts/ThemeContext';

function getCellColor(value: number, isDark: boolean): string {
  if (isDark) {
    if (value >= 80) return 'bg-emerald-600 text-white';
    if (value >= 60) return 'bg-emerald-700 text-emerald-100';
    if (value >= 50) return 'bg-emerald-800 text-emerald-200';
    if (value >= 40) return 'bg-emerald-900 text-emerald-300';
    if (value >= 30) return 'bg-emerald-950 text-emerald-400';
    return 'bg-surface-800 text-surface-400';
  }
  if (value >= 80) return 'bg-emerald-500 text-white';
  if (value >= 60) return 'bg-emerald-400 text-white';
  if (value >= 50) return 'bg-emerald-300 text-emerald-900';
  if (value >= 40) return 'bg-emerald-200 text-emerald-900';
  if (value >= 30) return 'bg-emerald-100 text-emerald-800';
  return 'bg-surface-100 text-surface-600';
}

const retentionInsights: Insight[] = [
  {
    type: 'positive',
    title: 'Retention improving month-over-month',
    description:
      'The Mar 2026 cohort shows 85% month-1 retention, up from 76% in Dec 2025. Onboarding improvements are having a measurable impact.',
  },
  {
    type: 'warning',
    title: 'Month 3-4 drop-off still significant',
    description:
      'Users who survive past month 2 still show a ~10% drop between months 3-4. Consider implementing re-engagement campaigns at day 75.',
  },
  {
    type: 'info',
    title: 'Power users retain at 92%',
    description:
      'Users who create 3+ workflows in their first month have a 92% 90-day retention rate vs 38% for those with 0 workflows.',
  },
];

export default function Retention() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#334155' : '#e2e8f0';
  const tickFill = isDark ? '#94a3b8' : '#94a3b8';
  const tooltipStyle = {
    borderRadius: '8px',
    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
    backgroundColor: isDark ? '#1e293b' : '#fff',
    color: isDark ? '#e2e8f0' : '#0f172a',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  };

  const handleExport = () => {
    const rows = cohortData.map((c) => ({
      cohort: c.cohort,
      users: c.users,
      ...c.retention.reduce(
        (acc, val, i) => ({ ...acc, [`month_${i}`]: `${val}%` }),
        {} as Record<string, string>
      ),
    }));
    exportToCSV(rows, 'retention_cohort');
  };

  return (
    <div>
      <Header title="Retention" subtitle="Cohort analysis and churn tracking" onExport={handleExport} />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {retentionKPIs.map((kpi, i) => (
            <div key={kpi.label} className={`animate-fade-in animate-fade-in-delay-${i + 1}`}>
              <KPICard data={kpi} />
            </div>
          ))}
        </div>

        <ChartCard title="Cohort Retention Table" subtitle="Monthly retention rates by signup cohort">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="text-left py-3 px-3 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Cohort</th>
                  <th className="text-right py-3 px-3 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Users</th>
                  {[0, 1, 2, 3, 4, 5, 6].map((m) => (
                    <th key={m} className="text-center py-3 px-2 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">M{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cohortData.map((row) => (
                  <tr key={row.cohort} className="border-b border-surface-100 dark:border-surface-800">
                    <td className="py-2.5 px-3 font-medium text-surface-900 dark:text-white whitespace-nowrap">{row.cohort}</td>
                    <td className="py-2.5 px-3 text-right text-surface-600 dark:text-surface-300">{row.users.toLocaleString()}</td>
                    {[0, 1, 2, 3, 4, 5, 6].map((m) => (
                      <td key={m} className="py-2.5 px-2 text-center">
                        {row.retention[m] !== undefined ? (
                          <span className={`inline-block w-14 py-1 rounded text-xs font-semibold ${getCellColor(row.retention[m], isDark)}`}>
                            {row.retention[m]}%
                          </span>
                        ) : (
                          <span className="text-surface-300 dark:text-surface-600">-</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Retention Curve" subtitle="User retention over first 12 weeks">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={retentionCurve}>
                <defs>
                  <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: tickFill }} stroke={gridStroke} />
                <YAxis
                  tick={{ fontSize: 12, fill: tickFill }}
                  stroke={gridStroke}
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, 'Retention']}
                  contentStyle={tooltipStyle}
                />
                <Area type="monotone" dataKey="rate" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#retGrad)" dot={{ r: 3, fill: '#8b5cf6' }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Churn Rate Trend" subtitle="Monthly user churn rate">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={churnTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis
                  tick={{ fontSize: 12, fill: tickFill }}
                  stroke={gridStroke}
                  domain={[2, 6]}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, 'Churn Rate']}
                  contentStyle={tooltipStyle}
                />
                <Line type="monotone" dataKey="churnRate" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 4, fill: '#ef4444' }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-surface-900 dark:text-white mb-4">Retention Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {retentionInsights.map((insight, i) => (
              <InsightCard key={i} insight={insight} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
