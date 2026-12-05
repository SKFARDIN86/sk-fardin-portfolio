class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) {
      this.init();
      this.playChime();
    }
  }

  playTone(freq, type = "sine", duration = 0.06, volume = 0.04, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  playHover() {
    this.playTone(760, "sine", 0.035, 0.018);
  }

  playClick() {
    this.playTone(420, "triangle", 0.055, 0.035);
    this.playTone(640, "sine", 0.045, 0.02, 0.02);
  }

  playChime() {
    this.playTone(587.33, "sine", 0.12, 0.035, 0);
    this.playTone(880, "sine", 0.16, 0.03, 0.07);
  }
}

export const soundFX = new SoundEngine();
