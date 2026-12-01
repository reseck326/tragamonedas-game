import React from 'react';
import { TileKind } from '../types/game';

// Painted-cartoon symbols in the style of the classic Mexican fruit machines: thick dark outline,
// two-tone gradient fills and a white gloss highlight. All drawn on a 64x64 canvas.

interface FruitArtworkProps {
  kind: TileKind;
  className?: string;
}

const OUT = '#2a1108';
const SW = 3;

const Gloss: React.FC<{ d: string; o?: number }> = ({ d, o = 0.75 }) => (
  <path d={d} fill="#ffffff" opacity={o} />
);

export const FruitArtwork: React.FC<FruitArtworkProps> = ({
  kind,
  className = 'w-9 h-9',
}) => {
  switch (kind) {
    case 'apple':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="fa-apple" cx="34%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#ff9a8a" />
              <stop offset="35%" stopColor="#ee2d2d" />
              <stop offset="100%" stopColor="#8f0d14" />
            </radialGradient>
            <linearGradient id="fa-leaf" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9be564" />
              <stop offset="100%" stopColor="#1f9d3a" />
            </linearGradient>
          </defs>
          <path d="M32 17 C32 11 34 7 38 4" stroke={OUT} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M32 17 C32 11 34 7 38 4" stroke="#7a4a1d" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M35 14 C38 6 49 6 52 12 C47 19 38 19 35 14 Z" fill="url(#fa-leaf)" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
          <path
            d="M32 19 C22 14 8 21 9 36 C10 50 20 60 28 57.5 C30.5 56.7 33.5 56.7 36 57.5 C44 60 54 50 55 36 C56 21 42 14 32 19 Z"
            fill="url(#fa-apple)"
            stroke={OUT}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <Gloss d="M16 30 C17 24 21 21 26 21 C22 24 20 28 19 34 C17 34 15.5 32 16 30 Z" />
        </svg>
      );

    case 'cherry':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="fa-cherry" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#ff8f9e" />
              <stop offset="38%" stopColor="#e3112f" />
              <stop offset="100%" stopColor="#7d0620" />
            </radialGradient>
            <linearGradient id="fa-leaf2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9be564" />
              <stop offset="100%" stopColor="#1f9d3a" />
            </linearGradient>
          </defs>
          <path d="M20 40 C22 26 32 14 46 8" stroke={OUT} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M44 42 C42 28 44 16 46 8" stroke={OUT} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M20 40 C22 26 32 14 46 8" stroke="#7a4a1d" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M44 42 C42 28 44 16 46 8" stroke="#7a4a1d" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M46 9 C52 3 60 6 61 12 C55 16 49 14 46 9 Z" fill="url(#fa-leaf2)" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="19" cy="46" r="13" fill="url(#fa-cherry)" stroke={OUT} strokeWidth={SW} />
          <circle cx="45" cy="47" r="13" fill="url(#fa-cherry)" stroke={OUT} strokeWidth={SW} />
          <Gloss d="M12 42 C13 38 16 36 19 36 C16 39 15 42 15 46 C12.5 46 11.5 44 12 42 Z" />
          <Gloss d="M38 43 C39 39 42 37 45 37 C42 40 41 43 41 47 C38.5 47 37.5 45 38 43 Z" />
        </svg>
      );

    case 'lemon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="fa-lemon" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#fff9a8" />
              <stop offset="40%" stopColor="#ffd91a" />
              <stop offset="100%" stopColor="#c58b00" />
            </radialGradient>
            <linearGradient id="fa-leaf3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9be564" />
              <stop offset="100%" stopColor="#1f9d3a" />
            </linearGradient>
          </defs>
          <path d="M34 14 C38 5 48 5 52 10 C47 17 39 18 34 14 Z" fill="url(#fa-leaf3)" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
          <path
            d="M3 33 C6 29 9 28 11 26 C16 15 30 13 40 16 C52 19 57 27 58 28 C62 30 62 34 58 36 C57 37 52 46 40 50 C28 53 15 50 11 40 C9 38 6 37 3 33 Z"
            fill="url(#fa-lemon)"
            stroke={OUT}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <Gloss d="M16 28 C20 21 28 19 36 21 C28 22 22 26 19 32 C17 32 15 30 16 28 Z" />
        </svg>
      );

    case 'orange':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="fa-orange" cx="36%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#ffd08a" />
              <stop offset="38%" stopColor="#ff8a00" />
              <stop offset="100%" stopColor="#b44a00" />
            </radialGradient>
            <linearGradient id="fa-leaf4" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9be564" />
              <stop offset="100%" stopColor="#1f9d3a" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="35" r="24" fill="url(#fa-orange)" stroke={OUT} strokeWidth={SW} />
          <path d="M31 12 C27 4 18 4 14 8 C19 15 27 16 31 12 Z" fill="url(#fa-leaf4)" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="12.5" r="2.6" fill="#7a4a1d" stroke={OUT} strokeWidth="1.5" />
          <g fill="#c25a00" opacity="0.5">
            <circle cx="24" cy="40" r="1" /><circle cx="38" cy="30" r="1" /><circle cx="42" cy="44" r="1" />
            <circle cx="30" cy="48" r="1" /><circle cx="20" cy="30" r="1" />
          </g>
          <Gloss d="M15 31 C16 24 21 19 28 18 C22 22 19 27 19 33 C16.5 34 14.5 33 15 31 Z" />
        </svg>
      );

    case 'watermelon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="fa-wm-flesh" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff6b7a" />
              <stop offset="100%" stopColor="#d4122e" />
            </linearGradient>
            <linearGradient id="fa-wm-rind" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4cc94a" />
              <stop offset="100%" stopColor="#14762c" />
            </linearGradient>
          </defs>
          <path d="M4 22 C4 44 18 56 32 56 C46 56 60 44 60 22 Z" fill="url(#fa-wm-rind)" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M9 24 C10 41 20 51 32 51 C44 51 54 41 55 24 Z" fill="#f3ffd6" stroke={OUT} strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 24 C13 38 22 47 32 47 C42 47 51 38 52 24 Z" fill="url(#fa-wm-flesh)" />
          <g fill="#1a0a05">
            <ellipse cx="23" cy="32" rx="1.8" ry="2.8" transform="rotate(-15 23 32)" />
            <ellipse cx="32" cy="36" rx="1.8" ry="2.8" />
            <ellipse cx="41" cy="32" rx="1.8" ry="2.8" transform="rotate(15 41 32)" />
            <ellipse cx="28" cy="42" rx="1.6" ry="2.5" />
            <ellipse cx="37" cy="42" rx="1.6" ry="2.5" />
          </g>
          <path d="M4 22 L60 22" stroke={OUT} strokeWidth={SW} strokeLinecap="round" />
          <Gloss d="M12 28 C13 36 16 41 20 44 C16 38 15 33 15 28 Z" o={0.5} />
        </svg>
      );

    case 'bell':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="fa-bell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3a0" />
              <stop offset="45%" stopColor="#ffc400" />
              <stop offset="100%" stopColor="#b86b00" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="9" r="4.2" fill="#ffd33a" stroke={OUT} strokeWidth="2.5" />
          <path
            d="M32 12 C20 12 15 22 15 33 C15 42 11 46 7 50 L7 53 L57 53 L57 50 C53 46 49 42 49 33 C49 22 44 12 32 12 Z"
            fill="url(#fa-bell)"
            stroke={OUT}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <circle cx="32" cy="55" r="5.2" fill="#ffd33a" stroke={OUT} strokeWidth="2.5" />
          <Gloss d="M21 24 C23 19 27 17 31 17 C26 20 24 25 24 33 C21 33 20 28 21 24 Z" />
          <path d="M9 50 L55 50" stroke={OUT} strokeWidth="2" opacity="0.45" />
        </svg>
      );

    case 'seven':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="fa-seven" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff8a6a" />
              <stop offset="45%" stopColor="#e5162a" />
              <stop offset="100%" stopColor="#8b0a1a" />
            </linearGradient>
          </defs>
          <text
            x="32" y="47" textAnchor="middle" fontSize="40" fontWeight="900"
            fontFamily="'Chakra Petch', Impact, sans-serif" fontStyle="italic"
            stroke={OUT} strokeWidth="9" strokeLinejoin="round" fill={OUT}
          >77</text>
          <text
            x="32" y="47" textAnchor="middle" fontSize="40" fontWeight="900"
            fontFamily="'Chakra Petch', Impact, sans-serif" fontStyle="italic"
            stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" fill="#ffffff"
          >77</text>
          <text
            x="32" y="47" textAnchor="middle" fontSize="40" fontWeight="900"
            fontFamily="'Chakra Petch', Impact, sans-serif" fontStyle="italic"
            fill="url(#fa-seven)"
          >77</text>
        </svg>
      );

    case 'bar':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="fa-bar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3a3a44" />
              <stop offset="100%" stopColor="#07070a" />
            </linearGradient>
            <linearGradient id="fa-bar-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff3a0" />
              <stop offset="55%" stopColor="#ffc400" />
              <stop offset="100%" stopColor="#c27a00" />
            </linearGradient>
          </defs>
          <rect x="3" y="15" width="58" height="34" rx="6" fill="url(#fa-bar)" stroke="#ffc400" strokeWidth="3.5" />
          <rect x="7" y="19" width="50" height="26" rx="3.5" fill="none" stroke="#ff8a00" strokeWidth="1.5" opacity="0.9" />
          <text
            x="32" y="40" textAnchor="middle" fontSize="21" fontWeight="900"
            fontFamily="'Chakra Petch', Impact, sans-serif" letterSpacing="1"
            stroke={OUT} strokeWidth="3" strokeLinejoin="round" fill={OUT}
          >BAR</text>
          <text
            x="32" y="40" textAnchor="middle" fontSize="21" fontWeight="900"
            fontFamily="'Chakra Petch', Impact, sans-serif" letterSpacing="1"
            fill="url(#fa-bar-gold)"
          >BAR</text>
          <path d="M8 21 H56" stroke="#ffffff" strokeWidth="1.5" opacity="0.35" />
        </svg>
      );

    case 'luck':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="fa-star" cx="40%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#fffbd0" />
              <stop offset="45%" stopColor="#ffd21e" />
              <stop offset="100%" stopColor="#d07a00" />
            </radialGradient>
          </defs>
          <path
            d="M32 4 L40 23 L60 24.5 L44.5 37.5 L49.5 57 L32 46.5 L14.5 57 L19.5 37.5 L4 24.5 L24 23 Z"
            fill="url(#fa-star)"
            stroke={OUT}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <circle cx="32" cy="33" r="7" fill="#e5162a" stroke={OUT} strokeWidth="2.5" />
          <circle cx="30" cy="31" r="2" fill="#ffffff" opacity="0.8" />
        </svg>
      );

    default:
      return null;
  }
};

