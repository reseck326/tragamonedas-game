import React from 'react';

// Classic 7-segment LED readout drawn as SVG: lit segments glow red (or amber), unlit ones stay as dark ghosts,
// like the red windows of a real maquinita.
const SEGMENTS: Record<string, string> = {
  a: '8,6 12,2 48,2 52,6 48,10 12,10',
  b: '54,8 58,12 58,46 54,50 50,46 50,12',
  c: '54,52 58,56 58,90 54,94 50,90 50,56',
  d: '8,94 12,90 48,90 52,94 48,98 12,98',
  e: '6,52 10,56 10,90 6,94 2,90 2,56',
  f: '6,8 10,12 10,46 6,50 2,46 2,12',
  g: '8,50 12,46 48,46 52,50 48,54 12,54',
};

const DIGIT_MAP: Record<string, string> = {
  '0': 'abcdef',
  '1': 'bc',
  '2': 'abdeg',
  '3': 'abcdg',
  '4': 'bcfg',
  '5': 'acdfg',
  '6': 'acdefg',
  '7': 'abc',
  '8': 'abcdefg',
  '9': 'abcdfg',
};

interface LedDisplayProps {
  value: number;
  digits?: number;
  amber?: boolean;
  /** dim the whole readout (e.g. a bet counter that is at zero) */
  dim?: boolean;
  className?: string;
}

export const LedDisplay: React.FC<LedDisplayProps> = ({
  value,
  digits = 4,
  amber = false,
  dim = false,
  className = '',
}) => {
  const text = String(Math.max(0, Math.floor(value))).padStart(digits, '0').slice(-digits);
  const on = amber ? '#fbbf24' : '#ff3b30';
  const glow = amber ? 'rgba(251,191,36,0.85)' : 'rgba(255,59,48,0.85)';
  const off = amber ? '#3b2a06' : '#3a0a0a';
  const W = 64;

  return (
    <svg
      viewBox={`0 0 ${W * digits} 100`}
      className={`block ${className}`}
      style={{ filter: dim ? undefined : `drop-shadow(0 0 3px ${glow})` }}
      role="img"
      aria-label={text}
    >
      {text.split('').map((ch, i) => {
        const lit = DIGIT_MAP[ch] ?? '';
        return (
          <g key={i} transform={`translate(${i * W + 4} 0) skewX(-6)`}>
            {Object.entries(SEGMENTS).map(([seg, pts]) => (
              <polygon
                key={seg}
                points={pts}
                fill={lit.includes(seg) && !dim ? on : off}
                opacity={lit.includes(seg) && !dim ? 1 : 0.9}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
};
