import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

interface IntroOverlayProps {
  isOpen: boolean;
  runKey: number;
  onClose: () => void;
}

const SMOKE_PUFFS = [
  { x: '-36px', size: 'w-9 h-9', bg: 'bg-surface-container-low', delay: '1.6s' },
  { x: '34px', size: 'w-8 h-8', bg: 'bg-secondary', delay: '1.68s' },
  { x: '-16px', size: 'w-11 h-11', bg: 'bg-primary/80', delay: '1.75s' },
  { x: '18px', size: 'w-10 h-10', bg: 'bg-tertiary/90', delay: '1.82s' },
  { x: '0px', size: 'w-12 h-12', bg: 'bg-surface-container-low', delay: '1.9s' },
];

const SPARKLE_PARTICLES = [
  { x: '-44px', y: '-34px', color: '#f0c5d4', delay: '1.65s', size: 16 },
  { x: '46px', y: '-40px', color: '#faf0a6', delay: '1.72s', size: 18 },
  { x: '-30px', y: '-82px', color: '#b0e2f5', delay: '1.9s', size: 14 },
  { x: '32px', y: '-96px', color: '#f0c5d4', delay: '2.02s', size: 16 },
  { x: '-20px', y: '-140px', color: '#faf0a6', delay: '2.2s', size: 15 },
  { x: '24px', y: '-156px', color: '#b0e2f5', delay: '2.3s', size: 17 },
];

