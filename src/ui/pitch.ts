// Listens to the microphone while the learner sings and tells how far the sung tone is from the target. Everything
// happens in the browser: the sound is analysed in short pieces and thrown away, nothing is recorded, stored or sent.
// The microphone is asked for only when the learner presses the sing button.

import { audioContext } from "./audio.ts";

const LOWEST_HZ = 70;
const HIGHEST_HZ = 1000;
/** A tone counts as sung when this many pieces in a row agree within `STEADY_CENTS`. */
const STEADY_PIECES = 8;
const STEADY_CENTS = 40;
/** The quietest sound (root mean square, 0 to 1) that counts as singing. */
const QUIET = 0.004;
const LISTEN_SECONDS = 8;
/** While the root tone sounds from the speaker, practice listening skips the first moment so that it hears the voice only. */
export const TUNE_SETTLE_MS = 1000;

/** The loudness of `samples`: root mean square, 0 to 1. */
function level(samples: Float32Array): number {
  let energy = 0;
  for (const value of samples) energy += value * value;
  return Math.sqrt(energy / samples.length);
}

/** The frequency in Hz of the tone in `samples`, or null when it is too quiet or has no clear pitch. */
export function detectPitch(samples: Float32Array, sampleRate: number): number | null {
  if (level(samples) < QUIET) return null;

  const minLag = Math.floor(sampleRate / HIGHEST_HZ);
  const maxLag = Math.min(Math.floor(sampleRate / LOWEST_HZ), samples.length >> 1);
  const length = samples.length - maxLag;
  // Normalised autocorrelation: 1 means the sound repeats itself exactly after `lag` samples.
  const correlation = new Float32Array(maxLag + 2);
  for (let lag = minLag - 1; lag <= maxLag + 1; lag++) {
    let sum = 0;
    let a = 0;
    let b = 0;
    for (let i = 0; i < length; i++) {
      const x = samples[i] ?? 0;
      const y = samples[i + lag] ?? 0;
      sum += x * y;
      a += x * x;
      b += y * y;
    }
    correlation[lag] = a * b > 0 ? sum / Math.sqrt(a * b) : 0;
  }
  // The first clear peak is the fundamental; later peaks are its multiples.
  let best = -1;
  for (let lag = minLag; lag <= maxLag; lag++) {
    const here = correlation[lag] ?? 0;
    if (here > 0.85 && here >= (correlation[lag - 1] ?? 0) && here >= (correlation[lag + 1] ?? 0)) {
      best = lag;
      break;
    }
  }
  if (best < 0) return null;
  const before = correlation[best - 1] ?? 0;
  const here = correlation[best] ?? 0;
  const after = correlation[best + 1] ?? 0;
  const bend = before - 2 * here + after;
  const shift = bend === 0 ? 0 : (0.5 * (before - after)) / bend;
  return sampleRate / (best + shift);
}

/** How far `hz` is from the target tone (MIDI note number) in cents, in any octave: from -600 to +600, + is too high. */
export function centsFromTarget(hz: number, target: number): number {
  const note = 69 + 12 * Math.log2(hz / 440);
  const folded = ((((note - target + 6) % 12) + 12) % 12) - 6;
  return Math.round(folded * 100);
}

export type Listening =
  | { kind: "sung"; hz: number }
  | { kind: "silent" }
  | { kind: "nosignal" }
  | { kind: "blocked" }
  | { kind: "unsupported" };

/** Listens (to the media devices of the browser, handed over by the component) until the learner has held one tone steadily, or for a few seconds, then lets go of the microphone. */
export async function listen(
  devices: MediaDevices | undefined,
  onPitch?: (hz: number | null, loudness: number) => void,
  /** With it, listening goes on (until the time is up) while the tone is not accepted: the learner may glide. */
  accept?: (hz: number) => boolean,
  /** Milliseconds at the start in which nothing is analysed (the speaker is still sounding). */
  settleMs = 0,
): Promise<Listening> {
  if (devices?.getUserMedia === undefined) return { kind: "unsupported" };
  // The same context as for the tones, taken while the press that asked for it is still running: on iOS Safari a second
  // context gets no sound, and a context that is not resumed in a press stays silent.
  const context = audioContext();
  let stream: MediaStream;
  try {
    stream = await devices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false },
    });
  } catch {
    return { kind: "blocked" };
  }
  let source: MediaStreamAudioSourceNode | undefined;
  try {
    // Safari starts a new context suspended and lets it run only after a resume; without it the analyser stays silent.
    await context.resume();
    const analyser = context.createAnalyser();
    analyser.fftSize = 4096;
    // Safari drops a source nobody refers to (then only silence arrives) and pulls the analyser only when it leads to
    // the output; the gain of 0 keeps the learner's voice out of the speaker.
    source = context.createMediaStreamSource(stream);
    const mute = context.createGain();
    mute.gain.value = 0;
    source.connect(analyser);
    analyser.connect(mute).connect(context.destination);
    const samples = new Float32Array(analyser.fftSize);
    const recent: number[] = [];
    let latest: number | null = null;
    let loudest = 0;
    const begin = performance.now();
    const end = begin + settleMs + LISTEN_SECONDS * 1000;
    while (performance.now() < end) {
      await new Promise((resolve) => setTimeout(resolve, 50));
      if (performance.now() - begin < settleMs) continue;
      analyser.getFloatTimeDomainData(samples);
      const loudness = level(samples);
      loudest = Math.max(loudest, loudness);
      const hz = detectPitch(samples, context.sampleRate);
      onPitch?.(hz, loudness);
      if (hz !== null) latest = hz;
      if (hz !== null && accept !== undefined && !accept(hz)) {
        recent.length = 0;
        continue;
      }
      const last = recent[recent.length - 1];
      if (hz === null || (last !== undefined && Math.abs(1200 * Math.log2(hz / last)) > STEADY_CENTS))
        recent.length = 0;
      if (hz !== null) recent.push(hz);
      if (recent.length >= STEADY_PIECES) {
        const sorted = [...recent].sort((a, b) => a - b);
        return { kind: "sung", hz: sorted[sorted.length >> 1] ?? hz ?? 0 };
      }
    }
    return latest !== null && accept !== undefined
      ? { kind: "sung", hz: latest }
      : { kind: loudest < QUIET / 4 ? "nosignal" : "silent" };
  } finally {
    source?.disconnect();
    for (const track of stream.getTracks()) track.stop();
    void context.resume();
  }
}
