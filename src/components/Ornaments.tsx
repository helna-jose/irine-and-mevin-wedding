import type { CSSProperties } from 'react';

interface OrnamentProps {
  className?: string;
}

/** Graceful heirloom Christian cross emblem */
export function CrossEmblem({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 36 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3V45M7 16H29"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="18" cy="3" r="1.6" fill="currentColor" />
      <circle cx="18" cy="45" r="1.6" fill="currentColor" />
      <circle cx="7" cy="16" r="1.4" fill="currentColor" />
      <circle cx="29" cy="16" r="1.4" fill="currentColor" />
      <circle cx="18" cy="16" r="2.2" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

/** Interlocking wedding rings with subtle botanical spark — symbol of marriage */
export function WeddingRingsEmblem({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 96 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle flanking olive leaves */}
      <path
        d="M8 32C15 26 20 26 23 30C18 34 12 34 8 32Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <path
        d="M88 32C81 26 76 26 73 30C78 34 84 34 88 32Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      {/* Left band */}
      <circle
        cx="40"
        cy="31"
        r="13.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="40"
        cy="31"
        r="10.2"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeOpacity="0.45"
      />
      {/* Right band */}
      <circle
        cx="56"
        cy="31"
        r="13.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="56"
        cy="31"
        r="10.2"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeOpacity="0.45"
      />
      {/* Tiny diamond star above the union */}
      <path
        d="M48 6L50 11L55 13L50 15L48 20L46 15L41 13L46 11L48 6Z"
        fill="currentColor"
        fillOpacity="0.32"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

/** Delicate twin hearts & olive sprigs — symbol of love & unity */
export function LoveHeartsEmblem({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 96 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left olive arc */}
      <path
        d="M12 34C20 26 26 26 30 30C24 35 17 36 12 34Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      {/* Right olive arc */}
      <path
        d="M84 34C76 26 70 26 66 30C72 35 79 36 84 34Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      {/* Left heart */}
      <path
        d="M44 43C44 43 30 34 30 24.5C30 19.8 33.6 16.5 38 16.5C40.7 16.5 42.9 17.9 44 20.1C45.1 17.9 47.3 16.5 50 16.5C54.4 16.5 58 19.8 58 24.5C58 34 44 43 44 43Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Overlapping smaller right heart */}
      <path
        d="M54 39C54 39 44 32.5 44 25.5C44 22.1 46.6 19.7 49.7 19.7C51.6 19.7 53.2 20.7 54 22.3C54.8 20.7 56.4 19.7 58.3 19.7C61.4 19.7 64 22.1 64 25.5C64 32.5 54 39 54 39Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Tiny cross spark above */}
      <path d="M48 6V13M44.5 9.5H51.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

/** Classical botanical corner flourish with rose leaves & filigree lines */
export function CornerFlourish({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Double fine heirloom border lines */}
      <path
        d="M8 112V32C8 18.7452 18.7452 8 32 8H112"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.72"
      />
      <path
        d="M16 104V36C16 24.9543 24.9543 16 36 16H104"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeOpacity="0.45"
      />
      {/* Delicate olive / rose leaf cluster */}
      <path
        d="M27 27C35 20 44 20 50 24C44 30 35 31 27 27Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M27 27C20 35 20 44 24 50C30 44 31 35 27 27Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M56 16C62 11 70 11 75 16C70 20 62 20 56 16Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <path
        d="M16 56C11 62 11 70 16 75C20 70 20 62 16 56Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      {/* Tiny corner rose rosette */}
      <circle cx="24" cy="24" r="3.4" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="0.85" />
      <circle cx="24" cy="24" r="1.4" fill="currentColor" fillOpacity="0.85" />
      <circle cx="88" cy="16" r="1.6" fill="currentColor" fillOpacity="0.55" />
      <circle cx="16" cy="88" r="1.6" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

/** Symmetrical Christian cross & olive branch horizontal divider */
export function FloralDivider({ className = 'text-gold' }: OrnamentProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-current opacity-60" />
      <svg
        viewBox="0 0 96 28"
        className="w-20 sm:w-24 h-6 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left olive sprig */}
        <path d="M6 14C16 14 26 14 36 14" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.6" />
        <path d="M18 14C21 9 27 8 30 12C26 14 22 14 18 14Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="0.7" />
        <path d="M18 14C21 19 27 20 30 16C26 14 22 14 18 14Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="0.7" />
        {/* Right olive sprig */}
        <path d="M60 14C70 14 80 14 90 14" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.6" />
        <path d="M78 14C75 9 69 8 66 12C70 14 74 14 78 14Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="0.7" />
        <path d="M78 14C75 19 69 20 66 16C70 14 74 14 78 14Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="0.7" />
        {/* Center delicate cross */}
        <path d="M48 4V24M41 11H55" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <circle cx="48" cy="11" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-current opacity-60" />
    </div>
  );
}

/** Graceful olive wreath & heirloom cross crest used in closing section */
export function RoyalFloralCrest({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 180 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left olive wreath arc */}
      <path
        d="M84 70C54 68 38 48 46 26"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path d="M51 54C42 52 38 44 45 41C48 46 50 50 51 54Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="0.7" />
      <path d="M45 38C36 34 36 25 43 24C45 29 45 34 45 38Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="0.7" />
      <path d="M62 63C57 55 60 47 67 50C65 55 64 59 62 63Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="0.7" />
      <path d="M50 48C56 42 62 43 61 50C56 50 53 49 50 48Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.7" />

      {/* Right olive wreath arc */}
      <path
        d="M96 70C126 68 142 48 134 26"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path d="M129 54C138 52 142 44 135 41C132 46 130 50 129 54Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="0.7" />
      <path d="M135 38C144 34 144 25 137 24C135 29 135 34 135 38Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="0.7" />
      <path d="M118 63C123 55 120 47 113 50C115 55 116 59 118 63Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="0.7" />
      <path d="M130 48C124 42 118 43 119 50C124 50 127 49 130 48Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.7" />

      {/* Centered simple golden cross */}
      <path d="M90 12V58M74 28H106" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="90" cy="12" r="2" fill="currentColor" />
      <circle cx="90" cy="28" r="2.6" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="74" cy="28" r="1.6" fill="currentColor" />
      <circle cx="106" cy="28" r="1.6" fill="currentColor" />

      {/* Ribbon bow dot at bottom */}
      <circle cx="90" cy="70" r="2.2" fill="currentColor" />
    </svg>
  );
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  driftRot: string;
  color: string;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: '6%', size: 13, duration: '18s', delay: '0s', driftX: '48px', driftRot: '220deg', color: '#F6EFE6' },
  { id: 2, left: '19%', size: 10, duration: '22s', delay: '4s', driftX: '-36px', driftRot: '-190deg', color: '#EBD3D0' },
  { id: 3, left: '34%', size: 12, duration: '20s', delay: '9s', driftX: '54px', driftRot: '260deg', color: '#DFC286' },
  { id: 4, left: '52%', size: 11, duration: '25s', delay: '2s', driftX: '-42px', driftRot: '180deg', color: '#F4DFDD' },
  { id: 5, left: '68%', size: 14, duration: '19s', delay: '7s', driftX: '34px', driftRot: '-240deg', color: '#FBF7F0' },
  { id: 6, left: '83%', size: 10, duration: '24s', delay: '12s', driftX: '-50px', driftRot: '210deg', color: '#EBD3D0' },
  { id: 7, left: '93%', size: 12, duration: '21s', delay: '5s', driftX: '-28px', driftRot: '-170deg', color: '#DFC286' },
];

/** Very gentle drifting ivory & blush rose petals overlay */
export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal) => {
        const style = {
          left: petal.left,
          top: '-24px',
          width: `${petal.size}px`,
          height: `${petal.size}px`,
          animationDuration: petal.duration,
          animationDelay: petal.delay,
          '--drift-x': petal.driftX,
          '--drift-rot': petal.driftRot,
        } as CSSProperties;

        return (
          <svg
            key={petal.id}
            viewBox="0 0 24 24"
            className="petal-fall absolute opacity-0"
            style={style}
          >
            <path
              d="M12 2C16.5 6 20 11 16 17.5C14.2 20.4 12 22 12 22C12 22 9.8 20.4 8 17.5C4 11 7.5 6 12 2Z"
              fill={petal.color}
              fillOpacity="0.65"
            />
          </svg>
        );
      })}
    </div>
  );
}
