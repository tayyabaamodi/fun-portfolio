import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { FALLBACK_IMAGES, PORTFOLIO_IMAGES } from '../data/portfolioData';
import { HangingDoll } from './HangingDoll';
import { ResilientImage } from './ResilientImage';
import {
  BowDoodle,
  CloudDoodle,
  CurlyArrowDoodle,
  FloralLaceCorner,
  HeartDoodle,
} from './ScrapbookDoodles';

interface HeroSectionProps {
  onReplayIntro: () => void;
}

export function HeroSection({ onReplayIntro }: HeroSectionProps) {
  const [noteOffset, setNoteOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    let rafId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const rect = el.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        el.style.setProperty('--hx', `${(nx * 10).toFixed(1)}px`);
        el.style.setProperty('--hy', `${(ny * 8).toFixed(1)}px`);
      });
    };

    const handleMouseLeave = () => {
      el.style.setProperty('--hx', '0px');
      el.style.setProperty('--hy', '0px');
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - noteOffset.x,
      y: e.clientY - noteOffset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setNoteOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="notebook-paper relative min-h-screen pt-40 sm:pt-40 lg:pt-32 pb-24 px-6 flex items-center justify-center overflow-hidden"
    >
      {/* Cute Hanging Plush Doll */}
      <HangingDoll />

      {/* Floating Hand-Drawn Stars & Scrapbook Doodles (subtle cursor-reactive parallax) */}
      <div
        className="absolute top-28 left-[10%] pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: 'translate3d(var(--hx, 0px), var(--hy, 0px), 0)' }}
        aria-hidden="true"
      >
        <div className="star-float w-8 h-8">
          <svg viewBox="0 0 30 30" className="w-full h-full">
            <path
              d="M 15,3 L 22,26 L 6,11 L 25,9 L 8,25 Z"
              fill="none"
              stroke="#604734"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <div
        className="absolute top-36 right-[14%] pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: 'translate3d(calc(var(--hx, 0px) * -0.8), calc(var(--hy, 0px) * -0.8), 0)' }}
        aria-hidden="true"
      >
        <div
          className="star-float w-7 h-7"
          style={{ animationDelay: '0.7s' }}
        >
          <svg viewBox="0 0 30 30" className="w-full h-full">
            <path
              d="M 15,3 Q 14.5,14.5 3,15 Q 15.5,15.5 15,27 Q 15.5,14.5 27,15 Q 14.5,15.5 15,3"
              fill="none"
              stroke="#604734"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <div
        className="star-float hidden sm:block absolute bottom-28 left-[28%] w-8 h-8 pointer-events-none"
        style={{ animationDelay: '1.2s' }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 30 30" className="w-full h-full">
          <path
            d="M 15,3 Q 15.5,15 14.5,27 M 5,9 Q 15,14 25,21 M 25,9 Q 15,15 5,21"
            fill="none"
            stroke="#604734"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        className="hidden md:block absolute top-24 left-[28%] pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: 'translate3d(calc(var(--hx, 0px) * 0.6), calc(var(--hy, 0px) * 0.6), 0)' }}
        aria-hidden="true"
      >
        <CloudDoodle className="doodle-float puffy-sticker w-12 opacity-90" />
      </div>
      <HeartDoodle className="doodle-heart-pop puffy-sticker hidden sm:block absolute bottom-16 left-[7%] w-7 pointer-events-none -rotate-12" />
      <BowDoodle className="doodle-twinkle puffy-sticker hidden md:block absolute top-[54%] right-[4%] w-10 pointer-events-none rotate-12" />
      <CurlyArrowDoodle className="doodle-draw-animate hidden lg:block absolute bottom-20 left-[29%] w-11 pointer-events-none rotate-12 opacity-80" />

      {/* Replay Intro Button */}
      <button
        type="button"
        onClick={onReplayIntro}
        className="cartoon-press absolute top-24 right-6 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface border-2 border-outline font-label text-label-sm shadow-[2px_2px_0_#604734] hover:bg-primary cursor-pointer whitespace-nowrap shrink-0"
      >
        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
          replay
        </span>
        <span>replay intro</span>
      </button>

      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 relative z-10">
        {/* Hero Stacked Handwritten Title */}
        <div className="lg:col-span-6 flex flex-col items-start gap-2">
          <span className="inline-block px-3 py-1 rounded-full bg-secondary text-on-secondary border-2 border-outline font-label text-label-sm mb-2 shadow-[2px_2px_0_#604734]">
            tayyaba&apos;s little corner
          </span>
          <h1 className="font-handwriting text-on-surface flex flex-col leading-none select-none">
            <span className="text-headline-xl md:text-display-lg -rotate-2">welcome</span>
            <span className="text-headline-lg md:text-headline-xl ml-12 md:ml-24 rotate-1">
              to my
            </span>
            <span className="text-headline-xl md:text-display-lg ml-4 md:ml-10 -rotate-1 underline decoration-primary decoration-4 underline-offset-8">
              portfolio
            </span>
          </h1>
          <div className="space-y-3 font-body text-body-md md:text-body-lg text-on-surface max-w-prose mt-4 text-pretty">
            <p>
              welcome to my little corner of the internet! i really enjoy doing creative
              things and wanted a space that feels less like a stiff template and more
              like opening a cozy pastel notebook filled with things i genuinely love and
              care about.
            </p>
            <p>
              take your time looking around—open the folders inside my little pink laptop
              to peek at my mini builds, playlists, and saved notes, flip through the
              scrapbook below, or leave a tiny doodle on the board before you head out.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a
              href="#laptop"
              className="cartoon-press inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-on-primary border-2 border-outline shadow-[4px_4px_0_#604734] hover:-translate-y-0.5 font-label text-label-lg whitespace-nowrap shrink-0"
            >
              Open My Laptop
            </a>
            <a
              href="#scrapbook"
              className="cartoon-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface border-2 border-outline shadow-[4px_4px_0_#604734] hover:-translate-y-0.5 font-label text-label-lg whitespace-nowrap shrink-0"
            >
              <span>Explore Scrapbook</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_downward
              </span>
            </a>
          </div>
        </div>

        {/* Animated Doll / Main Portrait Illustration */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="doll-animated paper-3d relative w-80 sm:w-96 md:w-[440px] bg-surface-container-low border-2 border-outline rounded-xl p-3">
            <FloralLaceCorner className="pointer-events-none absolute -top-3 -left-3 w-11 z-20" />
            <ResilientImage
              src={PORTFOLIO_IMAGES.heroDoll}
              fallbackSrc={FALLBACK_IMAGES.heroDoll}
              loading="eager"
              alt="Illustration portrait of Tayyaba"
              fallbackLabel="tayyaba.webp"
              fallbackIcon="face_3"
              className="w-full h-96 md:h-[420px] object-cover object-top rounded-lg border border-outline/40"
            />
            <div className="mt-2 flex items-center justify-between px-2 py-1 bg-surface-container-low relative z-10 rounded-sm">
              <span className="font-label text-label-sm text-on-surface">tayyaba.webp</span>
              <span className="font-handwriting text-handwriting-md text-on-surface">
                hi, i&apos;m tayyaba!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Draggable Yellow Sticky Note */}
      <div
        role="note"
        aria-label="Draggable sticky note: so glad you are here"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          transform: `translate(${noteOffset.x}px, ${noteOffset.y}px) rotate(${
            isDragging ? -4 : -6
          }deg)`,
        }}
        className="paper-3d hidden lg:flex absolute bottom-5 left-[44%] xl:left-[43%] w-36 h-36 bg-tertiary text-on-tertiary border-2 border-outline p-4 pt-6 items-center justify-center text-center cursor-grab active:cursor-grabbing z-20 select-none touch-none"
      >
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-primary border-2 border-outline" />
        <span className="font-handwriting text-handwriting-md leading-tight">
          so glad you&apos;re here ✨
        </span>
      </div>

      {/* Sky Blue Band-Aid Doodle */}
      <div
        className="hidden md:flex absolute bottom-6 right-[4%] lg:right-[6%] w-36 h-11 bg-sky-accent border-2 border-outline rounded-full shadow-[5px_5px_0_rgba(96,71,52,0.18)] rotate-12 items-center justify-center z-20 pointer-events-none"
        aria-hidden="true"
      >
        <span className="font-label text-label-sm text-on-sky-accent mr-2">• •</span>
        <div className="w-10 h-full bg-surface-container-low/50 border-x-2 border-dashed border-outline" />
        <span className="font-label text-label-sm text-on-sky-accent ml-2">• •</span>
      </div>
    </section>
  );
}
