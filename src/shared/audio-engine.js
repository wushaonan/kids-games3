let audioCtx;
let masterGain;
let initialized = false;

function createContext() {
  if (audioCtx) return audioCtx;

  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor) return null;

  audioCtx = new AudioContextCtor();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.28;
  masterGain.connect(audioCtx.destination);
  return audioCtx;
}

function ensureContext() {
  const ctx = createContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function init() {
  if (initialized) return;

  const unlock = () => {
    ensureContext();
  };

  document.addEventListener('pointerdown', unlock, { once: true, passive: true });
  document.addEventListener('touchend', unlock, { once: true, passive: true });
  initialized = true;
}

function setVolume(value) {
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;
  const next = Math.max(0, Math.min(1, value));
  masterGain.gain.setTargetAtTime(next, ctx.currentTime, 0.03);
}

function tone(freq, duration = 0.18, type = 'sine', volume = 0.22, start = 0) {
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t = ctx.currentTime + start;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.01, t + duration);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(t);
  osc.stop(t + duration);
}

function playPop() {
  const ctx = ensureContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.05);
  osc.frequency.exponentialRampToValueAtTime(410, ctx.currentTime + 0.13);
  gain.gain.setValueAtTime(0.24, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.15);
}

function playSuccess() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
    tone(freq, 0.28, 'sine', 0.2, index * 0.09);
  });
}

function playGentle() {
  tone(392, 0.16, 'triangle', 0.16);
  tone(523.25, 0.22, 'triangle', 0.13, 0.09);
}

function playNote(freq, dur = 0.3) {
  tone(freq, dur, 'sine', 0.2);
}

const animals = {
  cat: [520, 640, 580],
  dog: [260, 220, 260],
  duck: [420, 380, 430],
  cow: [190, 155, 180],
  sheep: [300, 360, 320],
  bird: [920, 1120, 860]
};

function playAnimal(type) {
  const notes = animals[type] || animals.cat;
  notes.forEach((freq, index) => {
    tone(freq, 0.16, index % 2 ? 'square' : 'triangle', 0.14, index * 0.13);
  });
}

export const audio = {
  init,
  playPop,
  playSuccess,
  playGentle,
  playAnimal,
  playNote,
  setVolume
};
