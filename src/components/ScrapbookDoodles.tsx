interface DoodleProps {
  className?: string;
  stroke?: string;
  fill?: string;
  accent?: string;
}

export function HeartDoodle({
  className = '',
  stroke = '#604734',
  fill = '#f0c5d4',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 32 30" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 26 C16 26 4 17.5 4 10 C4 6 7 3.5 10.5 3.5 C13 3.5 14.9 4.9 16 6.8 C17.1 4.9 19 3.5 21.5 3.5 C25 3.5 28 6 28 10 C28 17.5 16 26 16 26 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleDoodle({
  className = '',
  stroke = '#604734',
  fill = '#faf0a6',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 30 30" fill="none" className={className} aria-hidden="true">
      <path
        d="M15 2.5 L17.6 11.4 L26.5 15 L17.6 18.6 L15 27.5 L12.4 18.6 L3.5 15 L12.4 11.4 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlowerDoodle({
  className = '',
  stroke = '#604734',
  fill = '#f6d8d6',
  accent = '#faf0a6',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 38 38" fill="none" className={className} aria-hidden="true">
      <circle cx="19" cy="8.5" r="5.5" fill={fill} stroke={stroke} strokeWidth="2" />
      <circle cx="29" cy="15.5" r="5.5" fill={fill} stroke={stroke} strokeWidth="2" />
      <circle cx="25.5" cy="27" r="5.5" fill={fill} stroke={stroke} strokeWidth="2" />
      <circle cx="12.5" cy="27" r="5.5" fill={fill} stroke={stroke} strokeWidth="2" />
      <circle cx="9" cy="15.5" r="5.5" fill={fill} stroke={stroke} strokeWidth="2" />
      <circle cx="19" cy="19" r="5.2" fill={accent} stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export function ButterflyDoodle({
  className = '',
  stroke = '#604734',
  fill = '#b0e2f5',
  accent = '#f0c5d4',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 42 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 15 C14 4 4 4 4 12 C4 17 11 19 18 18 C11 21 8 28 13 30 C17 31.5 20 26 20 20"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 15 C28 4 38 4 38 12 C38 17 31 19 24 18 C31 21 34 28 29 30 C25 31.5 22 26 22 20"
        fill={accent}
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="21" y1="11" x2="21" y2="27" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M21 11 Q17 6 15 5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M21 11 Q25 6 27 5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BowDoodle({
  className = '',
  stroke = '#604734',
  fill = '#f0c5d4',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 44 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 13 C15 4 4 5 5 13 C6 20 15 18 22 13 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M22 13 C29 4 40 5 39 13 C38 20 29 18 22 13 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M20 15 L14 25" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M24 15 L30 25" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <circle cx="22" cy="13" r="3.4" fill="#faf0a6" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export function SmileyDoodle({
  className = '',
  stroke = '#604734',
  fill = '#faf0a6',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 34 34" fill="none" className={className} aria-hidden="true">
      <circle cx="17" cy="17" r="13.5" fill={fill} stroke={stroke} strokeWidth="2.2" />
      <circle cx="12.5" cy="14" r="1.7" fill={stroke} />
      <circle cx="21.5" cy="14" r="1.7" fill={stroke} />
      <path
        d="M11.5 19.5 Q17 25 22.5 19.5"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloudDoodle({
  className = '',
  stroke = '#604734',
  fill = '#fffdef',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 54 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 27 H42 C46.8 27 50 23.8 49.5 19.5 C49 16 46 13.8 42.5 14 C41.2 8 36 4.5 30 5.5 C26 6.1 23 8.8 21.8 12.4 C17.8 11.4 13.5 13.5 12.4 17.3 C9 17.8 6.5 20.2 7 23.2 C7.5 25.5 9.5 27 12 27 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CurlyArrowDoodle({
  className = '',
  stroke = '#604734',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 46 36" fill="none" className={className} aria-hidden="true">
      <path
        className="doodle-draw-path"
        d="M4 8 C14 6 20 14 15 19 C11 23 15 28 24 26 C31 24.5 36 22 41 26"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        className="doodle-draw-path"
        d="M35 28 L42 26.5 L39.5 19.5"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SquiggleDoodle({
  className = '',
  stroke = '#604734',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 64 16" fill="none" className={className} aria-hidden="true">
      <path
        className="doodle-draw-path"
        d="M3 10 Q10 3 17 10 T31 10 T45 10 T61 10"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FloralLaceCorner({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      {/* Delicate butter-yellow & off-white scalloped floral lace corner */}
      <circle cx="14" cy="14" r="9" fill="#F9EBB2" stroke="#7A5C38" strokeWidth="1.4" />
      <circle cx="28" cy="12" r="7.5" fill="#FFFDF7" stroke="#7A5C38" strokeWidth="1.4" />
      <circle cx="12" cy="28" r="7.5" fill="#FFFDF7" stroke="#7A5C38" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="8" fill="#FFFDF7" stroke="#7A5C38" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="3" fill="#F9EBB2" stroke="#7A5C38" strokeWidth="1.2" />
      <circle cx="14" cy="14" r="2.2" fill="#FFFDF7" />
      <circle cx="40" cy="10" r="4.5" fill="#F9EBB2" stroke="#7A5C38" strokeWidth="1.3" />
      <circle cx="10" cy="40" r="4.5" fill="#F9EBB2" stroke="#7A5C38" strokeWidth="1.3" />
    </svg>
  );
}

export function ScallopedLaceStrip({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full h-3.5 lace-edge-bottom opacity-95 ${className}`}
    />
  );
}
