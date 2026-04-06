import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Header from '../components/layout/Header';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import { productUsageKPIs, workflowTrend, apiCallsTrend, featureAdoption } from '../data/mockData';
import { exportToCSV } from '../utils/csvExport';
import { useTheme } from '../contexts/ThemeContext';

const ADOPTION_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#84cc16'];

export default function ProductUsage() {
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

  return (
    <div>
      <Header
        title="Product Usage"
        subtitle="Workflow, automation, and feature analytics"
        onExport={() => exportToCSV(featureAdoption.map((d) => ({ ...d })), 'product_feature_adoption')}
      />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {productUsageKPIs.map((kpi, i) => (
            <div key={kpi.label} className={`animate-fade-in animate-fade-in-delay-${i + 1}`}>
              <KPICard data={kpi} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Workflows & Automations" subtitle="Monthly creation and execution count">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={workflowTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis yAxisId="left" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="created" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} name="Workflows Created" />
                <Line yAxisId="right" type="monotone" dataKey="executed" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} name="Automations Run" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="API Calls" subtitle="Monthly API call volume">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={apiCallsTrend}>
                <defs>
                  <linearGradient id="apiGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis
                  tick={{ fontSize: 12, fill: tickFill }}
                  stroke={gridStroke}
                  tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`}
                />
                <Tooltip
                  formatter={(value: number) => [`${(value / 1000).toFixed(0)}K`, 'API Calls']}
                  contentStyle={tooltipStyle}
                />
                <Area type="monotone" dataKey="calls" stroke="#06b6d4" strokeWidth={2.5} fill="url(#apiGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="Feature Adoption" subtitle="Percentage of MAU using each feature">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={featureAdoption} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis type="number" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} domain={[0, 80]} tickFormatter={(v) => `${v}%`} />
                <YAxis type="category" dataKey="feature" tick={{ fontSize: 11, fill: tickFill }} stroke={gridStroke} width={130} />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, 'Adoption']}
                  contentStyle={tooltipStyle}
                />
                <Bar dataKey="adoption" radius={[0, 6, 6, 0]}>
                  {featureAdoption.map((_, i) => (
                    <Cell key={i} fill={ADOPTION_COLORS[i % ADOPTION_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                Adoption Changes (vs last month)
              </h4>
              {featureAdoption.map((f, i) => (
                <div
                  key={f.feature}
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-50 dark:bg-surface-800 border border-surface-100 dark:border-surface-700 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: ADOPTION_COLORS[i] }} />
                    <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{f.feature}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-surface-900 dark:text-white">{f.adoption}%</span>
                    <span
                      className={`inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-full ${
                        f.trend > 0
                          ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30'
                          : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
                      }`}
                    >
                      {f.trend > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                      {f.trend > 0 ? '+' : ''}{f.trend}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
