// Pure Web Audio API cute synthesizer for Lulu Puzzle
// Zero external audio files — instant loading and mobile-safe unlock.

class LuluAudioEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = true;
  private musicTimer: number | null = null;
  private melodyStep = 0;

  // Soft pastel music-box melody in C Major pentatonic / gentle lullaby feel
  private readonly melodyNotes = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.0, 698.46,
    523.25, 659.25, 783.99, 1046.5,
    880.0, 783.99, 659.25, 587.33,
    493.88, 587.33, 783.99, 587.33,
    523.25, 659.25, 783.99, 659.25,
    440.0, 523.25, 659.25, 523.25,
    587.33, 523.25, 0, 523.25,
  ];

  private readonly bassNotes = [
    261.63, 293.66, 261.63, 220.0,
    246.94, 261.63, 220.0, 196.0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
    if (this.musicEnabled && !this.musicTimer) {
      this.startMusicLoop();
    }
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  public startMusicLoop(): void {
    if (!this.musicEnabled || this.musicTimer !== null) return;
    if (typeof window === 'undefined') return;
    this.melodyStep = 0;
    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const note = this.melodyNotes[this.melodyStep % this.melodyNotes.length];
      if (note > 0) {
        this.playMusicBoxTone(note, now, 0.032, 0.48, 'sine');
        this.playMusicBoxTone(note * 2, now, 0.012, 0.22, 'triangle');
      }
      if (this.melodyStep % 4 === 0) {
        const bassIdx = Math.floor(this.melodyStep / 4) % this.bassNotes.length;
        this.playMusicBoxTone(this.bassNotes[bassIdx], now, 0.025, 0.9, 'sine');
      }
      this.melodyStep += 1;
    }, 360);
  }

  public stopMusicLoop(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playMusicBoxTone(
    freq: number,
    startTime: number,
    volume: number,
    duration: number,
    type: OscillatorType
  ): void {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0
  ): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, start);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + duration);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  public playPop(): void {
    this.playTone(460, 740, 0.09, 0.11, 'sine');
  }

  public playFlip(): void {
    this.playTone(340, 560, 0.08, 0.08, 'triangle');
  }

  public playSelect(): void {
    this.playTone(580, 680, 0.07, 0.08, 'sine');
  }

  public playCorrect(): void {
    this.playTone(523.25, 523.25, 0.12, 0.1, 'triangle', 0);
    this.playTone(659.25, 659.25, 0.14, 0.11, 'triangle', 0.07);
    this.playTone(783.99, 783.99, 0.22, 0.12, 'sine', 0.14);
  }

  public playSnap(): void {
    this.playTone(660, 990, 0.11, 0.11, 'triangle');
    this.playTone(1320, 1320, 0.09, 0.05, 'sine', 0.04);
  }

  public playWrong(): void {
    this.playTone(260, 195, 0.16, 0.09, 'triangle');
    this.playTone(220, 175, 0.16, 0.07, 'sine', 0.07);
  }

  public playMatch(combo = 1): void {
    const boost = Math.min(combo - 1, 5) * 60;
    this.playTone(520 + boost, 760 + boost, 0.12, 0.1, 'triangle', 0);
    this.playTone(780 + boost, 1040 + boost, 0.16, 0.08, 'sine', 0.06);
  }

  public playHint(): void {
    this.playTone(880, 1174, 0.14, 0.08, 'sine', 0);
    this.playTone(1046, 1318, 0.18, 0.07, 'sine', 0.08);
  }

  public playRoomWin(): void {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    fanfare.forEach((f, i) => {
      this.playTone(f, f, 0.24, 0.11, 'triangle', i * 0.09);
      this.playTone(f * 1.5, f * 1.5, 0.18, 0.04, 'sine', i * 0.09 + 0.03);
    });
  }

  public playKiss(): void {
    // Cute cartoon "mwah!" smooch + sparkling hearts chime
    this.playTone(380, 720, 0.12, 0.1, 'sine', 0);
    this.playTone(900, 420, 0.1, 0.09, 'sine', 0.11);
    const sparkle = [1046.5, 1318.5, 1567.98, 2093.0];
    sparkle.forEach((f, i) => {
      this.playTone(f, f * 1.02, 0.22, 0.055, 'sine', 0.2 + i * 0.07);
    });
  }

  public playMeow(): void {
    this.playTone(620, 920, 0.12, 0.09, 'triangle', 0);
    this.playTone(920, 560, 0.18, 0.08, 'sine', 0.1);
  }

  public playGiggle(): void {
    [760, 920, 820, 1020].forEach((f, i) => {
      this.playTone(f, f * 1.12, 0.075, 0.075, 'sine', i * 0.07);
    });
  }

  public playPurr(): void {
    this.playTone(130, 165, 0.16, 0.05, 'triangle', 0);
    this.playTone(155, 125, 0.18, 0.05, 'sine', 0.15);
    this.playTone(135, 170, 0.16, 0.05, 'triangle', 0.3);
  }

  public playSlice(): void {
    this.playTone(980, 320, 0.08, 0.09, 'triangle', 0);
  }
}

export const sound = new LuluAudioEngine();
