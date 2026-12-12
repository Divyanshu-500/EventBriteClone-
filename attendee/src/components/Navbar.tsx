import { Bell, Search, User } from 'lucide-react';

interface NavbarProps {
  pageTitle: string;
}

export default function Navbar({ pageTitle }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-4 lg:px-8 bg-white border-b border-slate-200 shadow-sm">
      <h1 className="text-xl font-semibold text-slate-900 truncate mr-4">
        {pageTitle}
      </h1>
      <div className="flex items-center gap-3 sm:gap-4 flex-1 max-w-xl justify-end">
        <div className="relative flex-1 hidden sm:block max-w-xs">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="search"
            placeholder="Search events..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-smooth"
          />
        </div>
        <button
          type="button"
          className="p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-800 transition-smooth relative"
          aria-label="Notifications"
        >
          <Bell size={20} strokeWidth={2} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full ring-2 ring-white" />
        </button>
        <button
          type="button"
          className="flex items-center gap-3 pl-2 pr-4 py-2 rounded-xl bg-primary-50 border border-primary-200/80 hover:bg-primary-100/90 hover:border-primary-300 transition-smooth ring-2 ring-primary-500/10 focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:outline-none"
          aria-label="Profile"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-md ring-2 ring-primary-400/30">
            <User size={20} strokeWidth={2} />
          </div>
          <span className="hidden md:inline text-sm font-semibold text-slate-800">
            Organizer
          </span>
        </button>
      </div>
    </header>
  );
}

