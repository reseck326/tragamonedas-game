import { BetSymbol, BoardTile } from '../types/game';

export const BET_SYMBOLS: BetSymbol[] = [
  {
    id: 'bar',
    name: 'BAR',
    shortName: 'BAR',
    mainMult: 100,
    miniMult: 50,
    accentColor: '#F59E0B',
    ringColor: 'border-amber-400',
    keyHint: '1',
  },
  {
    id: 'seven',
    name: '777',
    shortName: '777',
    mainMult: 30,
    miniMult: 15,
    accentColor: '#EF4444',
    ringColor: 'border-red-400',
    keyHint: '2',
  },
  {
    id: 'watermelon',
    name: 'Sandía',
    shortName: 'Sandía',
    mainMult: 20,
    miniMult: 3,
    accentColor: '#10B981',
    ringColor: 'border-emerald-400',
    keyHint: '3',
  },
  {
    id: 'bell',
    name: 'Campana',
    shortName: 'Campana',
    mainMult: 15,
    miniMult: 3,
    accentColor: '#FBBF24',
    ringColor: 'border-yellow-400',
    keyHint: '4',
  },
  {
    id: 'orange',
    name: 'Naranja',
    shortName: 'Naranja',
    mainMult: 10,
    miniMult: 3,
    accentColor: '#F97316',
    ringColor: 'border-orange-400',
    keyHint: '5',
  },
  {
    id: 'lemon',
    name: 'Limón',
    shortName: 'Limón',
    mainMult: 10,
    miniMult: 3,
    accentColor: '#84CC16',
    ringColor: 'border-lime-400',
    keyHint: '6',
  },
  {
    id: 'apple',
    name: 'Manzana',
    shortName: 'Manzana',
    mainMult: 5,
    miniMult: 3,
    accentColor: '#DC2626',
    ringColor: 'border-rose-400',
    keyHint: '7',
  },
  {
    id: 'cherry',
    name: 'Cereza',
    shortName: 'Cereza',
    mainMult: 5,
    miniMult: 2,
    accentColor: '#E11D48',
    ringColor: 'border-pink-400',
    keyHint: '8',
  },
];

// 24 perimeter tiles forming a 7x7 square ring (clockwise from top-left)
export const BOARD_TILES: BoardTile[] = [
  // Top Row (row 1, col 1..7)
  { index: 0, kind: 'orange', multiplier: 10, label: 'Naranja', gridRow: 1, gridCol: 1, weight: 8 },
  { index: 1, kind: 'bell', multiplier: 15, label: 'Campana', gridRow: 1, gridCol: 2, weight: 6 },
  { index: 2, kind: 'bar', multiplier: 50, isMini: true, label: 'BAR Chico', gridRow: 1, gridCol: 3, weight: 2 },
  { index: 3, kind: 'bar', multiplier: 100, label: 'BAR', gridRow: 1, gridCol: 4, weight: 1 },
  { index: 4, kind: 'apple', multiplier: 5, label: 'Manzana', gridRow: 1, gridCol: 5, weight: 14 },
  { index: 5, kind: 'cherry', multiplier: 2, isMini: true, label: 'Cereza Chica', gridRow: 1, gridCol: 6, weight: 16 },
  { index: 6, kind: 'watermelon', multiplier: 20, label: 'Sandía', gridRow: 1, gridCol: 7, weight: 5 },

  // Right Column (col 7, row 2..6)
  { index: 7, kind: 'lemon', multiplier: 10, label: 'Limón', gridRow: 2, gridCol: 7, weight: 8 },
  { index: 8, kind: 'apple', multiplier: 3, isMini: true, label: 'Manzana Chica', gridRow: 3, gridCol: 7, weight: 15 },
  { index: 9, kind: 'luck', multiplier: 0, label: 'Suerte', gridRow: 4, gridCol: 7, weight: 6 },
  { index: 10, kind: 'cherry', multiplier: 5, label: 'Cereza', gridRow: 5, gridCol: 7, weight: 13 },
  { index: 11, kind: 'bell', multiplier: 3, isMini: true, label: 'Campana Chica', gridRow: 6, gridCol: 7, weight: 12 },

  // Bottom Row (row 7, col 7..1)
  { index: 12, kind: 'seven', multiplier: 30, label: '777', gridRow: 7, gridCol: 7, weight: 3 },
  { index: 13, kind: 'orange', multiplier: 3, isMini: true, label: 'Naranja Chica', gridRow: 7, gridCol: 6, weight: 14 },
  { index: 14, kind: 'apple', multiplier: 5, label: 'Manzana', gridRow: 7, gridCol: 5, weight: 14 },
  { index: 15, kind: 'watermelon', multiplier: 3, isMini: true, label: 'Sandía Chica', gridRow: 7, gridCol: 4, weight: 12 },
  { index: 16, kind: 'lemon', multiplier: 10, label: 'Limón', gridRow: 7, gridCol: 3, weight: 8 },
  { index: 17, kind: 'cherry', multiplier: 5, label: 'Cereza', gridRow: 7, gridCol: 2, weight: 13 },
  { index: 18, kind: 'bell', multiplier: 15, label: 'Campana', gridRow: 7, gridCol: 1, weight: 6 },

  // Left Column (col 1, row 6..2)
  { index: 19, kind: 'lemon', multiplier: 3, isMini: true, label: 'Limón Chico', gridRow: 6, gridCol: 1, weight: 14 },
  { index: 20, kind: 'apple', multiplier: 5, label: 'Manzana', gridRow: 5, gridCol: 1, weight: 14 },
  { index: 21, kind: 'luck', multiplier: 0, label: 'Suerte', gridRow: 4, gridCol: 1, weight: 6 },
  { index: 22, kind: 'cherry', multiplier: 2, isMini: true, label: 'Cereza Chica', gridRow: 3, gridCol: 1, weight: 16 },
  { index: 23, kind: 'seven', multiplier: 15, isMini: true, label: '777 Chico', gridRow: 2, gridCol: 1, weight: 5 },
];

export function pickWeightedTileIndex(): number {
  const totalWeight = BOARD_TILES.reduce((sum, tile) => sum + tile.weight, 0);
  let r = Math.random() * totalWeight;
  for (const tile of BOARD_TILES) {
    r -= tile.weight;
    if (r <= 0) {
      return tile.index;
    }
  }
  return 4;
}
