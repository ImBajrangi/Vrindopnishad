// Pure Web Audio acoustic engine for Vrindopnishad Naad & Bhav Sanctuary.
// Lazy-initializes strictly inside a user gesture and tears down oscillators when paused
// so low-end mobile devices spend zero idle CPU or battery.

export type RootPitchKey = 'C#' | 'D' | 'E' | 'G#';

export const ROOT_PITCH_HZ: Record<RootPitchKey, { label: string; hz: number }> = {
  'C#': { label: 'C# · काली 1', hz: 138.59 },
  D: { label: 'D · सफेद 2', hz: 146.83 },
  E: { label: 'E · सफेद 3', hz: 164.81 },
  'G#': { label: 'G# · काली 4', hz: 207.65 },
};

// Semitone offsets from tonic Sa (just/classical ratios simplified for crisp polyphony)
const RAGA_SCALES: { match: string; semitones: number[]; droneFirstRatio: number }[] = [
  { match: 'vibhas', semitones: [0, 1, 4, 7, 8, 12, 13, 16], droneFirstRatio: 1.498 },
  { match: 'bhairav', semitones: [0, 1, 4, 5, 7, 8, 11, 12], droneFirstRatio: 1.498 },
  { match: 'bilaval', semitones: [0, 2, 4, 5, 7, 9, 11, 12], droneFirstRatio: 1.498 },
  { match: 'devgandhar', semitones: [0, 2, 4, 5, 7, 8, 10, 12], droneFirstRatio: 1.498 },
  { match: 'sarang', semitones: [0, 2, 5, 7, 10, 11, 12, 14], droneFirstRatio: 1.498 },
  { match: 'todi', semitones: [0, 1, 3, 6, 7, 8, 11, 12], droneFirstRatio: 1.498 },
  { match: 'dhanashri', semitones: [0, 3, 5, 7, 10, 12, 15, 17], droneFirstRatio: 1.498 },
  { match: 'bhimpalasi', semitones: [0, 3, 5, 7, 10, 12, 15, 17], droneFirstRatio: 1.498 },
  { match: 'gauri', semitones: [0, 1, 4, 5, 7, 8, 11, 12], droneFirstRatio: 1.498 },
  { match: 'yaman', semitones: [0, 2, 4, 6, 7, 9, 11, 12], droneFirstRatio: 1.498 },
  { match: 'kedar', semitones: [0, 4, 5, 6, 7, 9, 11, 12], droneFirstRatio: 1.335 }, // Ma-prominent
  { match: 'bihag', semitones: [0, 4, 5, 6, 7, 11, 12, 16], droneFirstRatio: 1.498 },
  { match: 'bageshri', semitones: [0, 3, 5, 9, 10, 12, 15, 17], droneFirstRatio: 1.335 },
  { match: 'malkauns', semitones: [0, 3, 5, 8, 10, 12, 15, 17], droneFirstRatio: 1.335 },
];

const DEFAULT_SCALE = { semitones: [0, 2, 4, 6, 7, 9, 11, 12], droneFirstRatio: 1.498 };

function resolveRagaSpec(ragaName: string) {
  const low = (ragaName || '').toLowerCase();
  for (const spec of RAGA_SCALES) {
    if (low.includes(spec.match)) return spec;
  }
  return DEFAULT_SCALE;
}

class NaadAudioEngine {
  private ctx: AudioContext | null = null;
  private tanpuraMaster: GainNode | null = null;
  private tanpuraNodes: AudioNode[] = [];
  private tanpuraOscs: OscillatorNode[] = [];
  private droneActive = false;
  private currentPitch: RootPitchKey = 'D';
  private currentRaga = 'Raga Yaman Kalyan';
  private currentVolume = 0.24;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isDronePlaying(): boolean {
    return this.droneActive;
  }

  public startTanpura(ragaName: string, pitchKey: RootPitchKey, volume = this.currentVolume): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    // Tear down previous nodes smoothly before re-tuning
    this.disposeTanpuraImmediate();

    this.currentRaga = ragaName || 'Raga Yaman Kalyan';
    this.currentPitch = pitchKey;
    this.currentVolume = Math.max(0.02, Math.min(0.85, volume));

    const spec = resolveRagaSpec(this.currentRaga);
    const saHz = ROOT_PITCH_HZ[this.currentPitch].hz;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(this.currentVolume * 0.42, now + 0.65);

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.setValueAtTime(480, now);
    warmthFilter.Q.setValueAtTime(1.1, now);

    warmthFilter.connect(master);
    master.connect(ctx.destination);

    // 4 classic Tanpura strings: Pa/Ma (1st), upper Sa + slight javari beat (2nd & 3rd), lower Sa (4th)
    const strings: { freq: number; type: OscillatorType; amp: number; lfoRate: number; phaseGain: number }[] = [
      { freq: saHz * spec.droneFirstRatio, type: 'sawtooth', amp: 0.28, lfoRate: 0.21, phaseGain: 0.14 },
      { freq: saHz * 2.0, type: 'triangle', amp: 0.34, lfoRate: 0.27, phaseGain: 0.16 },
      { freq: saHz * 2.0035, type: 'sawtooth', amp: 0.24, lfoRate: 0.31, phaseGain: 0.12 },
      { freq: saHz, type: 'sine', amp: 0.42, lfoRate: 0.17, phaseGain: 0.12 },
    ];

    const createdNodes: AudioNode[] = [master, warmthFilter];
    const createdOscs: OscillatorNode[] = [];

