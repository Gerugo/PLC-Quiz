let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playHmiSound(kind: 'click' | 'correct' | 'wrong' | 'alarm' | 'complete', enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const tone = (freq: number, startOffset: number, duration: number, type: OscillatorType, gainPeak: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);

    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  switch (kind) {
    case 'click':
      tone(740, 0, 0.04, 'triangle', 0.05);
      break;
    case 'correct':
      tone(587.33, 0, 0.09, 'sine', 0.08);
      tone(880, 0.08, 0.16, 'sine', 0.09);
      break;
    case 'wrong':
      tone(220, 0, 0.12, 'sawtooth', 0.05);
      tone(175, 0.1, 0.18, 'sawtooth', 0.05);
      break;
    case 'alarm':
      tone(880, 0, 0.08, 'square', 0.04);
      tone(660, 0.09, 0.1, 'square', 0.04);
      break;
    case 'complete':
      tone(523.25, 0, 0.11, 'sine', 0.08);
      tone(659.25, 0.1, 0.11, 'sine', 0.08);
      tone(783.99, 0.2, 0.12, 'sine', 0.08);
      tone(1046.5, 0.31, 0.24, 'sine', 0.1);
      break;
  }
}
