// Pronunciation: recorded (or pre-generated) audio files first, Web Speech API (de-DE) as fallback.
// Several voices take turns (HVPT idea: hearing the same phrase from different speakers).
// The app must work with no recording, no voice and no network.

// ---------- Web Speech API ----------

let germanVoices: SpeechSynthesisVoice[] = [];
let voicesLoaded = false;

function pickVoices(): void {
  if (!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  if (voices.length === 0) return;
  voicesLoaded = true;
  const de = voices.filter((v) => v.lang.replace('_', '-') === 'de-DE');
  const pool = de.length ? de : voices.filter((v) => v.lang.toLowerCase().startsWith('de'));
  // Prefer on-device voices: network voices fail offline. Only use network voices if there is nothing else.
  const local = pool.filter((v) => v.localService);
  germanVoices = local.length ? local : pool;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    pickVoices();
    speechSynthesis.addEventListener?.('voiceschanged', pickVoices);
    // Some in-app browsers (messenger WebViews) expose speechSynthesis but never load voices.
    // After a grace period, treat that as "no voice" so the app shows the hint instead of silent buttons.
    // If voices still arrive later, `voiceschanged` corrects this.
    setTimeout(() => {
      if (!voicesLoaded) {
        pickVoices();
        voicesLoaded = true;
      }
    }, 3000);
  } catch {
    // Speech is optional – the app works without it.
  }
}

/** False only once we know for sure there is no German voice. */
export function speechAvailable(): boolean {
  if (!('speechSynthesis' in window)) return false;
  if (!voicesLoaded) pickVoices();
  return !voicesLoaded || germanVoices.length > 0;
}

/** Strip placeholders like "…" so the voice doesn't read them out. Also the lookup key for recordings. */
export function clean(text: string): string {
  return text.replace(/…/g, '').replace(/\s+/g, ' ').trim();
}

/** How often each text was played – used to rotate through speakers and voices. */
const turns = new Map<string, number>();
function nextTurn(key: string): number {
  const n = turns.get(key) ?? 0;
  turns.set(key, n + 1);
  return n;
}

function speakTts(text: string, slow: boolean, turn: number): void {
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    if (germanVoices.length) u.voice = germanVoices[turn % germanVoices.length];
    u.rate = slow ? 0.6 : 0.9;
    speechSynthesis.speak(u);
  } catch {
    // Some WebViews throw here; learning continues without audio.
  }
}

// ---------- Recordings (src/content/audio.json, files in public/audio/) ----------

export interface Speaker {
  /** Shown in the credits, e.g. "Anna (Freiwillige)" or "Thorsten (Piper, synthetisch)". */
  name: string;
  /** SPDX id or short name, e.g. "CC0-1.0", "CC-BY-4.0". */
  license: string;
  /** Who must be credited (author / rights holder). */
  by: string;
  /** Where the voice or recording comes from (https URL). */
  source?: string;
  /** True for computer-generated voices (text-to-speech files). */
  synthetic?: boolean;
}

export interface AudioManifest {
  speakers: Record<string, Speaker>;
  /** Key: the German text as shown in the app (after clean()). Value: one entry per speaker. */
  clips: Record<string, { file: string; speaker: string }[]>;
}

let manifest: AudioManifest | null = null;
let manifestPromise: Promise<AudioManifest> | null = null;

/** Loaded lazily as its own small chunk, so the main bundle doesn't grow with the number of recordings. */
export function loadAudioManifest(): Promise<AudioManifest> {
  manifestPromise ??= import('./content/audio.json')
    .then((m) => (manifest = (m.default ?? m) as AudioManifest))
    .catch(() => {
      // E.g. offline right after an update: try again on the next speak(); until then TTS is used.
      manifestPromise = null;
      return { speakers: {}, clips: {} };
    });
  return manifestPromise;
}
if (typeof window !== 'undefined') void loadAudioManifest();

/** True if there is at least one recording for this text (known once the manifest has loaded). */
export function hasRecording(text: string): boolean {
  return (manifest?.clips[clean(text)]?.length ?? 0) > 0;
}

/** Normal speed is the recording's own speed; slow keeps the pitch (preservesPitch is the default). */
const SLOW_RATE = 0.75;
let player: HTMLAudioElement | null = null;
/** Increases on every speak() call, so a slow download can't start playing over a newer request. */
let request = 0;

function stopAll(): void {
  try {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  } catch {
    // ignore
  }
  if (player) {
    player.pause();
    const old = player.src;
    player.removeAttribute('src');
    if (old.startsWith('blob:')) URL.revokeObjectURL(old);
  }
}

/**
 * Fetch (not <audio src>) so the request has no Range header: the service worker then gets a full
 * 200 response it can cache (CacheFirst for /audio/). Offline and not cached → fails fast → TTS.
 */
async function playRecording(file: string, slow: boolean, id: number): Promise<void> {
  const res = await fetch(`${import.meta.env.BASE_URL}audio/${file}`);
  if (!res.ok) throw new Error(`audio ${res.status}`);
  const url = URL.createObjectURL(await res.blob());
  if (id !== request) {
    URL.revokeObjectURL(url);
    return;
  }
  player ??= new Audio();
  player.src = url;
  player.playbackRate = slow ? SLOW_RATE : 1;
  await player.play();
}

export function speak(text: string, slow = false): void {
  const key = clean(text);
  if (!key) return;
  const id = ++request;
  const turn = nextTurn(key);
  stopAll();
  if (!manifest) void loadAudioManifest();
  const clips = manifest?.clips[key];
  if (!clips?.length || typeof Audio === 'undefined') {
    speakTts(key, slow, turn);
    return;
  }
  playRecording(clips[turn % clips.length].file, slow, id).catch(() => {
    if (id === request) speakTts(key, slow, turn);
  });
}
