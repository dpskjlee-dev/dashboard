import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Megaphone,
  Zap,
  Activity,
  DollarSign,
  Users,
  Box,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useSidebar } from '../../contexts/SidebarContext';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/acquisition', label: 'Acquisition', icon: Megaphone },
  { path: '/activation', label: 'Activation', icon: Zap },
  { path: '/engagement', label: 'Engagement', icon: Activity },
  { path: '/revenue', label: 'Revenue', icon: DollarSign },
  { path: '/retention', label: 'Retention', icon: Users },
  { path: '/product-usage', label: 'Product Usage', icon: Box },
];

export default function Sidebar() {
  const { collapsed, toggle } = useSidebar();

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-surface-900 dark:bg-surface-950 text-white flex flex-col transition-all duration-300 z-50 ${
        collapsed ? 'w-[68px]' : 'w-[240px]'
      }`}
    >
      <div className="flex items-center gap-3 px-5 h-16 border-b border-surface-700/50 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center font-bold text-sm shrink-0 shadow-lg shadow-primary-500/20">
          TF
        </div>
        {!collapsed && (
          <span className="font-semibold text-base tracking-tight whitespace-nowrap">
            T FLOW Admin
          </span>
        )}
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-3">
          {navItems.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30'
                      : 'text-surface-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Icon size={20} className="shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-3 pb-3">
        <div className={`rounded-lg bg-white/5 p-3 ${collapsed ? 'hidden' : ''}`}>
          <p className="text-xs text-surface-400 mb-1">T FLOW Admin v1.0</p>
          <p className="text-[10px] text-surface-500">SaaS Growth Dashboard</p>
        </div>
      </div>

      <button
        onClick={toggle}
        className="flex items-center justify-center h-12 border-t border-surface-700/50 text-surface-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </aside>
  );
}
