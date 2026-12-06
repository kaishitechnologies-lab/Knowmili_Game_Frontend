import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Globe2, GraduationCap, Trophy } from 'lucide-react';

interface AuthShellProps {
  mode: 'login' | 'register';
  children: ReactNode;
}

const HIGHLIGHTS = [
  { text: 'Interactive JLPT N5, N4 & JFT-Basic lessons', Icon: GraduationCap },
  { text: 'All configured SSW Skill Test industries', Icon: Trophy },
  { text: 'Multilingual translations & instant feedback', Icon: Globe2 },
] as const;

export function AuthShell({ mode, children }: AuthShellProps) {
  const mascotSrc =
    mode === 'login' ? '/images/mascot-wave.png' : '/images/mascot-open.png';

  return (
    <div className="relative flex min-h-[calc(100vh-76px)] items-stretch justify-center overflow-hidden bg-[#E8EEF7] px-2 py-2 sm:px-4 sm:py-3">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#3B5BDB]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#60A5FA]/15 blur-3xl" />

      <div className="relative grid w-full max-w-[1520px] overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-2xl shadow-slate-900/10 lg:grid-cols-12">
        {/* Left Brand & 3D Mascot Panel (hidden on mobile) */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1E3A8A] via-[#3B5BDB] to-[#5C7CFA] p-8 text-white sm:p-10 lg:col-span-5 lg:flex">
          <div className="pointer-events-none absolute -right-12 -bottom-12 h-56 w-56 rounded-full bg-white/15 blur-2xl" />

          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold leading-snug">
              Your Path to Japanese Fluency &amp; SSW Certification.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
              Study at your own pace with bite-sized theory, audio comprehension, and exam-grade
              mock tests.
            </p>

            {/* 3D Mascot Pose */}
            <div className="mt-5 flex justify-center">
              <img
                src={mascotSrc}
                alt="Knowmili 3D Mascot"
                className="h-40 w-auto object-contain drop-shadow-[0_18px_24px_rgba(15,23,42,0.35)]"
              />
            </div>

            <div className="mt-4 space-y-3">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.Icon;
                return (
                  <div key={item.text} className="flex items-center gap-3 text-sm text-blue-50">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative mt-10 grid grid-cols-2 gap-3 border-t border-white/15 pt-6">
            <div>
              <p className="text-xl font-extrabold text-white">50,000+</p>
              <p className="text-xs text-slate-300">Active Learners</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-emerald-300">85%+</p>
              <p className="text-xs text-slate-300">Exam Pass Rate</p>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-7 sm:p-10 lg:col-span-7">
          {/* Tab Switcher */}
          <div className="mb-7 grid grid-cols-2 rounded-xl bg-[#F4F2FA] p-1">
            <Link
              to="/login"
              className={`rounded-lg py-2 text-center text-sm font-bold transition ${
                mode === 'login'
                  ? 'bg-white text-[#3B5BDB] shadow-xs'
                  : 'text-[#5A6282] hover:text-[#11183C]'
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className={`rounded-lg py-2 text-center text-sm font-bold transition ${
                mode === 'register'
                  ? 'bg-white text-[#3B5BDB] shadow-xs'
                  : 'text-[#5A6282] hover:text-[#11183C]'
              }`}
            >
              Create Account
            </Link>
          </div>

          {children}

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#5A6282]">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            <span>Free access to starter lessons • No credit card required</span>
          </div>
        </div>
      </div>
    </div>
  );
}
