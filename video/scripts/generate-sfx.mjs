import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SR = 48000;
const OUT_DIR = path.resolve(__dirname, '../public/sfx');
fs.mkdirSync(OUT_DIR, { recursive: true });

function resolveFfmpegBin() {
  const candidates = [
    path.resolve(
      __dirname,
      '../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
    ),
    path.resolve(
      __dirname,
      '../node_modules/@remotion/compositor-darwin-arm64/ffmpeg'
    ),
    path.resolve(
      __dirname,
      '../node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg'
    ),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return 'ffmpeg';
}

const FFMPEG_BIN = resolveFfmpegBin();

// Pure-JS Biquad IIR Filter (lowpass / highpass / bandpass)
function biquadChannel(input, type, freq, q = 0.707) {
  const out = new Float32Array(input.length);
  const w0 = (2 * Math.PI * freq) / SR;
  const cosW0 = Math.cos(w0);
  const sinW0 = Math.sin(w0);
  const alpha = sinW0 / (2 * q);

  let b0 = 1;
  let b1 = 0;
  let b2 = 0;
  let a0 = 1 + alpha;
  let a1 = -2 * cosW0;
  let a2 = 1 - alpha;

  if (type === 'lowpass') {
    b0 = (1 - cosW0) / 2;
    b1 = 1 - cosW0;
    b2 = (1 - cosW0) / 2;
  } else if (type === 'highpass') {
    b0 = (1 + cosW0) / 2;
    b1 = -(1 + cosW0);
    b2 = (1 + cosW0) / 2;
  } else if (type === 'bandpass') {
    b0 = alpha;
    b1 = 0;
    b2 = -alpha;
  }

  const nb0 = b0 / a0;
  const nb1 = b1 / a0;
  const nb2 = b2 / a0;
  const na1 = a1 / a0;
  const na2 = a2 / a0;

  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;

  for (let i = 0; i < input.length; i++) {
    const x0 = input[i];
    const y0 = nb0 * x0 + nb1 * x1 + nb2 * x2 - na1 * y1 - na2 * y2;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
    out[i] = y0;
  }
  return out;
}

// Pure-JS Multi-tap Stereo Cinema Reverb / Echo
function applyStereoSpace(L, R, tapsMs, wetMix = 0.25) {
  const n = L.length;
  const outL = new Float32Array(n);
  const outR = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    let wetL = 0;
    let wetR = 0;
    for (let t = 0; t < tapsMs.length; t++) {
      const [msL, msR, gain] = tapsMs[t];
      const dL = Math.floor((msL / 1000) * SR);
      const dR = Math.floor((msR / 1000) * SR);
      if (i >= dL) wetL += L[i - dL] * gain;
      if (i >= dR) wetR += R[i - dR] * gain;
    }
    // Slight cross-feed for wide cinema hall tail
    outL[i] = Math.tanh((L[i] + wetL * wetMix + wetR * wetMix * 0.35) * 0.95);
    outR[i] = Math.tanh((R[i] + wetR * wetMix + wetL * wetMix * 0.35) * 0.95);
  }
  return [outL, outR];
}

function writeStereoWav(filePath, left, right) {
  const numSamples = left.length;
  const dataSize = numSamples * 4;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(2, 22);
  buffer.writeUInt32LE(SR, 24);
  buffer.writeUInt32LE(SR * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-0.98, Math.min(0.98, left[i]));
    const r = Math.max(-0.98, Math.min(0.98, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buffer.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(filePath, buffer);
}

function encodeMp3(filename, left, right) {
  const wavPath = path.join(OUT_DIR, `${filename}.wav`);
  const mp3Path = path.join(OUT_DIR, `${filename}.mp3`);
  writeStereoWav(wavPath, left, right);
  execFileSync(
    FFMPEG_BIN,
    ['-y', '-i', wavPath, '-c:a', 'libmp3lame', '-b:a', '192k', mp3Path],
    { stdio: 'ignore' }
  );
  fs.unlinkSync(wavPath);
}

function createRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 4294967296) * 2 - 1;
  };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// 1. Cinematic Ambient Score Generator (15.5s opening & 32.5s full film)