export function IntroOverlay({ isOpen, runKey, onClose }: IntroOverlayProps) {
  const [fading, setFading] = useState(false);
  const [stageText, setStageText] = useState('preparing for takeoff...');
  const onCloseRef = useRef(onClose);
  const timersRef = useRef<number[]>([]);
  const closingRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const clearAllTimers = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };

    if (!isOpen) {
      clearAllTimers();
      closingRef.current = false;
      setFading(false);
      return;
    }

    clearAllTimers();
    closingRef.current = false;
    setFading(false);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStageText('loading memories & doodles');
      const fadeTimer = window.setTimeout(() => {
        closingRef.current = true;
        setFading(true);
      }, 1600);
      const closeTimer = window.setTimeout(() => {
        onCloseRef.current();
      }, 2050);
      timersRef.current = [fadeTimer, closeTimer];
      return clearAllTimers;
    }

    setStageText('preparing for takeoff...');

    const prepTimer = window.setTimeout(() => {
      setStageText('3... 2... 1... blast off!');
    }, 1250);

    const flightTimer = window.setTimeout(() => {
      setStageText('loading memories & doodles ✨');
    }, 2200);

    const fadeTimer = window.setTimeout(() => {
      closingRef.current = true;
      setFading(true);
    }, 4150);

    const closeTimer = window.setTimeout(() => {
      onCloseRef.current();
    }, 4650);

    timersRef.current = [prepTimer, flightTimer, fadeTimer, closeTimer];
    return clearAllTimers;
  }, [isOpen, runKey]);

  const handleSkip = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setFading(true);
    const closeTimer = window.setTimeout(() => {
      onCloseRef.current();
    }, 260);
    timersRef.current = [closeTimer];
  };

  if (!isOpen) return null;

  return (
    <div
      id="intro-overlay"
      aria-live="polite"
      className={`fixed inset-0 z-50 bg-surface flex flex-col items-center justify-center p-6 overflow-hidden transition-all duration-500 ease-out ${
        fading ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Gentle background stars & pastel moon */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="doodle-twinkle absolute top-[14%] left-[14%] text-on-surface/70">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2 L14 9 L21 12 L14 14 L12 21 L9.5 14 L3 12 L9.5 9 Z"
              fill="#faf0a6"
              stroke="#604734"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div
          className="doodle-twinkle absolute top-[20%] right-[16%] text-on-surface/70"
          style={{ animationDelay: '0.6s' }}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="10" fill="#f0c5d4" stroke="#604734" strokeWidth="1.8" />
            <path d="M10 11 Q14 15 18 11" stroke="#604734" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
        <div
          className="doodle-float absolute bottom-[22%] left-[18%]"
          style={{ animationDelay: '0.4s' }}
        >
          <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
            <path
              d="M8 18 H28 C31.5 18 33.5 15.5 33 12.5 C32.6 10 30.2 8.5 28 8.8 C27 4.8 23.2 2.5 19.2 3.2 C16.3 3.7 14 5.8 13.2 8.5 C10.4 7.8 7.5 9.5 6.8 12.2 C4.6 12.6 3 14.3 3.4 16.2 C3.8 17.3 5.5 18 8 18 Z"
              fill="#b0e2f5"
              stroke="#604734"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div
          className="doodle-twinkle absolute bottom-[24%] right-[18%]"
          style={{ animationDelay: '1.1s' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20 C12 20 4 14 4 8.5 C4 5.8 6.2 4 8.6 4 C10.2 4 11.4 4.9 12 6.2 C12.6 4.9 13.8 4 15.4 4 C17.8 4 20 5.8 20 8.5 C20 14 12 20 12 20 Z"
              fill="#f6d8d6"
              stroke="#604734"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="max-w-md w-full flex flex-col items-center gap-6 text-center relative z-10">
        <p className="font-handwriting text-handwriting-md text-on-surface">
          entering tayyaba&apos;s little scrapbook...
        </p>

        {/* Vertical Rocket Launch Stage */}
        <div className="relative w-64 h-64 flex flex-col items-center justify-end pb-4">
          {/* Glowing vertical launch trail */}
          <div
            key={`trail-${runKey}`}
            aria-hidden="true"
            className="rocket-trail pointer-events-none absolute bottom-12 w-5 h-36 rounded-full bg-gradient-to-t from-tertiary via-primary/80 to-transparent blur-[1px]"
          />

          {/* Sparkle particles bursting during liftoff */}
          <div
            key={`sparkles-${runKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-14 left-1/2 -translate-x-1/2"
          >
            {SPARKLE_PARTICLES.map((spark, idx) => (
              <svg
                key={idx}
                width={spark.size}
                height={spark.size}
                viewBox="0 0 24 24"
                fill="none"
                className="sparkle-burst absolute -left-2 -top-2"
                style={
                  {
                    '--spark-x': spark.x,
                    '--spark-y': spark.y,
                    animationDelay: '0s',
                  } as CSSProperties
                }
              >
                <path
                  d="M12 2 L14.2 9.2 L21.5 12 L14.2 14.8 L12 22 L9.8 14.8 L2.5 12 L9.8 9.2 Z"
                  fill={spark.color}
                  stroke="#604734"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            ))}
          </div>

          {/* Animated Rocket (Prep wiggle -> anticipation -> vertical flight off screen) */}
          <div
            key={`rocket-${runKey}`}
            className="rocket-launch relative z-20 flex flex-col items-center mb-3"
          >
            <svg
              width="68"
              height="92"
              viewBox="0 0 68 92"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Left & Right Fins */}
              <path
                d="M19 52 L7 67 L19 68 Z"
                fill="#faf0a6"
                stroke="#604734"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M49 52 L61 67 L49 68 Z"
                fill="#faf0a6"
                stroke="#604734"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Rocket Body */}
              <path
                d="M34 6 C22 20 18 36 18 58 L22 68 H46 L50 58 C50 36 46 20 34 6 Z"
                fill="#fffdef"
                stroke="#604734"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Pastel Pink Nose Cone */}
              <path
                d="M34 6 C28.2 13 24.5 20 22.5 26 H45.5 C43.5 20 39.8 13 34 6 Z"
                fill="#f0c5d4"
                stroke="#604734"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Sky-Blue Window */}
              <circle
                cx="34"
                cy="42"
                r="8.5"
                fill="#b0e2f5"
                stroke="#604734"
                strokeWidth="2.4"
              />
              <circle cx="31.5" cy="39.5" r="2.2" fill="#fffdef" />
              {/* Cute Pink Stripe */}
              <rect
                x="23"
                y="56"
                width="22"
                height="5"
                rx="2.5"
                fill="#f6d8d6"
                stroke="#604734"
                strokeWidth="1.8"
              />
              {/* Thruster Nozzle */}
              <path
                d="M27 68 L25 74 H43 L41 68 Z"
                fill="#604734"
              />
            </svg>

            {/* Animated Thruster Flame */}
            <svg
              width="28"
              height="26"
              viewBox="0 0 28 26"
              fill="none"
              className="rocket-flame -mt-1.5"
              aria-hidden="true"
            >
              <path
                d="M14 24 C8 18 5 11 8 3 C11 5 13 5 14 2 C15 5 17 5 20 3 C23 11 20 18 14 24 Z"
                fill="#faf0a6"
                stroke="#604734"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M14 19 C11 15 10 11 12 6 C13 7 15 7 16 6 C18 11 17 15 14 19 Z"
                fill="#f0c5d4"
              />
            </svg>
          </div>

          {/* Animated Smoke Puffs on Launchpad */}
          <div
            key={`smoke-${runKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center"
          >
            {SMOKE_PUFFS.map((puff, idx) => (
              <span
                key={idx}
                className={`smoke-puff absolute rounded-full border-2 border-outline ${puff.size} ${puff.bg}`}
                style={{ '--smoke-x': puff.x } as CSSProperties}
              />
            ))}
          </div>

          {/* Cozy Cloud Launchpad */}
          <div className="relative z-10 flex items-center justify-center" aria-hidden="true">
            <div className="w-40 h-7 rounded-full bg-primary/80 border-2 border-outline shadow-[3px_3px_0_#604734] flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-tertiary border border-outline" />
              <span className="w-2 h-2 rounded-full bg-surface-container-low border border-outline" />
              <span className="w-2 h-2 rounded-full bg-sky-accent border border-outline" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="font-label text-label-sm text-on-surface min-w-[170px]">
            {stageText}
          </span>
          <button
            type="button"
            onClick={handleSkip}
            className="cartoon-press px-3.5 py-1 rounded-full bg-primary text-on-primary border-2 border-outline font-label text-label-sm shadow-[2px_2px_0_#604734] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            skip intro →
          </button>
        </div>
      </div>
    </div>
  );
}
