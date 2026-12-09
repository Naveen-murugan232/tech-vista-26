import React from 'react';
import { motion } from 'motion/react';
import {
  FileSpreadsheet,
  FileText,
  HardDrive,
  Mail,
  Send,
  CalendarClock,
} from 'lucide-react';
import { EVENT_INFO } from '../data/eventData';
import { CartoonCalendarSVG, MascotImage } from './MascotArtwork';

const REQUIRED_EMAIL_DETAILS = [
  'College Name',
  'Selected Topic Name',
  'UG/PG Category',
  'Names of Both Team Members',
];

export const SubmissionAndTimelineSection: React.FC = () => {
  const mailtoHref = `mailto:${EVENT_INFO.officialEmail}?subject=${encodeURIComponent(
    'TECH VISTA ’26 Submission – [College Name] – [UG/PG]'
  )}&body=${encodeURIComponent(
    'College Name:\nSelected Topic Name:\nUG/PG Category:\nNames of Both Team Members:\n\n[Please attach your PowerPoint (.PPT / .PPTX) and AI Prompt Document before sending.]'
  )}`;

  return (
    <>
      {/* SUBMISSION SECTION */}
      <section id="submission" className="py-20 bg-white border-t border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-wider uppercase text-[#EC4899]">
              Official Submission Process
            </p>
            <h2 className="mt-1 font-display font-extrabold text-3xl sm:text-4xl text-[#32104F] [text-wrap:balance]">
              SUBMIT YOUR PRESENTATION
            </h2>
            <p className="mt-2 text-base sm:text-lg text-[#32104F]/80">
              Prepare your files and submit them before the deadline.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            {/* Two Large File Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-3xl bg-gradient-to-br from-[#FAF5FF] to-[#F3E8FF] border border-purple-200 p-7 shadow-sm"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#7B2CBF] to-[#9333EA] text-white flex items-center justify-center">
                    <FileSpreadsheet className="w-6 h-6" />
                  </div>
                  <span className="font-display font-extrabold text-xs tracking-wider text-[#7B2CBF]">
                    FILE 01
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-[#32104F]">
                  PowerPoint Presentation
                </h3>
                <p className="mt-2 text-sm text-[#32104F]/80 leading-relaxed">
                  Accepted formats: <strong className="text-[#32104F]">.PPT / .PPTX</strong>
                </p>
                <p className="mt-1 text-xs text-[#32104F]/70">
                  8–10 slides in English, including the mandatory AI Disclosure Slide immediately
                  before the Thank You slide.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.06 }}
                className="rounded-3xl bg-gradient-to-br from-[#FDF2F8] to-[#FCE7F3]/70 border border-pink-200 p-7 shadow-sm"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#C026D3] text-white flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="font-display font-extrabold text-xs tracking-wider text-[#EC4899]">
                    FILE 02
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-[#32104F]">
                  AI Prompt Document
                </h3>
                <p className="mt-2 text-sm text-[#32104F]/80 leading-relaxed">
                  Separate document containing all actual prompts used.
                </p>
                <p className="mt-1 text-xs text-[#32104F]/70">
                  Must cover content generation, research assistance, slide design, and image
                  generation prompts used by your team.
                </p>
              </motion.div>
            </div>

            {/* Robot Carrying Documents */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-56 sm:w-64 rounded-3xl bg-[#FAF5FF] p-2.5 border border-purple-200/80 shadow-sm animate-float-gentle">
                <MascotImage
                  src="/src/assets/images/robot_submission_mail_1796834030716.jpg"
                  alt="3D cartoon AI robot mascot carrying a document folder and email envelope"
                  className="w-full aspect-square object-cover rounded-2xl"
                  fallbackTitle="Submission Mascot"
                />
              </div>
            </div>
          </div>

          {/* Submission Details & Email Action Panel */}
          <div className="rounded-3xl bg-gradient-to-br from-[#32104F] via-[#581C87] to-[#7B2CBF] text-white p-6 sm:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#FBCFE8]">
                      <CalendarClock className="w-4 h-4 shrink-0" />
                      <span>DEADLINE</span>
                    </div>
                    <p className="mt-1.5 font-display font-extrabold text-xl tabular-nums">
                      {EVENT_INFO.submissionDeadline}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#FBCFE8]">
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>OFFICIAL EMAIL</span>
                    </div>
                    <a
                      href={`mailto:${EVENT_INFO.officialEmail}`}
                      className="mt-1.5 block font-bold text-sm sm:text-base text-white hover:text-[#FBCFE8] underline decoration-[#FBCFE8]/50 underline-offset-4 break-all"
                    >
                      {EVENT_INFO.officialEmail}
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-[#FBCFE8] mb-3">
                    Required Email Information (Participants must mention):
                  </h3>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {REQUIRED_EMAIL_DETAILS.map((detail, idx) => (
                      <li
                        key={detail}
                        className="flex items-center gap-2.5 text-sm sm:text-base font-semibold text-white/95"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#EC4899] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white text-[#32104F] p-6 space-y-4">
                <p className="text-sm text-[#32104F]/85 leading-relaxed">
                  Clicking the button below opens your default email application addressed to{' '}
                  <strong className="break-all">{EVENT_INFO.officialEmail}</strong>. Please attach
                  both your PowerPoint presentation and AI Prompt Document manually before sending.
                </p>

                <a
                  href={mailtoHref}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-display font-bold text-sm text-white bg-gradient-to-r from-[#7B2CBF] to-[#EC4899] hover:from-[#6B21A8] hover:to-[#DB2777] shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#32104F]"
                >
                  <Send className="w-4 h-4" />
                  <span>SEND YOUR SUBMISSION</span>
                </a>

                <div className="flex items-start gap-2.5 pt-2 border-t border-purple-100 text-xs sm:text-sm font-semibold text-[#7B2CBF]">
                  <HardDrive className="w-4 h-4 shrink-0 mt-0.5 text-[#EC4899]" />
                  <span>Remember to carry backup copies of both files on a USB drive.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EVENT TIMELINE */}
      <section
        id="timeline"
        className="py-16 bg-gradient-to-r from-[#FAF5FF] via-[#FDF2F8] to-[#FAF5FF] border-t border-purple-100"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-wider uppercase text-[#7B2CBF]">
              Mark Your Calendar
            </p>
            <h2 className="mt-1 font-display font-extrabold text-3xl sm:text-4xl text-[#32104F]">
              IMPORTANT DATES
            </h2>
          </div>

          {/* Horizontal on desktop, Vertical on mobile */}
          <div className="relative flex flex-col md:flex-row items-stretch justify-center gap-6 md:gap-10">
            {/* Connector Line on Desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-1 -translate-y-1/2 bg-gradient-to-r from-[#EC4899] to-[#7B2CBF] rounded-full opacity-35"
            />

            {/* DATE 01 */}
            <div className="relative flex-1 rounded-3xl bg-white border border-pink-200 p-6 sm:p-7 shadow-sm flex items-center gap-5">
              <CartoonCalendarSVG day="18" accent="pink" />
              <div>
                <span className="text-xs font-extrabold tracking-wider text-[#EC4899]">
                  DATE 01
                </span>
                <p className="mt-0.5 font-display font-extrabold text-xl sm:text-2xl text-[#32104F] tabular-nums">
                  {EVENT_INFO.submissionDeadline}
                </p>
                <p className="mt-1 text-sm font-bold text-[#32104F]/75">Submission Deadline</p>
              </div>
            </div>

            {/* DATE 02 */}
            <div className="relative flex-1 rounded-3xl bg-white border border-purple-200 p-6 sm:p-7 shadow-sm flex items-center gap-5">
              <CartoonCalendarSVG day="22" accent="purple" />
              <div>
                <span className="text-xs font-extrabold tracking-wider text-[#7B2CBF]">
                  DATE 02
                </span>
                <p className="mt-0.5 font-display font-extrabold text-xl sm:text-2xl text-[#32104F] tabular-nums">
                  {EVENT_INFO.competitionDate}
                </p>
                <p className="mt-1 text-sm font-bold text-[#32104F]/75">Competition Day</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
