import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import Header from '../components/layout/Header';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import { acquisitionKPIs, channelData, signupTrend } from '../data/mockData';
import { exportToCSV } from '../utils/csvExport';
import { useTheme } from '../contexts/ThemeContext';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899'];

export default function Acquisition() {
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
        title="Acquisition"
        subtitle="User acquisition and channel analysis"
        onExport={() => exportToCSV(channelData.map((d) => ({ ...d })), 'acquisition_channels')}
      />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {acquisitionKPIs.map((kpi, i) => (
            <div key={kpi.label} className={`animate-fade-in animate-fade-in-delay-${i + 1}`}>
              <KPICard data={kpi} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Signups by Channel" subtitle="Monthly signup volume per channel">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={channelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis type="number" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis type="category" dataKey="channel" tick={{ fontSize: 11, fill: tickFill }} stroke={gridStroke} width={120} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="signups" radius={[0, 6, 6, 0]}>
                  {channelData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Signup Trend" subtitle="Monthly signups vs visitors">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={signupTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis yAxisId="left" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Line yAxisId="right" type="monotone" dataKey="visitors" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Visitors" />
                <Line yAxisId="left" type="monotone" dataKey="signups" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} name="Signups" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="Channel Performance" subtitle="Detailed breakdown by acquisition channel">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Channel</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Visitors</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Signups</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Conv. Rate</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">CAC</th>
                </tr>
              </thead>
              <tbody>
                {channelData.map((row, i) => (
                  <tr key={row.channel} className="border-b border-surface-100 dark:border-surface-800 hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                    <td className="py-3 px-4 font-medium text-surface-900 dark:text-white">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i] }} />
                        {row.channel}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">{row.visitors.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">{row.signups.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        row.conversionRate >= 7
                          ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30'
                          : row.conversionRate >= 5
                          ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30'
                          : 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30'
                      }`}>
                        {row.conversionRate}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">
                      {row.cac === 0 ? <span className="text-emerald-600 dark:text-emerald-400 font-medium">Organic</span> : `$${row.cac}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