function generateScore(filename, durationSec, isFullFilm) {
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);
  const rng = createRng(isFullFilm ? 4242 : 2026);

  const freqs = [73.42, 110.0, 174.61, 220.0, 261.63, 329.63, 392.0];
  const bellNotes = isFullFilm
    ? [
        [2.2, 587.33],
        [4.0, 659.25],
        [6.4, 440.0],
        [9.2, 523.25],
        [12.4, 659.25],
        [15.6, 587.33],
        [18.8, 440.0],
        [22.4, 698.46],
        [26.2, 587.33],
      ]
    : [
        [2.0, 587.33],
        [4.2, 659.25],
        [6.8, 440.0],
        [9.5, 523.25],
        [11.8, 659.25],
      ];

  let lpNoise = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const fadeIn = smoothstep(0.0, 1.2, t);
    const fadeOut = 1 - smoothstep(durationSec - 2.2, durationSec, t);
    const env = fadeIn * fadeOut;

    const breath = 0.72 + 0.28 * Math.sin(2 * Math.PI * 0.14 * t);
    const shimmer = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.08 * t + 1.1);

    const sub =
      Math.sin(2 * Math.PI * freqs[0] * t) * 0.26 +
      Math.sin(2 * Math.PI * (freqs[0] * 2) * t) * 0.07 +
      Math.sin(2 * Math.PI * freqs[1] * t) * 0.13;

    let padL = 0;
    let padR = 0;
    for (let k = 2; k < freqs.length; k++) {
      const f = freqs[k];
      const detune = (k % 2 === 0 ? 1 : -1) * 0.35;
      const weight = k === 5 || k === 6 ? shimmer * 0.065 : 0.085;
      const shift =
        isFullFilm && t > 11.5 && t < 25.5
          ? k === 2
            ? 1.12246
            : 1.0
          : 1.0;
      padL +=
        Math.sin(2 * Math.PI * (f * shift + detune) * t + k * 0.7) * weight;
      padR +=
        Math.sin(2 * Math.PI * (f * shift - detune) * t + k * 1.1) * weight;
    }

    let bellL = 0;
    let bellR = 0;
    for (let b = 0; b < bellNotes.length; b++) {
      const [bt, bf] = bellNotes[b];
      const dt = t - bt;
      if (dt >= 0 && dt < 2.8) {
        const bEnv = smoothstep(0, 0.015, dt) * Math.exp(-dt * 1.75);
        const tone =
          (Math.sin(2 * Math.PI * bf * dt) * 0.72 +
            Math.sin(2 * Math.PI * bf * 2 * dt) * 0.14) *
          bEnv *
          0.11;
        const pan = b % 2 === 0 ? 0.65 : 0.35;
        bellL += tone * (1 - pan * 0.35);
        bellR += tone * (0.65 + pan * 0.35);
      }
    }

    const pulseActive = isFullFilm
      ? smoothstep(5.0, 7.0, t) * (1 - smoothstep(25.5, 27.5, t))
      : smoothstep(2.2, 3.8, t) * (1 - smoothstep(11.8, 13.8, t));
    const beatPhase = (t * 1.5) % 1;
    const beatEnv = Math.exp(-beatPhase * 7.8) * pulseActive;
    const pulse = Math.sin(2 * Math.PI * 55 * t) * beatEnv * 0.16;

    lpNoise = lpNoise * 0.94 + rng() * 0.06;
    const air = lpNoise * 0.016;

    L[i] = (sub + padL * breath + bellL + pulse + air) * env * 0.9;
    R[i] = (sub + padR * breath + bellR + pulse + air) * env * 0.9;
  }

  L = biquadChannel(L, 'lowpass', 3600);
  R = biquadChannel(R, 'lowpass', 3600);
  [L, R] = applyStereoSpace(
    L,
    R,
    [
      [48, 63, 0.42],
      [96, 121, 0.28],
      [172, 205, 0.16],
    ],
    0.34
  );

  encodeMp3(filename, L, R);
}

