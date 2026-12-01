import React from 'react';
import { BET_SYMBOLS, BOARD_TILES } from '../data/boardConfig';
import { BoardTile, GamePhase, SymbolId, TileKind } from '../types/game';
import { LedDisplay } from './LedDisplay';
import {
  FruitArtwork,
  LemonMascot,
  StrawberryMascot,
  WatermelonMascot,
} from './FruitArtwork';

interface MaquinitaCabinetProps {
  credits: number;
  winAmount: number;
  bets: Record<SymbolId, number>;
  totalBet: number;
  phase: GamePhase;
  activeTileIndex: number;
  bonusLitIndices: number[];
  gambleRoll: number | null;
  statusMessage: string;
  lastLandedTile: BoardTile | null;
  canRepeat: boolean;
  onPlaceBet: (symbolId: SymbolId, amount?: number) => void;
  onRemoveBet: (symbolId: SymbolId) => void;
  onClearBets: () => void;
  onRepeatBet: () => void;
  onSpin: () => void;
  onCollect: () => void;
  onGamble: (choice: 'low' | 'high') => void;
  onInsertCoin: (amount: number) => void;
}

const ARCH_MEDALLIONS: Array<{ kind: TileKind; offsetClass: string }> = [
  { kind: 'orange', offsetClass: 'translate-y-2 sm:translate-y-4' },
  { kind: 'bell', offsetClass: 'translate-y-0.5 sm:translate-y-1.5' },
  { kind: 'watermelon', offsetClass: 'translate-y-0' },
  { kind: 'seven', offsetClass: '-translate-y-0.5 sm:-translate-y-1' },
  { kind: 'lemon', offsetClass: 'translate-y-0' },
  { kind: 'apple', offsetClass: 'translate-y-0.5 sm:translate-y-1.5' },
  { kind: 'cherry', offsetClass: 'translate-y-2 sm:translate-y-4' },
];

