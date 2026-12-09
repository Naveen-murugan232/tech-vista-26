import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  ClipboardList,
  Compass,
  Lightbulb,
  Terminal,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { AI_WORKFLOW_STEPS, DISCLOSURE_ITEMS, DisclosureElement } from '../data/eventData';
import { MascotImage } from './MascotArtwork';

const disclosureIcons: Record<
  DisclosureElement['iconKey'],
  React.ComponentType<{ className?: string }>
> = {
  tools: Wrench,
  reasons: Lightbulb,
  purpose: Compass,
  prompts: Terminal,
  contributions: Bot,
  limitations: AlertTriangle,
  verification: CheckCircle2,
  human: UserCheck,
};

export const DisclosureSection: React.FC = () => {
  return (
    <section
      id="ai-disclosure"
      className="py-20 bg-gradient-to-b from-[#FAF5FF] via-[#F3E8FF]/70 to-[#FDF2F8]/70 border-t border-purple-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro + Robot Explaining AI Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-[#EC4899]">
                Mandatory AI Transparency
              </p>
              <h2 className="mt-1 font-display font-extrabold text-3xl sm:text-4xl text-[#32104F] [text-wrap:balance]">
                BE TRANSPARENT ABOUT YOUR AI JOURNEY
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#32104F]/85 leading-relaxed">
              An <strong>AI Disclosure Slide is mandatory</strong> in every presentation. Teams must
              honestly document how AI tools assisted them, which prompts were used, how facts were
              verified, and what original contributions the students made.
            </p>

            {/* Important Placement Reminder */}
            <div className="rounded-2xl bg-gradient-to-r from-[#7B2CBF] to-[#EC4899] p-5 text-white shadow-md">
              <div className="flex items-start gap-3">
                <ClipboardList className="w-6 h-6 shrink-0 mt-0.5 text-[#FBCFE8]" />
                <div>
                  <p className="text-xs font-extrabold tracking-wider uppercase text-[#FBCFE8]">
                    Important Reminder
                  </p>
                  <p className="mt-1 font-display font-bold text-base sm:text-lg leading-snug">
                    The AI Disclosure Slide must be placed immediately before the Thank You slide.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white p-3 border border-purple-200/80 shadow-sm">
              <MascotImage
                src="/src/assets/images/robot_disclosure_workflow_1796834029698.jpg"
                alt="3D cartoon AI robot mascot explaining the transparent AI presentation workflow"
                className="w-full aspect-[4/3] object-cover rounded-2xl"
                fallbackTitle="AI Disclosure Workflow Mascot"
              />
            </div>
          </div>
        </div>

        {/* 7-Step Illustrated AI Workflow */}
        <div className="rounded-3xl bg-white border border-purple-200/80 p-6 sm:p-8 shadow-sm mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#32104F]">
              Recommended AI Presentation Workflow
            </h3>
            <p className="mt-1 text-sm text-[#32104F]/75">
              Follow each stage from topic selection through transparent disclosure and presentation.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
            {AI_WORKFLOW_STEPS.map((step, index) => (
              <React.Fragment key={step}>
                <div className="w-full lg:w-auto lg:flex-1 rounded-2xl bg-gradient-to-br from-[#FAF5FF] to-[#FDF2F8] border border-purple-200/70 px-3 py-4 text-center">
                  <span className="block font-display font-extrabold text-xs text-[#EC4899] tabular-nums mb-1">
                    STEP 0{index + 1}
                  </span>
                  <span className="font-display font-bold text-xs sm:text-[13px] text-[#32104F] leading-tight block">
                    {step}
                  </span>
                </div>
                {index < AI_WORKFLOW_STEPS.length - 1 && (
                  <div className="text-[#9333EA] shrink-0" aria-hidden="true">
                    <ArrowRight className="hidden lg:block w-5 h-5" />
                    <ArrowDown className="lg:hidden w-5 h-5" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 8 Illustrated AI Disclosure Cards */}
        <div>
          <h3 className="font-display font-bold text-2xl text-[#32104F] text-center mb-8">
            8 Required Elements on Your AI Disclosure Slide
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DISCLOSURE_ITEMS.map((item, idx) => {
              const Icon = disclosureIcons[item.iconKey];
              const isPink = idx % 2 === 1;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="rounded-2xl bg-white border border-purple-200/80 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white ${
                        isPink
                          ? 'bg-gradient-to-br from-[#EC4899] to-[#C026D3]'
                          : 'bg-gradient-to-br from-[#7B2CBF] to-[#9333EA]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display font-extrabold text-sm text-[#7B2CBF]/60 tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-base text-[#32104F]">{item.title}</h4>
                  <p className="mt-1.5 text-sm text-[#32104F]/75 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
