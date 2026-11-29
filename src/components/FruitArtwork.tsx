import React from 'react';
import { TileKind } from '../types/game';

interface FruitArtworkProps {
  kind: TileKind;
  className?: string;
}

export const FruitArtwork: React.FC<FruitArtworkProps> = ({
  kind,
  className = 'w-9 h-9',
}) => {
  switch (kind) {
    case 'apple':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="appleGrad" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="32%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </radialGradient>
          </defs>
          <path
            d="M32 18 C32 11, 35 7, 39 5"
            stroke="#451A03"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M32 16 C37 7, 48 8, 49 15 C43 20, 35 19, 32 16 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M32 18 C21 15, 11 23, 12 36 C13 49, 21 57, 29 55.5 C31 55, 33 55, 35 55.5 C43 57, 51 49, 52 36 C53 23, 43 15, 32 18 Z"
            fill="url(#appleGrad)"
            stroke="#450A0A"
            strokeWidth="2.8"
          />
          <path
            d="M20 26 C18 31, 18.5 37, 21 41"
            stroke="#FEF2F2"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          <circle cx="24" cy="22" r="2" fill="#FEF2F2" opacity="0.9" />
        </svg>
      );

    case 'cherry':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="cherryGrad" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="35%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
          </defs>
          <path
            d="M20 37 C22 23, 28 15, 35 9 C38 17, 42 26, 44 36"
            stroke="#14532D"
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M35 9 C43 6, 51 11, 48 18 C42 18, 37 14, 35 9 Z"
            fill="#4ADE80"
            stroke="#14532D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle
            cx="20"
            cy="44"
            r="12"
            fill="url(#cherryGrad)"
            stroke="#4C0519"
            strokeWidth="2.8"
          />
          <path
            d="M14 39 C13 42, 13.5 45, 15 47"
            stroke="#FFF1F2"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx="43"
            cy="45"
            r="12"
            fill="url(#cherryGrad)"
            stroke="#4C0519"
            strokeWidth="2.8"
          />
          <path
            d="M37 40 C36 43, 36.5 46, 38 48"
            stroke="#FFF1F2"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'lemon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="lemonGrad" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="40%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </radialGradient>
          </defs>
          <path
            d="M39 17 C44 9, 53 11, 52 18 C47 22, 41 20, 39 17 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M11 39 C8 34, 13 24, 23 18 C34 12, 46 14, 52 21 C56 27, 52 38, 42 45 C31 52, 15 48, 11 39 Z"
            fill="url(#lemonGrad)"
            stroke="#713F12"
            strokeWidth="2.8"
          />
          <path
            d="M21 25 C26 21, 34 20, 40 22"
            stroke="#FEFCE8"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'orange':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="orangeGrad" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FED7AA" />
              <stop offset="35%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
          </defs>
          <path
            d="M32 16 L32 10"
            stroke="#451A03"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M32 15 C38 7, 49 9, 48 16 C42 20, 35 19, 32 15 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle
            cx="32"
            cy="36"
            r="19"
            fill="url(#orangeGrad)"
            stroke="#7C2D12"
            strokeWidth="2.8"
          />
          <path
            d="M21 26 C19 30, 19 36, 21.5 40"
            stroke="#FFF7ED"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="40" cy="31" r="1.4" fill="#9A3412" />
          <circle cx="44" cy="37" r="1.4" fill="#9A3412" />
          <circle cx="38" cy="43" r="1.4" fill="#9A3412" />
        </svg>
      );

    case 'watermelon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="melonFlesh" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          {/* Outer green rind */}
          <path
            d="M7 26 C9 46, 22 54, 34 53 C46 52, 55 41, 57 24 L7 26 Z"
            fill="#15803D"
            stroke="#052E16"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Light green stripe / inner rind */}
          <path
            d="M11 26.5 C13 42, 24 49, 34 48 C43 47, 51 38, 53 24.5 L11 26.5 Z"
            fill="#DCFCE7"
          />
          {/* Crimson flesh */}
          <path
            d="M14 27 C16 39, 25 45, 34 44 C41 43, 48 36, 50 25 L14 27 Z"
            fill="url(#melonFlesh)"
            stroke="#991B1B"
            strokeWidth="1.2"
          />
          {/* Seeds */}
          <ellipse cx="24" cy="32" rx="1.6" ry="2.8" fill="#18181B" />
          <ellipse cx="32" cy="36" rx="1.6" ry="2.8" fill="#18181B" />
          <ellipse cx="40" cy="31" rx="1.6" ry="2.8" fill="#18181B" />
          <ellipse cx="28" cy="40" rx="1.4" ry="2.3" fill="#18181B" />
        </svg>
      );

    case 'bell':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="bellGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <circle
            cx="32"
            cy="52"
            r="5.5"
            fill="#B45309"
            stroke="#451A03"
            strokeWidth="2.4"
          />
          <circle
            cx="32"
            cy="10"
            r="4"
            fill="#FACC15"
            stroke="#78350F"
            strokeWidth="2.4"
          />
          <path
            d="M18 33 C18 20, 23 14, 32 14 C41 14, 46 20, 46 33 L53 46 C54 48, 52.5 50, 50 50 L14 50 C11.5 50, 10 48, 11 46 L18 33 Z"
            fill="url(#bellGrad)"
            stroke="#78350F"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M23 22 C22 29, 21 36, 18 44"
            stroke="#FEFCE8"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'seven':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="4"
            y="10"
            width="56"
            height="44"
            rx="8"
            fill="#FEF3C7"
            stroke="#B91C1C"
            strokeWidth="3"
          />
          {/* Bold classic double 77 shadow + red fill */}
          <text
            x="33"
            y="45"
            textAnchor="middle"
            fill="#450A0A"
            fontFamily="Chakra Petch, sans-serif"
            fontWeight="700"
            fontSize="34"
            letterSpacing="-2"
          >
            77
          </text>
          <text
            x="31"
            y="43"
            textAnchor="middle"
            fill="#DC2626"
            stroke="#FACC15"
            strokeWidth="1.4"
            fontFamily="Chakra Petch, sans-serif"
            fontWeight="700"
            fontSize="34"
            letterSpacing="-2"
          >
            77
          </text>
        </svg>
      );

    case 'bar':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="4"
            y="12"
            width="56"
            height="40"
            rx="7"
            fill="#991B1B"
            stroke="#FACC15"
            strokeWidth="3"
          />
          <rect
            x="8"
            y="16"
            width="48"
            height="32"
            rx="4"
            fill="#18181B"
            stroke="#F59E0B"
            strokeWidth="1.5"
          />
          <text
            x="32"
            y="40"
            textAnchor="middle"
            fill="#FACC15"
            stroke="#78350F"
            strokeWidth="0.6"
            fontFamily="Chakra Petch, sans-serif"
            fontWeight="700"
            fontSize="21"
            letterSpacing="1.2"
          >
            BAR
          </text>
        </svg>
      );

    case 'luck':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon
            points="32,5 39,22 57,22 43,33 48,51 32,40 16,51 21,33 7,22 25,22"
            fill="#FACC15"
            stroke="#713F12"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle
            cx="32"
            cy="31"
            r="8"
            fill="#EF4444"
            stroke="#FEF08A"
            strokeWidth="2"
          />
        </svg>
      );
  }
};

