export type SymbolId =
  | 'bar'
  | 'seven'
  | 'watermelon'
  | 'bell'
  | 'orange'
  | 'lemon'
  | 'apple'
  | 'cherry';

export type TileKind = SymbolId | 'luck';

export interface BoardTile {
  index: number;
  kind: TileKind;
  multiplier: number;
  isMini?: boolean;
  label: string;
  gridRow: number;
  gridCol: number;
  weight: number;
}

export interface BetSymbol {
  id: SymbolId;
  name: string;
  shortName: string;
  mainMult: number;
  miniMult: number;
  accentColor: string;
  ringColor: string;
  keyHint: string;
}

export type GamePhase =
  | 'IDLE'
  | 'SPINNING'
  | 'BONUS_TRAIN'
  | 'WIN_GAMBLE'
  | 'LOST';

export interface SpinHistoryItem {
  id: string;
  landedLabel: string;
  landedKind: TileKind;
  multiplier: number;
  bet: number;
  payout: number;
  wasBonus?: boolean;
}
