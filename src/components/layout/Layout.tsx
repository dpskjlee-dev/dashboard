import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useSidebar } from '../../contexts/SidebarContext';

export default function Layout() {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen bg-surface-50 dark:bg-surface-950 transition-colors duration-300">
      <Sidebar />
      <main
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: collapsed ? 68 : 240 }}
      >
        <Outlet />
      </main>
    </div>
  );
}
