/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import AboutSection from './components/AboutSection';
import ContactFooter from './components/ContactFooter';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import WorksSection from './components/WorksSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#231921]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WorksSection />
      </main>
      <ContactFooter />
    </div>
  );
}
