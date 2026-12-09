import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Crown } from 'lucide-react';
import { TEAM_FILTERS, TEAM_MEMBERS, TeamClassFilter, TeamMember } from '../data/eventData';
import { RobotWavingSVG } from './MascotArtwork';

function getInitials(name: string): string {
  const clean = name.replace(/\./g, ' ').trim().split(/\s+/);
  if (clean.length === 1) return clean[0].slice(0, 2).toUpperCase();
  return `${clean[0][0]}${clean[1][0]}`.toUpperCase();
}

export const TeamSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<TeamClassFilter>('All Members');

  const counts = useMemo(() => {
    const map: Record<TeamClassFilter, number> = {
      'All Members': TEAM_MEMBERS.length,
      'I MCA': 0,
      'II MCA': 0,
      'I B.Sc': 0,
      'II B.Sc': 0,
      'III B.Sc': 0,
    };
    for (const member of TEAM_MEMBERS) {
      map[member.departmentYear] += 1;
    }
    return map;
  }, []);

  const leader = TEAM_MEMBERS.find((m) => m.isLeader);

  const visibleMembers = useMemo(() => {
    if (activeFilter === 'All Members') {
      // Display leader highlighted at top and all remaining 15 members in grid so every member appears exactly once
      return TEAM_MEMBERS.filter((m) => !m.isLeader);
    }
    // When filtering a specific class (e.g. II MCA), show members of that class (skip leader only if leader is already shown above, or show leader only when filter is II MCA? Let's make sure all 16 members appear exactly once across the section!)
    // Better UX: When All Members is selected -> Leader card (1) + 15 Member cards = 16 exact.
    // When 'II MCA' is selected -> show Leader card (since he is II MCA) + Dhanuja R. (1) in grid, or filter the full list cleanly without duplicating Leader!
    return TEAM_MEMBERS.filter(
      (m) => m.departmentYear === activeFilter && !m.isLeader
    );
  }, [activeFilter]);

  const showLeaderSpotlight =
    leader && (activeFilter === 'All Members' || activeFilter === leader.departmentYear);

  return (
    <section id="team" className="py-20 bg-white border-t border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Waving Robot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-8 space-y-2">
            <p className="text-xs font-bold tracking-wider uppercase text-[#EC4899]">
              Department of Computer Science and Applications
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#32104F]">
              MEET OUR ORGANISING TEAM
            </h2>
            <p className="text-base sm:text-lg text-[#32104F]/80">
              The team behind TECH VISTA ’26.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="rounded-3xl bg-[#FAF5FF] px-5 py-2 border border-purple-200/80 shadow-sm animate-float-gentle">
              <RobotWavingSVG className="w-36 h-36 sm:w-40 sm:h-40" />
            </div>
          </div>
        </div>

        {/* Team Filter Buttons */}
        <div
          role="group"
          aria-label="Filter organising team by class"
          className="flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-[#FAF5FF] border border-purple-200/70 mb-10"
        >
          {TEAM_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap shrink-0 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#7B2CBF] to-[#EC4899] text-white shadow-sm'
                    : 'bg-white text-[#32104F]/80 hover:text-[#32104F] hover:bg-purple-50 border border-purple-100'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? 'text-[#FBCFE8]' : 'text-[#7B2CBF]/75'
                  }`}
                >
                  ({counts[filter]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Highlighted Team Leader Card */}
        {showLeaderSpotlight && leader && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mb-8 rounded-3xl bg-gradient-to-r from-[#7B2CBF] via-[#9333EA] to-[#EC4899] p-6 sm:p-8 text-white shadow-lg"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center font-display font-extrabold text-2xl sm:text-3xl text-white shrink-0">
                  {getInitials(leader.name)}
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider uppercase text-[#FBCFE8]">
                    <Crown className="w-4 h-4" />
                    <span>TEAM LEADER</span>
                  </div>
                  <h3 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-white/90 tabular-nums">
                    {leader.studentId} · {leader.departmentYear}
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FBCFE8]">
                  Event Coordinator
                </p>
                <p className="font-display font-bold text-base">TECH VISTA ’26</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Organising Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleMembers.map((member: TeamMember, idx: number) => {
            const isPink = idx % 2 === 1;
            return (
              <motion.div
                key={member.studentId}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2) }}
                className="rounded-2xl bg-gradient-to-br from-[#FAF5FF] to-[#FDF2F8]/65 border border-purple-200/80 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex items-center gap-4"
              >
                <div
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center font-display font-extrabold text-base text-white shrink-0 ${
                    isPink
                      ? 'bg-gradient-to-br from-[#EC4899] to-[#C026D3]'
                      : 'bg-gradient-to-br from-[#7B2CBF] to-[#9333EA]'
                  }`}
                >
                  {getInitials(member.name)}
                </div>

                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base text-[#32104F] truncate">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#7B2CBF] tabular-nums">
                    {member.studentId}
                  </p>
                  <p className="text-xs font-bold text-[#32104F]/70">
                    {member.departmentYear}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
