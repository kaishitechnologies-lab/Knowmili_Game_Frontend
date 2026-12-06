import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  HardHat,
  Volume2,
  VolumeX,
} from 'lucide-react';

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

const TRACKS = [
  {
    id: 'n5',
    title: 'Japanese Language N5',
    subtitle: 'Beginner • JLPT N5',
    description:
      'Master Hiragana, Katakana, essential Kanji, and everyday grammar through bite-sized interactive games.',
    badge: 'Most Popular',
    gradient: 'from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A]',
    cardBg: 'bg-[#EFF6FF] hover:bg-[#DBEAFE]',
    iconColor: 'text-[#2563EB]',
    Icon: ToriiIcon,
    to: '/courses',
  },
  {
    id: 'n4',
    title: 'Japanese Language N4',
    subtitle: 'Elementary • JLPT N4',
    description:
      'Level up your reading, listening, and conversational fluency with real exam-style challenges.',
    badge: 'Intermediate Prep',
    gradient: 'from-[#F97316] via-[#EA580C] to-[#9A3412]',
    cardBg: 'bg-[#FFF1E6] hover:bg-[#FFE6D4]',
    iconColor: 'text-[#F97316]',
    Icon: ToriiIcon,
    to: '/courses',
  },
  {
    id: 'ssw',
    title: 'Japan SSW Categories',
    subtitle: 'Specified Skilled Worker',
    description:
      'Targeted vocabulary, workplace scenarios, and skill-test simulations for every SSW industry track.',
    badge: 'Career Ready',
    gradient: 'from-[#16A34A] via-[#15803D] to-[#14532D]',
    cardBg: 'bg-[#E6F8EE] hover:bg-[#D9F3E4]',
    iconColor: 'text-[#16A34A]',
    Icon: HardHat,
    to: '/courses',
  },
  {
    id: 'jft',
    title: 'JFT',
    subtitle: 'Japan Foundation Test',
    description:
      'Timed mock exams and practical communication drills designed to help you pass JFT-Basic with confidence.',
    badge: 'Exam Focused',
    gradient: 'from-[#6C2BD9] via-[#5B21B6] to-[#3B0764]',
    cardBg: 'bg-[#F3ECFF] hover:bg-[#ECE1FF]',
    iconColor: 'text-[#6C2BD9]',
    Icon: FileCheck2,
    to: '/courses',
  },
] as const;

