import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Globe, LayoutDashboard, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth.store';

export function StudentLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = (user?.displayName ?? 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const navLinkClass = (active: boolean) =>
    active
      ? 'rounded-full bg-[#3B5BDB] px-4 py-1.5 text-white shadow-xs transition-all'
      : 'rounded-full px-4 py-1.5 text-slate-600 transition-colors hover:text-slate-950';

  return (
    <div className="flex min-h-screen flex-col bg-[#E8EEF7] text-[#0F172A] antialiased">
      <header className="sticky top-0 z-40 px-2 pt-2 sm:px-4 sm:pt-3">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between rounded-full border border-white/60 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/images/knowmili-k-logo.png"
              alt="Knowmili"
              className="h-8 w-8 object-contain"
            />
            <span className="text-base font-extrabold tracking-tight text-slate-900">
              Knowmili
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full bg-[#F1F5F9] p-1 text-xs font-semibold lg:flex">
            <Link to="/" className={navLinkClass(isHome)}>
              {isHome ? '• Home' : 'Home'}
            </Link>
            <Link to="/courses" className={navLinkClass(pathname.startsWith('/courses'))}>
              Courses
            </Link>
            <Link
              to="/learning-guide"
              className={navLinkClass(pathname.startsWith('/learning-guide'))}
            >
              Learning Guide
            </Link>
            <Link to="/#tracks" className={navLinkClass(false)}>
              Pricing
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:inline-flex"
            >
              <Globe className="h-3.5 w-3.5 text-slate-500" />
              <span>EN</span>
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>

            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-[#FAF8FF] py-1.5 pr-3 pl-2 text-sm font-bold text-[#11183C] shadow-2xs transition hover:border-[#6C2BD9] hover:bg-[#F3ECFF]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#6C2BD9] to-[#0B5FFF] text-[11px] font-extrabold text-white">
                    {initials || 'U'}
                  </span>
                  <span>Hello, {user.displayName}</span>
                  <ChevronDown className="h-4 w-4 text-[#6C2BD9]" />
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-purple-100 bg-white p-1.5 shadow-xl shadow-purple-900/10">
                    <Link
                      to={`/${user.id}/dashboard`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-[#11183C] hover:bg-[#F5F0FF] hover:text-[#6C2BD9]"
                    >
                      <LayoutDashboard className="h-4 w-4 text-[#6C2BD9]" />
                      <span>My Dashboard</span>
                    </Link>

                    <Link
                      to={`/${user.id}/dashboard/settings`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-[#11183C] hover:bg-[#F5F0FF] hover:text-[#6C2BD9]"
                    >
                      <Settings className="h-4 w-4 text-[#5A6282]" />
                      <span>Settings</span>
                    </Link>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMenuOpen(false);
                        void navigate('/');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#EA596F] hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="rounded-xl border-slate-200 bg-white px-4 font-semibold text-[#11183C] hover:bg-slate-50"
                >
                  <Link to="/login">Log In</Link>
                </Button>

                <Button
                  size="sm"
                  asChild
                  className="rounded-full bg-[#3B5BDB] px-5 font-semibold text-white shadow-sm shadow-blue-500/20 hover:bg-[#2F4AC0]"
                >
                  <Link to="/register">Get Started Free</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
