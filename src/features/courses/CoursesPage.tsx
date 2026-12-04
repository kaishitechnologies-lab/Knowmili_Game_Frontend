import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, BookOpen, CheckCircle2, Gamepad2, Globe2, Lock, Sparkles } from 'lucide-react';
import { env } from '@/config/env';
import { useAuthStore } from '@/stores/auth.store';

interface PublicCourse {
  id: string;
  countryCode: string;
  code: string;
  slug: string;
  englishName: string;
  japaneseName?: string;
  shortDescription?: string;
  category: string;
  level: string;
  displayOrder: number;
  status: string;
}

interface PublicCategoryCard {
  id: string;
  title: string;
  badgeLabel: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  accentColor: string;
  countryCode: string;
  displayOrder: number;
  status: string;
}

interface PublicCountry {
  id: string;
  code: string;
  name: string;
  nativeName: string;
  tagline: string;
  flagEmoji?: string;
  accentColor?: string;
  isLocked: boolean;
  status: string;
  displayOrder: number;
}

const DEFAULT_COUNTRIES: PublicCountry[] = [
  {
    id: 'default-jp',
    code: 'JP',
    name: 'Japan',
    nativeName: '日本',
    tagline: 'JLPT, JFT-Basic & SSW Skill Tests',
    isLocked: false,
    status: 'PUBLISHED',
    displayOrder: 1,
  },
  {
    id: 'default-kr',
    code: 'KR',
    name: 'South Korea',
    nativeName: '대한민국',
    tagline: 'EPS-TOPIK & Korean Language',
    isLocked: true,
    status: 'PUBLISHED',
    displayOrder: 2,
  },
  {
    id: 'default-de',
    code: 'DE',
    name: 'Germany',
    nativeName: 'Deutschland',
    tagline: 'Goethe A1–B2 & Ausbildung Prep',
    isLocked: true,
    status: 'PUBLISHED',
    displayOrder: 3,
  },
  {
    id: 'default-au',
    code: 'AU',
    name: 'Australia',
    nativeName: 'Australia',
    tagline: 'IELTS, PTE & Skilled Migration',
    isLocked: true,
    status: 'PUBLISHED',
    displayOrder: 4,
  },
  {
    id: 'default-uk',
    code: 'UK',
    name: 'United Kingdom',
    nativeName: 'United Kingdom',
    tagline: 'UKVI English & Care Visa Prep',
    isLocked: true,
    status: 'PUBLISHED',
    displayOrder: 5,
  },
  {
    id: 'default-ca',
    code: 'CA',
    name: 'Canada',
    nativeName: 'Canada',
    tagline: 'CELPIP, IELTS & French TEF',
    isLocked: true,
    status: 'PUBLISHED',
    displayOrder: 6,
  },
];