/** Cute cartoon watermelon mascot for the inner Fruit Cocktail glass */
export const WatermelonMascot: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Little arms & gloves */}
    <path
      d="M15 44 C8 42, 7 35, 11 32"
      stroke="#18181B"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="11" cy="31" r="5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
    <path
      d="M65 44 C72 42, 73 35, 69 32"
      stroke="#18181B"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="69" cy="31" r="5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />

    {/* Little legs */}
    <path d="M32 63 L30 72" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
    <ellipse cx="27" cy="73" rx="6" ry="3.5" fill="#FACC15" stroke="#18181B" strokeWidth="2" />
    <path d="M48 63 L50 72" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
    <ellipse cx="53" cy="73" rx="6" ry="3.5" fill="#FACC15" stroke="#18181B" strokeWidth="2" />

    {/* Body */}
    <path
      d="M13 30 C15 53, 27 64, 40 64 C53 64, 65 53, 67 30 L13 30 Z"
      fill="#15803D"
      stroke="#18181B"
      strokeWidth="2.8"
    />
    <path
      d="M17 30.5 C19 49, 29 59, 40 59 C51 59, 61 49, 63 30.5 L17 30.5 Z"
      fill="#DCFCE7"
    />
    <path
      d="M20 31 C22 46, 30 55, 40 55 C50 55, 58 46, 60 31 L20 31 Z"
      fill="#EF4444"
    />

    {/* Cool shades / cartoon eyes */}
    <rect x="24" y="34" width="14" height="9" rx="3" fill="#18181B" />
    <rect x="42" y="34" width="14" height="9" rx="3" fill="#18181B" />
    <line x1="38" y1="37" x2="42" y2="37" stroke="#18181B" strokeWidth="2.5" />
    <line x1="27" y1="37" x2="31" y2="37" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="45" y1="37" x2="49" y2="37" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

    {/* Cheerful smile */}
    <path
      d="M34 47 Q40 52 46 47"
      stroke="#18181B"
      strokeWidth="2.4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

/** Cute cartoon lemon mascot for the inner Fruit Cocktail glass */
export const LemonMascot: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Leaf on head */}
    <path
      d="M40 16 C45 7, 56 8, 55 16 C49 20, 42 19, 40 16 Z"
      fill="#22C55E"
      stroke="#14532D"
      strokeWidth="2.4"
    />
    {/* Little arms */}
    <path
      d="M16 44 C9 42, 9 34, 13 31"
      stroke="#18181B"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="13" cy="30" r="5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
    <path
      d="M64 44 C71 42, 71 34, 67 31"
      stroke="#18181B"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="67" cy="30" r="5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />

    {/* Little legs */}
    <path d="M33 61 L31 71" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
    <ellipse cx="28" cy="72" rx="6" ry="3.5" fill="#EF4444" stroke="#18181B" strokeWidth="2" />
    <path d="M47 61 L49 71" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
    <ellipse cx="52" cy="72" rx="6" ry="3.5" fill="#EF4444" stroke="#18181B" strokeWidth="2" />

    {/* Lemon oval body */}
    <ellipse
      cx="40"
      cy="40"
      rx="24"
      ry="22"
      fill="#FACC15"
      stroke="#713F12"
      strokeWidth="2.8"
    />
    {/* Big cartoon eyes */}
    <ellipse cx="32" cy="36" rx="5" ry="6.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
    <circle cx="33" cy="37" r="2.6" fill="#18181B" />
    <circle cx="34" cy="35" r="1" fill="#FFFFFF" />
    <ellipse cx="48" cy="36" rx="5" ry="6.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
    <circle cx="47" cy="37" r="2.6" fill="#18181B" />
    <circle cx="48" cy="35" r="1" fill="#FFFFFF" />

    {/* Cheerful smile */}
    <path
      d="M34 48 Q40 53 46 48"
      stroke="#18181B"
      strokeWidth="2.4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);
