/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TopicsSection } from './components/TopicsSection';
import { RulesSection } from './components/RulesSection';
import { DisclosureSection } from './components/DisclosureSection';
import { SubmissionAndTimelineSection } from './components/SubmissionAndTimelineSection';
import { TeamSection } from './components/TeamSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5FF] text-[#32104F] overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <TopicsSection />
        <RulesSection />
        <DisclosureSection />
        <SubmissionAndTimelineSection />
        <TeamSection />
      </main>
      <ContactAndFooter />
    </div>
  );
}
