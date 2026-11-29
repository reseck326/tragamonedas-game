class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterFilter: BiquadFilterNode | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;

  private ensureGraph(): { ctx: AudioContext; out: AudioNode } | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Warm cabinet speaker low-pass filter (~3.6kHz) + master gain
      this.masterFilter = this.ctx.createBiquadFilter();
      this.masterFilter.type = 'lowpass';
      this.masterFilter.frequency.value = 3600;
      this.masterFilter.Q.value = 0.7;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;

      this.masterFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.masterFilter) return null;
    return { ctx: this.ctx, out: this.masterFilter };
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume = 0.08,
    delay = 0,
    endFreq?: number
  ): void {
    const graph = this.ensureGraph();
    if (!graph) return;
    const { ctx, out } = graph;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFreq),
        now + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + duration + 0.012);
  }

  private playMetallicClick(delay = 0, volume = 0.06): void {
    const graph = this.ensureGraph();
    if (!graph) return;
    const { ctx, out } = graph;

    const length = Math.floor(ctx.sampleRate * 0.018);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.35));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 2400;
    band.Q.value = 2.0;

    const gain = ctx.createGain();
    gain.gain.value = volume;

    src.connect(band);
    band.connect(gain);
    gain.connect(out);

    src.start(ctx.currentTime + delay);
  }

  /** Classic tiendita coin drop: mechanical slot clink + B5 -> E6 electronic ring */
  public playCoin(): void {
    this.playMetallicClick(0, 0.08);
    this.playTone(987.77, 0.075, 'square', 0.09, 0.015);
    this.playTone(1318.51, 0.24, 'square', 0.095, 0.085);
    this.playTone(1975.53, 0.14, 'triangle', 0.045, 0.085);
  }

  /** Classic 8-key descending fruit pushbutton scale */
  public playBet(index: number): void {
    const scale = [
      1046.5, // BAR
      987.77, // 777
      880.0,  // Sandía
      783.99, // Campana
      698.46, // Naranja
      659.25, // Limón
      587.33, // Manzana
      523.25, // Cereza
    ];
    const freq = scale[index % scale.length] || 659.25;
    this.playTone(freq, 0.048, 'square', 0.065);
    this.playTone(freq * 1.5, 0.03, 'triangle', 0.025, 0.008);
  }

  public playClear(): void {
    this.playTone(440, 0.05, 'triangle', 0.07, 0, 220);
  }

  /** Quick rising trigger chime when pressing JUGAR */
  public playStartSpin(): void {
    const riff = [523.25, 659.25, 783.99, 1046.5];
    riff.forEach((f, i) => {
      this.playTone(f, 0.045, 'square', 0.06, i * 0.035);
    });
  }

  /**
   * Classic Z80 maquinita light-chase sound:
   * Fast cycling chiptune arpeggio at cruise speed, shifting into heavy
   * suspenseful descending ticks during deceleration.
   */
  public playStep(stepIndex: number, remainingSteps: number): void {
    if (remainingSteps > 12) {
      const fastLoop = [
        659.25, 783.99, 880.0, 783.99,
        698.46, 880.0, 987.77, 880.0,
      ];
      const freq = fastLoop[stepIndex % fastLoop.length];
      this.playTone(freq, 0.03, 'square', 0.052);
    } else {
      // Final 12 decelerating ticks drop in pitch for dramatic tension
      const slowNotes = [
        783.99, 739.99, 698.46, 659.25,
        622.25, 587.33, 554.37, 523.25,
        493.88, 466.16, 440.0, 392.0,
      ];
      const idx = Math.max(0, Math.min(slowNotes.length - 1, 12 - remainingSteps));
      const freq = slowNotes[idx];
      this.playTone(freq, 0.055, 'square', 0.068);
      if (remainingSteps === 0) {
        this.playTone(freq * 0.5, 0.09, 'triangle', 0.08);
      }
    }
  }

  /** Classic Trenecito / ¡Suerte! rising-and-falling siren trill */
  public playBonusTrigger(): void {
    const sweeps = [0, 0.16, 0.32];
    sweeps.forEach((delay) => {
      this.playTone(440, 0.08, 'square', 0.075, delay, 1180);
      this.playTone(1180, 0.08, 'square', 0.075, delay + 0.08, 480);
    });
    this.playTone(1318.51, 0.14, 'square', 0.08, 0.48);
  }

  /** Punchy lock-in chord for each Trenecito bonus light */
  public playBonusHit(hitIndex: number): void {
    const chordRoots = [523.25, 659.25, 783.99, 1046.5];
    const root = chordRoots[hitIndex % chordRoots.length];
    this.playTone(root, 0.09, 'square', 0.075, 0);
    this.playTone(root * 1.25, 0.11, 'square', 0.06, 0.045);
  }

  /** Authentic tiendita win fanfare (standard vs jackpot) */
  public playWin(isBigWin: boolean): void {
    if (isBigWin) {
      const melody: Array<[number, number, number]> = [
        [523.25, 0.08, 0],
        [659.25, 0.08, 0.08],
        [783.99, 0.08, 0.16],
        [1046.5, 0.12, 0.24],
        [783.99, 0.08, 0.38],
        [1046.5, 0.09, 0.47],
        [1174.66, 0.09, 0.57],
        [1318.51, 0.14, 0.67],
        [1567.98, 0.28, 0.82],
      ];
      melody.forEach(([f, dur, d]) => {
        this.playTone(f, dur, 'square', 0.08, d);
        this.playTone(f * 0.5, dur, 'triangle', 0.06, d);
      });
    } else {
      const melody: Array<[number, number, number]> = [
        [523.25, 0.075, 0],
        [659.25, 0.075, 0.075],
        [783.99, 0.075, 0.15],
        [1046.5, 0.16, 0.225],
        [783.99, 0.075, 0.4],
        [1046.5, 0.22, 0.48],
      ];
      melody.forEach(([f, dur, d]) => {
        this.playTone(f, dur, 'square', 0.075, d);
      });
    }
  }

  public playNoWin(): void {
    this.playTone(246.94, 0.09, 'sawtooth', 0.042, 0, 185);
    this.playTone(174.61, 0.14, 'triangle', 0.048, 0.09, 130);
  }

  public playGambleTick(tickIndex: number): void {
    const freq = tickIndex % 2 === 0 ? 880 : 1046.5;
    this.playTone(freq, 0.025, 'square', 0.045);
  }

  public playGambleWin(): void {
    const notes = [783.99, 987.77, 1174.66, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, i === 3 ? 0.22 : 0.075, 'square', 0.08, i * 0.065);
    });
  }

  public playGambleLoss(): void {
    const notes = [349.23, 329.63, 311.13, 261.63];
    notes.forEach((n, i) => {
      this.playTone(
        n,
        i === 3 ? 0.28 : 0.11,
        'sawtooth',
        0.058,
        i * 0.1,
        i === 3 ? 196 : undefined
      );
    });
  }

  /** Classic rapid coin-payout counter ticks ending with a bright ding */
  public playCollect(amount = 10): void {
    const ticks = Math.max(4, Math.min(12, Math.ceil(amount / 4)));
    for (let i = 0; i < ticks; i++) {
      this.playTone(1046.5 + (i % 3) * 140, 0.036, 'square', 0.06, i * 0.042);
    }
    this.playTone(1567.98, 0.22, 'triangle', 0.095, ticks * 0.042 + 0.02);
  }

  /** Brief test chime when unmuting audio */
  public playUnmutePing(): void {
    this.playTone(880, 0.06, 'square', 0.06, 0);
    this.playTone(1318.51, 0.1, 'square', 0.065, 0.06);
  }
}

export const soundEngine = new SoundEngine();
