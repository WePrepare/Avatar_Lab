import { LazyAvatarController } from '@lib/avatar/LazyAvatarController';
import { getSharedWav2ArkitEngine } from '@lib/audio/wav2arkit/inferenceEngine';
import { ARKIT_BLENDSHAPE_NAMES, applyMouthGain, createNeutralWeights } from '@lib/constants/arkit';

const FPS = 30;
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const log = (m: string) => ($('status').textContent = m);

let controller: LazyAvatarController | null = null;
let ctx: AudioContext | null = null;
let raf = 0;
const engine = getSharedWav2ArkitEngine();

function loadAvatar(name: string) {
  controller?.dispose();
  $('speak').setAttribute('disabled', '');
  $('speaktext').setAttribute('disabled', '');
  log(`loading ${name}...`);
  controller = new LazyAvatarController($('avatar') as HTMLDivElement, `/avatars/${name}.zip`, {
    backgroundColor: '#111111',
    onLoadProgress: (p) => log(`loading ${name}... ${Math.round(p * 100)}%`),
    onReady: async () => {
      controller!.enableLiveBlendshapes();
      log('loading lip-sync model...');
      await engine.warmup();
      $('speak').removeAttribute('disabled');
      $('speaktext').removeAttribute('disabled');
      log('ready');
    },
    onError: (e) => log('error: ' + e.message),
  });
}

/** Decode to 16 kHz mono and run the whole clip through wav2arkit ahead of playback. */
async function computeFrames(buf: ArrayBuffer): Promise<Float32Array[]> {
  const dctx = new AudioContext({ sampleRate: 16000 });
  const audio = await dctx.decodeAudioData(buf.slice(0));
  await dctx.close();
  const pcm = audio.getChannelData(0);
  // Whole clip in ~6 s windows (the model takes any length; windows bound memory/time).
  const win = 16000 * 6;
  const out: Float32Array[] = [];
  for (let i = 0; i < pcm.length; i += win) {
    const frames = await engine.run(pcm.subarray(i, Math.min(i + win, pcm.length)));
    out.push(...frames.map((f) => f.slice()));
  }
  return out;
}

function weightsAt(frames: Float32Array[], t: number): Record<string, number> {
  const pos = Math.max(0, t * FPS);
  const i = Math.min(frames.length - 1, Math.floor(pos));
  const j = Math.min(frames.length - 1, i + 1);
  const k = pos - Math.floor(pos);
  const w: Record<string, number> = {};
  for (let n = 0; n < ARKIT_BLENDSHAPE_NAMES.length; n++) {
    w[ARKIT_BLENDSHAPE_NAMES[n]] = (frames[i][n] ?? 0) * (1 - k) + (frames[j][n] ?? 0) * k;
  }
  applyMouthGain(w);
  // Wide-open mouths expose the head model's weakest area (no tongue or teeth), so scale the mouth/jaw down.
  const scale = Number($<HTMLInputElement>('mouth').value) / 100;
  for (const k of Object.keys(w)) if (k.startsWith('mouth') || k.startsWith('jaw')) w[k] *= scale;
  return w;
}

$('mouth').addEventListener('input', () => ($('mv').textContent = $<HTMLInputElement>('mouth').value));

async function speak(buf: ArrayBuffer) {
  cancelAnimationFrame(raf);
  ctx ??= new AudioContext();
  await ctx.resume();
  log('preparing lip-sync...');
  const t0 = performance.now();
  const frames = await computeFrames(buf);
  const prep = Math.round(performance.now() - t0);

  const audioBuf = await ctx.decodeAudioData(buf.slice(0));
  const src = ctx.createBufferSource();
  src.buffer = audioBuf;
  src.connect(ctx.destination);
  const startAt = ctx.currentTime + 0.05;
  src.start(startAt);
  controller?.setChatState('Responding');
  log(`speaking (lip-sync prepared in ${prep} ms)`);

  const onSlider = () => ($('dv').textContent = $<HTMLInputElement>('delay').value);
  $('delay').addEventListener('input', onSlider);
  let prev: Record<string, number> = {};
  const tick = () => {
    // Audio clock is the single source of truth, so the mouth cannot drift.
    // Sound reaches the speakers outputLatency seconds after the audio clock says it played.
    const outLatency = ctx!.outputLatency || ctx!.baseLatency || 0;
    const t = ctx!.currentTime - startAt - outLatency + Number($<HTMLInputElement>('delay').value) / 1000;
    if (t > audioBuf.duration + 0.1) {
      controller?.updateBlendshapes(createNeutralWeights());
      controller?.setChatState('Idle');
      $('delay').removeEventListener('input', onSlider);
      log('ready');
      return;
    }
    if (t >= 0) {
      const w = weightsAt(frames, t);
      // light exponential smoothing so the mouth does not flicker between frames
      for (const k of Object.keys(w)) w[k] = prev[k] === undefined ? w[k] : prev[k] * 0.35 + w[k] * 0.65;
      prev = w;
      controller?.updateBlendshapes(w);
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}

$('speaktext').addEventListener('click', async () => {
  const text = $<HTMLTextAreaElement>('text').value.trim();
  if (!text) return;
  log('generating voice...');
  const r = await fetch('/tts', { method: 'POST', body: JSON.stringify({ text, voice: $<HTMLSelectElement>('voice').value }) });
  if (!r.ok) return log('voice error: ' + (await r.text()));
  await speak(await r.arrayBuffer());
});
$('preset').addEventListener('change', (e) => loadAvatar((e.target as HTMLSelectElement).value));
$('speak').addEventListener('click', async () => speak(await (await fetch('/test.wav')).arrayBuffer()));
$<HTMLInputElement>('file').addEventListener('change', async (e) => {
  const f = (e.target as HTMLInputElement).files?.[0];
  if (f) speak(await f.arrayBuffer());
});
fetch('/avatars.json').then((r) => r.json()).then((names: string[]) => {
  const first = names[0];
  $('preset').innerHTML = names.map((n) => `<option>${n}</option>`).join('');
  ($('preset') as HTMLSelectElement).value = first;
  loadAvatar(first);
});

(window as any).__lab = { computeFrames, engine };
