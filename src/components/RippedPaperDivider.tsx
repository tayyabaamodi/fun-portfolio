import { useInView } from '../hooks/useInView';
import { SparkleDoodle } from './ScrapbookDoodles';

export function RippedPaperDivider() {
  const { ref, isVisible } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden leading-none bg-surface"
      aria-hidden="true"
    >
      {/* Tiny twinkling transition sparkles along the paper edge */}
      <div
        className={`hidden sm:block absolute top-1 left-[18%] z-10 pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
      >
        <SparkleDoodle className="doodle-twinkle puffy-sticker w-5" />
      </div>
      <div
        className={`hidden sm:block absolute top-1.5 right-[22%] z-10 pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '140ms' }}
      >
        <SparkleDoodle fill="#f0c5d4" className="doodle-twinkle puffy-sticker w-4" />
      </div>
      {/* SVG Paper Tear Filter */}
      <svg
        className="absolute w-0 h-0 pointer-events-none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="paper-tear-filter" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04 0.04"
              numOctaves={5}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={7}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-20 block ripped-svg drop-shadow-[0_-3px_4px_rgba(96,71,52,0.12)]"
      >
        <path
          d="M0,15 L32,27 L54,12 L95,31 L124,18 L168,33 L202,15 L247,29 L283,12 L315,26 L355,18 L387,32 L412,12 L463,30 L494,15 L522,34 L568,18 L612,32 L635,12 L674,27 L705,15 L745,33 L783,18 L822,31 L850,12 L894,29 L925,15 L965,34 L1002,18 L1043,29 L1075,12 L1112,31 L1145,15 L1188,33 L1222,18 L1265,28 L1295,12 L1332,29 L1372,15 L1408,31 L1440,12 L1440,80 L0,80 Z"
          fill="#f0c5d4"
        />
        <path
          d="M0,32 L24,46 L58,26 L87,49 L132,28 L158,45 L195,33 L238,48 L272,26 L324,49 L362,32 L392,46 L433,26 L458,47 L498,32 L533,49 L572,30 L604,45 L642,26 L679,48 L712,32 L748,49 L792,30 L818,47 L858,26 L888,48 L922,32 L954,45 L982,26 L1018,49 L1058,32 L1092,46 L1134,26 L1162,49 L1198,32 L1234,46 L1272,26 L1312,49 L1348,32 L1388,46 L1424,26 L1440,39 L1440,80 L0,80 Z"
          fill="#604734"
        />
      </svg>
    </div>
  );
}
