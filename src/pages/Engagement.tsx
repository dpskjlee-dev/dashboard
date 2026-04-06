import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import Header from '../components/layout/Header';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import {
  engagementKPIs,
  stickinessTrend,
  featureUsageData,
  sessionFrequencyDist,
  engagementHeatmap,
} from '../data/mockData';
import { exportToCSV } from '../utils/csvExport';
import { useTheme } from '../contexts/ThemeContext';

const FEATURE_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#84cc16'];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = ['6am', '8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm', '10pm'];

function getHeatmapColor(value: number, isDark: boolean) {
  if (isDark) {
    if (value >= 90) return '#1d4ed8';
    if (value >= 70) return '#2563eb';
    if (value >= 50) return '#1e40af';
    if (value >= 30) return '#1e3a8a';
    return '#0f172a';
  }
  if (value >= 90) return '#1d4ed8';
  if (value >= 70) return '#3b82f6';
  if (value >= 50) return '#93c5fd';
  if (value >= 30) return '#dbeafe';
  return '#f1f5f9';
}

export default function Engagement() {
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
        title="Engagement"
        subtitle="User activity and product stickiness"
        onExport={() => exportToCSV(featureUsageData.map((d) => ({ ...d })), 'engagement_features')}
      />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {engagementKPIs.map((kpi, i) => (
            <div key={kpi.label} className={`animate-fade-in animate-fade-in-delay-${i + 1}`}>
              <KPICard data={kpi} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Stickiness (DAU/MAU)" subtitle="Higher ratio = more engaged users">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stickinessTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis
                  tick={{ fontSize: 12, fill: tickFill }}
                  stroke={gridStroke}
                  domain={[10, 18]}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, 'DAU/MAU']}
                  contentStyle={tooltipStyle}
                />
                <Line type="monotone" dataKey="ratio" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 4, fill: '#8b5cf6' }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Session Frequency" subtitle="How often users come back per week">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sessionFrequencyDist}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: tickFill }} stroke={gridStroke} />
                <YAxis tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="users" radius={[6, 6, 0, 0]}>
                  {sessionFrequencyDist.map((_, i) => (
                    <Cell key={i} fill={FEATURE_COLORS[i % FEATURE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="Feature Usage" subtitle="Usage breakdown by product feature">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Feature</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Active Users</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Sessions</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Avg/User</th>
                  <th className="py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider text-left">Adoption</th>
                </tr>
              </thead>
              <tbody>
                {featureUsageData.map((row, i) => {
                  const adoption = (row.users / 12430) * 100;
                  return (
                    <tr key={row.feature} className="border-b border-surface-100 dark:border-surface-800 hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                      <td className="py-3 px-4 font-medium text-surface-900 dark:text-white">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: FEATURE_COLORS[i] }} />
                          {row.feature}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">{row.users.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">{row.sessions.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">{row.avgPerUser}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-surface-100 dark:bg-surface-800 rounded-full h-2 max-w-[120px]">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{ width: `${adoption}%`, backgroundColor: FEATURE_COLORS[i] }}
                            />
                          </div>
                          <span className="text-xs text-surface-500 dark:text-surface-400 w-10 text-right">{adoption.toFixed(0)}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </ChartCard>

        <ChartCard title="Activity Heatmap" subtitle="User activity by day and time">
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[60px_repeat(9,1fr)] gap-1.5 mb-2">
                <div />
                {hours.map((h) => (
                  <div key={h} className="text-xs text-surface-500 dark:text-surface-400 text-center">{h}</div>
                ))}
              </div>
              {days.map((day) => (
                <div key={day} className="grid grid-cols-[60px_repeat(9,1fr)] gap-1.5 mb-1.5">
                  <div className="text-xs text-surface-500 dark:text-surface-400 flex items-center">{day}</div>
                  {hours.map((hour) => {
                    const cell = engagementHeatmap.find((c) => c.day === day && c.hour === hour);
                    const val = cell?.value || 0;
                    return (
                      <div
                        key={`${day}-${hour}`}
                        className="h-9 rounded flex items-center justify-center text-xs font-medium transition-colors"
                        style={{ backgroundColor: getHeatmapColor(val, isDark) }}
                        title={`${day} ${hour}: ${val} active users`}
                      >
                        <span className={val >= 50 ? 'text-white' : isDark ? 'text-surface-400' : 'text-surface-600'}>
                          {val}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
              <div className="flex items-center justify-end gap-2 mt-4">
                <span className="text-xs text-surface-500 dark:text-surface-400">Low</span>
                {(isDark
                  ? ['#0f172a', '#1e3a8a', '#1e40af', '#2563eb', '#1d4ed8']
                  : ['#f1f5f9', '#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8']
                ).map((color) => (
                  <div key={color} className="w-6 h-4 rounded" style={{ backgroundColor: color }} />
                ))}
                <span className="text-xs text-surface-500 dark:text-surface-400">High</span>
              </div>
            </div>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
