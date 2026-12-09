import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Layers, MessageSquareQuote, Presentation, Timer, Users } from 'lucide-react';
import { EVENT_HIGHLIGHTS } from '../data/eventData';
import { MascotImage } from './MascotArtwork';

const highlightIcons = {
  categories: Layers,
  'team-size': Users,
  'ai-usage': Cpu,
  'presentation-time': Timer,
  'qa-time': MessageSquareQuote,
  'slide-count': Presentation,
} as const;

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white border-t border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Illustration: Two Students Collaborating with AI Robot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="rounded-3xl bg-gradient-to-br from-[#FAF5FF] to-[#FDF2F8] p-3 border border-purple-200/70 shadow-sm">
              <MascotImage
                src="/src/assets/images/robot_about_students_1796834029012.jpg"
                alt="Two university students collaborating with a 3D cartoon AI robot on a presentation"
                className="w-full aspect-[4/3] object-cover rounded-2xl"
                fallbackTitle="Student & AI Collaboration"
              />
            </div>
          </motion.div>

          {/* About Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="lg:col-span-6 order-1 lg:order-2 space-y-5"
          >
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-[#EC4899]">
                Competition Overview
              </p>
              <h2 className="mt-1 font-display font-extrabold text-3xl sm:text-4xl text-[#32104F] [text-wrap:balance]">
                ABOUT TECH VISTA ’26
              </h2>
            </div>

            <div className="space-y-4 text-[#32104F]/85 text-base leading-relaxed">
              <p>
                <strong>TECH VISTA ’26 – AI-POWERED PPT COMPETITION</strong> is an academic event
                organised by the Department of Computer Science and Applications, Gandhigram Rural
                Institute.
              </p>
              <p>
                The competition encourages students to explore emerging technologies, develop
                innovative ideas, communicate technical knowledge and demonstrate their ability to
                use Artificial Intelligence tools effectively for content creation and presentation
                design.
              </p>
              <p>
                Participants will demonstrate their understanding of selected topics through
                AI-assisted PowerPoint presentations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Event Highlights Grid */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#32104F]">
              Event Highlights
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#32104F]/75">
              Core structure and participation format for every competing team.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EVENT_HIGHLIGHTS.map((item, idx) => {
              const Icon = highlightIcons[item.id];
              const isPink = idx % 2 === 1;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="rounded-2xl bg-[#FAF5FF] border border-purple-200/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                      isPink
                        ? 'bg-gradient-to-br from-[#EC4899] to-[#C026D3] text-white'
                        : 'bg-gradient-to-br from-[#7B2CBF] to-[#9333EA] text-white'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#32104F]">{item.title}</h4>
                  <p className="mt-1.5 text-sm text-[#32104F]/75 leading-relaxed">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
