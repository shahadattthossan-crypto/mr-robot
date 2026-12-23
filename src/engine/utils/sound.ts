export type StudySoundCue = 'correct' | 'wrong' | 'timeout' | 'complete';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  type: OscillatorType,
  peakGain: number
): void {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playStudyCue(cue: StudySoundCue, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    switch (cue) {
      case 'correct':
        playTone(ctx, 587.33, 0, 0.11, 'sine', 0.07);
        playTone(ctx, 880, 0.08, 0.14, 'sine', 0.06);
        break;
      case 'wrong':
        playTone(ctx, 260, 0, 0.13, 'triangle', 0.065);
        playTone(ctx, 196, 0.1, 0.16, 'triangle', 0.055);
        break;
      case 'timeout':
        playTone(ctx, 523.25, 0, 0.1, 'sine', 0.05);
        playTone(ctx, 440, 0.11, 0.14, 'sine', 0.045);
        break;
      case 'complete':
        playTone(ctx, 523.25, 0, 0.11, 'sine', 0.065);
        playTone(ctx, 659.25, 0.09, 0.11, 'sine', 0.065);
        playTone(ctx, 783.99, 0.18, 0.14, 'sine', 0.065);
        playTone(ctx, 1046.5, 0.28, 0.22, 'sine', 0.07);
        break;
    }
  } catch {
    // Ignore autoplay errors gracefully
  }
}
