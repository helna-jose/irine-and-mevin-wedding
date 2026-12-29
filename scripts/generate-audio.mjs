/**
 * Generates a gentle, seamless, royalty-free ambient cathedral harp & soft
 * string-pad wedding instrumental loop inspired by Pachelbel's Canon in D.
 * Output: public/audio/wedding-theme.wav
 *
 * Replace public/audio/wedding-theme.wav with any MP3/M4A/WAV track and update
 * `music.audioUrl` in src/config/weddingConfig.ts.
 */
import fs from 'node:fs';
import path from 'node:path';

const sampleRate = 22050;
const durationSec = 24; // seamless 8-chord progression loop (3s per chord)
const totalSamples = sampleRate * durationSec;
const samples = new Float32Array(totalSamples);

// Frequencies (Hz) in D Major — Canon in D harmony
const D3 = 146.83, E3 = 164.81, Fs3 = 185.00, G3 = 196.00, A3 = 220.00, B3 = 246.94;
const D4 = 293.66, E4 = 329.63, Fs4 = 369.99, G4 = 392.00, A4 = 440.00, B4 = 493.88;
const Cs5 = 554.37, D5 = 587.33, E5 = 659.25, Fs5 = 739.99;

// D - A - Bm - F#m - G - D - G - A
const chords = [
  [D3, A3, D4, Fs4, A4, Fs5],
  [A3, E4, A4, Cs5, E5, A4],
  [B3, Fs4, B4, D5, Fs5, D5],
  [Fs3, Cs5 * 0.5, Fs4, A4, Cs5, A4],
  [G3, D4, G4, B4, D5, B4],
  [D3, A3, D4, Fs4, A4, D5],
  [G3, D4, G4, B4, G4, D5],
  [A3, E4, A4, Cs5, E5, Cs5],
];

const chordDuration = durationSec / chords.length;

function addSoftPad(startSec, durSec, freqs, amp = 0.04) {
  const startIdx = Math.floor(startSec * sampleRate);
  const len = Math.floor(durSec * sampleRate);
  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % totalSamples;
    const t = i / sampleRate;
    const env = Math.sin((Math.PI * i) / len) ** 0.7; // gentle swell & release
    let v = 0;
    for (const f of freqs) {
      v += Math.sin(2 * Math.PI * f * t) * 0.7 + Math.sin(2 * Math.PI * f * 2 * t) * 0.1;
    }
    samples[idx] += (v / freqs.length) * env * amp;
  }
}

function addHarpNote(startSec, freq, amp = 0.14, decay = 2.4) {
  const startIdx = Math.floor(startSec * sampleRate);
  const len = Math.floor(decay * 1.9 * sampleRate);
  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % totalSamples;
    const t = i / sampleRate;
    const attack = Math.min(1, t / 0.018);
    const env = attack * Math.exp(-t / (decay * 0.44));
    const tone =
      Math.sin(2 * Math.PI * freq * t) * 0.76 +
      Math.sin(2 * Math.PI * freq * 2 * t) * 0.19 * Math.exp(-t * 2.5) +
      Math.sin(2 * Math.PI * freq * 3 * t) * 0.05 * Math.exp(-t * 4.5);
    samples[idx] += tone * env * amp;
  }
}

chords.forEach((chord, ci) => {
  const barStart = ci * chordDuration;
  // Warm organ/string cathedral pad beneath each measure
  addSoftPad(barStart, chordDuration + 0.6, [chord[0], chord[1], chord[2], chord[3]], 0.11);
  // Gentle harp arpeggio
  chord.forEach((freq, ni) => {
    addHarpNote(barStart + ni * 0.44, freq, ni === 0 ? 0.14 : 0.11, ni === chord.length - 1 ? 2.9 : 2.1);
  });
});

// Subtle cathedral hall shimmer delay
const delaySamples = Math.floor(0.42 * sampleRate);
const wet = new Float32Array(totalSamples);
for (let i = 0; i < totalSamples; i++) {
  const prev = wet[(i - delaySamples + totalSamples) % totalSamples];
  wet[i] = samples[i] * 0.7 + prev * 0.34;
}

// Soft normalize
let peak = 0;
for (let i = 0; i < totalSamples; i++) {
  const a = Math.abs(wet[i]);
  if (a > peak) peak = a;
}
const gain = peak > 0 ? 0.74 / peak : 1;

// Encode 16-bit mono PCM WAV
const dataSize = totalSamples * 2;
const buffer = Buffer.alloc(44 + dataSize);
buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(dataSize, 40);

for (let i = 0; i < totalSamples; i++) {
  const clamped = Math.max(-1, Math.min(1, wet[i] * gain));
  buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
}

const outPath = path.resolve('public/audio/wedding-theme.wav');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, buffer);
console.log(`Generated Christian wedding harp loop: ${outPath} (${(buffer.length / 1024).toFixed(1)} KB, ${durationSec}s)`);
