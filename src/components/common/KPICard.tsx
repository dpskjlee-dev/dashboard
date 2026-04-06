import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import type { KPIData } from '../../types';

interface KPICardProps {
  data: KPIData;
  icon?: React.ReactNode;
  anomaly?: boolean;
}

export default function KPICard({ data, icon, anomaly }: KPICardProps) {
  const isPositiveGood =
    !data.label.toLowerCase().includes('churn') &&
    !data.label.toLowerCase().includes('cac') &&
    !data.label.toLowerCase().includes('time');
  const isGood = isPositiveGood ? data.change > 0 : data.change < 0;

  return (
    <div className="group relative bg-white dark:bg-surface-900 rounded-xl border border-surface-200 dark:border-surface-700 p-5 hover:shadow-lg hover:border-surface-300 dark:hover:border-surface-600 transition-all duration-200">
      {anomaly && (
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center shadow-md animate-pulse">
          <AlertCircle size={12} className="text-white" />
        </div>
      )}
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider">
          {data.label}
        </span>
        {icon && (
          <div className="text-surface-400 dark:text-surface-500 group-hover:text-primary-500 transition-colors">
            {icon}
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-surface-900 dark:text-white mb-2 tracking-tight">
        {data.value}
      </div>
      <div className="flex items-center gap-1.5">
        <span
          className={`inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-full ${
            isGood
              ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30'
              : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
          }`}
        >
          {data.change > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {data.change > 0 ? '+' : ''}
          {data.change}%
        </span>
        <span className="text-xs text-surface-400 dark:text-surface-500">{data.changeLabel}</span>
      </div>
    </div>
  );
}
