import { useState } from 'react';
import { ADORE_ITEMS } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import {
  CloudDoodle,
  FloralLaceCorner,
  FlowerDoodle,
  HeartDoodle,
  ScallopedLaceStrip,
} from './ScrapbookDoodles';

export function AdoreCornerSection() {
  const [isOpen, setIsOpen] = useState(false);
  const { ref: sectionRef, isVisible } = useInView<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="adore"
      className="relative overflow-hidden bg-surface-container py-20 px-6 border-y-2 border-outline/20"
    >
      <ScallopedLaceStrip className="absolute top-0 left-0 right-0" />
      {/* Subtle Adore Corner Doodles */}
      <div
        className={`hidden sm:block absolute top-12 left-[10%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
      >
        <HeartDoodle className="doodle-bounce w-7 -rotate-12" />
      </div>
      <div
        className={`hidden md:block absolute top-14 right-[10%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '120ms' }}
      >
        <FlowerDoodle className="doodle-twinkle w-9" />
      </div>
      <div
        className={`hidden lg:block absolute bottom-12 left-[7%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '180ms' }}
      >
        <CloudDoodle className="doodle-float w-12 opacity-85" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <span className="puffy-sticker inline-block px-3 py-1 rounded-full bg-tertiary text-on-tertiary border-2 border-outline font-label text-label-sm mb-3">
          little joys
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-3">
          Adore Corner
        </h2>
        <p className="font-body text-body-md text-on-surface max-w-prose mx-auto mb-6 text-pretty">
          a small shelf of simple things i truly adore—click below to peek inside!
        </p>

        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="cartoon-press group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary border-2 border-outline shadow-[4px_4px_0_#604734] hover:-translate-y-0.5 font-label text-label-lg cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-title-md transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110"
            aria-hidden="true"
          >
            auto_awesome
          </span>
          <span>
            {isOpen ? 'Tuck Away Adore Corner' : 'Peek Inside Adore Corner'}
          </span>
        </button>

        {/* Show/Hide Shelf */}
        {isOpen && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto text-left">
            {ADORE_ITEMS.map((item, idx) => (
              <article
                key={item.title}
                style={{ animationDelay: `${idx * 70}ms` }}
                className="cartoon-sticker-in paper-3d relative group bg-surface-container-low border-2 border-outline rounded-lg p-5 flex flex-col gap-2 hover:-translate-y-1.5 hover:-rotate-1"
              >
                <FloralLaceCorner className="pointer-events-none absolute -bottom-2 -right-2 w-8 rotate-180 opacity-85" />
                <div
                  className={`w-10 h-10 rounded-full ${item.bgClass} border-2 border-outline flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6`}
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${item.textClass}`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface">{item.desc}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