export function StudentHomePage() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const activeTrack = TRACKS[activeTrackIndex] ?? TRACKS[0];

  const handlePrevTrack = () => {
    setActiveTrackIndex((prev) => (prev === 0 ? TRACKS.length - 1 : prev - 1));
  };

  const handleNextTrack = () => {
    setActiveTrackIndex((prev) => (prev === TRACKS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-[#E8EEF7] text-[#0F172A]">
      {/* SECTION 1: Spark-Inspired Crisp White Hero Container */}
      <section className="mx-auto max-w-[1520px] px-2 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-[28px] bg-white p-5 shadow-xl shadow-slate-900/5 sm:rounded-[36px] sm:p-8 lg:p-10">
          {/* Editorial Headline Row */}
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="text-3xl font-light uppercase leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
                LEARN JAPANESE <span className="inline-block text-[#3B5BDB]">✦</span> AND PASS
                <br />
                <span className="mr-2 inline-flex h-8 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#3B5BDB] to-[#748FFC] align-middle text-xs font-bold text-white sm:h-10 sm:w-20">
                  JLPT
                </span>
                YOUR EXAM WITH
                <br />
                KNOWMILI <span className="inline-block text-slate-900">⌘</span>
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pt-2">
              <p className="text-xs font-bold text-slate-900">✦ Game-based learning:</p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500">
                A fun, game-based learning platform for Japanese N5, N4, JFT and all SSW (Specified
                Skilled Worker) categories.
              </p>
            </div>
          </div>

          {/* Signature Horizontal Bento Strip (01 - 06) */}
          <div className="mt-8 flex flex-col gap-3 lg:h-[310px] lg:flex-row">
            {/* 01: Wide 3D Visual Card */}
            <Link
              to="/courses"
              className="group relative flex-1 overflow-hidden rounded-[24px] bg-[#1D5CFF] p-5 text-white lg:flex-[2.4]"
            >
              <img
                src="/images/knowmili-3d-bg.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132B7A]/70 via-transparent to-[#1D5CFF]/30" />

              {/* Floating Outline Pills */}
              <div className="relative z-10 flex max-w-xs flex-wrap gap-1.5">
                {['JLPT N5', 'JLPT N4', 'JFT-Basic', 'SSW', 'Kanji Games', 'Mock Exams'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/45 bg-white/15 px-3 py-1 text-[10px] font-semibold backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              {/* 3D Mascot */}
              <img
                src="/images/knowmili-3d-character.png"
                alt="Knowmili 3D Mascot"
                className="pointer-events-none absolute right-4 bottom-2 z-10 h-44 w-auto object-contain drop-shadow-xl sm:h-52"
              />

              {/* Bottom Caption + 01 Badge */}
              <div className="relative z-10 mt-28 flex items-center justify-between lg:mt-36">
                <span className="text-xs font-semibold text-white/95">
                  Game-based learning, real exam progress
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-extrabold text-slate-900 shadow-sm">
                  01
                </span>
              </div>
            </Link>

            {/* 02: Vertical Royal Blue Pill */}
            <Link
              to="/courses"
              className="hidden flex-col items-center justify-between rounded-[24px] bg-[#3B5BDB] py-5 text-white transition hover:bg-[#2F4AC0] lg:flex lg:w-14"
            >
              <span />
              <span className="-rotate-90 whitespace-nowrap text-xs font-bold tracking-wider">
                JLPT N5
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-extrabold text-slate-900">
                02
              </span>
            </Link>

            {/* 03: Vertical Soft Periwinkle Pill */}
            <Link
              to="/courses"
              className="hidden flex-col items-center justify-between rounded-[24px] bg-[#BAC8E8] py-5 text-slate-800 transition hover:bg-[#A6B8E0] lg:flex lg:w-14"
            >
              <span />
              <span className="-rotate-90 whitespace-nowrap text-xs font-bold tracking-wider">
                JLPT N4
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-extrabold text-slate-900">
                03
              </span>
            </Link>

            {/* 04: Medium Feature Card with Floating Explore Circle */}
            <div className="relative flex flex-1 flex-col justify-between overflow-visible rounded-[24px] bg-gradient-to-br from-[#748FFC] via-[#5C7CFA] to-[#91A7FF] p-5 text-white lg:flex-[1.2]">
              <Link
                to="/courses"
                className="absolute -top-4 -right-3 z-20 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[11px] font-bold text-slate-900 shadow-lg transition hover:scale-105"
              >
                Explore &gt;
              </Link>

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-extrabold text-slate-900">
                04
              </span>

              <div className="mt-6">
                <h2 className="text-lg font-bold uppercase leading-tight">
                  PASS YOUR
                  <br />
                  JAPANESE EXAM
                </h2>
                <p className="mt-2 text-[11px] leading-relaxed text-white/90">
                  Interactive drills &amp; multilingual support for every track.
                </p>
                <Link
                  to="/courses"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold text-slate-900 shadow-xs transition hover:bg-slate-100"
                >
                  Explore Now
                  <ArrowRight className="h-3 w-3 rotate-45" />
                </Link>
              </div>
            </div>

            {/* 05: Vertical Royal Blue Pill */}
            <Link
              to="/courses"
              className="hidden flex-col items-center justify-between rounded-[24px] bg-[#3B5BDB] py-5 text-white transition hover:bg-[#2F4AC0] lg:flex lg:w-14"
            >
              <span />
              <span className="-rotate-90 whitespace-nowrap text-xs font-bold tracking-wider">
                SSW
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-extrabold text-slate-900">
                05
              </span>
            </Link>

            {/* 06: Vertical Soft Periwinkle Pill */}
            <Link
              to="/courses"
              className="hidden flex-col items-center justify-between rounded-[24px] bg-[#BAC8E8] py-5 text-slate-800 transition hover:bg-[#A6B8E0] lg:flex lg:w-14"
            >
              <span />
              <span className="-rotate-90 whitespace-nowrap text-xs font-bold tracking-wider">
                JFT-Basic
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-extrabold text-slate-900">
                06
              </span>
            </Link>
          </div>

          {/* Trust Stats Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 text-xs font-semibold text-slate-700">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <span>98% Pass Rate</span>
              <span>Multilingual Support</span>
              <span>18K+ Active Learners</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3B5BDB] text-[10px] font-bold text-white">
                N5
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3B5BDB] text-[10px] font-bold text-white">
                N4
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3B5BDB] text-[10px] font-bold text-white">
                SSW
              </span>
            </div>
          </div>

          {/* Bottom Insights / Tracks Row */}
          <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-xl font-medium leading-snug text-slate-900 sm:text-2xl">
                Fueling fluency
                <br />
                with game insights
              </h2>
              <Link
                to="/courses"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#3B5BDB] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#2F4AC0]"
              >
                Start learning
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
              {TRACKS.map((track) => {
                const Icon = track.Icon;
                return (
                  <Link
                    key={track.id}
                    to={track.to}
                    className="flex items-center gap-3 rounded-2xl bg-[#F4F6FA] p-4 transition hover:bg-[#EAEFF8]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#3B5BDB] shadow-xs">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium text-slate-500">
                        {track.title}
                      </p>
                      <p className="text-sm font-extrabold text-slate-900">{track.subtitle}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BrainWave-Style Asymmetric Bento Showcase */}
      <section className="mx-auto max-w-[1520px] px-2 py-8 sm:px-4 sm:py-10">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Column: 2 Stacked White Cards */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {/* Top White Card */}
            <div className="flex flex-1 flex-col justify-between rounded-[28px] bg-white p-7 shadow-sm sm:p-9">
              <div>
                <h2 className="text-3xl font-normal leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem]">
                  Unleash Your
                  <br />
                  Japanese With
                  <br />
                  Knowmili
                  <br />
                  Learning
                </h2>
                <p className="mt-4 text-sm font-semibold text-slate-800">
                  Experience the next frontier of exam preparation.
                </p>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500">
                  Switch between JLPT N5, N4, JFT, and Japan SSW categories. Every track combines
                  gamified drills with real exam-format questions.
                </p>
              </div>

              <div className="mt-7">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-3 rounded-full bg-slate-950 py-1.5 pr-1.5 pl-5 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  <span>Explore Courses</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-slate-950">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Bottom White Card */}
            <div className="flex flex-col items-start gap-5 rounded-[28px] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
              <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#C7D2FE] via-[#A5B4FC] to-[#818CF8] sm:h-32 sm:w-36">
                <img
                  src="/images/knowmili-3d-bg.png"
                  alt="Knowmili 3D Learning"
                  className="h-full w-full object-cover opacity-90"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold leading-snug text-slate-900">
                  Game-Based Learning,
                  <br />
                  Real Exam Practice
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  Delve into interactive lessons, elevate your Japanese fluency, and pass with
                  confidence.
                </p>
                <Link
                  to="/learning-guide"
                  className="mt-3 inline-block text-xs font-bold text-slate-900 underline underline-offset-4 hover:text-[#3B5BDB]"
                >
                  Learn more
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Tall Gradient 3D Visual Card */}
          <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#A5C4F7] via-[#8B9CF6] to-[#7C6FF0] p-6 text-white shadow-sm sm:p-8 lg:col-span-6">
            {/* Centered 3D Brain */}
            <div className="relative z-10 flex flex-1 items-center justify-center py-4">
              <img
                src="/images/knowmili-3d-brain.png"
                alt="Knowmili 3D Brain"
                className="h-64 w-auto object-contain drop-shadow-[0_24px_32px_rgba(30,27,75,0.3)] sm:h-80"
              />
            </div>

            {/* Bottom Glassmorphic Overlay Card */}
            <div className="relative z-20 rounded-2xl border border-white/35 bg-white/15 p-5 backdrop-blur-md sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-white sm:text-2xl">
                    {activeTrack.title}
                    <br />
                    <span className="text-white/85">{activeTrack.subtitle}</span>
                  </h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85">
                    {activeTrack.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    aria-label="Previous track"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white transition hover:bg-white/30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTrack}
                    aria-label="Next track"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white transition hover:bg-white/30"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GAZET-Style Editorial Feature Showcase */}
      <section className="mx-auto max-w-[1520px] px-2 pb-12 sm:px-4">
        <div className="rounded-[28px] bg-white p-6 shadow-sm sm:rounded-[36px] sm:p-10">
          {/* Top Micro-Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 text-xs text-slate-600">
            <div className="flex items-center gap-6">
              <span className="font-extrabold tracking-tight text-slate-900">KNOWMILI</span>
              <span>#1 Learning platform</span>
            </div>
            <Link
              to="/learning-guide"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-900 hover:text-[#3B5BDB]"
            >
              Read Learning Guide
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Giant Editorial Headline */}
          <div className="mt-8 text-center">
            <h2 className="text-4xl font-normal tracking-tight text-slate-900 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              Everything You Need
            </h2>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              <div className="hidden flex-col items-end gap-1 sm:flex">
                <span className="rounded-full border border-slate-300 px-3 py-0.5 text-[10px] font-medium text-slate-700">
                  Learn
                </span>
                <span className="rounded-full border border-slate-300 px-3 py-0.5 text-[10px] font-medium text-slate-700">
                  Explore with us
                </span>
              </div>
              <span className="text-4xl font-normal tracking-tight text-slate-900 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
                To Pass Exams
              </span>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#D9F99D] text-center text-[10px] font-bold leading-tight text-slate-900 sm:h-16 sm:w-16">
                New
                <br />
                Tracks
              </span>
            </div>
          </div>

          {/* 3-Column Editorial Grid */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            {/* Left Column: Intro + Lime-Green Highlight Card */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              <div>
                <span className="mb-2 inline-block h-2 w-2 rounded-full bg-slate-900" />
                <p className="text-xs leading-relaxed text-slate-600">
                  Welcome to Knowmili — your ideal platform for Japanese N5, N4, JFT and SSW. We
                  combine interactive mini-games with real exam-style practice and multilingual
                  support.
                </p>
              </div>

              <Link
                to="/courses"
                className="group flex flex-col justify-between rounded-2xl bg-[#D9F99D] p-5 text-slate-900 transition hover:bg-[#bef264]"
              >
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border border-slate-900/20 px-2.5 py-0.5 text-[10px] font-bold">
                    New
                  </span>
                </div>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <p className="text-lg font-semibold leading-snug">
                    Start learning
                    <br />
                    Japanese free
                  </p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 shadow-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowRight className="h-4 w-4 -rotate-45" />
                  </span>
                </div>
              </Link>
            </div>

            {/* Middle Column: Numbered 01-04 Feature List */}
            <div className="lg:col-span-4">
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {[
                  { num: '01', title: 'Game-Based Lessons' },
                  { num: '02', title: 'Real Exam Practice' },
                  { num: '03', title: 'Multilingual Support' },
                  { num: '04', title: 'Structured Roadmap' },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="flex items-center justify-between py-3.5 text-xs font-medium text-slate-800"
                  >
                    <span>{item.title}</span>
                    <span className="font-bold text-slate-400">{item.num}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Video Card with Read More Pill */}
            <div className="lg:col-span-4">
              <div className="relative h-56 overflow-hidden rounded-2xl bg-[#F1F5F9] p-4 sm:h-60">
                <video
                  src="/images_hero/Character_brand_introduction_vid…_aad657ff.mp4"
                  autoPlay
                  muted={isVideoMuted}
                  playsInline
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="inline-block rounded-full border border-white/60 bg-white/80 px-3 py-1 text-[10px] font-bold text-slate-900 backdrop-blur-sm">
                      JLPT • JFT • SSW
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsVideoMuted((prev) => !prev)}
                      aria-label={isVideoMuted ? 'Unmute video' : 'Mute video'}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-slate-900 shadow-sm backdrop-blur-sm transition hover:bg-white"
                    >
                      {isVideoMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 shadow-sm">
                      ✦
                    </span>
                    <Link
                      to="/learning-guide"
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-slate-800"
                    >
                      Read more
                      <ArrowRight className="h-3 w-3 -rotate-45" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 & FOOTER: Minimalist Editorial CTA + Giant Faded Wordmark */}
      <footer className="bg-[#FAFAFA] pt-16 pb-8 text-center text-slate-900 sm:pt-24">
        <div className="mx-auto max-w-[1520px] px-4 sm:px-8">
          <h2 className="mx-auto max-w-3xl text-2xl font-medium leading-tight tracking-tight text-slate-400 sm:text-4xl lg:text-[2.75rem]">
            Master Japanese at your own pace
            <br />
            with interactive games built to
            <br />
            <span className="text-slate-950">help you pass with confidence.</span>
          </h2>

          {/* Centered Dark Pill CTA */}
          <div className="mt-8 flex justify-center">
            <Link
              to="/courses"
              className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-b from-slate-800 to-slate-950 py-2 pr-6 pl-2.5 text-left text-white shadow-xl shadow-slate-900/20 transition hover:scale-[1.02]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#DCE8F2]">
                <img
                  src="/images/knowmili-3d-character.png"
                  alt="Knowmili Mascot"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-white">
                  Begin Your Journey
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  JLPT N5, N4, JFT &amp; SSW Prep
                </p>
              </div>
            </Link>
          </div>

          {/* Giant Faded Wordmark */}
          <div className="mt-14 overflow-hidden select-none sm:mt-20">
            <p className="bg-gradient-to-b from-slate-300/80 via-slate-200/50 to-transparent bg-clip-text text-[clamp(4.2rem,17vw,13rem)] font-black leading-[0.85] tracking-tighter text-transparent">
              Knowmili
            </p>
          </div>

          {/* Minimal Bottom Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-6 text-[11px] font-medium text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} KNOWMILI. All rights reserved.</p>
            <div className="flex items-center gap-6 text-slate-700">
              <Link to="/courses" className="hover:text-slate-950">
                Courses
              </Link>
              <Link to="/learning-guide" className="hover:text-slate-950">
                Learning Guide
              </Link>
              <Link to="/login" className="hover:text-slate-950">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
