// Thin wrapper over the browser's Web Speech API (no server, no API key).
import { LOCALES } from './content.js';

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = Boolean(Recognition);

const synth = window.speechSynthesis;
let voices = [];
const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
loadVoices();
synth?.addEventListener?.('voiceschanged', loadVoices);

const tag = (v) => v.lang.replace('_', '-').toLowerCase();

function pickVoice(lang) {
  const locale = LOCALES[lang].toLowerCase();
  const pool = voices.filter((v) => tag(v).split('-')[0] === lang);
  const exact = pool.filter((v) => tag(v) === locale);
  const from = exact.length ? exact : pool;
  return from.find((v) => /natural|premium|enhanced|google/i.test(v.name)) || from[0];
}

/** Speaks text. Returns false when the device clearly has no voice for the language. */
export function speak(text, lang, rate = 1) {
  if (!synth) return false;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LOCALES[lang];
  u.rate = rate;
  const voice = pickVoice(lang);
  if (voice) u.voice = voice;
  synth.speak(u);
  return Boolean(voice) || voices.length === 0;
}

export const hush = () => synth?.cancel();

let active = null;

/**
 * Listens for one utterance. Resolves to a list of transcripts, best first.
 * Rejects with an Error whose message is the API error code ("no-speech", "not-allowed"…).
 */
export function listen(lang, onInterim) {
  hush();
  active?.abort();
  const rec = new Recognition();
  active = rec;
  rec.lang = LOCALES[lang];
  rec.interimResults = true;
  rec.maxAlternatives = 5;
  return new Promise((resolve, reject) => {
    let found = [], error = null;
    const timer = setTimeout(() => rec.stop(), 20000);
    rec.onresult = (e) => {
      const results = [...e.results];
      const last = results.pop();
      const before = results.map((r) => r[0].transcript).join(' ');
      found = [...last].map((a) => `${before} ${a.transcript}`.trim()).filter(Boolean);
      if (found[0]) onInterim?.(found[0]);
      if (last.isFinal) rec.stop();
    };
    rec.onerror = (e) => { error = e.error; };
    rec.onend = () => {
      clearTimeout(timer);
      if (active === rec) active = null;
      if (found.length && error !== 'aborted') resolve(found);
      else reject(new Error(error || 'no-speech'));
    };
    try { rec.start(); } catch (err) { clearTimeout(timer); reject(err); }
  });
}

export const finishListening = () => active?.stop();
export const cancelListening = () => { active?.abort(); hush(); };
