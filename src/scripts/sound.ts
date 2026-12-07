// All sounds are synthesised with Web Audio, so there are no audio files to manage.
const STORAGE_KEY = 'deira-muted';
let context: AudioContext | undefined;

export function isMuted() {
  try { return localStorage.getItem(STORAGE_KEY) === 'true'; } catch { return false; }
}

export function setMuted(muted: boolean) {
  try { localStorage.setItem(STORAGE_KEY, String(muted)); } catch { /* Sound still works without storage. */ }
  if (muted) void context?.suspend();
}

function audio() {
  if (isMuted() || !('AudioContext' in window)) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') void context.resume();
  return context;
}

// A short burst of filtered noise: the building block for both sounds.
function noise(ctx: AudioContext, start: number, length: number, frequency: number, volume: number) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    samples[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / samples.length);
  }
  const source = new AudioBufferSourceNode(ctx, { buffer });
  const filter = new BiquadFilterNode(ctx, { type: 'bandpass', frequency, Q: 1.2 });
  const gain = new GainNode(ctx, { gain: volume });
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(start);
}

export function playTick() {
  const ctx = audio();
  if (ctx) noise(ctx, ctx.currentTime, .03, 2600, .25);
}

/** Pencil scratching for roughly `seconds`. */
export function playPencil(seconds: number) {
  const ctx = audio();
  if (!ctx) return;
  for (let at = 0; at < seconds; at += .07 + Math.random() * .05) {
    noise(ctx, ctx.currentTime + at, .06 + Math.random() * .05, 3000 + Math.random() * 2500, .12);
  }
}

/** A soft paper swish. */
export function playPageTurn() {
  const ctx = audio();
  if (!ctx) return;
  noise(ctx, ctx.currentTime, .35, 1400, .22);
  noise(ctx, ctx.currentTime + .22, .18, 2600, .14);
}
