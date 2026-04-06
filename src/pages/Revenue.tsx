import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import Header from '../components/layout/Header';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import { revenueKPIs, mrrBreakdown, planDistribution, arpuTrend } from '../data/mockData';
import { exportToCSV } from '../utils/csvExport';
import { useTheme } from '../contexts/ThemeContext';

const formatCurrency = (value: number) => {
  if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(1)}k`;
  return `$${value}`;
};

const planRows = [
  { plan: 'Starter', users: 2480, price: 19, color: '#3b82f6' },
  { plan: 'Pro', users: 1120, price: 49, color: '#8b5cf6' },
  { plan: 'Business', users: 340, price: 99, color: '#10b981' },
  { plan: 'Enterprise', users: 70, price: 299, color: '#f59e0b' },
];

export default function Revenue() {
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

  const totalPaidUsers = planDistribution
    .filter((p) => p.name !== 'Free')
    .reduce((sum, p) => sum + p.value, 0);

  return (
    <div>
      <Header
        title="Revenue"
        subtitle="MRR, ARPU, and revenue movement"
        onExport={() => exportToCSV(mrrBreakdown.map((d) => ({ ...d })), 'revenue_mrr')}
      />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {revenueKPIs.map((kpi, i) => (
            <div key={kpi.label} className={`animate-fade-in animate-fade-in-delay-${i + 1}`}>
              <KPICard data={kpi} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="MRR Movement" subtitle="New / Expansion / Contraction / Churn">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={mrrBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <Tooltip
                  formatter={(value: number, name: string) => [`$${Math.abs(value).toLocaleString()}`, name]}
                  contentStyle={tooltipStyle}
                />
                <Legend />
                <Bar dataKey="newMrr" stackId="a" fill="#10b981" name="New" />
                <Bar dataKey="expansion" stackId="a" fill="#3b82f6" name="Expansion" radius={[4, 4, 0, 0]} />
                <Bar dataKey="contraction" stackId="b" fill="#f59e0b" name="Contraction" />
                <Bar dataKey="churn" stackId="b" fill="#ef4444" name="Churn" radius={[0, 0, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Plan Distribution" subtitle={`${totalPaidUsers.toLocaleString()} paid users`}>
            <div className="flex items-center gap-8">
              <ResponsiveContainer width="50%" height={280}>
                <PieChart>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {planDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [value.toLocaleString(), name]}
                    contentStyle={tooltipStyle}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-3">
                {planDistribution.map((plan) => {
                  const total = planDistribution.reduce((s, p) => s + p.value, 0);
                  const pct = ((plan.value / total) * 100).toFixed(1);
                  return (
                    <div key={plan.name} className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: plan.color }} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-surface-800 dark:text-surface-200 truncate">{plan.name}</span>
                          <span className="text-xs text-surface-500 dark:text-surface-400 ml-2">{pct}%</span>
                        </div>
                        <span className="text-xs text-surface-500 dark:text-surface-400">{plan.value.toLocaleString()} users</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ChartCard>
        </div>

        <ChartCard title="ARPU Trend" subtitle="Average Revenue Per User (paid)">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={arpuTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
              <YAxis
                tickFormatter={(v) => `$${v}`}
                tick={{ fontSize: 12, fill: tickFill }}
                stroke={gridStroke}
                domain={[28, 42]}
              />
              <Tooltip
                formatter={(value: number) => [`$${value.toFixed(2)}`, 'ARPU']}
                contentStyle={tooltipStyle}
              />
              <Line type="monotone" dataKey="arpu" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4, fill: '#f59e0b' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue by Plan" subtitle="Monthly revenue contribution per plan">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200 dark:border-surface-700">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Plan</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Users</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">Price</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">MRR</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {planRows.map((row) => {
                  const mrr = row.users * row.price;
                  const pct = ((mrr / 48250) * 100).toFixed(1);
                  return (
                    <tr key={row.plan} className="border-b border-surface-100 dark:border-surface-800 hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                      <td className="py-3 px-4 font-medium text-surface-900 dark:text-white">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: row.color }} />
                          {row.plan}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">{row.users.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">${row.price}/mo</td>
                      <td className="py-3 px-4 text-right font-semibold text-surface-900 dark:text-white">${mrr.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-surface-600 dark:text-surface-300">{pct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