export function CoursesPage() {
  const user = useAuthStore((s) => s.user);
  const [selectedCountry, setSelectedCountry] = useState<string>('JP');

  const { data: countries = DEFAULT_COUNTRIES } = useQuery<PublicCountry[]>({
    queryKey: ['public-catalog-countries'],
    queryFn: async () => {
      const res = await fetch(`${env.VITE_API_BASE_URL}/catalog/countries`);
      if (!res.ok) throw new Error('Failed to load countries');
      return (await res.json()) as PublicCountry[];
    },
    placeholderData: DEFAULT_COUNTRIES,
  });

  const { data: courses = [], isLoading: loadingCourses } = useQuery<PublicCourse[]>({
    queryKey: ['public-catalog-courses'],
    queryFn: async () => {
      const res = await fetch(`${env.VITE_API_BASE_URL}/catalog/courses`);
      if (!res.ok) throw new Error('Failed to load published courses');
      return (await res.json()) as PublicCourse[];
    },
  });

  const { data: categoryCards = [], isLoading: loadingCategories } = useQuery<PublicCategoryCard[]>(
    {
      queryKey: ['public-catalog-course-categories'],
      queryFn: async () => {
        const res = await fetch(`${env.VITE_API_BASE_URL}/catalog/course-categories`);
        if (!res.ok) throw new Error('Failed to load published course categories');
        return (await res.json()) as PublicCategoryCard[];
      },
    },
  );

  const isLoading = loadingCourses || loadingCategories;
  const activeCountryCode = useMemo(() => {
    const match = countries.find((c) => c.code === selectedCountry && !c.isLocked);
    if (match) return match.code;
    const firstOpen = countries.find((c) => !c.isLocked);
    return firstOpen?.code ?? selectedCountry;
  }, [countries, selectedCountry]);

  const countryCategories = categoryCards.filter(
    (c) => (c.countryCode || 'JP').toUpperCase() === activeCountryCode,
  );
  const countryCourses = courses.filter(
    (c) => (c.countryCode || 'JP').toUpperCase() === activeCountryCode,
  );
  const hasItems = countryCategories.length > 0 || countryCourses.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F0FF] via-[#FAF8FF] to-white pb-20">
      {/* Header & Country Selector */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#EFE7FF] px-3.5 py-1.5 text-xs font-bold text-[#7956CF]">
          <Globe2 className="h-3.5 w-3.5" />
          <span>Select Your Destination Country</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#11183C] sm:text-4xl">
          Explore Language &amp; Skill Courses
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#475073] sm:text-base">
          All courses and destination countries below are loaded live from the Knowmili database.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => {
            const countForCountry =
              courses.filter((c) => (c.countryCode || 'JP').toUpperCase() === country.code).length +
              categoryCards.filter((c) => (c.countryCode || 'JP').toUpperCase() === country.code)
                .length;
            const isOpen = !country.isLocked;
            const isSelected = activeCountryCode === country.code;

            return (
              <button
                key={country.code}
                type="button"
                disabled={!isOpen}
                onClick={() => isOpen && setSelectedCountry(country.code)}
                className={`flex items-center justify-between rounded-2xl border-2 p-4 text-left transition ${
                  isOpen
                    ? isSelected
                      ? 'border-[#7956CF] bg-white shadow-md shadow-purple-500/10'
                      : 'border-purple-100 bg-white hover:border-[#7956CF]/50'
                    : 'cursor-not-allowed border-slate-200/80 bg-slate-50/80 opacity-75'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                      isOpen
                        ? 'bg-gradient-to-br from-[#7956CF] to-[#0B5FFF] text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {country.code}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-extrabold text-[#11183C]">{country.name}</h2>
                      <span className="text-xs font-semibold text-[#5A6282]">
                        {country.nativeName}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5A6282]">
                      {countForCountry > 0
                        ? `${countForCountry} Published Item(s)`
                        : country.tagline}
                    </p>
                  </div>
                </div>

                {isOpen ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#2E7D1B]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Open
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                    <Lock className="h-3 w-3" />
                    Locked
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-4 sm:px-6 lg:px-8">
        {/* Section 1: Learners Top Favourites */}
        <section>
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7956CF]">
                <Gamepad2 className="h-3.5 w-3.5" />
                {activeCountryCode} • Practice Tracks
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#11183C]">
                Learners Top Favourites
              </h2>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-5 rounded-2xl border border-purple-100 bg-white p-10 text-center text-sm font-semibold text-[#5A6282]">
              Loading published courses...
            </div>
          ) : !hasItems ? (
            <div className="mt-5 rounded-2xl border border-dashed border-purple-200 bg-white p-10 text-center">
              <BookOpen className="mx-auto h-8 w-8 text-[#7956CF]" />
              <h3 className="mt-3 text-lg font-extrabold text-[#11183C]">
                No Published Courses for {activeCountryCode} Yet
              </h3>
              <p className="mt-1 text-xs text-[#5A6282]">
                Cards added and published in Admin Course Categories or Course Management will
                appear here automatically.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Real Category Cards from Admin Course Categories */}
              {countryCategories.map((card) => (
                <div
                  key={card.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                  style={{ borderTopWidth: '4px', borderTopColor: card.accentColor }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-extrabold text-[#11183C]">{card.title}</h3>
                      <span
                        className="rounded-full px-3 py-1 text-xs font-bold"
                        style={{
                          backgroundColor: `${card.accentColor}1A`,
                          color: card.accentColor,
                        }}
                      >
                        {card.badgeLabel}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A6282]">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    to={(() => {
                      const rawRoute = card.ctaLink || '/courses';
                      const normalized = rawRoute.startsWith('/') ? rawRoute : `/${rawRoute}`;
                      if (!user) {
                        return `/login?redirect=${encodeURIComponent(normalized)}`;
                      }
                      return normalized.startsWith(`/${user.id}/`)
                        ? normalized
                        : `/${user.id}${normalized}`;
                    })()}
                    className="mt-5 inline-flex items-center text-sm font-bold text-[#7956CF] hover:underline"
                  >
                    <span>{card.ctaText}</span>
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              ))}

              {/* Real Courses from Admin All Courses */}
              {countryCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 border-t-[#7956CF] bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-[#11183C]">
                        {course.englishName}
                      </h3>
                      <span className="rounded-full bg-[#F5F0FF] px-3 py-1 text-xs font-bold text-[#7956CF]">
                        {course.level}
                      </span>
                    </div>
                    {course.japaneseName && (
                      <p className="mt-1 text-xs font-semibold text-[#5A6282]">
                        {course.japaneseName}
                      </p>
                    )}
                    {course.shortDescription && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5A6282]">
                        {course.shortDescription}
                      </p>
                    )}
                  </div>
                  <Link
                    to={`/play/${course.slug}`}
                    className="mt-5 inline-flex items-center text-sm font-bold text-[#7956CF] hover:underline"
                  >
                    Start {course.level} <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 2: Learn with Knowmili */}
        <section>
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B5FFF]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Guided Study
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#11183C]">Learn with Knowmili</h2>
            <p className="mt-1 text-sm text-[#5A6282]">
              Combine bite-sized theory, native-language explanations, and game-based practice in
              every course.
            </p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Link
              to="/guide"
              className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-xs transition hover:border-[#7956CF]/40 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F0FF] text-[#7956CF]">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#11183C] group-hover:text-[#7956CF]">
                Interactive Learning Guide
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A6282]">
                Explore grammar, vocabulary, kana, and kanji notes with Sinhala &amp; English
                explanations.
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-[#7956CF]">
                Open Guide <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              to="/dashboard"
              className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-xs transition hover:border-[#7956CF]/40 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0B5FFF]">
                <Gamepad2 className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#11183C] group-hover:text-[#0B5FFF]">
                Gamified Daily Progress
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A6282]">
                Build daily study streaks, earn XP, and review mistakes with smart answer feedback.
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-[#0B5FFF]">
                Go to Dashboard <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              to="/register"
              className="group rounded-2xl border border-purple-100 bg-gradient-to-br from-[#7956CF] to-[#0B5FFF] p-5 text-white shadow-xs transition hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-extrabold">Start Your Free Account</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-purple-100">
                Save your course enrollments, track accuracy, and unlock personalized study goals.
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-bold text-white">
                Get Started <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
