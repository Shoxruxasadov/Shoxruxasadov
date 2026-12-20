// Keyboard sound for the typed hero word, made with Web Audio, so no sound files ship.
// Every keystroke is a short noise click, a low "thock" from the case and a quiet
// upstroke, with small random changes so a run of keys doesn't sound like a machine gun.
// It runs through a soft top cut, a short room and a gentle compressor, so it sits
// like a quiet laptop keyboard: soft, even and never sharp.
//
// Browsers only let a page play sound after the visitor clicks or presses a key,
// so the sound starts on the first click on the page unless the visitor turned it off.
//
// Shoxrux compared this with real recordings (Freesound "Mechanical Keyboards" by StavSounds,
// clicky and tactile) and with Earshot's keyboard/mechanical, and kept this one (2026-12-20).

export type KeyKind = "key" | "space" | "back";

const STORE_KEY = "typing-sound";

let ctx: AudioContext | null = null;
let out: AudioNode | null = null;
let noise: AudioBuffer | null = null;
let wanted = true;
let prefRead = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((fn) => fn());

function readPref() {
  if (prefRead) return;
  prefRead = true;
  try {
    wanted = localStorage.getItem(STORE_KEY) !== "off";
  } catch {
    // storage blocked: keep the default
  }
}

function userIsActive() {
  const activation = (navigator as Navigator & { userActivation?: { isActive: boolean } }).userActivation;
  return activation ? activation.isActive : true;
}

async function start() {
  if (!ctx) {
    if (!userIsActive()) return; // creating it now would only give a blocked, silent context
    const AudioCtx =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();
    ctx.addEventListener("statechange", emit);
    out = buildChain(ctx);
    noise = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.25), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state !== "running") await ctx.resume().catch(() => undefined);
  emit();
}

export function subscribeKeySound(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** True when keystrokes are audible right now. */
export function isKeySoundOn() {
  return wanted && ctx?.state === "running";
}

/** Call on any click or key press: starts the sound unless the visitor turned it off. */
export function armKeySound() {
  readPref();
  if (wanted && ctx?.state !== "running") void start();
}

/** The sound button. */
export function toggleKeySound() {
  readPref();
  if (isKeySoundOn()) {
    wanted = false;
    // let go of the speakers too, so the browser stops reporting that the page plays sound
    void ctx?.suspend();
  } else {
    wanted = true;
    void start();
  }
  try {
    localStorage.setItem(STORE_KEY, wanted ? "on" : "off");
  } catch {
    // storage blocked: the choice lasts for this visit
  }
  emit();
}

const vary = (value: number, amount: number) => value * (1 - amount + Math.random() * amount * 2);

/** Where every keystroke goes: a soft top cut and a short room, glued by a gentle compressor. */
function buildChain(audio: AudioContext) {
  const level = audio.createGain();
  level.gain.value = 0.3;
  level.connect(audio.destination);

  const glue = audio.createDynamicsCompressor();
  glue.threshold.value = -26;
  glue.knee.value = 14;
  glue.ratio.value = 3;
  glue.attack.value = 0.002;
  glue.release.value = 0.09;
  glue.connect(level);

  const tone = audio.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 6000;
  tone.Q.value = 0.4;
  tone.connect(glue);

  // a small room: 0.12 s of fading noise, mixed low, so the keys don't sound pasted on
  const room = audio.createConvolver();
  const length = Math.round(audio.sampleRate * 0.12);
  const impulse = audio.createBuffer(2, length, audio.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audio.sampleRate * 0.028));
  }
  room.buffer = impulse;
  const wet = audio.createGain();
  wet.gain.value = 0.1;
  room.connect(wet).connect(glue);

  const bus = audio.createGain();
  bus.connect(tone);
  bus.connect(room);
  return bus;
}

/** A band of noise: the click of the switch, or the clack of the keycap. */
function click(at: number, freq: number, q: number, gain: number, decay: number) {
  if (!ctx || !out || !noise) return;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  src.playbackRate.value = vary(1, 0.15);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = freq;
  filter.Q.value = q;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(gain, at + 0.0025);
  env.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  src.connect(filter).connect(env).connect(out);
  src.start(at, Math.random() * 0.2, decay + 0.02);
}

/** The low body of the key bottoming out. */
function thock(at: number, freq: number, gain: number, decay: number) {
  if (!ctx || !out) return;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq * 1.5, at);
  osc.frequency.exponentialRampToValueAtTime(freq, at + 0.016);
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(gain, at + 0.003);
  env.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  osc.connect(env).connect(out);
  osc.start(at);
  osc.stop(at + decay + 0.02);
}

export function playKey(kind: KeyKind = "key") {
  if (!wanted || !ctx || ctx.state !== "running") return;
  const at = ctx.currentTime + 0.004;
  const loud = vary(1, 0.1);

  if (kind === "space") {
    click(at, vary(2000, 0.1), 0.8, 0.34 * loud, 0.026);
    click(at, vary(470, 0.1), 1.8, 0.42 * loud, 0.05);
    thock(at, vary(112, 0.06), 0.4 * loud, 0.075);
    click(at + vary(0.09, 0.15), vary(1500, 0.1), 1.2, 0.08 * loud, 0.025);
    return;
  }

  const back = kind === "back";
  click(at, vary(back ? 2450 : 2850, 0.1), 0.7, (back ? 0.46 : 0.42) * loud, vary(0.014, 0.15));
  click(at, vary(back ? 680 : 800, 0.1), 1.6, 0.26 * loud, 0.034);
  thock(at, vary(back ? 150 : 175, 0.08), 0.26 * loud, 0.045);
  click(at + vary(0.07, 0.2), vary(3200, 0.1), 1, 0.06 * loud, 0.012);
}
