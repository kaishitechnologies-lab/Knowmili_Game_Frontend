import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  FileCheck2,
  Flame,
  Gamepad2,
  GraduationCap,
  HeartHandshake,
  Layers,
  MessageSquare,
  Play,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth.store';

const STREAK_DAYS = [
  { day: 'Mon', done: true },
  { day: 'Tue', done: true },
  { day: 'Wed', done: true },
  { day: 'Thu', done: true },
  { day: 'Fri', done: true },
  { day: 'Sat', done: true },
  { day: 'Sun', done: false },
] as const;

const SUMMARY_STATS = [
  { value: '12', label: 'Courses Enrolled', Icon: Target, iconBg: 'bg-purple-50 text-[#6C2BD9]' },
  {
    value: '1,240',
    label: 'Questions Practiced',
    Icon: Layers,
    iconBg: 'bg-indigo-50 text-[#4F46E5]',
  },
  {
    value: '87%',
    label: 'Average Accuracy',
    Icon: CheckCircle2,
    iconBg: 'bg-emerald-50 text-[#16A34A]',
  },
  { value: '6', label: 'Badges Earned', Icon: Trophy, iconBg: 'bg-amber-50 text-[#F59E0B]' },
  { value: '23 Days', label: 'Current Streak', Icon: Flame, iconBg: 'bg-orange-50 text-[#FF7A00]' },
] as const;

const MY_COURSES = [
  {
    badge: 'N5',
    title: 'JLPT N5',
    progress: 100,
    completed: true,
    cardBg: 'from-sky-50 to-blue-50',
    badgeClass: 'text-[#0B5FFF]',
    barClass: 'bg-[#10B981]',
  },
  {
    badge: 'N4',
    title: 'JLPT N4',
    progress: 68,
    completed: false,
    cardBg: 'from-purple-50 to-fuchsia-50',
    badgeClass: 'text-[#6C2BD9]',
    barClass: 'bg-[#6C2BD9]',
  },
  {
    badge: 'JFT',
    title: 'Japan Foundation Test',
    progress: 45,
    completed: false,
    cardBg: 'from-emerald-50 to-teal-50',
    badgeClass: 'text-[#0D9488]',
    barClass: 'bg-[#14B8A6]',
  },
  {
    badge: 'SSW 介護',
    title: 'SSW - Caregiver (Kaigo)',
    progress: 30,
    completed: false,
    cardBg: 'from-rose-50 to-orange-50',
    badgeClass: 'text-[#E11D48]',
    barClass: 'bg-[#F43F5E]',
  },
] as const;

const RECOMMENDED_ITEMS = [
  {
    title: '文法まとめ',
    subtitle: '(N4 Grammar Review)',
    Icon: BookOpen,
    iconBg: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'JFT 模擬試験',
    subtitle: '(JFT Mock Test)',
    Icon: FileCheck2,
    iconBg: 'bg-sky-50 text-[#0B5FFF]',
  },
  {
    title: 'SSW 介護の基礎',
    subtitle: '(Care Work Basics)',
    Icon: HeartHandshake,
    iconBg: 'bg-rose-50 text-rose-500',
  },
  {
    title: '会話練習',
    subtitle: '(Conversation Practice)',
    Icon: MessageSquare,
    iconBg: 'bg-purple-50 text-[#6C2BD9]',
  },
] as const;

const INITIAL_GOALS = [
  { id: 'theory', label: 'Learn Theory (15 min)', done: true },
  { id: 'practice', label: 'Practice Questions (20 min)', done: true },
  { id: 'vocab', label: 'Vocabulary Review (10 min)', done: false },
  { id: 'mock', label: 'Mock Test (15 min)', done: false },
] as const;

