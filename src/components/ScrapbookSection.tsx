import { useEffect, useState } from 'react';
import {
  SCRAPBOOK_PAGES,
  SCRAPBOOK_POLAROIDS,
  SUPPLEMENTAL_KEEPSAKES,
} from '../data/portfolioData';
import type { PolaroidMoment } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import { ResilientImage } from './ResilientImage';
import {
  BowDoodle,
  FloralLaceCorner,
  FlowerDoodle,
  ScallopedLaceStrip,
  SparkleDoodle,
  SquiggleDoodle,
} from './ScrapbookDoodles';

export function ScrapbookSection() {
  const [selectedPolaroid, setSelectedPolaroid] = useState<PolaroidMoment | null>(null);
  const [scrapbookOpen, setScrapbookOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [turnDirection, setTurnDirection] = useState<'next' | 'prev'>('next');
  const { ref: sectionRef, isVisible } = useInView<HTMLElement>();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPolaroid(null);
        setScrapbookOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentSpread = SCRAPBOOK_PAGES.slice(spreadIndex * 2, spreadIndex * 2 + 2);
  const totalSpreads = Math.ceil(SCRAPBOOK_PAGES.length / 2);

  return (
    <section
      ref={sectionRef}
      id="scrapbook"
      className="relative overflow-hidden bg-surface py-20 px-6 border-b-2 border-outline/15"
    >
      {/* Subtle Scrapbook Corner Doodles */}
      <div
        className={`hidden md:block absolute top-14 left-[7%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
      >
        <BowDoodle className="doodle-float w-10 -rotate-12" />
      </div>
      <div
        className={`hidden md:block absolute top-16 right-[8%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '130ms' }}
      >
        <FlowerDoodle className="doodle-twinkle w-9" />
      </div>
      <div
        className={`hidden lg:block absolute bottom-14 left-[6%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '210ms' }}
      >
        <SparkleDoodle className="doodle-twinkle w-7" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 flex flex-col items-center">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-wide">
            Scrapbook
          </h2>
          <SquiggleDoodle
            className={`w-16 mt-1 opacity-70 pointer-events-none ${
              isVisible ? 'doodle-draw-animate' : ''
            }`}
          />
          <p className="font-handwriting text-handwriting-md text-on-surface mt-1">
            a little shelf of snapshots, memories, and notes to keep
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Polaroid Carousel (Left/Center) */}
          <div className="lg:col-span-7 flex flex-col items-center gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full items-stretch">
              {SCRAPBOOK_POLAROIDS.map((polaroid, idx) => (
                <button
                  key={polaroid.id}
                  type="button"
                  onClick={() => setSelectedPolaroid(polaroid)}
                  style={{ animationDelay: `${idx * 85}ms` }}
                  className={`paper-3d cartoon-press group bg-surface-container-low border-2 border-outline rounded-sm p-3 pb-5 -rotate-1 hover:rotate-1 hover:-translate-y-2 flex flex-col gap-2 cursor-pointer text-left ${
                    isVisible ? 'cartoon-sticker-in' : 'opacity-0'
                  }`}
                >
                  <div
                    className={`w-12 h-4 ${polaroid.tapeClass} border border-outline mx-auto -mt-5 mb-1 transition-transform duration-200 group-hover:scale-x-105`}
                  />
                  <ResilientImage
                    src={polaroid.img}
                    alt={polaroid.alt}
                    fallbackLabel={polaroid.title}
                    fallbackIcon="photo_camera"
                    className="w-full h-44 object-cover border border-outline"
                  />
                  <h3 className="font-title text-title-md text-on-surface mt-1">
                    {polaroid.title}
                  </h3>
                  <p className="font-label text-label-sm text-on-surface">
                    {polaroid.filename}
                  </p>
                </button>
              ))}
            </div>
            <p className="font-label text-label-sm text-on-surface">
              click any polaroid to take a closer look · or open the notebook →
            </p>

            {/* Supplemental Mini Visual Keepsakes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl mt-2">
              {SUPPLEMENTAL_KEEPSAKES.map((item) => (
                <div
                  key={item.id}
                  className="paper-3d relative bg-surface-container-low border-2 border-outline rounded-md p-2.5 flex items-center gap-3 hover:-translate-y-1 hover:rotate-1 transition-transform duration-200"
                >
                  <div
                    className={`absolute -top-2 left-4 w-8 h-3 ${item.tapeClass} border border-outline -rotate-3`}
                    aria-hidden="true"
                  />
                  <ResilientImage
                    src={item.img}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    fallbackIcon="photo_camera"
                    className="w-16 h-16 rounded-sm border border-outline object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-title text-title-md text-on-surface leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-body text-label-sm text-on-surface/85 mt-0.5 leading-snug">
                      {item.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clickable Spiral-Bound Pink Scrapbook Notebook */}
          <div
            className={`lg:col-span-5 flex flex-col items-center ${
              isVisible ? 'cartoon-sticker-in' : 'opacity-0'
            }`}
            style={{ animationDelay: '180ms' }}
          >
            <button
              type="button"
              onClick={() => {
                setTurnDirection('next');
                setSpreadIndex(0);
                setScrapbookOpen(true);
              }}
              className="cartoon-press group relative flex flex-col items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg cursor-pointer"
            >
              <SparkleDoodle
                className="pointer-events-none absolute -top-2 right-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200 doodle-twinkle"
              />
              <div className="w-64 transition-transform duration-200 group-hover:-translate-y-2 group-hover:rotate-1">
                <svg
                  viewBox="0 0 260 220"
                  className="w-full h-auto"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="25"
                    y="25"
                    width="160"
                    height="180"
                    rx="14"
                    fill="rgba(96, 71, 52, 0.15)"
                  />
                  <path
                    d="M 185,55 L 200,55 A 4,4 0 0 1 204,59 L 204,74 A 4,4 0 0 1 200,78 L 185,78 Z"
                    fill="#b0e2f5"
                    stroke="#604734"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 185,95 L 200,95 A 4,4 0 0 1 204,99 L 204,114 A 4,4 0 0 1 200,118 L 185,118 Z"
                    fill="#faf0a6"
                    stroke="#604734"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 185,135 L 200,135 A 4,4 0 0 1 204,139 L 204,154 A 4,4 0 0 1 200,158 L 185,158 Z"
                    fill="#f6d8d6"
                    stroke="#604734"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="26"
                    y="22"
                    width="160"
                    height="180"
                    rx="14"
                    fill="#faf0a6"
                    stroke="#604734"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="23"
                    y="19"
                    width="161"
                    height="179"
                    rx="13"
                    fill="#fcf7d9"
                    stroke="#604734"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="20"
                    y="15"
                    width="162"
                    height="180"
                    rx="12"
                    fill="#f0c5d4"
                    stroke="#604734"
                    strokeWidth="3.5"
                  />
                  <rect
                    x="44"
                    y="21"
                    width="130"
                    height="168"
                    rx="8"
                    fill="none"
                    stroke="#604734"
                    strokeWidth="2"
                    strokeDasharray="5,4"
                  />
                  <g transform="translate(105, 62) rotate(4)">
                    <circle
                      cx="0"
                      cy="0"
                      r="16"
                      fill="#f6d8d6"
                      stroke="#604734"
                      strokeWidth="2"
                    />
                    <circle cx="-5" cy="-3" r="1.8" fill="#604734" />
                    <circle cx="5" cy="-3" r="1.8" fill="#604734" />
                    <path
                      d="M -5,3 Q 0,9 5,3"
                      fill="none"
                      stroke="#604734"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                  <text
                    x="105"
                    y="115"
                    fontFamily="'Reenie Beanie', cursive"
                    fontSize="28"
                    fontWeight="bold"
                    fill="#604734"
                    textAnchor="middle"
                    transform="rotate(-5, 105, 110)"
                  >
                    SCRAPBOOK
                  </text>
                  <text
                    x="105"
                    y="136"
                    fontFamily="'Reenie Beanie', cursive"
                    fontSize="18"
                    fill="#604734"
                    textAnchor="middle"
                    transform="rotate(-5, 105, 131)"
                  >
                    tayyaba
                  </text>
                  <path
                    d="M 8,30 C 2,30 2,42 29,42"
                    fill="none"
                    stroke="#604734"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 8,65 C 2,65 2,77 29,77"
                    fill="none"
                    stroke="#604734"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 8,100 C 2,100 2,112 29,112"
                    fill="none"
                    stroke="#604734"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 8,135 C 2,135 2,147 29,147"
                    fill="none"
                    stroke="#604734"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 8,170 C 2,170 2,182 29,182"
                    fill="none"
                    stroke="#604734"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="px-5 py-2 rounded-full bg-primary text-on-primary border-2 border-outline shadow-[3px_3px_0_#604734] font-label text-label-lg whitespace-nowrap shrink-0">
                Open Full Scrapbook
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* FULLSCREEN SPIRAL SCRAPBOOK MODAL */}
      {scrapbookOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tayyaba's Scrapbook"
          onClick={(e) => {
            if (e.target === e.currentTarget) setScrapbookOpen(false);
          }}
          className="fixed inset-0 z-50 bg-cocoa-surface/70 flex items-center justify-center p-4"
        >
          <div className="window-pop-in relative rounded-xl border-4 border-outline bg-surface text-on-surface shadow-[10px_10px_0_#604734] max-w-4xl w-full overflow-hidden">
            <FloralLaceCorner className="pointer-events-none absolute top-12 right-2 w-10 z-10 rotate-90 opacity-90" />
            <div className="bg-primary text-on-primary px-6 py-4 border-b-2 border-outline flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  menu_book
                </span>
                <h3 className="font-headline text-title-lg">Tayyaba&apos;s Scrapbook</h3>
              </div>
              <button
                type="button"
                onClick={() => setScrapbookOpen(false)}
                aria-label="Close scrapbook"
                className="cartoon-press w-8 h-8 rounded-full bg-surface-container-low border-2 border-outline flex items-center justify-center text-on-surface hover:bg-tertiary transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div
              key={spreadIndex}
              className={`p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface ${
                turnDirection === 'next' ? 'page-turn-next' : 'page-turn-prev'
              }`}
            >
              {currentSpread.map((page) => (
                <div
                  key={page.badge}
                  className="bg-surface-container-low border-2 border-outline rounded-md p-4 flex flex-col gap-3 shadow-[4px_4px_0_rgba(96,71,52,0.18)]"
                >
                  <span
                    className={`font-label text-label-sm ${page.badgeClass} px-2 py-0.5 rounded-sm border border-outline self-start`}
                  >
                    {page.badge}
                  </span>
                  <div className="w-full h-56 overflow-hidden rounded-sm border border-outline">
                    <ResilientImage
                      src={page.img}
                      alt={page.alt}
                      fallbackLabel={page.caption}
                      fallbackIcon="photo_library"
                      className="w-full h-full object-cover object-top scale-[1.08]"
                    />
                  </div>
                  <p className="font-handwriting text-handwriting-md text-on-surface leading-tight">
                    {page.caption}
                  </p>
                  <p className="font-body text-body-md text-on-surface/90">{page.note}</p>
                </div>
              ))}
            </div>

            <div className="px-6 py-3 bg-surface-container border-t-2 border-outline flex items-center justify-between">
              <button
                type="button"
                disabled={spreadIndex === 0}
                onClick={() => {
                  setTurnDirection('prev');
                  setSpreadIndex((prev) => Math.max(0, prev - 1));
                }}
                className="cartoon-press px-4 py-1.5 rounded-full bg-surface-container-low text-on-surface border-2 border-outline font-label text-label-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                ← Prev Spread
              </button>
              <span className="font-label text-label-sm text-on-surface tabular-nums">
                Spread {spreadIndex + 1} of {totalSpreads}
              </span>
              <button
                type="button"
                disabled={spreadIndex >= totalSpreads - 1}
                onClick={() => {
                  setTurnDirection('next');
                  setSpreadIndex((prev) => Math.min(totalSpreads - 1, prev + 1));
                }}
                className="cartoon-press px-4 py-1.5 rounded-full bg-tertiary text-on-tertiary border-2 border-outline font-label text-label-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Next Spread →
              </button>
            </div>
            <ScallopedLaceStrip className="bg-surface-container" />
          </div>
        </div>
      )}

      {/* POLAROID LIGHTBOX MODAL */}
      {selectedPolaroid && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPolaroid.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPolaroid(null);
          }}
          className="fixed inset-0 z-50 bg-cocoa-surface/75 flex items-center justify-center p-4"
        >
          <div className="window-pop-in rounded-lg border-2 border-outline bg-surface-container-low text-on-surface shadow-[8px_8px_0_#604734] max-w-lg w-full overflow-hidden">
            <div className="bg-secondary text-on-secondary px-6 py-4 border-b-2 border-outline flex items-center justify-between">
              <h3 className="font-title text-title-lg">{selectedPolaroid.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedPolaroid(null)}
                aria-label="Close lightbox"
                className="w-8 h-8 rounded-full bg-surface-container-low border-2 border-outline flex items-center justify-center text-on-surface hover:bg-tertiary transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-6 flex flex-col gap-3">
              <ResilientImage
                src={selectedPolaroid.img}
                alt={selectedPolaroid.alt}
                fallbackLabel={selectedPolaroid.title}
                fallbackIcon="photo"
                className="w-full h-72 object-cover rounded-sm border-2 border-outline"
              />
              <p className="font-body text-body-md text-on-surface">
                {selectedPolaroid.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
