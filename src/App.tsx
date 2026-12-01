import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { MaquinitaCabinet } from './components/MaquinitaCabinet';
import { RulesModal } from './components/RulesModal';
import { SideCompanion } from './components/SideCompanion';
import {
  BET_SYMBOLS,
  BOARD_TILES,
  pickWeightedTileIndex,
} from './data/boardConfig';
import {
  BoardTile,
  GamePhase,
  SpinHistoryItem,
  SymbolId,
} from './types/game';
import { soundEngine } from './utils/soundEngine';

const INITIAL_BETS: Record<SymbolId, number> = {
  bar: 0,
  seven: 0,
  watermelon: 0,
  bell: 0,
  orange: 0,
  lemon: 0,
  apple: 0,
  cherry: 0,
};

const STORAGE_KEY = 'la_frutera_maquinita_v1';

interface PersistedState {
  credits: number;
  bestWin: number;
  spinsCount: number;
  muted: boolean;
}

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        credits:
          typeof parsed.credits === 'number' && parsed.credits >= 0
            ? parsed.credits
            : 30,
        bestWin:
          typeof parsed.bestWin === 'number' && parsed.bestWin >= 0
            ? parsed.bestWin
            : 0,
        spinsCount:
          typeof parsed.spinsCount === 'number' && parsed.spinsCount >= 0
            ? parsed.spinsCount
            : 0,
        muted: Boolean(parsed.muted),
      };
    }
  } catch {
    // Ignore storage failures
  }
  return { credits: 30, bestWin: 0, spinsCount: 0, muted: false };
}

