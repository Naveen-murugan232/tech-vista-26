import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpenCheck, Calendar, Clock } from 'lucide-react';
import { EVENT_INFO } from '../data/eventData';
import { MascotImage } from './MascotArtwork';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 bg-gradient-to-br from-[#FAF5FF] via-[#F3E8FF] to-[#FCE7F3] animate-hero-gradient"
    >
      {/* Soft pastel geometric background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#E9D5FF]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#FBCFE8]/60 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Event Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-bold tracking-wide text-[#7B2CBF]">
                {EVENT_INFO.department} · {EVENT_INFO.institution}
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] tracking-tight text-[#32104F] [text-wrap:balance]">
                {EVENT_INFO.title}
              </h1>
              <p className="font-display font-bold text-lg sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#7B2CBF] via-[#C026D3] to-[#EC4899]">
                {EVENT_INFO.subtitle}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#32104F]/80 leading-relaxed max-w-xl">
              An official university-level technical presentation challenge celebrating emerging AI
              innovation, structured technical storytelling, and responsible AI-assisted slide design.
            </p>

            {/* Two Important Date Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <div className="rounded-2xl bg-white border border-purple-200/80 p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#7B2CBF]">
                  <Calendar className="w-4 h-4 shrink-0 text-[#EC4899]" />
                  <span>COMPETITION DATE</span>
                </div>
                <p className="mt-1.5 font-display font-extrabold text-lg sm:text-xl text-[#32104F] tabular-nums">
                  {EVENT_INFO.competitionDate}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-pink-200/90 p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#C026D3]">
                  <Clock className="w-4 h-4 shrink-0 text-[#EC4899]" />
                  <span>SUBMISSION DEADLINE</span>
                </div>
                <p className="mt-1.5 font-display font-extrabold text-lg sm:text-xl text-[#32104F] tabular-nums">
                  {EVENT_INFO.submissionDeadline}
                </p>
              </div>
            </div>

            {/* Categories metadata line (clean unboxed text) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-[#32104F]/85">
              <span className="text-[#7B2CBF]">Categories:</span>
              <span>UNDERGRADUATE (UG)</span>
              <span aria-hidden="true" className="text-[#EC4899]">|</span>
              <span>POSTGRADUATE (PG)</span>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#ug-topics"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#7B2CBF] to-[#EC4899] hover:from-[#6B21A8] hover:to-[#DB2777] shadow-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#32104F]"
              >
                <span>EXPLORE TOPICS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#rules"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-[#32104F] bg-white border border-purple-300 hover:bg-[#FAF5FF] hover:border-[#7B2CBF] shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]"
              >
                <BookOpenCheck className="w-4 h-4 text-[#7B2CBF]" />
                <span>VIEW RULES</span>
              </a>
            </div>
          </motion.div>

          {/* Right: 3D Cartoon AI Robot Mascot Holding Laptop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-xl animate-float-slow">
              {/* Gentle floating 3D star accents */}
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="hidden sm:block absolute -top-4 -left-3 w-8 h-8 text-[#EC4899] animate-float-gentle z-10"
              >
                <path
                  fill="currentColor"
                  d="M16 2L19.8 12.2L30 16L19.8 19.8L16 30L12.2 19.8L2 16L12.2 12.2L16 2Z"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="hidden sm:block absolute -bottom-3 -right-2 w-7 h-7 text-[#7B2CBF] animate-float-gentle z-10"
              >
                <path
                  fill="currentColor"
                  d="M16 2L19.8 12.2L30 16L19.8 19.8L16 30L12.2 19.8L2 16L12.2 12.2L16 2Z"
                />
              </svg>

              <div className="rounded-3xl overflow-hidden bg-white p-2.5 border border-purple-200/80 shadow-xl shadow-purple-900/10">
                <MascotImage
                  src="/src/assets/images/robot_hero_laptop_1796834028890.jpg"
                  alt="3D cartoon purple and pink AI robot mascot holding a laptop with floating presentation slides"
                  className="w-full aspect-[4/3] object-cover rounded-2xl"
                  fallbackTitle="TECH VISTA ’26 AI Mascot"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
