// The sound of the app: two tones one after the other, made with Web Audio. Nothing is loaded or played before the
// learner presses a button; the audio context is created by the first press.
import type { Direction } from "../data/levels.ts";

const TONE_SECONDS = 0.7;
const GAP_SECONDS = 0.15;
const VOLUME = 0.25;

let context: AudioContext | undefined;

/** The frequency in Hz of a MIDI note number (A4 = 69 = 440 Hz). */
export function frequency(note: number): number {
  return 440 * 2 ** ((note - 69) / 12);
}

/** The second tone of a task, as a MIDI note number. */
export function secondNote(root: number, halftones: number, direction: Direction): number {
  return direction === "up" ? root + halftones : root - halftones;
}

/** Plays the two tones of a task one after the other. Called from a button press only. */
export function playInterval(root: number, halftones: number, direction: Direction): void {
  context ??= new AudioContext();
  const audio = context;
  void audio.resume();
  const notes = [root, secondNote(root, halftones, direction)];
  const start = audio.currentTime + 0.05;
  notes.forEach((note, index) => {
    const begin = start + index * (TONE_SECONDS + GAP_SECONDS);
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
