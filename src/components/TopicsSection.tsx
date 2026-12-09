import React from 'react';
import { motion } from 'motion/react';
import { PG_TOPICS, UG_TOPICS } from '../data/eventData';
import { MascotImage, RobotDataAnalysisSVG, TopicCartoonSVG } from './MascotArtwork';

export const TopicsSection: React.FC = () => {
  return (
    <>
      {/* UNDERGRADUATE (UG) CATEGORY */}
      <section
        id="ug-topics"
        className="py-20 bg-gradient-to-b from-[#FAF5FF] via-[#FDF2F8]/70 to-[#FAF5FF] border-t border-purple-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-bold tracking-wider uppercase text-[#EC4899]">
                5 Official Themes · Undergraduate Track
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#32104F] [text-wrap:balance]">
                UNDERGRADUATE (UG) CATEGORY
              </h2>
              <p className="text-base sm:text-lg text-[#32104F]/80 max-w-2xl">
                Explore the exciting world of emerging technologies.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-48 sm:w-52 rounded-3xl bg-white p-2 border border-pink-200/80 shadow-sm animate-float-gentle">
                <MascotImage
                  src="/src/assets/images/robot_topics_book_1796834028485.jpg"
                  alt="3D cartoon AI robot mascot holding a pink book"
                  className="w-full aspect-square object-cover rounded-2xl"
                  fallbackTitle="UG Topics Mascot"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UG_TOPICS.map((topic, index) => (
              <motion.article
                key={topic.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`rounded-3xl bg-gradient-to-br from-white via-[#FDF2F8]/70 to-[#F3E8FF]/60 border border-pink-200/80 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <TopicCartoonSVG iconKey={topic.iconKey} variant="ug" />
                  <span className="font-display font-extrabold text-xs tracking-wider text-[#EC4899] tabular-nums">
                    {topic.code}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#32104F] leading-snug">
                  {topic.title}
                </h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* POSTGRADUATE (PG) CATEGORY */}
      <section
        id="pg-topics"
        className="py-20 bg-gradient-to-b from-[#FAF5FF] via-[#F3E8FF]/80 to-white border-t border-purple-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-4 flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="rounded-3xl bg-white p-3 border border-purple-200/80 shadow-sm animate-float-gentle">
                <RobotDataAnalysisSVG className="w-52 h-48 sm:w-60 sm:h-52" />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3 order-1 lg:order-2 lg:text-right">
              <p className="text-xs font-bold tracking-wider uppercase text-[#7B2CBF]">
                5 Official Themes · Postgraduate Track
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#32104F] [text-wrap:balance]">
                POSTGRADUATE (PG) CATEGORY
              </h2>
              <p className="text-base sm:text-lg text-[#32104F]/80 lg:ml-auto max-w-2xl">
                Discover advanced concepts shaping the future of Artificial Intelligence.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PG_TOPICS.map((topic, index) => (
              <motion.article
                key={topic.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`rounded-3xl bg-gradient-to-br from-white via-[#F3E8FF]/65 to-[#E9D5FF]/50 border border-purple-200/90 p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <TopicCartoonSVG iconKey={topic.iconKey} variant="pg" />
                  <span className="font-display font-extrabold text-xs tracking-wider text-[#7B2CBF] tabular-nums">
                    {topic.code}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#32104F] leading-snug">
                  {topic.title}
                </h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
