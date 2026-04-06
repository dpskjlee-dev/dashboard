import { Calendar, Download, Bell, Sun, Moon, Filter } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import type { DateRange } from '../../types';

const ranges: { value: DateRange; label: string }[] = [
  { value: '7d', label: '7D' },
  { value: '30d', label: '30D' },
  { value: '90d', label: '90D' },
  { value: '12m', label: '12M' },
];

const segments = ['All Users', 'Free', 'Starter', 'Pro', 'Business', 'Enterprise'];

interface HeaderProps {
  title: string;
  subtitle?: string;
  onExport?: () => void;
}

export default function Header({ title, subtitle, onExport }: HeaderProps) {
  const [selectedRange, setSelectedRange] = useState<DateRange>('30d');
  const [selectedSegment, setSelectedSegment] = useState('All Users');
  const [showSegment, setShowSegment] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();

  return (
    <header className="flex items-center justify-between h-16 px-8 bg-white dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700 sticky top-0 z-40">
      <div>
        <h1 className="text-lg font-semibold text-surface-900 dark:text-white">{title}</h1>
        {subtitle && <p className="text-xs text-surface-500 dark:text-surface-400 -mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2">
        {/* Date Range */}
        <div className="flex items-center bg-surface-100 dark:bg-surface-800 rounded-lg p-1">
          {ranges.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setSelectedRange(value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                selectedRange === value
                  ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-white shadow-sm'
                  : 'text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-surface-600 dark:text-surface-300 bg-surface-100 dark:bg-surface-800 rounded-lg hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors cursor-pointer">
          <Calendar size={14} />
          Custom
        </button>

        {/* Segment Filter */}
        <div className="relative">
          <button
            onClick={() => setShowSegment(!showSegment)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              selectedSegment !== 'All Users'
                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-700'
                : 'text-surface-600 dark:text-surface-300 bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700'
            }`}
          >
            <Filter size={14} />
            {selectedSegment}
          </button>
          {showSegment && (
            <div className="absolute right-0 top-full mt-1 w-44 bg-white dark:bg-surface-800 rounded-lg shadow-xl border border-surface-200 dark:border-surface-700 py-1 z-50">
              {segments.map((seg) => (
                <button
                  key={seg}
                  onClick={() => { setSelectedSegment(seg); setShowSegment(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    selectedSegment === seg
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'text-surface-600 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700'
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-px h-6 bg-surface-200 dark:bg-surface-700" />

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg transition-colors cursor-pointer"
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        {/* Export */}
        <button
          onClick={onExport}
          className="p-2 text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg transition-colors cursor-pointer"
          title="Export CSV"
        >
          <Download size={16} />
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg transition-colors cursor-pointer">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full ring-2 ring-white dark:ring-surface-900" />
        </button>
      </div>
    </header>
  );
}
