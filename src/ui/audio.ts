// The sound of the app: two tones one after the other, made with Web Audio. Nothing is loaded or played before the
// learner presses a button; the audio context is created by the first press.
import type { Direction, Mode } from "../data/levels.ts";

const TONE_SECONDS = 0.7;
const GAP_SECONDS = 0.15;
const VOLUME = 0.22;

let context: AudioContext | undefined;

/** The frequency in Hz of a MIDI note number (A4 = 69 = 440 Hz). */
export function frequency(note: number): number {
  return 440 * 2 ** ((note - 69) / 12);
}

/** The second tone of a task, as a MIDI note number. */
export function secondNote(root: number, halftones: number, direction: Direction): number {
  return direction === "up" ? root + halftones : root - halftones;
}

/** Plays the two tones of a task, one after the other or together. Called from a button press only. */
export function playInterval(root: number, halftones: number, direction: Direction, mode: Mode = "melodic"): void {
  playNotes([root, secondNote(root, halftones, direction)], mode);
}

/** The one audio context of the app, for sound and microphone. Created and resumed in a button press (iOS Safari). */
export function audioContext(): AudioContext {
  context ??= new AudioContext();
  void context.resume();
  return context;
}

/** Plays tones given as MIDI note numbers (fractions allowed), one after the other or together. */
function playNotes(notes: readonly number[], mode: Mode): void {
  const audio = audioContext();
  const start = audio.currentTime + 0.05;
  notes.forEach((note, index) => {
    const begin = start + (mode === "harmonic" ? 0 : index * (TONE_SECONDS + GAP_SECONDS));
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency(note);
    gain.gain.setValueAtTime(0, begin);
    gain.gain.linearRampToValueAtTime(VOLUME, begin + 0.03);
    gain.gain.setValueAtTime(VOLUME, begin + TONE_SECONDS - 0.15);
    gain.gain.linearRampToValueAtTime(0, begin + TONE_SECONDS);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(begin);
    oscillator.stop(begin + TONE_SECONDS + 0.05);
  });
}

/** Plays one tone, as the start of a singing task or as its target. Called from a button press only. */
export function playTone(note: number): void {
  playNotes([note], "harmonic");
}

/** Plays the tone the learner sang, given in Hz. Called from a button press only. */
export function playHz(hz: number): void {
  playTone(69 + 12 * Math.log2(hz / 440));
}