export default function App() {
  const initial = useMemo(() => loadPersisted(), []);

  const [credits, setCredits] = useState<number>(initial.credits);
  const [winAmount, setWinAmount] = useState<number>(0);
  const [bets, setBets] = useState<Record<SymbolId, number>>(INITIAL_BETS);
  const [lastBets, setLastBets] =
    useState<Record<SymbolId, number>>(INITIAL_BETS);
  const [phase, setPhase] = useState<GamePhase>('IDLE');
  const [activeTileIndex, setActiveTileIndex] = useState<number>(3);
  const [bonusLitIndices, setBonusLitIndices] = useState<number[]>([]);
  const [gambleRoll, setGambleRoll] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Elige tus frutas y presiona Jugar'
  );
  const [lastLandedTile, setLastLandedTile] = useState<BoardTile | null>(null);
  const [history, setHistory] = useState<SpinHistoryItem[]>([]);
  const [spinsCount, setSpinsCount] = useState<number>(initial.spinsCount);
  const [bestWin, setBestWin] = useState<number>(initial.bestWin);
  const [muted, setMuted] = useState<boolean>(initial.muted);
  const [rulesOpen, setRulesOpen] = useState<boolean>(false);

  const timersRef = useRef<number[]>([]);
  const gambleLockRef = useRef<boolean>(false);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    gambleLockRef.current = false;
  }, []);

  useEffect(() => {
    soundEngine.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ credits, bestWin, spinsCount, muted })
      );
    } catch {
      // Ignore storage errors
    }
  }, [credits, bestWin, spinsCount, muted]);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const totalBet = useMemo(
    () => Object.values(bets).reduce((sum, val) => sum + val, 0),
    [bets]
  );

  const lastBetTotal = useMemo(
    () => Object.values(lastBets).reduce((sum, val) => sum + val, 0),
    [lastBets]
  );

  const canRepeat = lastBetTotal > 0 && credits >= lastBetTotal;
  const isBusy = phase === 'SPINNING' || phase === 'BONUS_TRAIN';

  const handleInsertCoin = useCallback(
    (amount: number) => {
      if (isBusy) return;
      soundEngine.playCoin();
      setCredits((prev) => prev + amount);
      setStatusMessage(`+${amount} créditos cargados. ¡Suerte!`);
    },
    [isBusy]
  );

  const handlePlaceBet = useCallback(
    (symbolId: SymbolId, amount = 1) => {
      if (isBusy || (phase === 'WIN_GAMBLE' && winAmount > 0)) return;
      if (credits < amount) {
        setStatusMessage('Sin crédito suficiente. Echa una moneda');
        return;
      }
      const currentBet = bets[symbolId] || 0;
      if (currentBet >= 99) return;
      const actualAmount = Math.min(amount, 99 - currentBet);
      const symIndex = BET_SYMBOLS.findIndex((s) => s.id === symbolId);
      soundEngine.playBet(symIndex >= 0 ? symIndex : 0);
      setCredits((prev) => prev - actualAmount);
      setBets((prevBets) => ({
        ...prevBets,
        [symbolId]: (prevBets[symbolId] || 0) + actualAmount,
      }));
      setStatusMessage('Listo para girar. Presiona Jugar');
    },
    [isBusy, phase, winAmount, credits, bets]
  );

  const handleRemoveBet = useCallback(
    (symbolId: SymbolId) => {
      if (isBusy || (phase === 'WIN_GAMBLE' && winAmount > 0)) return;
      const current = bets[symbolId] || 0;
      if (current <= 0) return;
      soundEngine.playClear();
      setCredits((c) => c + 1);
      setBets((prevBets) => ({
        ...prevBets,
        [symbolId]: Math.max(0, (prevBets[symbolId] || 0) - 1),
      }));
    },
    [isBusy, phase, winAmount, bets]
  );

  const handleClearBets = useCallback(() => {
    if (isBusy || totalBet === 0) return;
    soundEngine.playClear();
    setCredits((prev) => prev + totalBet);
    setBets(INITIAL_BETS);
    setStatusMessage('Apuestas devueltas al crédito');
  }, [isBusy, totalBet]);

  const handleRepeatBet = useCallback(() => {
    if (isBusy || !canRepeat) return;
    soundEngine.playBet(2);
    // Return any current partial bets first, then apply lastBets
    setCredits((prev) => prev + totalBet - lastBetTotal);
    setBets({ ...lastBets });
    setStatusMessage('Apuesta anterior repetida');
  }, [isBusy, canRepeat, totalBet, lastBetTotal, lastBets]);

  const handleCollect = useCallback(() => {
    if (isBusy || winAmount <= 0) return;
    soundEngine.playCollect(winAmount);
    setCredits((prev) => prev + winAmount);
    setWinAmount(0);
    setGambleRoll(null);
    setPhase('IDLE');
    setStatusMessage('¡Premio cobrado! Elige tus frutas');
  }, [isBusy, winAmount]);

  const recordSpin = useCallback(
    (
      tile: BoardTile,
      betUsed: number,
      payout: number,
      wasBonus = false
    ) => {
      setSpinsCount((c) => c + 1);
      if (payout > 0) {
        setBestWin((b) => Math.max(b, payout));
      }
      setHistory((prev) => [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          landedLabel: tile.label,
          landedKind: tile.kind,
          multiplier: tile.multiplier,
          bet: betUsed,
          payout,
          wasBonus,
        },
        ...prev.slice(0, 5),
      ]);
    },
    []
  );

  const runBonusTrain = useCallback(
    (activeBets: Record<SymbolId, number>, betUsed: number) => {
      setPhase('BONUS_TRAIN');
      soundEngine.playBonusTrigger();
      setStatusMessage('¡SUERTE! Encendiendo trenecito...');

      const fruitTiles = BOARD_TILES.filter((t) => t.kind !== 'luck');
      const hitCount = 2 + Math.floor(Math.random() * 3); // 2 to 4 bonus lights
      const picked: BoardTile[] = [];
      const usedIndices = new Set<number>();

      while (picked.length < hitCount) {
        const candidate =
          fruitTiles[Math.floor(Math.random() * fruitTiles.length)];
        if (!usedIndices.has(candidate.index)) {
          usedIndices.add(candidate.index);
          picked.push(candidate);
        }
      }

      let runningTotal = 0;
      picked.forEach((tile, idx) => {
        const tId = window.setTimeout(() => {
          setBonusLitIndices((prev) => [...prev, tile.index]);
          soundEngine.playBonusHit(idx);
          if (tile.kind !== 'luck') {
            runningTotal += (activeBets[tile.kind] || 0) * tile.multiplier;
          }

          if (idx === picked.length - 1) {
            const finishId = window.setTimeout(() => {
              const luckTile = BOARD_TILES[9];
              recordSpin(luckTile, betUsed, runningTotal, true);
              setBets(INITIAL_BETS);
              if (runningTotal > 0) {
                soundEngine.playWin(runningTotal >= betUsed * 10);
                setWinAmount(runningTotal);
                setGambleRoll(null);
                setPhase('WIN_GAMBLE');
                setStatusMessage(
                  `¡Trenecito pagó $${runningTotal}! Dobla o cobra`
                );
              } else {
                soundEngine.playNoWin();
                setPhase('IDLE');
                setStatusMessage(
                  'Trenecito sin coincidencia. ¡Intenta otra vez!'
                );
              }
            }, 420);
            timersRef.current.push(finishId);
          }
        }, 380 * (idx + 1));
        timersRef.current.push(tId);
      });
    },
    [recordSpin]
  );

  const startSpinWithBets = useCallback(
    (spinBets: Record<SymbolId, number>, betUsed: number) => {
      clearAllTimers();
      setBonusLitIndices([]);
      setGambleRoll(null);
      setLastBets({ ...spinBets });
      setPhase('SPINNING');
      setStatusMessage('¡Girando tablero...');
      soundEngine.playStartSpin();

      const startIndex = activeTileIndex;
      const targetIndex = pickWeightedTileIndex();
      const totalTiles = BOARD_TILES.length;
      const distance =
        (targetIndex - startIndex + totalTiles) % totalTiles;
      const laps = 2;
      const totalSteps = laps * totalTiles + distance;

      let cumulativeDelay = 120;

      for (let step = 1; step <= totalSteps; step++) {
        const remaining = totalSteps - step;
        let stepInterval = 38;
        if (remaining < 14) {
          // Classic maquinita deceleration curve
          const progress = (14 - remaining) / 14;
          stepInterval = Math.round(42 + Math.pow(progress, 2.2) * 230);
        }
        cumulativeDelay += stepInterval;

        const tileIdx = (startIndex + step) % totalTiles;
        const isLast = step === totalSteps;

        const tId = window.setTimeout(() => {
          setActiveTileIndex(tileIdx);
          soundEngine.playStep(step, remaining);

          if (isLast) {
            const landed = BOARD_TILES[tileIdx];
            setLastLandedTile(landed);

            if (landed.kind === 'luck') {
              runBonusTrain(spinBets, betUsed);
              return;
            }

            const payout = (spinBets[landed.kind] || 0) * landed.multiplier;
            recordSpin(landed, betUsed, payout, false);
            setBets(INITIAL_BETS);

            if (payout > 0) {
              soundEngine.playWin(landed.multiplier >= 20);
              setWinAmount(payout);
              setGambleRoll(null);
              setPhase('WIN_GAMBLE');
              setStatusMessage(
                `¡${landed.label} x${landed.multiplier}! Ganaste $${payout}`
              );
            } else {
              soundEngine.playNoWin();
              setPhase('IDLE');
              setStatusMessage(
                `Cayó ${landed.label} · Vuelve a intentar`
              );
            }
          }
        }, cumulativeDelay);

        timersRef.current.push(tId);
      }
    },
    [activeTileIndex, clearAllTimers, recordSpin, runBonusTrain]
  );

  const handleSpin = useCallback(() => {
    if (isBusy) return;

    // If holding winnings in Doble o Nada, collect them automatically before spinning
    let availableCredits = credits;
    if (phase === 'WIN_GAMBLE' && winAmount > 0) {
      soundEngine.playCollect(winAmount);
      availableCredits += winAmount;
      setCredits(availableCredits);
      setWinAmount(0);
      setGambleRoll(null);
    }

    if (totalBet > 0) {
      startSpinWithBets(bets, totalBet);
      return;
    }

    // Convenience: if no current bets placed, auto-repeat last bet and spin
    if (lastBetTotal > 0 && availableCredits >= lastBetTotal) {
      setCredits(availableCredits - lastBetTotal);
      setBets({ ...lastBets });
      startSpinWithBets(lastBets, lastBetTotal);
    }
  }, [
    isBusy,
    credits,
    phase,
    winAmount,
    totalBet,
    bets,
    lastBetTotal,
    lastBets,
    startSpinWithBets,
  ]);

  const handleGamble = useCallback(
    (choice: 'low' | 'high') => {
      if (phase !== 'WIN_GAMBLE' || winAmount <= 0 || gambleLockRef.current) {
        return;
      }
      gambleLockRef.current = true;
      const finalRoll = 1 + Math.floor(Math.random() * 13); // 1..13
      const ticks = 6;

      for (let i = 0; i < ticks; i++) {
        const tId = window.setTimeout(() => {
          const previewNum = 1 + Math.floor(Math.random() * 13);
          setGambleRoll(previewNum);
          soundEngine.playGambleTick(i);
        }, i * 50);
        timersRef.current.push(tId);
      }

      const resolveId = window.setTimeout(() => {
        gambleLockRef.current = false;
        setGambleRoll(finalRoll);

        const won =
          (choice === 'low' && finalRoll >= 1 && finalRoll <= 6) ||
          (choice === 'high' && finalRoll >= 8 && finalRoll <= 13);

        if (won) {
          const doubled = winAmount * 2;
          soundEngine.playGambleWin();
          setWinAmount(doubled);
          setBestWin((b) => Math.max(b, doubled));
          setStatusMessage(`¡Salió ${finalRoll}! Doblaste a $${doubled}`);
        } else {
          soundEngine.playGambleLoss();
          setWinAmount(0);
          setPhase('IDLE');
          setStatusMessage(
            finalRoll === 7
              ? 'Salió 07 (Casa) · Premio perdido'
              : `Salió ${finalRoll} · Suerte a la próxima`
          );
        }
      }, ticks * 50 + 40);
      timersRef.current.push(resolveId);
    },
    [phase, winAmount]
  );

  const handleResetGame = useCallback(() => {
    if (isBusy) return;
    clearAllTimers();
    soundEngine.playClear();
    setCredits(30);
    setWinAmount(0);
    setBets(INITIAL_BETS);
    setLastBets(INITIAL_BETS);
    setPhase('IDLE');
    setBonusLitIndices([]);
    setGambleRoll(null);
    setLastLandedTile(null);
    setHistory([]);
    setStatusMessage('Crédito reiniciado a 30 monedas');
  }, [isBusy, clearAllTimers]);

  // Keyboard shortcuts: 1-8 to bet, Space to spin, C to collect, R to repeat
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (rulesOpen) {
        if (e.key === 'Escape') setRulesOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key >= '1' && e.key <= '8') {
        const idx = Number(e.key) - 1;
        const sym = BET_SYMBOLS[idx];
        if (sym) {
          e.preventDefault();
          handlePlaceBet(sym.id, 1);
        }
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        handleSpin();
      } else if (e.key === 'c' || e.key === 'C') {
        handleCollect();
      } else if (e.key === 'r' || e.key === 'R') {
        handleRepeatBet();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [rulesOpen, handlePlaceBet, handleSpin, handleCollect, handleRepeatBet]);

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-stone-100 overflow-x-hidden pb-[env(safe-area-inset-bottom)]">
      {/* Top Bar Contract: 3 zones separated by gap-4 sm:gap-8 */}
      <header className="border-b border-stone-800/80 bg-[#1b1614]">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 py-2 sm:py-3.5 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
          >
            La Frutera
          </a>

          <nav className="flex items-center gap-3 sm:gap-7 text-xs sm:text-sm font-medium text-stone-300">
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded px-1.5 py-1.5 min-h-[40px]"
            >
              Reglas
            </button>
            <button
              type="button"
              onClick={() => {
                const nextMuted = !muted;
                soundEngine.setMuted(nextMuted);
                setMuted(nextMuted);
                if (!nextMuted) {
                  soundEngine.playUnmutePing();
                }
              }}
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded px-1.5 py-1.5 min-h-[40px]"
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-stone-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-300" />
              )}
              <span>{muted ? 'Silencio' : 'Sonido'}</span>
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={handleResetGame}
              className="hidden sm:inline-block hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded px-1.5 py-1.5 min-h-[40px]"
            >
              Reiniciar
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              disabled={isBusy}
              onClick={() => handleInsertCoin(10)}
              className="px-3 sm:px-4 py-1.5 sm:py-2 min-h-[40px] rounded-xl bg-amber-500 hover:bg-amber-400 active:translate-y-0.5 text-stone-950 font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Meter $10
            </button>
          </div>
        </div>
      </header>

      {/* Main Cabinet & Companion Workspace */}
      <main
        id="top"
        className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-8 py-2.5 sm:py-8 flex flex-col lg:flex-row items-start justify-center gap-5 sm:gap-8"
      >
        <MaquinitaCabinet
          credits={credits}
          winAmount={winAmount}
          bets={bets}
          totalBet={totalBet}
          phase={phase}
          activeTileIndex={activeTileIndex}
          bonusLitIndices={bonusLitIndices}
          gambleRoll={gambleRoll}
          statusMessage={statusMessage}
          lastLandedTile={lastLandedTile}
          canRepeat={canRepeat}
          onPlaceBet={handlePlaceBet}
          onRemoveBet={handleRemoveBet}
          onClearBets={handleClearBets}
          onRepeatBet={handleRepeatBet}
          onSpin={handleSpin}
          onCollect={handleCollect}
          onGamble={handleGamble}
          onInsertCoin={handleInsertCoin}
        />

        <SideCompanion
          credits={credits}
          spinsCount={spinsCount}
          bestWin={bestWin}
          history={history}
          isBusy={isBusy}
          onInsertCoin={handleInsertCoin}
        />
      </main>

      <RulesModal isOpen={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
