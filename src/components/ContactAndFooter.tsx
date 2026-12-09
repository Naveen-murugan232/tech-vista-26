import React from 'react';
import { Building2, Mail, Phone } from 'lucide-react';
import { EVENT_INFO, NAV_ITEMS } from '../data/eventData';
import { NavbarMascotSVG, RobotContactSVG } from './MascotArtwork';

export const ContactAndFooter: React.FC = () => {
  return (
    <>
      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-b from-[#FAF5FF] to-[#F3E8FF]/80 border-t border-purple-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-purple-200/80 p-6 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#EC4899]">
                    Official Helpdesk
                  </p>
                  <h2 className="mt-1 font-display font-extrabold text-3xl sm:text-4xl text-[#32104F]">
                    GET IN TOUCH
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF5FF] border border-purple-100">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7B2CBF] to-[#9333EA] text-white flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#7B2CBF]">
                        Organising Department
                      </p>
                      <p className="mt-0.5 font-display font-bold text-base sm:text-lg text-[#32104F]">
                        {EVENT_INFO.department}
                      </p>
                      <p className="text-sm font-semibold text-[#32104F]/75">
                        {EVENT_INFO.institution}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a
                      href={`mailto:${EVENT_INFO.officialEmail}`}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF5FF] border border-purple-100 hover:border-[#EC4899] hover:bg-[#FDF2F8]/60 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EC4899] to-[#C026D3] text-white flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#EC4899]">
                          Official Email
                        </p>
                        <p className="mt-0.5 font-bold text-sm text-[#32104F] group-hover:text-[#7B2CBF] break-all">
                          {EVENT_INFO.officialEmail}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`tel:${EVENT_INFO.contactPhone}`}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF5FF] border border-purple-100 hover:border-[#7B2CBF] hover:bg-[#F3E8FF]/60 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7B2CBF] to-[#EC4899] text-white flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#7B2CBF]">
                          Contact Number
                        </p>
                        <p className="mt-0.5 font-display font-bold text-base text-[#32104F] group-hover:text-[#7B2CBF] tabular-nums">
                          {EVENT_INFO.contactPhone}
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="rounded-3xl bg-gradient-to-br from-[#FAF5FF] to-[#FDF2F8] p-4 border border-purple-100 animate-float-gentle">
                  <RobotContactSVG className="w-56 h-52 sm:w-64 sm:h-60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-gradient-to-br from-[#32104F] via-[#4C1D95] to-[#7B2CBF] text-white pt-14 pb-10">
        {/* Subtle floating cartoon stars */}
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="pointer-events-none absolute top-10 right-12 w-7 h-7 text-[#FBCFE8]/35 animate-float-gentle"
        >
          <path
            fill="currentColor"
            d="M16 2L19.8 12.2L30 16L19.8 19.8L16 30L12.2 19.8L2 16L12.2 12.2L16 2Z"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="pointer-events-none absolute bottom-12 left-10 w-6 h-6 text-[#E9D5FF]/30 animate-float-slow"
        >
          <path
            fill="currentColor"
            d="M16 2L19.8 12.2L30 16L19.8 19.8L16 30L12.2 19.8L2 16L12.2 12.2L16 2Z"
          />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <NavbarMascotSVG className="w-10 h-10 shrink-0" />
                <div>
                  <p className="font-display font-extrabold text-xl tracking-tight">
                    {EVENT_INFO.title}
                  </p>
                  <p className="text-xs font-bold tracking-wider text-[#FBCFE8]">
                    {EVENT_INFO.subtitle}
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/80 pt-1">
                Organised by:
                <br />
                <strong className="text-white">{EVENT_INFO.department}</strong>
                <br />
                {EVENT_INFO.institution}
              </p>
            </div>

            <div className="md:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FBCFE8] mb-4">
                Navigation
              </p>
              <nav
                aria-label="Footer navigation"
                className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2.5 text-sm font-semibold text-white/85"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="hover:text-[#FBCFE8] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/75">
            <p>© 2026 TECH VISTA ’26. All Rights Reserved.</p>
            <p>
              {EVENT_INFO.department} · {EVENT_INFO.institution}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
