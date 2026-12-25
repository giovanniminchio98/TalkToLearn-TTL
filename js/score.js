// Compares what the speech recogniser heard with what should have been said.
// This measures intelligibility ("would I be understood?"), not phonetics.

const UNITS = {
  en: 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen',
  fi: 'nolla yksi kaksi kolme neljä viisi kuusi seitsemän kahdeksan yhdeksän kymmenen yksitoista kaksitoista kolmetoista neljätoista viisitoista kuusitoista seitsemäntoista kahdeksantoista yhdeksäntoista',
  fr: 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf',
  ru: 'ноль один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать',
};
const TENS = {
  en: 'twenty thirty forty fifty sixty seventy eighty ninety',
  fi: 'kaksikymmentä kolmekymmentä neljäkymmentä viisikymmentä kuusikymmentä seitsemänkymmentä kahdeksankymmentä yhdeksänkymmentä',
  fr: 'vingt trente quarante cinquante soixante',
  ru: 'двадцать тридцать сорок пятьдесят шестьдесят семьдесят восемьдесят девяносто',
};
const ROUND = {
  en: { 100: 'a hundred', 1000: 'a thousand' },
  fi: { 100: 'sata', 1000: 'tuhat' },
  fr: { 100: 'cent', 1000: 'mille' },
  ru: { 100: 'сто', 1000: 'тысяча' },
};
const HOURS = { en: "o'clock", fi: '', fr: 'heures', ru: 'часов' };
const EURO = { en: 'euros', fi: 'euroa', fr: 'euros', ru: 'евро' };

/** Recognisers write "7" for "seven"; turn small numbers back into words. */
export function numberToWords(n, lang) {
  if (ROUND[lang][n]) return ROUND[lang][n];
  const units = UNITS[lang].split(' ');
  if (n < 20) return units[n];
  const tens = TENS[lang].split(' ')[Math.floor(n / 10) - 2];
  if (!tens || n > 99) return String(n);
  const rest = n % 10;
  if (!rest) return tens;
  if (lang === 'fr' && rest === 1) return `${tens} et un`;
  return tens + (lang === 'fi' ? '' : ' ') + units[rest];
}

const CONTRACTIONS = [
  [/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\blet's\b/g, 'let us'],
  [/n't\b/g, ' not'], [/'m\b/g, ' am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'],
  [/'ll\b/g, ' will'], [/'d\b/g, ' would'],
  [/\b(it|he|she|that|there|what|who|where|how|here)'s\b/g, '$1 is'],
];

export function tokenize(text, lang) {
  let t = text.normalize('NFC').toLowerCase().replace(/[’ʼ`]/g, "'");
  t = t.replace(/(\d+)[:.]00\b/g, `$1 ${HOURS[lang]}`).replace(/€/g, ` ${EURO[lang]} `);
  if (lang === 'fr') t = t.replace(/(\d+)\s?h\b/g, '$1 heures').replace(/œ/g, 'oe').replace(/'/g, ' ');
  if (lang === 'ru') t = t.replace(/ё/g, 'е');
  if (lang === 'en') {
    t = t.replace(/\b1st\b/g, 'first').replace(/\b2nd\b/g, 'second').replace(/\b3rd\b/g, 'third');
    for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
  }
  t = t.replace(/\d+/g, (d) => ` ${numberToWords(Number(d), lang)} `);
  if (lang === 'ru') t = t.replace(/ё/g, 'е');
  return t.replace(/'/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').filter(Boolean);
}

function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/** Drops spelling differences that cannot be heard in French (parle / parles / parlent). */
function frenchSound(w) {
  const plain = w.normalize('NFD').replace(/\p{M}/gu, '');
  if (plain === 'ils') return 'il';
  return plain.length > 3 ? plain.replace(/(ent|es|e|s|t|x|d)$/, '') : plain;
}

function similarity(a, b, lang) {
  if (a === b) return 1;
  if (lang === 'fr' && frenchSound(a) === frenchSound(b)) return 1;
  const s = 1 - editDistance(a, b) / Math.max(a.length, b.length);
  return s < 0.5 ? 0 : s;
}

/** Best in-order matching; returns, for every target token, how well it was heard (0–1). */
function align(target, heard, lang) {
  const n = target.length, m = heard.length;
  const sim = target.map((t) => heard.map((h) => similarity(t, h, lang)));
  const best = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      best[i][j] = Math.max(best[i - 1][j], best[i][j - 1], best[i - 1][j - 1] + sim[i - 1][j - 1]);
    }
  }
  const out = new Array(n).fill(0);
  for (let i = n, j = m; i > 0 && j > 0;) {
    if (best[i][j] === best[i - 1][j]) i--;
    else if (best[i][j] === best[i][j - 1]) j--;
    else out[--i] = sim[i][--j];
  }
  return out;
}

const rate = (s) => (s >= 0.85 ? 'ok' : s >= 0.5 ? 'near' : 'miss');

function scoreOne(form, transcript, lang) {
  const words = form.split(/\s+/).map((text) => ({ text, tokens: tokenize(text, lang) }));
  const target = words.flatMap((w) => w.tokens);
  const heard = tokenize(transcript, lang);
  // Compounds are often split or joined by the recogniser: same letters means same speech.
  const same = target.join('') === heard.join('');
  const sims = same ? target.map(() => 1) : align(target, heard, lang);
  const extra = Math.max(0, heard.length - target.length);
  const penalty = same ? 0 : Math.min(0.2, (extra * 0.5) / target.length);
  const mean = sims.reduce((a, b) => a + b, 0) / target.length;
  let k = 0;
  const marked = words.map(({ text, tokens }) => {
    if (!tokens.length) return { text, state: 'none' };
    const part = sims.slice(k, (k += tokens.length));
    return { text, state: rate(part.reduce((a, b) => a + b, 0) / tokens.length) };
  });
  return { score: Math.round(100 * Math.max(0, mean - penalty)), words: marked, heard: transcript };
}

/** Best result over every accepted form and every alternative the recogniser offered. */
export function scoreSpeech(forms, transcripts, lang) {
  let best = null;
  for (const t of transcripts) {
    for (const f of forms) {
      const r = scoreOne(f, t, lang);
      if (!best || r.score > best.score) best = r;
    }
  }
  return best;
}
