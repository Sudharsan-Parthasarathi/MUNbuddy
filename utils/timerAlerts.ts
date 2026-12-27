import { Platform, Vibration } from 'react-native';

function playWebTone(freq: number, durationMs: number, delayMs = 0) {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;

    const start = ctx.currentTime + delayMs / 1000;
    const end = start + durationMs / 1000;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(end + 0.02);
    setTimeout(() => ctx.close().catch(() => {}), delayMs + durationMs + 150);
  } catch {
    // Ignore browser autoplay restrictions
  }
}

export function triggerTimerAlert(
  kind: 'warning' | 'urgent' | 'elapsed',
  muted: boolean
) {
  if (muted) return;

  if (Platform.OS === 'web') {
    if (kind === 'warning') {
      playWebTone(660, 160, 0);
    } else if (kind === 'urgent') {
      playWebTone(820, 140, 0);
      playWebTone(820, 140, 180);
    } else {
      playWebTone(520, 180, 0);
      playWebTone(440, 280, 220);
    }
    return;
  }

  try {
    if (kind === 'warning') {
      Vibration.vibrate(120);
    } else if (kind === 'urgent') {
      Vibration.vibrate([0, 110, 80, 110]);
    } else {
      Vibration.vibrate([0, 200, 100, 300]);
    }
  } catch {
    // Ignore on unsupported devices
  }
}