const RECENT_PRACTICE = [
  {
    title: '文法 (Grammar)',
    meta: 'N4 • 10 Questions',
    score: '90%',
    badgeClass: 'bg-emerald-50 text-emerald-700',
    iconBg: 'bg-blue-50 text-[#0B5FFF]',
    Icon: GraduationCap,
  },
  {
    title: '語彙 (Vocabulary)',
    meta: 'N4 • 10 Questions',
    score: '80%',
    badgeClass: 'bg-teal-50 text-teal-700',
    iconBg: 'bg-purple-50 text-[#6C2BD9]',
    Icon: BookOpen,
  },
  {
    title: '読解 (Reading)',
    meta: 'N4 • 5 Questions',
    score: '60%',
    badgeClass: 'bg-amber-50 text-amber-700',
    iconBg: 'bg-indigo-50 text-indigo-600',
    Icon: Layers,
  },
] as const;

export function UserDashboardPage() {
  const user = useAuthStore((state) => state.user);
  const displayName = user?.displayName ?? 'Sahan Abeysinghe';
  const firstName = displayName.split(' ')[0] ?? displayName;
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const [goals, setGoals] = useState(
    INITIAL_GOALS.map((g) => ({ id: g.id, label: g.label, done: g.done as boolean })),
  );

  const completedGoalsCount = goals.filter((g) => g.done).length;
  const goalsPercentage = Math.round((completedGoalsCount / goals.length) * 100);

  const toggleGoal = (id: string) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, done: !g.done } : g)));
  };

  return (
    <div className="mx-auto grid max-w-[1440px] gap-5 xl:grid-cols-12">
      {/* Left Profile & Streak Column */}
      <div className="space-y-4 xl:col-span-3">
        {/* Profile Card */}
        <div className="rounded-2xl border border-purple-100/80 bg-white p-5 text-center shadow-xs">
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#6C2BD9] via-[#4F46E5] to-[#0B5FFF] text-2xl font-extrabold text-white ring-4 ring-purple-50">
            {initials || 'U'}
            <span className="absolute right-0 bottom-0 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-white ring-2 ring-white">
              <Star className="h-3.5 w-3.5 fill-current" />
            </span>
          </div>

          <h1 className="mt-3 text-lg font-extrabold text-[#11183C]">{displayName}</h1>
          <p className="text-xs font-semibold text-[#5A6282]">Level 12 • Dedicated Learner</p>

          <div className="mt-4">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFE7FF]">
              <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-[#6C2BD9] to-[#8B5CF6]" />
            </div>
            <p className="mt-1.5 text-xs font-bold text-[#475073]">4,320 / 5,000 XP</p>
          </div>
        </div>

        {/* My Learning Goal Card */}
        <div className="rounded-2xl border border-purple-100/80 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
            <Target className="h-4 w-4 text-[#6C2BD9]" />
            <span>My Learning Goal</span>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#11183C]">Pass JLPT N4</p>
              <p className="text-xs font-medium text-[#5A6282]">Target: Mar 2027</p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2.5">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EFE7FF]">
              <div className="h-full w-[68%] rounded-full bg-[#6C2BD9]" />
            </div>
            <span className="text-xs font-bold text-[#475073]">68%</span>
          </div>
        </div>

        {/* Study Streak Card */}
        <div className="rounded-2xl border border-purple-100/80 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
            <Flame className="h-4 w-4 fill-[#FF7A00] text-[#FF7A00]" />
            <span>Study Streak</span>
          </div>

          <div className="my-3 rounded-xl bg-gradient-to-b from-amber-50/70 to-orange-50/40 py-2.5 text-center">
            <p className="text-2xl font-extrabold text-[#D97706]">23</p>
            <p className="text-[11px] font-bold text-[#5A6282]">Days</p>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {STREAK_DAYS.map((item) => (
              <div key={item.day} className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-semibold text-[#5A6282]">{item.day}</span>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    item.done
                      ? 'bg-[#6C2BD9] text-white'
                      : 'border border-dashed border-slate-300 bg-slate-50 text-transparent'
                  }`}
                >
                  <Check className="h-3 w-3" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="rounded-2xl border border-purple-100/80 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
            <Gamepad2 className="h-4 w-4 text-[#6C2BD9]" />
            <span>Quick Actions</span>
          </div>

          <div className="mt-3 space-y-2">
            <Button className="w-full justify-start rounded-xl bg-[#6C2BD9] text-xs font-bold text-white hover:bg-[#5B21B6]">
              <Play className="mr-2 h-3.5 w-3.5 fill-current" />
              Start Quick Practice
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start rounded-xl border-slate-200 bg-[#FAF9FE] text-xs font-bold text-[#11183C] hover:bg-[#F3ECFF]"
            >
              <BookOpen className="mr-2 h-3.5 w-3.5 text-[#6C2BD9]" />
              Read Theory
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start rounded-xl border-slate-200 bg-[#FAF9FE] text-xs font-bold text-[#11183C] hover:bg-[#F3ECFF]"
            >
              <Download className="mr-2 h-3.5 w-3.5 text-[#0B5FFF]" />
              Download Materials
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start rounded-xl border-slate-200 bg-[#FAF9FE] text-xs font-bold text-[#11183C] hover:bg-[#F3ECFF]"
            >
              <Calendar className="mr-2 h-3.5 w-3.5 text-[#FF7A00]" />
              Book Mock Exam
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-5 xl:col-span-9">
        {/* Welcome Hero Banner (CSS/vector only, no images) */}
        <div className="relative overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-r from-[#EFE7FF] via-[#F3EEFF] to-[#E6F0FF] p-6 shadow-xs sm:p-7">
          <div className="pointer-events-none absolute -top-12 -right-12 h-52 w-52 rounded-full bg-[#6C2BD9]/10 blur-2xl" />
          <div className="pointer-events-none absolute right-12 -bottom-16 h-44 w-44 rounded-full bg-[#0B5FFF]/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-[#6C2BD9] shadow-2xs">
                <span className="rounded-full bg-[#6C2BD9] px-2 py-0.5 text-[10px] text-white">
                  ようこそ!
                </span>
                <span>Welcome back, {firstName}!</span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#11183C] sm:text-3xl">
                Let&apos;s Continue Your Japanese Learning Journey!
              </h2>
              <p className="mt-2 text-sm text-[#475073]">
                Practice, learn, and get ready for N5, N4, JFT and SSW with Knowmili.
              </p>

              <Button className="mt-4 rounded-xl bg-[#6C2BD9] px-5 text-xs font-bold text-white shadow-sm shadow-purple-500/25 hover:bg-[#5B21B6]">
                <Play className="mr-2 h-3.5 w-3.5 fill-current" />
                Continue Learning
              </Button>
            </div>

            {/* Clean Vector/Typography Accent Card (no raster images) */}
            <div className="hidden shrink-0 rounded-2xl border border-white/80 bg-white/75 p-4 backdrop-blur-xs md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#6C2BD9] to-[#0B5FFF] text-lg font-extrabold text-white">
                  N4
                </div>
                <div>
                  <p className="text-xs font-bold text-[#6C2BD9]">Active Track</p>
                  <p className="text-sm font-extrabold text-[#11183C]">JLPT N4 • Lesson 08</p>
                  <p className="text-[11px] font-medium text-[#5A6282]">Next milestone: +120 XP</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Column Summary Stats Strip */}
        <div className="grid gap-3 rounded-2xl border border-purple-100/80 bg-white p-4 shadow-xs sm:grid-cols-2 lg:grid-cols-5">
          {SUMMARY_STATS.map((stat) => {
            const Icon = stat.Icon;
            return (
              <div key={stat.label} className="flex items-center gap-3 px-2 py-1">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#11183C]">{stat.value}</p>
                  <p className="text-[11px] font-medium text-[#5A6282]">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lower 2-Column Content Split */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Center Column */}
          <div className="space-y-5 lg:col-span-8">
            {/* Continue Learning */}
            <div className="rounded-2xl border border-purple-100/80 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
                  <Play className="h-4 w-4 fill-[#6C2BD9] text-[#6C2BD9]" />
                  <span>Continue Learning</span>
                </div>
                <button type="button" className="text-xs font-bold text-[#6C2BD9] hover:underline">
                  View All Courses &rarr;
                </button>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-purple-100 bg-[#FAF8FF] p-4 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-4">
                  <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C2AE8] to-[#0B5FFF] text-2xl font-extrabold text-white shadow-sm">
                    N4
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-extrabold text-[#11183C]">JLPT N4 - Core Course</h3>
                    <p className="mt-0.5 text-xs font-medium text-[#5A6282]">
                      Lesson 08: 文法 (Grammar) - ~ています
                    </p>
                    <div className="mt-3 flex items-center gap-2.5">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E9DFFF]">
                        <div className="h-full w-[60%] rounded-full bg-[#6C2BD9]" />
                      </div>
                      <span className="text-xs font-bold text-[#475073]">60%</span>
                    </div>
                  </div>
                </div>

                <Button
                  asChild
                  className="shrink-0 rounded-xl bg-[#6C2BD9] px-5 text-xs font-bold text-white hover:bg-[#5B21B6]"
                >
                  <Link to="/play/n4-lesson-08">
                    Continue
                    <ChevronRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* My Courses */}
            <div className="rounded-2xl border border-purple-100/80 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
                  <BookOpen className="h-4 w-4 text-[#6C2BD9]" />
                  <span>My Courses</span>
                </div>
                <button type="button" className="text-xs font-bold text-[#6C2BD9] hover:underline">
                  View All &rarr;
                </button>
              </div>

              <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {MY_COURSES.map((course) => (
                  <div
                    key={course.title}
                    className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-3 shadow-2xs transition hover:border-purple-200 hover:shadow-sm"
                  >
                    <div>
                      <div
                        className={`relative flex h-20 items-center justify-center rounded-lg bg-gradient-to-br ${course.cardBg}`}
                      >
                        <span className={`text-xl font-extrabold ${course.badgeClass}`}>
                          {course.badge}
                        </span>
                        {course.completed && (
                          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] text-white ring-2 ring-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-xs font-extrabold text-[#11183C]">{course.title}</h3>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${course.barClass}`}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#5A6282]">
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended for You */}
            <div className="rounded-2xl border border-purple-100/80 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>Recommended for You</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {RECOMMENDED_ITEMS.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#FAF9FE] p-3 text-left transition hover:border-purple-200 hover:bg-[#F5F0FF]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#11183C]">
                            {item.title}
                          </p>
                          <p className="truncate text-[10px] font-medium text-[#5A6282]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Today's Goal & Recent Practice */}
          <div className="space-y-5 lg:col-span-4">
            {/* Today's Goal */}
            <div className="rounded-2xl border border-purple-100/80 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
                <Target className="h-4 w-4 text-[#6C2BD9]" />
                <span>Today&apos;s Goal</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#5A6282]">
                {completedGoalsCount} of {goals.length} completed
              </p>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EFE7FF]">
                <div
                  className="h-full rounded-full bg-[#6C2BD9] transition-all"
                  style={{ width: `${goalsPercentage}%` }}
                />
              </div>

              <div className="mt-4 space-y-2.5">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => toggleGoal(goal.id)}
                    className="flex w-full items-center justify-between rounded-xl p-2 text-left transition hover:bg-[#FAF8FF]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full ${
                          goal.done ? 'bg-[#10B981] text-white' : 'border border-slate-300 bg-white'
                        }`}
                      >
                        {goal.done && <Check className="h-3 w-3" />}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          goal.done ? 'text-[#11183C]' : 'text-[#475073]'
                        }`}
                      >
                        {goal.label}
                      </span>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Practice */}
            <div className="rounded-2xl border border-purple-100/80 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#11183C]">
                  <Gamepad2 className="h-4 w-4 text-[#6C2BD9]" />
                  <span>Recent Practice</span>
                </div>
                <button type="button" className="text-xs font-bold text-[#6C2BD9] hover:underline">
                  View All &rarr;
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {RECENT_PRACTICE.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#FAF9FE] p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-[#11183C]">{item.title}</p>
                          <p className="text-[11px] font-medium text-[#5A6282]">{item.meta}</p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${item.badgeClass}`}
                      >
                        {item.score}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
