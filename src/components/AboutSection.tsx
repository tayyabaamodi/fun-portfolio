import { FALLBACK_IMAGES, PORTFOLIO_IMAGES } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import { ResilientImage } from './ResilientImage';
import {
  ButterflyDoodle,
  FloralLaceCorner,
  FlowerDoodle,
  HeartDoodle,
  ScallopedLaceStrip,
  SmileyDoodle,
  SquiggleDoodle,
} from './ScrapbookDoodles';

export function AboutSection() {
  const { ref: sectionRef, isVisible } = useInView<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-surface py-20 px-6 border-t-2 border-outline/15 overflow-hidden"
    >
      {/* Subtle About Me Scrapbook Doodles */}
      <div
        className={`hidden md:block absolute top-12 left-[6%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
      >
        <FlowerDoodle className="doodle-twinkle puffy-sticker w-9" />
      </div>
      <div
        className={`hidden md:block absolute top-14 right-[7%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '120ms' }}
      >
        <ButterflyDoodle className="doodle-butterfly puffy-sticker w-11 rotate-6" />
      </div>
      <div
        className={`hidden lg:block absolute bottom-12 left-[14%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '180ms' }}
      >
        <HeartDoodle className="doodle-heart-pop puffy-sticker w-7 -rotate-12" />
      </div>
      <div
        className={`hidden lg:block absolute bottom-10 right-[12%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '220ms' }}
      >
        <SmileyDoodle className="doodle-twinkle puffy-sticker w-8 rotate-12" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-12">
          <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface text-center">
            about me!
          </h2>
          <SquiggleDoodle
            className={`w-20 mt-1 opacity-75 pointer-events-none ${
              isVisible ? 'doodle-draw-animate' : ''
            }`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Candid Polaroid */}
          <div
            className={`lg:col-span-3 flex justify-center ${
              isVisible ? 'cartoon-sticker-in' : 'opacity-0'
            }`}
          >
            <div className="paper-3d w-56 bg-surface-container-low border-2 border-outline rounded-sm p-3 pb-5 -rotate-6 hover:rotate-0 hover:-translate-y-1.5">
              <div className="w-16 h-5 bg-primary/80 border border-outline mx-auto -mt-5 mb-2 -rotate-2 shadow-[1px_1px_0_rgba(96,71,52,0.2)]" />
              <div className="w-full h-52 overflow-hidden border border-outline rounded-[2px]">
                <ResilientImage
                  src={PORTFOLIO_IMAGES.aboutPolaroid}
                  fallbackSrc={FALLBACK_IMAGES.scrapbookMoment1}
                  alt="Candid illustration portrait of Tayyaba"
                  fallbackLabel="little_joys.webp"
                  fallbackIcon="coffee"
                  className="w-full h-full object-cover object-center scale-[1.16]"
                />
              </div>
              <p className="font-label text-label-sm text-on-surface mt-2 text-center">
                little_joys.webp
              </p>
            </div>
          </div>

          {/* Center: Blush Pink Speech Bubble */}
          <div
            className={`lg:col-span-6 relative ${
              isVisible ? 'cartoon-sticker-in' : 'opacity-0'
            }`}
            style={{ animationDelay: '90ms' }}
          >
            <div className="paper-3d bg-secondary text-on-secondary border-2 border-outline rounded-xl p-6 md:p-8 relative hover:-translate-y-0.5 overflow-visible">
              <FloralLaceCorner className="pointer-events-none absolute -top-3 -right-3 w-11 rotate-90 z-10" />
              <p className="font-handwriting text-headline-md text-on-secondary mb-3 text-balance">
                Hi, I&apos;m Tayyaba.
              </p>
              <div className="space-y-3 font-body text-body-md text-on-secondary text-pretty">
                <p>
                  Hi, I&apos;m Tayyaba. I enjoy building interactive web experiences,
                  playful mini-games, and cozy front-end interfaces with a strong focus on
                  thoughtful UI design and smooth user interactions. I&apos;m interested
                  in creative coding, front-end development, and turning simple ideas into
                  engaging, well-crafted digital spaces.
                </p>
              </div>
              <ScallopedLaceStrip className="mt-5" />
            </div>
          </div>

          {/* Right: Portrait Cutout Card */}
          <div
            className={`lg:col-span-3 flex justify-center ${
              isVisible ? 'cartoon-sticker-in' : 'opacity-0'
            }`}
            style={{ animationDelay: '160ms' }}
          >
            <div className="paper-3d w-60 bg-surface-container-low border-2 border-outline rounded-md p-3 rotate-3 hover:rotate-0 hover:-translate-y-1.5">
              <ResilientImage
                src={PORTFOLIO_IMAGES.aboutPortrait}
                fallbackSrc={FALLBACK_IMAGES.aboutPortrait}
                alt="Portrait of Tayyaba"
                fallbackLabel="tayyaba_portrait.webp"
                fallbackIcon="person"
                className="w-full h-64 object-cover object-top rounded-sm border border-outline"
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface">
                  tayyaba_portrait.webp
                </span>
                <a
                  href="#contact"
                  className="cartoon-press px-2.5 py-0.5 rounded-full bg-tertiary text-on-tertiary border border-outline font-label text-label-sm hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  say hi!
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
