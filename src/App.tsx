/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdoreCornerSection } from './components/AdoreCornerSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { HeroSection } from './components/HeroSection';
import { IntroOverlay } from './components/IntroOverlay';
import { LaptopSection } from './components/LaptopSection';
import { LeaveATraceSection } from './components/LeaveATraceSection';
import { MagicalCursorTrail } from './components/MagicalCursorTrail';
import { Navbar } from './components/Navbar';
import { RippedPaperDivider } from './components/RippedPaperDivider';
import { ScrapbookSection } from './components/ScrapbookSection';

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [introRunKey, setIntroRunKey] = useState(0);

  const handleCloseIntro = useCallback(() => {
    setIntroOpen(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroRunKey((prev) => prev + 1);
    setIntroOpen(true);
  }, []);

  return (
    <>
      <MagicalCursorTrail />

      <IntroOverlay
        isOpen={introOpen}
        runKey={introRunKey}
        onClose={handleCloseIntro}
      />

      <Navbar />

      <main>
        <HeroSection onReplayIntro={handleReplayIntro} />
        <AboutSection />
        <RippedPaperDivider />
        <LaptopSection />
        <ScrapbookSection />
        <LeaveATraceSection />
        <AdoreCornerSection />
      </main>

      <ContactAndFooter />
    </>
  );
}
