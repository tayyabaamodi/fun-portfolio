export function HangingDoll() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-[68px] md:top-[66px] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
    >
      {/* Swinging pendulum group anchored at the top */}
      <div className="hanging-doll-swing flex flex-col items-center">
        {/* Thin hanging string + tiny pastel tape loop */}
        <svg
          className="w-16 sm:w-20 md:w-24 h-auto drop-shadow-[2px_3px_0_rgba(96,71,52,0.14)]"
          viewBox="0 0 110 154"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Thin hanging cord attached to top edge */}
          <line
            x1="55"
            y1="0"
            x2="55"
            y2="34"
            stroke="#604734"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Small sky-blue ribbon knot at top of doll head */}
          <path
            d="M55 34 C48 28 40 30 42 36 C44 40 51 38 55 34 Z"
            fill="#b0e2f5"
            stroke="#604734"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M55 34 C62 28 70 30 68 36 C66 40 59 38 55 34 Z"
            fill="#b0e2f5"
            stroke="#604734"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="55" cy="34" r="3.2" fill="#faf0a6" stroke="#604734" strokeWidth="1.8" />

          {/* Plush Twin Hair Buns */}
          <circle cx="31" cy="52" r="10.5" fill="#604734" />
          <circle cx="79" cy="52" r="10.5" fill="#604734" />
          {/* Tiny pink hair ties */}
          <ellipse cx="36" cy="54" rx="3" ry="5" fill="#f0c5d4" stroke="#604734" strokeWidth="1.6" />
          <ellipse cx="74" cy="54" rx="3" ry="5" fill="#f0c5d4" stroke="#604734" strokeWidth="1.6" />

          {/* Plush Head */}
          <ellipse
            cx="55"
            cy="64"
            rx="23"
            ry="20"
            fill="#fffdef"
            stroke="#604734"
            strokeWidth="2.4"
          />
          {/* Soft Bangs */}
          <path
            d="M34 59 C38 45 72 45 76 59 C71 53 64 52 59 56 C55 51 49 51 45 56 C41 52 37 54 34 59 Z"
            fill="#604734"
          />
          {/* Butter-yellow star hair clip */}
          <path
            d="M68 48 L69.5 51.5 L73 52 L70.2 54.4 L71 58 L68 56 L65 58 L65.8 54.4 L63 52 L66.5 51.5 Z"
            fill="#faf0a6"
            stroke="#604734"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          {/* Cozy Plush Eyes & Sweet Smile */}
          <circle cx="46" cy="66" r="2.4" fill="#604734" />
          <circle cx="64" cy="66" r="2.4" fill="#604734" />
          <circle cx="45.2" cy="65.2" r="0.8" fill="#fffdef" />
          <circle cx="63.2" cy="65.2" r="0.8" fill="#fffdef" />
          {/* Rosy Blush Cheeks */}
          <ellipse cx="40.5" cy="71" rx="4.2" ry="2.5" fill="#f0c5d4" opacity="0.9" />
          <ellipse cx="69.5" cy="71" rx="4.2" ry="2.5" fill="#f0c5d4" opacity="0.9" />
          {/* Tiny Smile */}
          <path
            d="M51.5 72.5 Q55 76 58.5 72.5"
            stroke="#604734"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Little Plush Arms */}
          <path
            d="M39 90 C28 94 25 104 31 108 C36 111 41 105 43 98"
            fill="#fffdef"
            stroke="#604734"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M71 90 C82 94 85 104 79 108 C74 111 69 105 67 98"
            fill="#fffdef"
            stroke="#604734"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Little Plush Legs & Mary-Jane Shoes */}
          <rect
            x="42"
            y="122"
            width="8.5"
            height="17"
            rx="4.2"
            fill="#fffdef"
            stroke="#604734"
            strokeWidth="2.2"
          />
          <rect
            x="59.5"
            y="122"
            width="8.5"
            height="17"
            rx="4.2"
            fill="#fffdef"
            stroke="#604734"
            strokeWidth="2.2"
          />
          <ellipse cx="46" cy="139" rx="6" ry="4" fill="#f0c5d4" stroke="#604734" strokeWidth="2" />
          <ellipse cx="64" cy="139" rx="6" ry="4" fill="#f0c5d4" stroke="#604734" strokeWidth="2" />

          {/* Pastel Pink Scrapbook Dress */}
          <path
            d="M41 86 H69 L77 124 C63 128 47 128 33 124 Z"
            fill="#f0c5d4"
            stroke="#604734"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Cream Scallop Collar */}
          <path
            d="M44 86 Q49.5 93 55 88 Q60.5 93 66 86 Z"
            fill="#fffdef"
            stroke="#604734"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Stitched Pocket Heart on Dress */}
          <path
            d="M55 113 C55 113 48.5 108.5 48.5 104 C48.5 101.8 50.3 100.3 52.3 100.3 C53.6 100.3 54.6 101 55 102 C55.4 101 56.4 100.3 57.7 100.3 C59.7 100.3 61.5 101.8 61.5 104 C61.5 108.5 55 113 55 113 Z"
            fill="#faf0a6"
            stroke="#604734"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
