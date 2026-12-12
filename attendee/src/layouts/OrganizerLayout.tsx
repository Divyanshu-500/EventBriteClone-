import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/create-event': 'Create Event',
  '/my-events': 'My Events',
  '/orders': 'Orders',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
};

export default function OrganizerLayout() {
  const location = useLocation();
  const pathname = location.pathname;
  const pageTitle = pageTitles[pathname] ?? 'Dashboard';

  return (
    <div className="min-h-screen flex bg-primary-50/40">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50/90">
        <Navbar pageTitle={pageTitle} />
        <main className="flex-1 p-5 lg:p-8 overflow-auto">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