// 2. 35mm Film Reel Leader Ticks + Countdown Sync Pip
function generateFilmReel() {
  const durationSec = 2.2;
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);
  const rng = createRng(701);

  const clickTimes = [0.06, 0.22, 0.38, 0.54, 0.7, 0.86, 1.02, 1.18, 1.34, 1.5];
  const pipTimes = [0.05, 0.62, 1.22];
  let lp = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = smoothstep(0, 0.1, t) * (1 - smoothstep(1.65, 2.2, t));
    lp = lp * 0.86 + rng() * 0.14;
    let sample = lp * 0.055 * env;

    for (const ct of clickTimes) {
      const dt = t - ct;
      if (dt >= 0 && dt < 0.032) {
        const cEnv = Math.exp(-dt * 180);
        sample +=
          (Math.sin(2 * Math.PI * 1450 * dt) * 0.35 + rng() * 0.45) *
          cEnv *
          0.68;
      }
    }

    for (const pt of pipTimes) {
      const dt = t - pt;
      if (dt >= 0 && dt < 0.055) {
        const pEnv = smoothstep(0, 0.004, dt) * Math.exp(-dt * 42);
        sample += Math.sin(2 * Math.PI * 980 * dt) * pEnv * 0.15;
      }
    }

    L[i] = sample * 0.9;
    R[i] = sample * 0.85;
  }

  L = biquadChannel(biquadChannel(L, 'highpass', 180), 'lowpass', 6500);
  R = biquadChannel(biquadChannel(R, 'highpass', 180), 'lowpass', 6500);
  encodeMp3('sfx-film-reel', L, R);
}

// 3. Cinema Tension Riser Swell
function generateRiserSwell() {
  const durationSec = 1.4;
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);
  const rng = createRng(512);
  let lpL = 0;
  let lpR = 0;
  let phase = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const p = t / durationSec;
    const env = Math.pow(p, 2.1) * (1 - smoothstep(1.28, 1.4, t));
    const freq = 95 + 340 * Math.pow(p, 2.4);
    phase += (2 * Math.PI * freq) / SR;

    const alpha = 0.02 + 0.32 * p;
    lpL = lpL * (1 - alpha) + rng() * alpha;
    lpR = lpR * (1 - alpha) + rng() * alpha;

    const harmonic = Math.sin(phase) * 0.24 + Math.sin(phase * 1.5) * 0.1;
    L[i] = (lpL * 1.2 + harmonic) * env * 0.85;
    R[i] = (lpR * 1.2 + harmonic) * env * 0.85;
  }

  L = biquadChannel(L, 'lowpass', 4800);
  R = biquadChannel(R, 'lowpass', 4800);
  [L, R] = applyStereoSpace(L, R, [[32, 48, 0.35]], 0.25);
  encodeMp3('sfx-riser-swell', L, R);
}

// 4. Deep Sub-Bass Cinema Boom / Drop
function generateBoomDrop() {
  const durationSec = 2.6;
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);
  const rng = createRng(991);
  let phase = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 34 + 115 * Math.exp(-t * 14);
    phase += (2 * Math.PI * freq) / SR;
    const subEnv = smoothstep(0, 0.018, t) * Math.exp(-t * 1.85);
    const punch = Math.sin(phase) * subEnv * 0.92;
    const crunch = Math.tanh(rng() * 1.4) * Math.exp(-t * 28) * 0.32;
    const tail = Math.sin(2 * Math.PI * 68 * t) * Math.exp(-t * 2.4) * 0.18;

    L[i] = punch + crunch + tail;
    R[i] = punch + crunch * 0.9 + tail;
  }

  L = biquadChannel(L, 'lowpass', 2400);
  R = biquadChannel(R, 'lowpass', 2400);
  [L, R] = applyStereoSpace(L, R, [[38, 52, 0.36]], 0.28);
  encodeMp3('sfx-boom-drop', L, R);
}

// 5. Cinematic Airy Stereo Whoosh
function generateWhoosh() {
  const durationSec = 1.1;
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);
  const rng = createRng(303);
  let lpL = 0;
  let lpR = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const peak = 0.42;
    const env =
      t < peak ? smoothstep(0, peak, t) : Math.exp(-(t - peak) * 5.4);
    const alpha =
      0.03 + 0.25 * Math.sin(Math.min(Math.PI, (t / durationSec) * Math.PI));
    lpL = lpL * (1 - alpha) + rng() * alpha;
    lpR = lpR * (1 - alpha) + rng() * alpha;
    const tone =
      Math.sin(2 * Math.PI * (140 + 260 * (t / durationSec)) * t) * 0.08;
    const pan =
      0.5 + 0.4 * Math.sin(Math.PI * (t / durationSec) - Math.PI / 2);

    L[i] = (lpL * 1.6 + tone) * env * (1.15 - pan * 0.3);
    R[i] = (lpR * 1.6 + tone) * env * (0.85 + pan * 0.3);
  }

  L = biquadChannel(L, 'bandpass', 900, 0.9);
  R = biquadChannel(R, 'bandpass', 900, 0.9);
  [L, R] = applyStereoSpace(L, R, [[28, 42, 0.3]], 0.25);
  encodeMp3('sfx-whoosh-cinematic', L, R);
}

