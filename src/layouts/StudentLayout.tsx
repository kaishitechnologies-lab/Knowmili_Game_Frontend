import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ChevronDown, Globe, LayoutDashboard, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth.store';

export function StudentLayout() {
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

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8FF] text-[#11183C] antialiased">
      <header className="sticky top-0 z-40 border-b border-purple-100/70 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/images/knowmili-logo.jpg"
              alt="Knowmili Learn"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[#1E244D] lg:flex">
            <Link
              to="/"
              className="rounded-full bg-[#EFE7FF] px-4 py-1.5 text-[#6C2BD9] transition-colors"
            >
              Home
            </Link>
            <Link to="/courses" className="transition-colors hover:text-[#6C2BD9]">
              Courses
            </Link>
            <a href="#learning-guide" className="transition-colors hover:text-[#6C2BD9]">
              Learning Guide
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#6C2BD9]">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-[#1E244D] hover:bg-slate-100 sm:inline-flex"
            >
              <Globe className="h-4 w-4 text-slate-600" />
              <span>EN</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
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
                  className="rounded-xl bg-[#6C2BD9] px-4 font-semibold text-white shadow-sm shadow-purple-500/20 hover:bg-[#5B21B6]"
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
