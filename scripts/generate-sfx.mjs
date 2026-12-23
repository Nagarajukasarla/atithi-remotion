import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "public", "sfx");
const SAMPLE_RATE = 44100;

fs.mkdirSync(OUT_DIR, { recursive: true });

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const dataByteLength = numSamples * 2;
  const buffer = Buffer.alloc(44 + dataByteLength);

  // RIFF header
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataByteLength, 4);
  buffer.write("WAVE", 8);

  // fmt chunk
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(1, 22); // mono
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28); // byte rate
  buffer.writeUInt16LE(2, 32); // block align
  buffer.writeUInt16LE(16, 34); // bits per sample

  // data chunk
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataByteLength, 40);

  let peak = 0;
  for (let i = 0; i < numSamples; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > peak) peak = abs;
  }
  const scale = peak > 0.92 ? 0.92 / peak : 1.0;

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i] * scale));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }

  const outPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(outPath, buffer);
  console.log(`Generated ${outPath} (${numSamples} samples, ${(numSamples / SAMPLE_RATE).toFixed(2)}s)`);
}

function seededNoise(seed) {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return (s / 0xffffffff) * 2 - 1;
  };
}

// 1. whoosh.wav — Filtered white-noise sweep (0.35s, exponential rise & fall)
function makeWhoosh() {
  const dur = 0.35;
  const n = Math.floor(dur * SAMPLE_RATE);
  const rand = seededNoise(1001);
  const out = new Float64Array(n);
  let lp = 0;
  let hpPrev = 0;
  let hpOut = 0;

  for (let i = 0; i < n; i++) {
    const u = i / n;
    // Exponential rise and fall envelope
    const env = u < 0.45 ? Math.pow(u / 0.45, 2.0) : Math.pow((1 - u) / 0.55, 2.2);
    // Sweeping low-pass cutoff coefficient
    const alpha = 0.04 + 0.24 * Math.sin(Math.PI * u);
    const raw = rand();
    lp += alpha * (raw - lp);
    // Subtle high-pass to remove sub-rumble mud
    hpOut = 0.96 * (hpOut + lp - hpPrev);
    hpPrev = lp;
    out[i] = hpOut * env * 0.95;
  }
  writeWav("whoosh.wav", out);
}

// 2. pop.wav — Crisp pitch-drop sine blip (0.12s, 800Hz -> 300Hz)
function makePop() {
  const dur = 0.12;
  const n = Math.floor(dur * SAMPLE_RATE);
  const out = new Float64Array(n);
  let phase = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const u = i / n;
    const freq = 300 + 500 * Math.exp(-t * 28);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.004);
    const decay = Math.pow(1 - u, 2.2);
    out[i] = Math.sin(phase) * attack * decay * 0.85;
  }
  writeWav("pop.wav", out);
}

// 3. error-buzz.wav — Short low-mid dissonant double-pulse (0.25s, 150Hz + 165Hz)
function makeErrorBuzz() {
  const dur = 0.25;
  const n = Math.floor(dur * SAMPLE_RATE);
  const out = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    // Two distinct pulses: [0..0.10s] and [0.13..0.25s]
    let env = 0;
    if (t < 0.10) {
      env = Math.min(1, t / 0.005) * Math.exp(-t * 22);
    } else if (t >= 0.125) {
      const tp = t - 0.125;
      env = Math.min(1, tp / 0.005) * Math.exp(-tp * 18);
    }
    const wave =
      Math.sin(2 * Math.PI * 150 * t) * 0.55 +
      Math.sin(2 * Math.PI * 165 * t) * 0.55 +
      Math.sin(2 * Math.PI * 300 * t) * 0.2;
    out[i] = wave * env * 0.65;
  }
  writeWav("error-buzz.wav", out);
}

// 4. tick.wav — Ultra-short metallic click (0.05s, 1800Hz)
function makeTick() {
  const dur = 0.05;
  const n = Math.floor(dur * SAMPLE_RATE);
  const out = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.0015);
    const decay = Math.exp(-t * 110);
    const wave =
      Math.sin(2 * Math.PI * 1800 * t) * 0.7 +
      Math.sin(2 * Math.PI * 3240 * t) * 0.3;
    out[i] = wave * attack * decay * 0.85;
  }
  writeWav("tick.wav", out);
}

// 5. impact-boom.wav — Deep cinematic sub-bass drop + shimmer (0.8s, 110Hz -> 35Hz + harmonic sparkle)
function makeImpactBoom() {
  const dur = 0.8;
  const n = Math.floor(dur * SAMPLE_RATE);
  const out = new Float64Array(n);
  let subPhase = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const subFreq = 35 + 75 * Math.exp(-t * 6.5);
    subPhase += (2 * Math.PI * subFreq) / SAMPLE_RATE;

    const subEnv = Math.min(1, t / 0.01) * Math.exp(-t * 3.4);
    const sub = Math.sin(subPhase) * subEnv * 0.82;

    // Harmonic sparkle (C5 + G5 + C6 shimmer)
    const shimmerEnv = Math.min(1, t / 0.015) * Math.exp(-t * 2.8);
    const shimmer =
      (Math.sin(2 * Math.PI * 523.25 * t) * 0.38 +
        Math.sin(2 * Math.PI * 783.99 * t) * 0.30 +
        Math.sin(2 * Math.PI * 1046.5 * t) * 0.24 +
        Math.sin(2 * Math.PI * 1567.98 * t) * 0.14) *
      shimmerEnv *
      0.32;

    out[i] = sub + shimmer;
  }
  writeWav("impact-boom.wav", out);
}