const Eye: React.FC<{ cx: number; cy: number; r?: number; look?: number }> = ({ cx, cy, r = 6, look = 0 }) => (
  <g>
    <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.15} fill="#ffffff" stroke={OUT} strokeWidth="2" />
    <circle cx={cx + look} cy={cy + 1} r={r * 0.55} fill="#2a1108" />
    <circle cx={cx + look - 1.2} cy={cy - 1} r={r * 0.2} fill="#ffffff" />
  </g>
);

/** the black bandit with the red cap that stands on the left of the centre window */
export const BanditMascot: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="fa-bandit" cx="40%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#5a5a6a" />
        <stop offset="50%" stopColor="#1c1c26" />
        <stop offset="100%" stopColor="#050508" />
      </radialGradient>
      <linearGradient id="fa-cap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ff5a4a" />
        <stop offset="100%" stopColor="#b1111f" />
      </linearGradient>
    </defs>
    <path d="M14 52 C10 56 12 60 18 60 L26 60 L26 52 Z" fill="#ffffff" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M50 52 C54 56 52 60 46 60 L38 60 L38 52 Z" fill="#ffffff" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="32" cy="42" rx="19" ry="17" fill="url(#fa-bandit)" stroke={OUT} strokeWidth={SW} />
    <path d="M8 24 C9 12 22 6 33 6 C46 6 57 12 57 24 C50 20 40 18 32 18 C24 18 15 20 8 24 Z" fill="url(#fa-cap)" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M4 25 C14 21 22 20 32 20 C44 20 52 22 61 27 C57 30 50 27 32 27 C16 27 9 30 4 25 Z" fill="#c4121f" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    <Eye cx={24} cy={36} r={6.2} look={1.5} />
    <Eye cx={41} cy={36} r={6.2} look={1.5} />
    <path d="M22 30 L29 33" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
    <path d="M43 30 L36 33" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
    <path d="M26 48 Q32 53 38 48" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
);

