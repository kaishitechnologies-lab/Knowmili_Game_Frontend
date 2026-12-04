import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Bookmark,
  ChevronDown,
  ClipboardCheck,
  Flame,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Layers,
  Menu,
  Search,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth.store';

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const uid = user?.id ?? 'userID';
  const displayName = user?.displayName ?? 'Sahan Abeysinghe';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const primaryNav = [
    { label: 'Dashboard', to: `/${uid}/dashboard`, Icon: LayoutDashboard, end: true },
    { label: 'My Courses', to: `/${uid}/dashboard/courses`, Icon: GraduationCap },
    { label: 'Practice', to: `/${uid}/dashboard/practice`, Icon: Gamepad2 },
    { label: 'Learning Guide', to: `/${uid}/dashboard/guide`, Icon: BookOpen },
    { label: 'Theory Library', to: `/${uid}/dashboard/theory`, Icon: Layers },
    { label: 'Mock Exams', to: `/${uid}/dashboard/mocks`, Icon: ClipboardCheck },
    { label: 'Progress & Reports', to: `/${uid}/dashboard/progress`, Icon: BarChart3 },
    { label: 'Bookmarks', to: `/${uid}/dashboard/bookmarks`, Icon: Bookmark },
    { label: 'Achievements', to: `/${uid}/dashboard/achievements`, Icon: Award },
  ];

  const secondaryNav = [
    { label: 'Settings', to: `/${uid}/dashboard/settings`, Icon: Settings },
    { label: 'Help & Support', to: `/${uid}/dashboard/help`, Icon: HelpCircle },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#F6F4FC] text-[#11183C] antialiased">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 shrink-0 flex-col justify-between overflow-y-auto border-r border-purple-100/80 bg-white px-4 py-5 transition-transform duration-200 lg:static lg:h-full lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between px-2 pb-6">
            <Link to="/" className="flex items-center">
              <img
                src="/images/knowmili-logo.jpg"
                alt="Knowmili Learn"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 lg:hidden"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-1">
            {primaryNav.map((item) => {
              const Icon = item.Icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#6C2BD9] text-white shadow-sm shadow-purple-500/25'
                        : 'text-[#475073] hover:bg-[#F5F0FF] hover:text-[#6C2BD9]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-6 space-y-1 border-t border-slate-100 pt-4">
            {secondaryNav.map((item) => {
              const Icon = item.Icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#6C2BD9] text-white shadow-sm shadow-purple-500/25'
                        : 'text-[#475073] hover:bg-[#F5F0FF] hover:text-[#6C2BD9]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#F3ECFF] to-[#EBF2FF] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#6C2BD9]">
            <Sparkles className="h-4 w-4" />
            <span>JLPT &amp; SSW Ready</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#475073]">
            Keep your 23-day streak alive with 15 mins of daily practice.
          </p>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-purple-100/80 bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search courses, lessons, or practice..."
                className="h-10 w-full rounded-xl border border-slate-200/80 bg-[#F7F6FB] pr-4 pl-10 text-sm text-[#11183C] placeholder:text-slate-400 focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-orange-50 to-rose-50 px-3.5 py-1.5 ring-1 ring-orange-200/70 sm:flex">
              <Flame className="h-4 w-4 fill-[#FF7A00] text-[#FF7A00]" />
              <div className="leading-none">
                <span className="text-xs font-extrabold text-[#11183C]">23 Days</span>
                <span className="ml-1 text-[11px] font-medium text-[#5A6282]">Streak</span>
              </div>
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 hover:bg-slate-50"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
            </button>

            <div className="flex items-center gap-2.5 rounded-xl py-1 pr-2 pl-1 hover:bg-slate-50">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#6C2BD9] to-[#0B5FFF] text-xs font-extrabold text-white">
                {initials || 'U'}
              </div>
              <div className="hidden text-left leading-tight md:block">
                <p className="text-xs font-bold text-[#11183C]">{displayName}</p>
                <p className="text-[11px] font-medium text-[#5A6282]">Learner</p>
              </div>
              <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 md:block" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
