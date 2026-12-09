import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Award,
  BookOpen,
  ChevronDown,
  Cpu,
  FileCheck2,
  FileText,
  MonitorPlay,
  Send,
} from 'lucide-react';
import { RULES_CATEGORIES, RuleCategory } from '../data/eventData';
import { MascotImage } from './MascotArtwork';

const categoryIcons: Record<RuleCategory['iconKey'], React.ComponentType<{ className?: string }>> = {
  general: BookOpen,
  presentation: MonitorPlay,
  'mandatory-ai': Cpu,
  disclosure: FileCheck2,
  'prompt-doc': FileText,
  submission: Send,
  instructions: AlertCircle,
  judging: Award,
};

export const RulesSection: React.FC = () => {
  // Allow multiple accordions open; start with A & D expanded so critical guidelines are visible right away
  const [openIds, setOpenIds] = useState<string[]>(['general']);

  const toggleCategory = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => setOpenIds(RULES_CATEGORIES.map((c) => c.id));
  const collapseAll = () => setOpenIds([]);

  const allExpanded = openIds.length === RULES_CATEGORIES.length;

  return (
    <section id="rules" className="py-20 bg-white border-t border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Robot Reading Rulebook */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-bold tracking-wider uppercase text-[#EC4899]">
              Official Competition Guidelines
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#32104F] [text-wrap:balance]">
              RULES &amp; REGULATIONS
            </h2>
            <p className="text-base sm:text-lg text-[#32104F]/80 max-w-2xl">
              Read all instructions carefully before participating.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={allExpanded ? collapseAll : expandAll}
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#7B2CBF] bg-[#FAF5FF] border border-purple-200 hover:bg-[#F3E8FF] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]"
              >
                {allExpanded ? 'Collapse All Sections' : 'Expand All 8 Sections'}
              </button>
              <span className="text-xs font-semibold text-[#32104F]/65 tabular-nums">
                {openIds.length} of {RULES_CATEGORIES.length} categories open
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-48 sm:w-52 rounded-3xl bg-[#FAF5FF] p-2 border border-purple-200/80 shadow-sm">
              <MascotImage
                src="/src/assets/images/robot_rules_reader_1796834029936.jpg"
                alt="3D cartoon AI robot mascot reading the competition rulebook"
                className="w-full aspect-square object-cover rounded-2xl"
                fallbackTitle="Competition Rulebook Mascot"
              />
            </div>
          </div>
        </div>

        {/* 8 Expandable Accordion Categories */}
        <div className="space-y-4">
          {RULES_CATEGORIES.map((category, idx) => {
            const Icon = categoryIcons[category.iconKey];
            const isOpen = openIds.includes(category.id);
            const isPinkAccent = idx % 2 === 1;

            return (
              <div
                key={category.id}
                className="rounded-3xl bg-white border border-purple-200/80 shadow-sm overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isOpen}
                  aria-controls={`rules-panel-${category.id}`}
                  className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF5FF]/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EC4899]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-white ${
                        isPinkAccent
                          ? 'bg-gradient-to-br from-[#EC4899] to-[#C026D3]'
                          : 'bg-gradient-to-br from-[#7B2CBF] to-[#9333EA]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-extrabold tracking-wider text-[#EC4899]">
                        SECTION {category.code} · {category.rules.length} RULES
                      </span>
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#32104F]">
                        {category.code}. {category.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#FAF5FF] border border-purple-200/70 text-[#7B2CBF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#7B2CBF] text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`rules-panel-${category.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-6 pt-2 border-t border-purple-100 bg-[#FAF5FF]/45">
                        <ol className="space-y-3 mt-3">
                          {category.rules.map((rule, rIdx) => (
                            <li
                              key={rIdx}
                              className="flex items-start gap-3.5 text-sm sm:text-base text-[#32104F]/90 leading-relaxed"
                            >
                              <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#7B2CBF] to-[#EC4899] text-white font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                {rIdx + 1}
                              </span>
                              <div className="space-y-2">
                                <p>{rule.text}</p>
                                {rule.subPoints && (
                                  <ul className="space-y-1.5 pl-4 border-purple-200">
                                    {rule.subPoints.map((sub, sIdx) => (
                                      <li
                                        key={sIdx}
                                        className="flex items-center gap-2 text-sm font-semibold text-[#32104F]"
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899] shrink-0" />
                                        <span>{sub}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
