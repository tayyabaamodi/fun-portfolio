import { useEffect, useRef, useState } from 'react';
import {
  FALLBACK_IMAGES,
  LAPTOP_FOLDERS,
  PORTFOLIO_IMAGES,
} from '../data/portfolioData';
import type { FolderEntry } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import { ResilientImage } from './ResilientImage';
import {
  CloudDoodle,
  HeartDoodle,
  SparkleDoodle,
} from './ScrapbookDoodles';

function formatClock(): string {
  return new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function LaptopSection() {
  const [activeFolder, setActiveFolder] = useState<FolderEntry | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState<string>(() => formatClock());
  const { ref: sectionRef, isVisible } = useInView<HTMLElement>();
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatClock());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveFolder(null);
        setMenuOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="laptop"
      className="relative overflow-hidden bg-cocoa-surface text-on-cocoa-surface py-14 md:py-20 px-6"
    >
      {/* Subtle Light-Cream & Pastel Doodles on Cocoa Surface */}
      <div
        className={`hidden sm:block absolute top-14 left-[8%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
      >
        <SparkleDoodle
          stroke="#fcf7d9"
          fill="#faf0a6"
          className="doodle-twinkle w-7"
        />
      </div>
      <div
        className={`hidden md:block absolute top-20 right-[8%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '120ms' }}
      >
        <CloudDoodle
          stroke="#fcf7d9"
          fill="#b0e2f5"
          className="doodle-float w-12 opacity-90"
        />
      </div>
      <div
        className={`hidden lg:block absolute bottom-20 left-[6%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '180ms' }}
      >
        <HeartDoodle
          stroke="#fcf7d9"
          fill="#f0c5d4"
          className="doodle-bounce w-7 -rotate-12"
        />
      </div>
      <div
        className={`hidden lg:block absolute bottom-24 right-[6%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '240ms' }}
      >
        <SparkleDoodle
          stroke="#fcf7d9"
          fill="#f0c5d4"
          className="doodle-twinkle w-8"
        />
      </div>

      <div className="max-w-5xl mx-auto flex flex-col items-center relative z-10">
        {/* Hanging Wooden-Style Sign */}
        <div
          className={`inline-flex flex-col items-center mb-8 text-center ${
            isVisible ? 'sign-sway-in' : 'opacity-0'
          }`}
        >
          <div className="flex gap-16 mb-1" aria-hidden="true">
            <span className="w-1 h-4 bg-surface/60 rounded-full" />
            <span className="w-1 h-4 bg-surface/60 rounded-full" />
          </div>
          <div className="px-7 py-2.5 bg-surface-container text-on-surface border-2 border-outline rounded-lg shadow-[5px_5px_0_rgba(0,0,0,0.25)] transition-transform duration-200 hover:-rotate-1">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
              My Little Laptop
            </h2>
          </div>
          <p className="font-handwriting text-handwriting-md text-on-cocoa-surface mt-2.5">
            click any of the 5 folders to peek inside!
          </p>
        </div>

        {/* Interactive Y2K Pink Laptop Frame (Compact 3D Proportions) */}
        <div
          className={`laptop-3d-stage w-full max-w-[540px] sm:max-w-[560px] ${
            isVisible ? 'cartoon-sticker-in' : 'opacity-0'
          }`}
          style={{ animationDelay: '100ms' }}
        >
          {/* Laptop Lid / Screen */}
          <div className="laptop-3d-lid laptop-ambient-glow bg-primary border-4 border-outline rounded-t-xl p-2.5 sm:p-3.5 relative">
            {/* Webcam dot */}
            <div className="w-2 h-2 rounded-full bg-cocoa-surface mx-auto mb-1.5" />

            {/* Screen Area */}
            <div className="relative w-full min-h-[300px] sm:min-h-[320px] md:min-h-[330px] rounded-md border-2 border-outline overflow-hidden bg-surface-container-low text-on-surface flex flex-col shadow-[inset_0_2px_8px_rgba(96,71,52,0.12)]">
              {/* Wallpaper Background */}
              <ResilientImage
                src={PORTFOLIO_IMAGES.laptopWallpaper}
                fallbackSrc={FALLBACK_IMAGES.laptopWallpaper}
                alt="Pastel cloud desktop wallpaper"
                fallbackLabel="tayyabaOS Desktop"
                fallbackIcon="cloud"
                className="absolute inset-0 w-full h-full object-cover opacity-85 pointer-events-none"
              />

              {/* Top OS Bar */}
              <div className="relative z-20 bg-surface-container-low/95 border-b-2 border-outline px-3 py-1 flex items-center justify-between text-on-surface">
                <div ref={menuContainerRef} className="flex items-center gap-2.5 relative">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    laptop_mac
                  </span>
                  <span className="font-label text-label-lg">tayyabaOS</span>
                  <button
                    type="button"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="hidden sm:inline font-label text-label-sm hover:underline cursor-pointer"
                  >
                    File
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFolder(LAPTOP_FOLDERS[0])}
                    className="hidden sm:inline font-label text-label-sm hover:underline cursor-pointer"
                  >
                    Favourites
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFolder(LAPTOP_FOLDERS[2])}
                    className="hidden sm:inline font-label text-label-sm hover:underline cursor-pointer"
                  >
                    Keepsakes
                  </button>

                  {menuOpen && (
                    <div className="window-pop-in absolute top-full left-0 mt-1.5 w-48 bg-surface-container-low border-2 border-outline rounded-md shadow-[4px_4px_0_#604734] py-1 z-30">
                      {LAPTOP_FOLDERS.map((folder) => (
                        <button
                          key={folder.id}
                          type="button"
                          onClick={() => {
                            setActiveFolder(folder);
                            setMenuOpen(false);
                          }}
                          className="w-full px-3 py-1.5 text-left font-label text-label-sm text-on-surface hover:bg-primary flex items-center gap-2 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            {folder.icon}
                          </span>
                          <span>Open {folder.label}</span>
                        </button>
                      ))}
                      {activeFolder && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFolder(null);
                            setMenuOpen(false);
                          }}
                          className="w-full px-3 py-1.5 text-left font-label text-label-sm text-on-surface border-t border-outline/20 hover:bg-secondary cursor-pointer"
                        >
                          Close Active Window
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-label text-label-sm tabular-nums">{clock}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    battery_full
                  </span>
                </div>
              </div>

              {/* Desktop Content Stage */}
              <div className="relative z-10 flex-1 p-3 sm:p-4 flex flex-col justify-between gap-3">
                {/* Welcome Banner on Desktop */}
                <div className="inline-flex items-center gap-2 self-start bg-surface-container-low/95 border-2 border-outline rounded-full px-3 py-1 shadow-[3px_3px_0_#604734]">
                  <span className="material-symbols-outlined text-title-md text-on-surface" aria-hidden="true">
                    waving_hand
                  </span>
                  <span className="font-headline text-body-lg font-semibold text-on-surface">
                    Welcome to Tayyaba&apos;s desktop!
                  </span>
                </div>

                {/* 5 Visually Distinct Clickable Folder Icons */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 my-auto">
                  {LAPTOP_FOLDERS.map((folder, index) => (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => setActiveFolder(folder)}
                      className={`${
                        index === 4 ? 'col-span-2 sm:col-span-1' : ''
                      } cartoon-press group flex flex-col items-center justify-center gap-1.5 p-2 rounded-md bg-surface-container-low/94 border-2 border-outline shadow-[3px_3px_0_#604734] hover:-translate-y-1.5 hover:-rotate-1 cursor-pointer`}
                    >
                      <div
                        className={`w-9 h-8 rounded-sm ${folder.bgClass} border-2 border-outline flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6`}
                      >
                        <span
                          className={`material-symbols-outlined text-title-md ${folder.textClass}`}
                          aria-hidden="true"
                        >
                          {folder.icon}
                        </span>
                      </div>
                      <span className="font-label text-[11px] sm:text-label-sm text-on-surface text-center leading-tight">
                        {folder.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between text-on-surface bg-surface-container-low/90 border border-outline rounded-sm px-2.5 py-1">
                  <span className="font-label text-label-sm">
                    5 folders · click any folder to peek inside
                  </span>
                  <span className="font-label text-label-sm">tayyabaOS</span>
                </div>
              </div>

              {/* INDIVIDUAL FOLDER POPUP WINDOW (Opens inside Laptop Screen) */}
              {activeFolder && (
                <div
                  key={activeFolder.id}
                  role="dialog"
                  aria-label={activeFolder.title}
                  className="window-pop-in absolute inset-2 sm:inset-3 z-20 bg-surface-container-low border-2 border-outline rounded-md shadow-[6px_6px_0_#604734] flex flex-col overflow-hidden"
                >
                  {/* Window Titlebar */}
                  <div className="bg-primary text-on-primary border-b-2 border-outline px-3 py-1.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {activeFolder.icon}
                      </span>
                      <h3 className="font-headline text-title-md">{activeFolder.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveFolder(null)}
                      aria-label="Close folder window"
                      className="cartoon-press w-7 h-7 rounded-full bg-surface-container-low text-on-surface border-2 border-outline flex items-center justify-center hover:bg-tertiary transition-colors duration-150 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>

                  {/* Window Body */}
                  <div className="p-3 sm:p-4 overflow-y-auto flex-1 flex flex-col gap-2.5">
                    <p className="font-body text-body-md text-on-surface">
                      {activeFolder.desc}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeFolder.cards.map((card, cardIdx) => (
                        <div
                          key={`${card.tag}-${cardIdx}`}
                          className="bg-surface border-2 border-outline rounded-lg p-2.5 shadow-[3px_3px_0_#604734] flex items-start justify-between gap-2.5 transition-transform duration-150 hover:-translate-y-0.5"
                        >
                          <div className="flex flex-col gap-1 min-w-0">
                            <span className="font-label text-label-sm text-on-secondary self-start">
                              {card.tag}
                            </span>
                            <h4 className="font-title text-title-md text-on-surface">
                              {card.title}
                            </h4>
                            <p className="font-body text-body-md text-on-surface">
                              {card.body}
                            </p>
                          </div>
                          {card.thumb && (
                            <ResilientImage
                              src={card.thumb}
                              alt={card.thumbAlt || card.title}
                              fallbackLabel={card.title}
                              className="w-14 h-14 rounded-md border-2 border-outline object-cover shrink-0 self-center"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bezel Brand */}
            <div className="text-center mt-1.5">
              <span className="font-label text-label-sm tracking-widest uppercase text-on-primary">
                tayyaba · mybook
              </span>
            </div>
          </div>

          {/* Laptop Hinge & 3D Keyboard Base */}
          <div className="h-2 bg-secondary border-x-4 border-outline mx-2" />
          <div className="laptop-3d-base bg-primary border-4 border-outline rounded-b-xl p-2 sm:p-2.5">
            <div
              className="max-w-sm mx-auto bg-surface-container border-2 border-outline rounded-sm p-1.5 flex flex-col gap-1"
              aria-hidden="true"
            >
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 bg-surface-container-low border border-outline rounded-sm"
                  />
                ))}
              </div>
              <div className="grid grid-cols-12 gap-1">
                <span className="col-span-2 h-1.5 bg-surface-container-low border border-outline rounded-sm" />
                <span className="col-span-2 h-1.5 bg-surface-container-low border border-outline rounded-sm" />
                <span className="col-span-4 h-1.5 bg-surface-container-low border border-outline rounded-sm" />
                <span className="col-span-2 h-1.5 bg-surface-container-low border border-outline rounded-sm" />
                <span className="col-span-2 h-1.5 bg-surface-container-low border border-outline rounded-sm" />
              </div>
            </div>
            <div className="w-16 h-4 bg-surface-container border-2 border-outline rounded-sm mx-auto mt-1.5" />
          </div>
        </div>
      </div>
    </section>
  );
}