// 6. Glassy UI / Digital Chime
function generateUiChime() {
  const durationSec = 0.95;
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env1 = smoothstep(0, 0.006, t) * Math.exp(-t * 5.2);
    const env2 =
      smoothstep(0.05, 0.06, t) * Math.exp(-Math.max(0, t - 0.05) * 4.5);
    const bell1 =
      Math.sin(2 * Math.PI * 880 * t) * 0.38 +
      Math.sin(2 * Math.PI * 1760 * t) * 0.12;
    const bell2 =
      Math.sin(2 * Math.PI * 1318.5 * t) * 0.34 +
      Math.sin(2 * Math.PI * 2637 * t) * 0.08;

    L[i] = bell1 * env1 + bell2 * env2 * 0.8;
    R[i] = bell1 * env1 * 0.8 + bell2 * env2;
  }

  [L, R] = applyStereoSpace(
    L,
    R,
    [
      [32, 47, 0.36],
      [68, 84, 0.22],
    ],
    0.26
  );
  encodeMp3('sfx-ui-chime', L, R);
}

// 7. Crisp Cinema Camera Shutter
function generateShutter() {
  const durationSec = 0.45;
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);
  const rng = createRng(808);

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const snap1 =
      (t < 0.025 ? Math.exp(-t * 170) : 0) *
      (rng() * 0.65 + Math.sin(2 * Math.PI * 2200 * t) * 0.35);
    const snap2 =
      (t > 0.055 && t < 0.095 ? Math.exp(-(t - 0.055) * 160) : 0) *
      (rng() * 0.55 + Math.sin(2 * Math.PI * 1650 * t) * 0.35);
    const s = (snap1 + snap2) * 0.92;
    L[i] = s;
    R[i] = s * 0.95;
  }

  L = biquadChannel(L, 'highpass', 350);
  R = biquadChannel(R, 'highpass', 350);
  [L, R] = applyStereoSpace(L, R, [[18, 25, 0.2]], 0.16);
  encodeMp3('sfx-camera-shutter', L, R);
}

// 8. Warm Resonant Final Resolve Chord
function generateFinalResolve() {
  const durationSec = 3.2;
  const n = Math.floor(durationSec * SR);
  let L = new Float32Array(n);
  let R = new Float32Array(n);
  const chord = [146.83, 220.0, 329.63, 369.99, 440.0];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = smoothstep(0, 0.04, t) * Math.exp(-t * 1.15);
    let sL = 0;
    let sR = 0;
    for (let k = 0; k < chord.length; k++) {
      const f = chord[k];
      sL += Math.sin(2 * Math.PI * (f + 0.25) * t) * 0.16;
      sR += Math.sin(2 * Math.PI * (f - 0.25) * t) * 0.16;
    }
    const sub =
      Math.sin(2 * Math.PI * 73.42 * t) * Math.exp(-t * 1.4) * 0.34;
    L[i] = (sL + sub) * env;
    R[i] = (sR + sub) * env;
  }

  L = biquadChannel(L, 'lowpass', 4500);
  R = biquadChannel(R, 'lowpass', 4500);
  [L, R] = applyStereoSpace(
    L,
    R,
    [
      [52, 71, 0.42],
      [104, 138, 0.26],
    ],
    0.34
  );
  encodeMp3('sfx-final-resolve', L, R);
}

console.log(`Using ffmpeg: ${FFMPEG_BIN}`);
generateScore('cinema-drone-opening', 15.5, false);
generateScore('cinema-score-film', 32.5, true);
generateFilmReel();
generateRiserSwell();
generateBoomDrop();
generateWhoosh();
generateUiChime();
generateShutter();
generateFinalResolve();

console.log('Generated all 9 cinematic SFX & score assets in video/public/sfx');