/** kept for compatibility: older imports still ask for the watermelon, the bandit takes its place */
export const WatermelonMascot = BanditMascot;

/** the cheerful lemon that stands on the right of the centre window */
export const LemonMascot: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="fa-lemon-m" cx="38%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#fffbb0" />
        <stop offset="42%" stopColor="#ffd91a" />
        <stop offset="100%" stopColor="#c58b00" />
      </radialGradient>
      <linearGradient id="fa-leaf-m" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9be564" />
        <stop offset="100%" stopColor="#1f9d3a" />
      </linearGradient>
    </defs>
    <path d="M36 10 C40 1 52 1 56 6 C51 14 42 15 36 10 Z" fill="url(#fa-leaf-m)" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="22" cy="58" rx="7" ry="4" fill="#e5162a" stroke={OUT} strokeWidth="2.5" />
    <ellipse cx="42" cy="58" rx="7" ry="4" fill="#e5162a" stroke={OUT} strokeWidth="2.5" />
    <path d="M9 38 C3 36 3 28 8 26" stroke={OUT} strokeWidth="5.5" strokeLinecap="round" fill="none" />
    <path d="M9 38 C3 36 3 28 8 26" stroke="#ffd91a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M55 38 C61 36 61 28 56 26" stroke={OUT} strokeWidth="5.5" strokeLinecap="round" fill="none" />
    <path d="M55 38 C61 36 61 28 56 26" stroke="#ffd91a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path
      d="M5 36 C8 32 11 31 13 29 C18 17 31 14 41 17 C52 20 57 28 58 30 C62 32 61 38 58 40 C57 42 53 52 41 55 C29 58 17 54 13 45 C10 43 7 41 5 36 Z"
      fill="url(#fa-lemon-m)"
      stroke={OUT}
      strokeWidth={SW}
      strokeLinejoin="round"
    />
    <Eye cx={27} cy={34} r={5.6} look={1} />
    <Eye cx={41} cy={34} r={5.6} look={1} />
    <path d="M22 27 L30 30" stroke={OUT} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M46 27 L38 30" stroke={OUT} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M27 44 Q34 50 41 44" fill="#e5162a" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M18 24 C21 20 26 18 31 18 C25 20 22 24 21 28 C19 28 17.5 26 18 24 Z" fill="#fff" opacity="0.7" />
  </svg>
);

