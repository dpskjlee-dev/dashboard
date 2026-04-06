import { Lightbulb, AlertTriangle, TrendingUp } from 'lucide-react';

export interface Insight {
  type: 'positive' | 'warning' | 'info';
  title: string;
  description: string;
}

const iconMap = {
  positive: TrendingUp,
  warning: AlertTriangle,
  info: Lightbulb,
};

const colorMap = {
  positive: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20',
  warning: 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20',
  info: 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20',
};

const iconColorMap = {
  positive: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-600 dark:text-amber-400',
  info: 'text-blue-600 dark:text-blue-400',
};

export default function InsightCard({ insight }: { insight: Insight }) {
  const Icon = iconMap[insight.type];

  return (
    <div className={`rounded-lg border p-4 ${colorMap[insight.type]} transition-colors`}>
      <div className="flex items-start gap-3">
        <Icon size={18} className={`mt-0.5 shrink-0 ${iconColorMap[insight.type]}`} />
        <div>
          <p className="text-sm font-semibold text-surface-900 dark:text-white">{insight.title}</p>
          <p className="text-xs text-surface-600 dark:text-surface-300 mt-1 leading-relaxed">
            {insight.description}
          </p>
        </div>
      </div>
    </div>
  );
}