export const MaquinitaCabinet: React.FC<MaquinitaCabinetProps> = ({
  credits,
  winAmount,
  bets,
  totalBet,
  phase,
  activeTileIndex,
  bonusLitIndices,
  gambleRoll,
  statusMessage,
  lastLandedTile,
  canRepeat,
  onPlaceBet,
  onRemoveBet,
  onClearBets,
  onRepeatBet,
  onSpin,
  onCollect,
  onGamble,
  onInsertCoin,
}) => {
  const isBusy = phase === 'SPINNING' || phase === 'BONUS_TRAIN';
  const isGamble = phase === 'WIN_GAMBLE' && winAmount > 0;
  const canBet = !isBusy && !isGamble;


  return (
    <section
      aria-label="Maquinita tragamonedas estilo Fruit Cocktail"
      className="cabinet-red-wood cabinet-aluminum relative rounded-xl sm:rounded-2xl p-2 sm:p-4 w-full max-w-[430px] md:max-w-[780px] mx-auto"
    >
      {/* Top Chrome & Red Marquee Header: lit bulbs around a glossy red sign */}
      <div className="chrome-trim rounded-t-lg sm:rounded-t-xl p-0.5 sm:p-1 mb-1.5 sm:mb-2">
        <div className="marquee-sign rounded-md sm:rounded-lg px-3 sm:px-5 py-1.5 sm:py-2 flex items-center justify-between gap-2">
          <div className="marquee-bulbs" aria-hidden="true" />
          <div className="flex items-center gap-2 min-w-0 relative z-10">
            <span className="logo-fruit font-display text-lg sm:text-3xl font-bold truncate">
              FRUIT COCKTAIL
            </span>
          </div>
          <span className="relative z-10 font-display text-[10px] sm:text-sm font-bold text-yellow-100 tracking-[0.2em] shrink-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)]">
            TRAGAMONEDAS
          </span>
        </div>
      </div>

      {/* Upper Illuminated Glass + Right Side Chrome Coin Acceptor */}
      <div className="chrome-trim rounded-lg sm:rounded-xl p-1 sm:p-1.5">
        <div className="sea-art-bg glass-screen rounded-md sm:rounded-lg border-2 border-zinc-900 p-1.5 sm:p-3 flex flex-col md:flex-row gap-2 sm:gap-3 relative">
          {/* Main Acrylic Glass Column */}
          <div className="flex-1 min-w-0 flex flex-col gap-1.5 sm:gap-2">
            {/* Top PREMIOS & CREDITOS LED Counters */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 px-0.5 sm:px-1">
              <div className="flex flex-col items-center">
                <span className="plate-gold font-display text-[10px] sm:text-sm font-bold tracking-wider leading-tight mb-1 px-3 py-0.5 rounded">
                  PREMIOS
                </span>
                <div className="led-screen w-full rounded border-2 border-zinc-700 px-2 sm:px-3 py-1 sm:py-1.5 flex justify-center">
                  <LedDisplay
                    value={winAmount}
                    digits={4}
                    amber={winAmount > 0}
                    className="h-5 sm:h-8 w-auto"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center">
                <span className="plate-gold font-display text-[10px] sm:text-sm font-bold tracking-wider leading-tight mb-1 px-3 py-0.5 rounded">
                  CRÉDITOS
                </span>
                <div className="led-screen w-full rounded border-2 border-zinc-700 px-2 sm:px-3 py-1 sm:py-1.5 flex justify-center">
                  <LedDisplay value={credits} digits={4} className="h-5 sm:h-8 w-auto" />
                </div>
              </div>
            </div>

            {/* 7x7 Illuminated Square Ring + Authentic Fruit Cocktail Inner Glass */}
            <div className="board-frame grid grid-cols-7 grid-rows-7 gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-lg">
              {BOARD_TILES.map((tile) => {
                const isCurrent = activeTileIndex === tile.index;
                const isBonusHit = bonusLitIndices.includes(tile.index);
                const isLuck = tile.kind === 'luck';
                const isBetOn =
                  tile.kind !== 'luck' && (bets[tile.kind] ?? 0) > 0;

                return (
                  <div
                    key={tile.index}
                    style={{
                      gridRow: tile.gridRow,
                      gridColumn: tile.gridCol,
                    }}
                    className={`tile-window relative flex items-center justify-center p-1 aspect-square select-none ${
                      isBonusHit
                        ? 'tile-window-green z-10'
                        : isCurrent
                          ? `tile-window-lit tile-c${tile.index % 5} z-10`
                          : isLuck
                            ? 'tile-window-luck'
                            : isBetOn
                              ? 'tile-window-bet'
                              : ''
                    }`}
                  >
                    {/* Centered Bold Silkscreen Fruit Drawing */}
                    <FruitArtwork
                      kind={tile.kind}
                      className={`w-[82%] h-[82%] ${
                        tile.isMini ? 'scale-90' : ''
                      }`}
                    />

                    {/* Crisp Silkscreen Multiplier Stamp */}
                    {isLuck ? (
                      <span className="absolute bottom-0.5 inset-x-0 text-center font-display text-[8px] sm:text-[9px] font-bold text-red-700 leading-none drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
                        BONUS
                      </span>
                    ) : tile.isMini ? (
                      <span className="absolute top-0.5 right-0.5 bg-red-600 text-yellow-200 font-led text-[8px] sm:text-[9px] font-bold leading-none px-1 py-0.5 rounded-sm border border-amber-200">
                        x{tile.multiplier}
                      </span>
                    ) : (
                      <span className="absolute bottom-0.5 left-0.5 bg-amber-300/95 text-red-800 font-led text-[8px] sm:text-[10px] font-bold leading-none px-1 py-0.5 rounded-sm border border-red-700/70">
                        {tile.multiplier}
                      </span>
                    )}
                  </div>
                );
              })}

              {/* Center 5x5 Blue Sky Window (Exact Photo Layout) */}
              <div
                style={{ gridColumn: '2 / 7', gridRow: '2 / 7' }}
                className="sea-window rounded border sm:border-2 border-amber-300/80 p-1 sm:p-2.5 flex flex-col items-center justify-between relative overflow-hidden"
              >
                {/* Top 2-Digit Red LED Display */}
                <div className="led-screen rounded border border-zinc-700 sm:border-2 px-2 sm:px-3.5 py-0.5 sm:py-1 flex justify-center shadow-md z-10">
                  <LedDisplay
                    value={
                      gambleRoll !== null
                        ? gambleRoll
                        : lastLandedTile && phase !== 'SPINNING'
                          ? lastLandedTile.index + 1
                          : 0
                    }
                    digits={2}
                    className="h-4 sm:h-7 w-auto"
                  />
                </div>

                {/* Curved Arch of 7 Circular Fruit Medallions */}
                <div className="flex items-center justify-center gap-0.5 sm:gap-1.5 -mt-0.5 mb-0.5 z-10">
                  {ARCH_MEDALLIONS.map((item, i) => {
                    const isArchHit =
                      lastLandedTile?.kind === item.kind &&
                      phase !== 'SPINNING';
                    return (
                      <div
                        key={`${item.kind}-${i}`}
                        className={`${item.offsetClass} w-5 h-5 sm:w-8 sm:h-8 rounded-full border sm:border-2 flex items-center justify-center shadow ${
                          isArchHit
                            ? 'bg-yellow-200 border-white scale-110 shadow-[0_0_10px_3px_rgba(250,204,21,0.9)]'
                            : 'medallion border-red-900'
                        }`}
                      >
                        <FruitArtwork
                          kind={item.kind}
                          className="w-3.5 h-3.5 sm:w-5 sm:h-5"
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Middle Stage: Cartoon Mascots Flanking Central LED & Crest */}
                <div className="w-full flex items-center justify-between gap-0.5 sm:gap-2 my-auto z-10">
                  <WatermelonMascot className="w-9 h-9 sm:w-20 sm:h-20 shrink-0 drop-shadow-md" />

                  <div className="flex flex-col items-center text-center min-w-0 flex-1">
                    {/* Center 4-digit red LED inside glass (shows Bet or Win) */}
                    <div className="led-screen rounded border border-zinc-700 sm:border-2 px-1.5 sm:px-2.5 py-0.5 sm:py-1 mb-0.5 sm:mb-1 w-full max-w-[96px] sm:max-w-[116px] flex justify-center">
                      <LedDisplay
                        value={isGamble ? winAmount : totalBet}
                        digits={4}
                        className="h-3.5 sm:h-6 w-auto"
                      />
                    </div>

                    {/* Fruit Cocktail Center Emblem / Current Hit */}
                    <div className="bg-red-700/95 border sm:border-2 border-amber-300 rounded px-1.5 py-0.5 sm:px-2 sm:py-1 shadow-md w-full max-w-[114px] sm:max-w-[136px]">
                      {isGamble ? (
                        <div className="text-[9px] sm:text-xs font-bold text-amber-200 leading-tight">
                          DOBLE O NADA
                          <div className="text-[8px] sm:text-[9px] text-white font-medium">
                            1–6 Menor · 8–13 Mayor
                          </div>
                        </div>
                      ) : lastLandedTile && phase !== 'SPINNING' ? (
                        <div className="flex items-center justify-center gap-1">
                          <FruitArtwork
                            kind={lastLandedTile.kind}
                            className="w-3.5 h-3.5 sm:w-6 sm:h-6 shrink-0"
                          />
                          <span className="font-display text-[9px] sm:text-xs font-bold text-amber-200 truncate">
                            {lastLandedTile.kind === 'luck'
                              ? '¡BONUS!'
                              : `${lastLandedTile.label} x${lastLandedTile.multiplier}`}
                          </span>
                        </div>
                      ) : (
                        <div className="font-display text-[9px] sm:text-xs font-bold text-amber-300 tracking-wide leading-tight truncate">
                          FRUIT COCKTAIL
                        </div>
                      )}
                    </div>
                  </div>

                  <LemonMascot className="w-9 h-9 sm:w-20 sm:h-20 shrink-0 drop-shadow-md" />
                </div>

                {/* Bottom 4 Mini Bonus Columns + Status Strip */}
                <div className="w-full flex flex-col gap-0.5 sm:gap-1 z-10">
                  <div className="grid grid-cols-4 gap-1 sm:gap-1.5 max-w-[140px] sm:max-w-[200px] mx-auto w-full">
                    {[
                      { label: 'x2', lit: bonusLitIndices.length >= 1 },
                      { label: 'x3', lit: bonusLitIndices.length >= 2 },
                      { label: 'x4', lit: bonusLitIndices.length >= 3 },
                      { label: 'x5', lit: bonusLitIndices.length >= 4 },
                    ].map((col) => (
                      <div
                        key={col.label}
                        className={`rounded border text-center font-led text-[8px] sm:text-[10px] font-bold py-0.5 leading-none ${
                          col.lit
                            ? 'bg-emerald-400 border-white text-zinc-950'
                            : 'bg-blue-950/80 border-amber-300/60 text-amber-200'
                        }`}
                      >
                        {col.label}
                      </div>
                    ))}
                  </div>

                  <div className="w-full bg-blue-950/85 border border-sky-200/30 rounded px-1.5 py-0.5 text-center">
                    <span className="text-[9px] sm:text-xs font-medium text-amber-100 truncate block leading-tight">
                      {statusMessage}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom strip: orange pay panel, green end caps, yellow multipliers, white fruit boxes, maroon bet windows */}
            <div className="pay-strip grid grid-cols-8 gap-0.5 sm:gap-1.5 p-1 sm:px-5 sm:py-2 rounded-lg">
              {BET_SYMBOLS.map((sym) => {
                const betVal = bets[sym.id] || 0;
                const isHit =
                  lastLandedTile?.kind === sym.id && phase !== 'SPINNING';
                return (
                  <div
                    key={sym.id}
                    className="flex flex-col items-center gap-0.5 sm:gap-1"
                  >
                    <span className="font-led text-[9px] sm:text-xs font-bold text-yellow-200 leading-none drop-shadow-[0_1px_0_rgba(120,40,0,0.9)]">
                      {sym.mainMult}
                    </span>
                    <div
                      className={`w-full rounded-sm px-0.5 py-0.5 sm:py-1 flex flex-col items-center border-2 ${
                        isHit
                          ? 'bg-yellow-200 border-white shadow-[0_0_10px_3px_rgba(250,204,21,0.9)]'
                          : 'bg-gradient-to-b from-white to-stone-200 border-stone-700'
                      }`}
                    >
                      <FruitArtwork
                        kind={sym.id}
                        className="w-5 h-5 sm:w-8 sm:h-8"
                      />
                    </div>
                    <div className="bet-window w-full rounded-sm py-0.5 sm:py-1 flex justify-center">
                      <LedDisplay
                        value={betVal}
                        digits={2}
                        dim={betVal === 0}
                        className="h-3 sm:h-5 w-auto"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side Panel: Illuminated Chrome Coin Acceptor (Desktop & Tablet md+) */}
          <div className="hidden md:flex md:w-[144px] shrink-0 flex-col items-center justify-between gap-3 bg-gradient-to-b from-blue-600/85 to-blue-800/85 rounded-lg border border-sky-300/45 p-2.5">
            {/* Chrome Coin Acceptor with Blue LED Halo */}
            <div className="coin-halo rounded-xl p-2 flex flex-col items-center w-full max-w-[165px] md:max-w-none">
              <div className="text-[10px] font-bold text-zinc-700 tracking-[0.18em] mb-1.5 text-center">
                MONEDERO
              </div>

              <button
                type="button"
                disabled={isBusy}
                onClick={() => onInsertCoin(5)}
                title="Haz clic para meter moneda de $5"
                className="coin-plate group relative w-14 h-20 rounded-lg flex flex-col items-center justify-center gap-1.5 cursor-pointer hover:brightness-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="coin-window w-8 h-8 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-5 bg-zinc-950 rounded-full shadow-[0_0_4px_rgba(0,0,0,0.9)]" />
                </div>
                <span className="text-[9px] font-bold text-zinc-800 bg-amber-300/90 px-1.5 py-0.5 rounded">
                  +$5
                </span>
              </button>

              <div className="grid grid-cols-2 gap-1.5 w-full mt-2">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => onInsertCoin(1)}
                  className="py-1.5 min-h-[34px] rounded bg-zinc-800 hover:bg-zinc-700 text-amber-300 font-led text-xs font-bold border border-zinc-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  +$1
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => onInsertCoin(10)}
                  className="py-1.5 min-h-[34px] rounded bg-zinc-800 hover:bg-zinc-700 text-amber-300 font-led text-xs font-bold border border-zinc-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  +$10
                </button>
              </div>
            </div>

            {/* Graphic Badge Below Coin Slot */}
            <div className="flex flex-col items-center text-center my-auto px-1">
              <div className="logo-multi font-display font-bold leading-none" aria-label="Fruit Cocktail">
                {['FRUIT', 'COCKTAIL'].map((word) => (
                  <div key={word} className="whitespace-nowrap">
                    {word.split('').map((ch, i) => (
                      <span key={i} className={`logo-ch logo-ch-${i % 5}`}>
                        {ch}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <StrawberryMascot className="w-24 h-24 mt-2 drop-shadow-[0_3px_3px_rgba(0,0,0,0.5)]" />
              <span className="text-[10px] text-sky-100/90 mt-1 font-medium">
                Toca la ranura
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Brushed Chrome Deck Hinge */}
      <div className="chrome-trim h-2 sm:h-3 rounded-full my-2 sm:my-2.5" />

      {/* Blue Graphic Control Deck with Round Domed Arcade Pushbuttons */}
      <div className="control-deck-bg deck-art rounded-lg sm:rounded-xl border-2 border-zinc-300/70 p-2 sm:p-4">
        {/* Action Row: Single-row 6-column thumb grid on mobile, split flex on sm+ */}
        <div className="grid grid-cols-6 gap-1 sm:flex sm:items-center sm:justify-between sm:gap-3 pb-2.5 mb-2.5 sm:pb-3 sm:mb-3 border-b border-sky-300/25">
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              disabled={isBusy || winAmount <= 0}
              onClick={onCollect}
              aria-label="Cobrar premio"
              className="dome-button w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-b from-emerald-200 to-emerald-400 border-2 border-zinc-900 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            />
            <span className="text-[9px] sm:text-[11px] font-bold text-emerald-200 tracking-tight sm:tracking-wide whitespace-nowrap">
              COBRAR
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              disabled={!isGamble}
              onClick={() => onGamble('low')}
              aria-label="Apostar a Menor 1 al 6"
              className={`dome-button w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-zinc-900 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                isGamble
                  ? 'bg-gradient-to-b from-sky-200 to-sky-400'
                  : 'bg-gradient-to-b from-zinc-200 to-zinc-400'
              }`}
            />
            <span className="text-[9px] sm:text-[11px] font-bold text-sky-100 whitespace-nowrap">
              MENOR
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              disabled={!isGamble}
              onClick={() => onGamble('high')}
              aria-label="Apostar a Mayor 8 al 13"
              className={`dome-button w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-zinc-900 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                isGamble
                  ? 'bg-gradient-to-b from-amber-200 to-amber-400'
                  : 'bg-gradient-to-b from-zinc-200 to-zinc-400'
              }`}
            />
            <span className="text-[9px] sm:text-[11px] font-bold text-amber-200 whitespace-nowrap">
              MAYOR
            </span>
          </div>

          <div className="flex flex-col items-center gap-1 sm:ml-auto">
            <button
              type="button"
              disabled={!canBet || totalBet === 0}
              onClick={onClearBets}
              aria-label="Limpiar apuestas"
              className="dome-button w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-b from-stone-100 to-stone-300 border-2 border-zinc-900 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            />
            <span className="text-[9px] sm:text-[11px] font-bold text-stone-100 whitespace-nowrap">
              LIMPIAR
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              disabled={!canBet || !canRepeat}
              onClick={onRepeatBet}
              aria-label="Repetir última apuesta"
              className="dome-button w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-b from-stone-100 to-stone-300 border-2 border-zinc-900 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            />
            <span className="text-[9px] sm:text-[11px] font-bold text-stone-100 whitespace-nowrap">
              REPETIR
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              disabled={isBusy || (totalBet === 0 && !canRepeat && !isGamble)}
              onClick={onSpin}
              aria-label="Jugar o girar tablero"
              className="dome-button w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-rose-300 via-red-500 to-red-700 border-2 border-zinc-950 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            />
            <span className="font-display text-[10px] sm:text-xs font-bold text-amber-300 whitespace-nowrap">
              {isBusy ? 'GIRANDO' : 'JUGAR'}
            </span>
          </div>
        </div>

        {/* Bottom Deck Row: 4x2 Thumb-Friendly Fruit Grid on Mobile, 8x1 on Desktop */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {BET_SYMBOLS.map((sym) => {
            const betVal = bets[sym.id] || 0;
            return (
              <div
                key={sym.id}
                className="flex flex-col items-center gap-1"
              >
                <button
                  type="button"
                  disabled={!canBet || credits < 1}
                  onClick={() => onPlaceBet(sym.id, 1)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    if (canBet && betVal > 0) onRemoveBet(sym.id);
                  }}
                  title={`Apostar a ${sym.name} (Tecla ${sym.keyHint}). Clic derecho resta 1.`}
                  className={`dome-button w-12 h-12 rounded-full border-2 border-zinc-900 flex items-center justify-center cursor-pointer transition-all disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                    betVal > 0
                      ? 'bg-gradient-to-b from-amber-100 to-amber-300'
                      : 'bg-gradient-to-b from-stone-50 to-stone-300'
                  }`}
                >
                  <FruitArtwork kind={sym.id} className="w-6 h-6" />
                </button>
                <span className="text-[10px] font-bold text-white leading-none whitespace-nowrap">
                  {sym.shortName}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lower Red Cabinet Apron & Compact Mobile Coin Bar / Desktop Coin Tray */}
      <div className="mt-2 flex items-center justify-between gap-2 px-1 sm:px-2 py-1">
        <div className="hidden md:block text-xs text-red-100/90 font-medium">
          Teclas 1–8 apuestan · Espacio gira · Clic derecho resta
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          {[1, 5, 10].map((coin) => (
            <button
              key={coin}
              type="button"
              disabled={isBusy}
              onClick={() => onInsertCoin(coin)}
              className="px-2.5 min-h-[40px] rounded-lg bg-zinc-900/90 hover:bg-zinc-800 active:scale-95 text-amber-300 font-led text-xs font-bold border border-amber-400/45 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              +${coin}
            </button>
          ))}
        </div>

        <div className="coin-tray rounded-md p-1.5 w-28 sm:w-44 shrink-0 ml-auto">
          <div className="coin-tray-hole rounded px-2.5 sm:px-3 py-2 sm:py-3 flex items-center justify-between">
            <span className="text-[9px] sm:text-[10px] font-semibold text-zinc-500 tracking-widest">
              CAJÓN
            </span>
            <span
              className={`font-led text-[10px] sm:text-xs ${
                winAmount > 0 ? 'text-amber-300 animate-pulse' : 'text-zinc-600'
              }`}
            >
              {winAmount > 0 ? 'PREMIO' : 'LISTO'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