/** the big strawberry of the side art, next to the multicolour logo */
export const StrawberryMascot: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="fa-straw" cx="38%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#ff8f8f" />
        <stop offset="42%" stopColor="#e5162a" />
        <stop offset="100%" stopColor="#8a0a18" />
      </radialGradient>
      <linearGradient id="fa-straw-leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9be564" />
        <stop offset="100%" stopColor="#1f9d3a" />
      </linearGradient>
    </defs>
    <path d="M12 18 C18 8 28 12 32 16 C36 12 46 8 52 18 C46 16 40 20 32 22 C24 20 18 16 12 18 Z" fill="url(#fa-straw-leaf)" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M32 16 L32 6" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
    <path d="M32 16 L32 6" stroke="#3aa84a" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M7 28 C7 20 16 18 32 20 C48 18 57 20 57 28 C57 46 44 66 32 68 C20 66 7 46 7 28 Z" fill="url(#fa-straw)" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
    <g fill="#ffe27a" opacity="0.85">
      <ellipse cx="16" cy="32" rx="1.3" ry="2" /><ellipse cx="48" cy="32" rx="1.3" ry="2" />
      <ellipse cx="14" cy="44" rx="1.3" ry="2" /><ellipse cx="50" cy="44" rx="1.3" ry="2" />
      <ellipse cx="22" cy="54" rx="1.3" ry="2" /><ellipse cx="42" cy="54" rx="1.3" ry="2" />
      <ellipse cx="32" cy="60" rx="1.3" ry="2" /><ellipse cx="32" cy="27" rx="1.3" ry="2" />
    </g>
    <Eye cx={24} cy={38} r={6} look={1} />
    <Eye cx={40} cy={38} r={6} look={1} />
    <path d="M20 31 L28 34" stroke={OUT} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M44 31 L36 34" stroke={OUT} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M25 49 Q32 57 39 49 Z" fill="#7a0a18" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M17 24 C20 20 26 19 31 21 C25 22 21 26 20 30 C18 30 16.5 27 17 24 Z" fill="#fff" opacity="0.6" />
  </svg>
);
