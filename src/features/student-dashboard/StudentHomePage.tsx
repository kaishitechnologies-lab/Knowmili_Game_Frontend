import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, FileCheck2, HardHat, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

function ToriiIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 6c5 1.5 13 1.5 18 0" />
      <path d="M5 10h14" />
      <path d="M7 6v14" />
      <path d="M17 6v14" />
      <path d="M12 6v4" />
    </svg>
  );
}

const CATEGORY_CARDS = [
  {
    title: 'Japanese Language N5',
    subtitle: 'Beginner • JLPT N5',
    cardBg: 'bg-[#F3ECFF] hover:bg-[#ECE1FF]',
    iconColor: 'text-[#6C2BD9]',
    Icon: ToriiIcon,
    to: '/courses',
  },
  {
    title: 'Japanese Language N4',
    subtitle: 'Elementary • JLPT N4',
    cardBg: 'bg-[#FFF1E6] hover:bg-[#FFE6D4]',
    iconColor: 'text-[#F97316]',
    Icon: ToriiIcon,
    to: '/courses',
  },
  {
    title: 'Japan SSW Categories',
    subtitle: 'Specified Skilled Worker',
    cardBg: 'bg-[#E6F8EE] hover:bg-[#D9F3E4]',
    iconColor: 'text-[#16A34A]',
    Icon: HardHat,
    to: '/courses',
  },
  {
    title: 'JFT',
    subtitle: 'Japan Foundation Test',
    cardBg: 'bg-[#E9F3FF] hover:bg-[#DCEBFF]',
    iconColor: 'text-[#0B5FFF]',
    Icon: FileCheck2,
    to: '/courses',
  },
] as const;

export function StudentHomePage() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#F5F0FF] via-[#FAF8FF] to-[#F3ECFF]">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8 lg:pt-12 lg:pb-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Hero Column */}
          <div className="relative z-10 lg:col-span-6">
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#11183C] sm:text-5xl lg:text-[3.35rem]">
              Learn Japanese &amp;
              <br />
              Pass Your Exam with
              <br />
              <span className="text-[#6C2BD9]">Know</span>
              <span className="text-[#0B5FFF]">mili</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#475073] sm:text-lg">
              A fun, game-based learning platform for Japanese N5, N4, JFT and all SSW (Specified
              Skilled Worker) categories.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                asChild
                className="h-12 rounded-xl bg-[#6C2BD9] px-7 text-sm font-bold text-white shadow-md shadow-purple-500/25 hover:bg-[#5B21B6]"
              >
                <Link to="/courses">
                  Start Learning Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#333B61] sm:text-sm">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 fill-[#22C55E] text-white" />
                <span>Game-based Learning</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 fill-[#22C55E] text-white" />
                <span>Real Exam Practice</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 fill-[#22C55E] text-white" />
                <span>Multilingual Support</span>
              </div>
            </div>
          </div>

          {/* Right Hero Mascot & Scenery Column */}
          <div className="relative lg:col-span-6">
            {/* Floating Speech Bubble */}
            <div className="absolute -top-2 right-2 z-20 flex items-center gap-2.5 rounded-2xl border border-purple-100 bg-white/95 px-4 py-2.5 shadow-lg shadow-purple-900/10 sm:right-6 sm:top-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                <Trophy className="h-4 w-4" />
              </div>
              <div className="text-xs font-extrabold leading-tight text-[#11183C]">
                <p>Learn</p>
                <p>Practice</p>
                <p className="text-[#6C2BD9] underline decoration-amber-400 decoration-2 underline-offset-2">
                  Get Certified!
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="/images/hero-mascot.jpg"
                alt="Knowmili Japanese learning mascot with Mount Fuji and cherry blossoms"
                className="h-auto w-full object-cover [mask-image:radial-gradient(ellipse_92%_90%_at_55%_50%,#000_72%,transparent_100%)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Category Quick-Action Cards */}
      <section id="tracks" className="relative z-10 mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_CARDS.map((card) => {
            const Icon = card.Icon;
            return (
              <Link
                key={card.title}
                to={card.to}
                className={`group flex items-center justify-between rounded-2xl p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${card.cardBg}`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/90 shadow-xs">
                    <Icon className={`h-6 w-6 ${card.iconColor}`} />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#11183C]">{card.title}</h2>
                    <p className="text-xs font-semibold text-[#475073]">{card.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-[#475073] transition-transform group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Subtle Bottom Lavender Wave */}
      <div className="pointer-events-none h-10 w-full bg-gradient-to-r from-[#DFD1FF]/60 via-[#EFE7FF]/40 to-[#DFD1FF]/60 [clip-path:ellipse(70%_100%_at_50%_100%)]" />
    </div>
  );
}