    for (const s of strings) {
      const osc = ctx.createOscillator();
      osc.type = s.type;
      osc.frequency.setValueAtTime(s.freq, now);

      const strGain = ctx.createGain();
      strGain.gain.setValueAtTime(s.amp, now);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(s.lfoRate, now);

      const lfoDepth = ctx.createGain();
      lfoDepth.gain.setValueAtTime(s.phaseGain, now);

      lfo.connect(lfoDepth);
      lfoDepth.connect(strGain.gain);
      osc.connect(strGain);
      strGain.connect(warmthFilter);

      osc.start(now);
      lfo.start(now);

      createdOscs.push(osc, lfo);
      createdNodes.push(osc, lfo, lfoDepth, strGain);
    }

    this.tanpuraMaster = master;
    this.tanpuraOscs = createdOscs;
    this.tanpuraNodes = createdNodes;
    this.droneActive = true;
    return true;
  }

  public stopTanpura(): void {
    if (!this.ctx || !this.tanpuraMaster) {
      this.droneActive = false;
      return;
    }
    const now = this.ctx.currentTime;
    const master = this.tanpuraMaster;
    const oscs = [...this.tanpuraOscs];
    const nodes = [...this.tanpuraNodes];

    this.tanpuraMaster = null;
    this.tanpuraOscs = [];
    this.tanpuraNodes = [];
    this.droneActive = false;

    try {
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      window.setTimeout(() => {
        for (const o of oscs) {
          try {
            o.stop();
          } catch {
            // Already stopped
          }
        }
        for (const n of nodes) {
          try {
            n.disconnect();
          } catch {
            // Ignore cleanup
          }
        }
      }, 390);
    } catch {
      // Fallback cleanup
    }
  }

  private disposeTanpuraImmediate(): void {
    for (const o of this.tanpuraOscs) {
      try {
        o.stop();
      } catch {
        // Already stopped
      }
    }
    for (const n of this.tanpuraNodes) {
      try {
        n.disconnect();
      } catch {
        // Ignore cleanup
      }
    }
    this.tanpuraMaster = null;
    this.tanpuraOscs = [];
    this.tanpuraNodes = [];
    this.droneActive = false;
  }

  public setTanpuraVolume(volume: number): void {
    this.currentVolume = Math.max(0.02, Math.min(0.85, volume));
    if (this.ctx && this.tanpuraMaster && this.droneActive) {
      this.tanpuraMaster.gain.setTargetAtTime(this.currentVolume * 0.42, this.ctx.currentTime, 0.08);
    }
  }

  public updateTanpuraTuning(ragaName: string, pitchKey: RootPitchKey): void {
    if (!this.droneActive) {
      this.currentRaga = ragaName;
      this.currentPitch = pitchKey;
      return;
    }
    this.startTanpura(ragaName, pitchKey, this.currentVolume);
  }

  // Plucks a warm Swaramandal / Santoor string tuned to the active verse's Raga
  public playSwaraNote(ragaName: string, pitchKey: RootPitchKey, stepIndex: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const spec = resolveRagaSpec(ragaName);
    const saHz = ROOT_PITCH_HZ[pitchKey].hz * 2; // middle octave
    const semitone = spec.semitones[((stepIndex % spec.semitones.length) + spec.semitones.length) % spec.semitones.length];
    const freq = saHz * Math.pow(2, semitone / 12);
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.9);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.25, now);

    osc1.connect(filter);
    osc2.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.2);
    osc2.stop(now + 1.2);
  }

  // Soft breath-sculpted Bansuri note for Guided Raga Padavali mode
  public playBansuriNote(ragaName: string, pitchKey: RootPitchKey, stepIndex: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const spec = resolveRagaSpec(ragaName);
    const saHz = ROOT_PITCH_HZ[pitchKey].hz * 2;
    const semitone = spec.semitones[((stepIndex % spec.semitones.length) + spec.semitones.length) % spec.semitones.length];
    const freq = saHz * Math.pow(2, semitone / 12);
    const now = ctx.currentTime;

    const mainOsc = ctx.createOscillator();
    mainOsc.type = 'sine';
    mainOsc.frequency.setValueAtTime(freq, now);

    const warmSub = ctx.createOscillator();
    warmSub.type = 'triangle';
    warmSub.frequency.setValueAtTime(freq, now);

    // Subtle human breath vibrato
    const vib = ctx.createOscillator();
    vib.type = 'sine';
    vib.frequency.setValueAtTime(4.6, now);
    const vibDepth = ctx.createGain();
    vibDepth.gain.setValueAtTime(freq * 0.0045, now);
    vib.connect(vibDepth);
    vibDepth.connect(mainOsc.frequency);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(880, now);
    filter.Q.setValueAtTime(0.7, now);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.16, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.055, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    mainOsc.connect(filter);
    warmSub.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);

    mainOsc.start(now);
    warmSub.start(now);
    vib.start(now);
    mainOsc.stop(now + 1.9);
    warmSub.stop(now + 1.9);
    vib.stop(now + 1.9);
  }

  // Authentic temple bronze Ghanta synthesis (inharmonic partials)
  public playTempleBell(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const fundamental = 528;
    const partials: [number, number, number][] = [
      [1.0, 0.16, 3.1],
      [2.0, 0.09, 2.4],
      [2.43, 0.06, 1.8],
      [3.88, 0.035, 1.2],
      [5.14, 0.018, 0.85],
    ];

    for (const [ratio, gainVal, decay] of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(fundamental * ratio, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainVal, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.08);
    }
  }
}

export const naadAudioEngine = new NaadAudioEngine();
