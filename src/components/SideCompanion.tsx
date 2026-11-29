import React from 'react';
import { BET_SYMBOLS } from '../data/boardConfig';
import { SpinHistoryItem } from '../types/game';
import { FruitArtwork } from './FruitArtwork';

interface SideCompanionProps {
  credits: number;
  spinsCount: number;
  bestWin: number;
  history: SpinHistoryItem[];
  isBusy: boolean;
  onInsertCoin: (amount: number) => void;
}

export const SideCompanion: React.FC<SideCompanionProps> = ({
  credits,
  spinsCount,
  bestWin,
  history,
  isBusy,
  onInsertCoin,
}) => {
  return (
    <aside className="flex flex-col gap-5 w-full max-w-[430px] md:max-w-[780px] lg:w-[320px] mx-auto lg:mx-0 shrink-0">
      {/* Coin Slot / Monedero */}
      <div className="rounded-2xl bg-[#1e1a18] border border-stone-800 p-5">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2 className="font-display text-base font-bold text-stone-100">
            Ranura de Monedas
          </h2>
          <span className="text-xs text-stone-400 tabular-nums">
            {spinsCount} tiradas · Récord ${bestWin}
          </span>
        </div>

        <p className="text-sm text-stone-300 mb-4 leading-relaxed">
          {credits === 0
            ? 'Te quedaste sin crédito. Echa una moneda para seguir jugando.'
            : 'Echa monedas cuando quieras recargar tu crédito en la maquinita.'}
        </p>

        <div className="grid grid-cols-3 gap-2.5">
          {[1, 5, 10].map((coin) => (
            <button
              key={coin}
              type="button"
              disabled={isBusy}
              onClick={() => onInsertCoin(coin)}
              className="flex flex-col items-center justify-center py-2.5 px-3 min-h-[48px] rounded-xl bg-stone-900 hover:bg-stone-800 active:translate-y-0.5 border border-amber-500/35 text-amber-300 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span className="font-led text-base font-bold leading-none">
                +${coin}
              </span>
              <span className="text-[11px] text-stone-400 mt-1">
                {coin === 1 ? '1 Crédito' : `${coin} Créditos`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Paytable */}
      <div className="rounded-2xl bg-[#1e1a18] border border-stone-800 p-5">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-display text-base font-bold text-stone-100">
            Tabla de Premios
          </h2>
          <span className="text-xs text-stone-400">Normal / Chico</span>
        </div>

        <div className="divide-y divide-stone-800/80">
          {BET_SYMBOLS.map((sym) => (
            <div
              key={sym.id}
              className="flex items-center justify-between py-2 text-sm"
            >
              <div className="flex items-center gap-2.5">
                <FruitArtwork kind={sym.id} className="w-6 h-6 shrink-0" />
                <span className="font-medium text-stone-200">{sym.name}</span>
              </div>
              <div className="font-led text-xs sm:text-sm tabular-nums text-amber-300">
                x{sym.mainMult}{' '}
                <span className="text-stone-500">/ x{sym.miniMult}</span>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="flex items-center gap-2.5">
              <FruitArtwork kind="luck" className="w-6 h-6 shrink-0" />
              <span className="font-medium text-emerald-300">¡Suerte!</span>
            </div>
            <span className="text-xs font-medium text-emerald-300">
              Trenecito 2–4 luces
            </span>
          </div>
        </div>
      </div>

      {/* Recent Spin History */}
      <div className="rounded-2xl bg-[#1e1a18] border border-stone-800 p-5">
        <h2 className="font-display text-base font-bold text-stone-100 mb-3">
          Últimas Tiradas
        </h2>

        {history.length === 0 ? (
          <p className="text-sm text-stone-400">
            Elige tus frutas y presiona Jugar para ver tus resultados aquí.
          </p>
        ) : (
          <ul className="divide-y divide-stone-800/80">
            {history.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2.5 text-sm gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FruitArtwork
                    kind={item.landedKind}
                    className="w-6 h-6 shrink-0"
                  />
                  <div className="truncate">
                    <span className="font-medium text-stone-200">
                      {item.landedLabel}
                    </span>
                    <span className="text-xs text-stone-400 ml-1.5">
                      {item.wasBonus
                        ? 'Trenecito'
                        : item.multiplier > 0
                          ? `x${item.multiplier}`
                          : ''}
                    </span>
                  </div>
                </div>
                <span
                  className={`font-led text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${
                    item.payout > 0 ? 'text-emerald-400' : 'text-stone-500'
                  }`}
                >
                  {item.payout > 0 ? `+${item.payout}` : `-${item.bet}`}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};
