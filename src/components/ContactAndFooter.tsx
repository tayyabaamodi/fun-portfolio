import { useEffect, useState } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import {
  BowDoodle,
  CurlyArrowDoodle,
  HeartDoodle,
  ScallopedLaceStrip,
  SparkleDoodle,
} from './ScrapbookDoodles';

export function ContactAndFooter() {
  const [feedback, setFeedback] = useState<string | null>(null);
  const { ref: contactRef, isVisible } = useInView<HTMLElement>();

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 2600);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const handleCopy = async (value: string, label: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setFeedback(`Copied ${label}: ${value}`);
    } catch {
      setFeedback(`${label}: ${value}`);
    }
  };

  return (
    <>
      {/* 9. CONTACT SECTION */}
      <section
        ref={contactRef}
        id="contact"
        className="relative overflow-hidden bg-secondary text-on-secondary py-24 px-6 text-center"
      >
        <ScallopedLaceStrip className="absolute top-0 left-0 right-0" />
        {/* Subtle Contact Doodles */}
        <div
          className={`hidden sm:block absolute top-14 left-[12%] pointer-events-none ${
            isVisible ? 'doodle-pop-in' : 'opacity-0'
          }`}
        >
          <SparkleDoodle className="doodle-twinkle w-8" />
        </div>
        <div
          className={`hidden md:block absolute top-16 right-[12%] pointer-events-none ${
            isVisible ? 'doodle-pop-in' : 'opacity-0'
          }`}
          style={{ animationDelay: '120ms' }}
        >
          <BowDoodle className="doodle-float w-10 rotate-12" />
        </div>
        <div
          className={`hidden sm:block absolute bottom-14 left-[16%] pointer-events-none ${
            isVisible ? 'doodle-pop-in' : 'opacity-0'
          }`}
          style={{ animationDelay: '180ms' }}
        >
          <HeartDoodle className="doodle-bounce w-7 -rotate-12" />
        </div>
        <CurlyArrowDoodle
          className={`hidden lg:block absolute bottom-14 right-[15%] w-11 pointer-events-none -rotate-12 opacity-75 ${
            isVisible ? 'doodle-draw-animate' : ''
          }`}
        />

        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 relative z-10">
          <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-secondary text-balance">
            Let&apos;s make something{' '}
            <span className="font-handwriting bg-tertiary text-on-tertiary px-3 py-0.5 rounded-lg border-2 border-outline inline-block -rotate-2 transition-transform duration-200 hover:rotate-2 hover:scale-105 shadow-[3px_3px_0_#604734]">
              lovely.
            </span>
          </h2>
          <p className="font-body text-body-lg text-on-secondary/95 max-w-md text-pretty">
            say hi or send a note if you want—no socials here, just email.
          </p>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            onClick={() => handleCopy(CONTACT_INFO.email, 'Email')}
            className="cartoon-press inline-flex items-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-surface-container-low text-on-surface border-2 border-outline shadow-[4px_4px_0_#604734] hover:-translate-y-0.5 font-headline text-[15px] sm:text-title-md md:text-title-lg max-w-full"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mail
            </span>
            <span>{CONTACT_INFO.email}</span>
          </a>
          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className="window-pop-in mt-2 px-4 py-1.5 rounded-full bg-tertiary text-on-tertiary border-2 border-outline font-label text-label-sm shadow-[2px_2px_0_#604734]"
            >
              {feedback}
            </p>
          )}
        </div>
      </section>

      {/* 10. PERSONAL FOOTER */}
      <footer className="relative overflow-hidden bg-primary text-on-primary border-t-2 border-outline py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="inline-flex items-center gap-2.5">
            <SparkleDoodle className="doodle-twinkle puffy-sticker w-5 shrink-0 pointer-events-none" />
            <p className="font-body text-body-md text-on-primary">
              tayyaba © 2026 — say hi or send a note if you want: {CONTACT_INFO.email}
            </p>
          </div>
          <div className="inline-flex items-center gap-3">
            <HeartDoodle className="doodle-heart-pop puffy-sticker w-5 shrink-0 pointer-events-none" fill="#faf0a6" />
            <a
              href="#hero"
              className="cartoon-press inline-flex items-center gap-1 font-label text-label-lg text-on-primary hover:-translate-y-0.5"
            >
              <span>back to top</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_upward
              </span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
