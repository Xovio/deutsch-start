let germanVoice: SpeechSynthesisVoice | null = null;
let voicesLoaded = false;

function pickVoice(): void {
  if (!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  if (voices.length === 0) return;
  voicesLoaded = true;
  germanVoice =
    voices.find((v) => v.lang === 'de-DE' && v.localService) ??
    voices.find((v) => v.lang === 'de-DE') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('de')) ??
    null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

/** False only once we know for sure there is no German voice. */
export function speechAvailable(): boolean {
  if (!('speechSynthesis' in window)) return false;
  if (!voicesLoaded) pickVoice();
  return !voicesLoaded || germanVoice !== null;
}

/** Strip placeholders like "…" so the voice doesn't read them out. */
function clean(text: string): string {
  return text.replace(/…/g, '').replace(/\s+/g, ' ').trim();
}

export function speak(text: string, slow = false): void {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean(text));
  u.lang = 'de-DE';
  if (germanVoice) u.voice = germanVoice;
  u.rate = slow ? 0.6 : 0.9;
  speechSynthesis.speak(u);
}
