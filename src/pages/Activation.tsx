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
  Cell,
} from 'recharts';
import Header from '../components/layout/Header';
import KPICard from '../components/common/KPICard';
import ChartCard from '../components/common/ChartCard';
import {
  activationKPIs,
  activationFunnel,
  timeToFirstAction,
  onboardingSteps,
} from '../data/mockData';
import { exportToCSV } from '../utils/csvExport';
import { useTheme } from '../contexts/ThemeContext';

export default function Activation() {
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
        title="Activation"
        subtitle="Onboarding completion and first-action metrics"
        onExport={() => exportToCSV(onboardingSteps.map((d) => ({ ...d })), 'activation_onboarding')}
      />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {activationKPIs.map((kpi, i) => (
            <div key={kpi.label} className={`animate-fade-in animate-fade-in-delay-${i + 1}`}>
              <KPICard data={kpi} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Activation Funnel" subtitle="Sign-up → First Automation (this month)">
            <div className="space-y-3">
              {activationFunnel.map((step, i) => {
                const pct = (step.value / activationFunnel[0].value) * 100;
                const dropoff =
                  i > 0
                    ? ((activationFunnel[i - 1].value - step.value) / activationFunnel[i - 1].value) * 100
                    : 0;
                return (
                  <div key={step.name} className={`animate-fade-in animate-fade-in-delay-${i + 1}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{step.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-surface-900 dark:text-white">
                          {step.value.toLocaleString()}
                        </span>
                        <span className="text-xs text-surface-500 dark:text-surface-400 w-10 text-right">{pct.toFixed(0)}%</span>
                        {i > 0 && (
                          <span className="text-xs text-red-500 dark:text-red-400 font-medium w-12 text-right">
                            -{dropoff.toFixed(1)}%
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-surface-100 dark:bg-surface-800 rounded-full h-8 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: step.fill,
                          opacity: 0.85,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </ChartCard>

          <ChartCard title="Time to First Action" subtitle="Average minutes until first workflow creation">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeToFirstAction}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} />
                <YAxis
                  tick={{ fontSize: 12, fill: tickFill }}
                  stroke={gridStroke}
                  label={{ value: 'Minutes', angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: tickFill } }}
                />
                <Tooltip
                  formatter={(value: number) => [`${value} min`, 'Avg Time']}
                  contentStyle={tooltipStyle}
                />
                <Line type="monotone" dataKey="minutes" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="Onboarding Steps Completion" subtitle="Completion rate at each onboarding step">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={onboardingSteps}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="step" tick={{ fontSize: 11, fill: tickFill }} stroke={gridStroke} />
              <YAxis tick={{ fontSize: 12, fill: tickFill }} stroke={gridStroke} domain={[0, 100]} />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `${value}%`,
                  name === 'completion' ? 'Completion' : 'Drop-off',
                ]}
                contentStyle={tooltipStyle}
              />
              <Bar dataKey="completion" radius={[6, 6, 0, 0]}>
                {onboardingSteps.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.completion >= 70 ? '#10b981' : entry.completion >= 50 ? '#3b82f6' : '#f59e0b'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
