import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Globe2, GraduationCap, Sparkles, Trophy } from 'lucide-react';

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
  return (
    <div className="relative flex min-h-[calc(100vh-65px)] items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4EEFF] via-[#FAF8FF] to-[#EEF4FF] px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#6C2BD9]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#0B5FFF]/10 blur-3xl" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-[0_24px_60px_-20px_rgba(108,43,217,0.18)] lg:grid-cols-12">
        {/* Left Brand & Value Panel (zero images) */}
        <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#11183C] via-[#1B1F5C] to-[#3B1D8E] p-8 text-white sm:p-10 lg:col-span-5">
          <div className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-[#6C2BD9]/30 blur-2xl" />

          <div className="relative">
            <Link to="/" className="inline-block text-2xl font-extrabold tracking-tight">
              <span className="text-white">Know</span>
              <span className="text-[#60A5FA]">m</span>
              <span className="text-[#C084FC]">i</span>
              <span className="text-white">l</span>
              <span className="text-[#FB923C]">i</span>
            </Link>

            <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-purple-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>Learn • Practice • Pass</span>
            </div>

            <h2 className="mt-4 text-2xl font-extrabold leading-snug sm:text-3xl">
              Your Path to Japanese Fluency &amp; SSW Certification.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Study at your own pace with bite-sized theory, audio comprehension, and exam-grade
              mock tests.
            </p>

            <div className="mt-7 space-y-3.5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.Icon;
                return (
                  <div key={item.text} className="flex items-center gap-3 text-sm text-slate-100">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-purple-200">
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
                  ? 'bg-white text-[#6C2BD9] shadow-xs'
                  : 'text-[#5A6282] hover:text-[#11183C]'
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className={`rounded-lg py-2 text-center text-sm font-bold transition ${
                mode === 'register'
                  ? 'bg-white text-[#6C2BD9] shadow-xs'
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