// 6. chime-success.wav — Warm ascending major triad arpeggio (0.6s, C5–E5–G5–C6)
function makeChimeSuccess() {
  const dur = 0.6;
  const n = Math.floor(dur * SAMPLE_RATE);
  const out = new Float64Array(n);
  const notes = [
    { start: 0.0, freq: 523.25 }, // C5
    { start: 0.08, freq: 659.25 }, // E5
    { start: 0.16, freq: 783.99 }, // G5
    { start: 0.24, freq: 1046.5 }, // C6
  ];

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (const note of notes) {
      if (t >= note.start) {
        const dt = t - note.start;
        const env = Math.min(1, dt / 0.008) * Math.exp(-dt * 6.5);
        sum +=
          (Math.sin(2 * Math.PI * note.freq * dt) * 0.72 +
            Math.sin(2 * Math.PI * note.freq * 2 * dt) * 0.18) *
          env;
      }
    }
    const tailFade = t > 0.5 ? Math.max(0, (dur - t) / 0.1) : 1;
    out[i] = sum * 0.36 * tailFade;
  }
  writeWav("chime-success.wav", out);
}

// ============================================================================
// V4 Light-Mode Editorial SaaS SFX (output to public/sfx/v4/)
// ============================================================================

function makePaperSwipeV4() {
  const dur = 0.28;
  const len = Math.floor(SAMPLE_RATE * dur);
  const rand = seededNoise(4041);
  const out = new Float32Array(len);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.3;
    const raw = rand();
    const cutoffHz = 550 + norm * 1650;
    const alphaLp = Math.min(0.45, (2 * Math.PI * cutoffHz) / SAMPLE_RATE);
    lp = lp + alphaLp * (raw - lp);
    hp = 0.92 * (hp + lp - prev);
    prev = lp;
    out[i] = hp * env * 0.48;
  }
  writeWav("v4/paper-swipe.wav", out);
}

function makeUiPopV4() {
  const dur = 0.1;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 420 + 300 * Math.exp(-t * 38);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.sin(Math.min(1, t / 0.008) * (Math.PI / 2)) * Math.exp(-t * 34);
    const tone = Math.sin(phase) * 0.8 + Math.sin(phase * 2) * 0.18;
    out[i] = tone * env * 0.42;
  }
  writeWav("v4/ui-pop.wav", out);
}

function makeAlertThudV4() {
  const dur = 0.22;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 58 + 92 * Math.exp(-t * 30);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const thumpEnv = Math.sin(Math.min(1, t / 0.005) * (Math.PI / 2)) * Math.exp(-t * 17);
    const click = Math.exp(-t * 160) * Math.sin(2 * Math.PI * 320 * t) * 0.35;
    out[i] = (Math.sin(phase) * thumpEnv * 0.62 + click * 0.35);
  }
  writeWav("v4/alert-thud.wav", out);
}

function makeCounterClickV4() {
  const dur = 0.04;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.sin(Math.min(1, t / 0.002) * (Math.PI / 2)) * Math.exp(-t * 115);
    const tone =
      Math.sin(2 * Math.PI * 1450 * t) * 0.55 +
      Math.sin(2 * Math.PI * 2280 * t) * 0.35;
    out[i] = tone * env * 0.45;
  }
  writeWav("v4/counter-click.wav", out);
}

function makeBrandSwellV4() {
  const dur = 0.75;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  const freqs = [110, 165, 220, 329.63, 440, 659.25];
  const weights = [0.34, 0.22, 0.2, 0.14, 0.12, 0.08];
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const rise = Math.min(1, t / 0.16);
    const env = Math.sin(rise * (Math.PI / 2)) * Math.exp(-Math.max(0, t - 0.16) * 3.8);
    let sample = 0;
    for (let k = 0; k < freqs.length; k++) {
      sample += Math.sin(2 * Math.PI * freqs[k] * t) * weights[k];
    }
    const tailFade = t > 0.65 ? Math.max(0, (dur - t) / 0.1) : 1;
    out[i] = sample * env * 0.52 * tailFade;
  }
  writeWav("v4/brand-swell.wav", out);
}

function makeCtaSparkleV4() {
  const dur = 0.55;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  const notes = [523.25, 659.25, 783.99, 1174.66]; // C5, E5, G5, D6
  const offsets = [0, 0.055, 0.11, 0.17];
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (let n = 0; n < notes.length; n++) {
      const nt = t - offsets[n];
      if (nt >= 0) {
        const attack = Math.min(1, nt / 0.008);
        const env = attack * Math.exp(-nt * 6.8);
        sum +=
          (Math.sin(2 * Math.PI * notes[n] * nt) * 0.7 +
            Math.sin(2 * Math.PI * notes[n] * 2 * nt) * 0.2) *
          env;
      }
    }
    const tailFade = t > 0.45 ? Math.max(0, (dur - t) / 0.1) : 1;
    out[i] = sum * 0.34 * tailFade;
  }
  writeWav("v4/cta-sparkle.wav", out);
}

makeWhoosh();
makePop();
makeErrorBuzz();
makeTick();
makeImpactBoom();
makeChimeSuccess();

fs.mkdirSync(path.join(OUT_DIR, "v4"), { recursive: true });
makePaperSwipeV4();
makeUiPopV4();
makeAlertThudV4();
makeCounterClickV4();
makeBrandSwellV4();
makeCtaSparkleV4();
