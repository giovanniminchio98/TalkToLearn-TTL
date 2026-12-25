import * as fromEnglish from '../content/from-english.js';
import * as fromItalian from '../content/from-italian.js';

export const LEVEL_NAMES = ['A1', 'A2', 'B1', 'B2'];

export const COURSES = [
  { id: 'en-fi', base: 'en', target: 'fi', source: fromEnglish, levels: LEVEL_NAMES },
  { id: 'en-fr', base: 'en', target: 'fr', source: fromEnglish, levels: LEVEL_NAMES },
  { id: 'en-ru', base: 'en', target: 'ru', source: fromEnglish, levels: LEVEL_NAMES },
  { id: 'it-en', base: 'it', target: 'en', source: fromItalian, levels: LEVEL_NAMES },
  { id: 'it-fi', base: 'it', target: 'fi', source: fromEnglish, levels: ['A1'] },
];

export const LOCALES = { fi: 'fi-FI', fr: 'fr-FR', ru: 'ru-RU', en: 'en-GB', it: 'it-IT' };

const parens = /\s*\([^)]*\)/g;

/** Accepted spoken forms of a cell: notes in parentheses dropped, " / " split. */
export const spokenForms = (cell) =>
  cell.replace(parens, '').split(' / ').map((s) => s.trim()).filter(Boolean);

function makeItem(line, course) {
  const cells = line.split('|').map((c) => c.trim());
  const cols = course.source.COLUMNS;
  const base = cells[cols.indexOf(course.base)];
  const target = cells[cols.indexOf(course.target)];
  if (!base || !target) throw new Error(`Missing ${course.id} column in: ${line}`);
  const forms = spokenForms(target);
  return { id: target, base, target, forms, say: forms[0] };
}

const rows = (text) => text.split('\n').map((l) => l.trim()).filter(Boolean);

function parseGroups(text, course) {
  const groups = [];
  for (const line of rows(text)) {
    if (line.startsWith('#')) {
      const [first, italian] = line.slice(1).split('|').map((t) => t.trim());
      // Titles are in the base language; from-english.js carries an Italian title too.
      groups.push({ title: course.base === 'it' && italian ? italian : first, items: [] });
    } else {
      groups[groups.length - 1].items.push(makeItem(line, course));
    }
  }
  return groups;
}

const cache = new Map();

export function getLevel(course, level) {
  const key = `${course.id}:${level}`;
  if (!cache.has(key)) {
    const raw = course.source.LEVELS[level];
    cache.set(key, {
      topics: parseGroups(raw.words, course),
      sentences: rows(raw.sentences).map((l) => makeItem(l, course)),
      texts: parseGroups(raw.texts, course),
    });
  }
  return cache.get(key);
}

const CYR = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '’', э: 'e', ю: 'yu', я: 'ya',
};

/** Reading help for Cyrillic, letter by letter. */
export const transliterate = (text) =>
  [...text].map((ch) => {
    const low = ch.toLowerCase();
    if (!(low in CYR)) return ch;
    const out = CYR[low];
    return ch === low ? out : out.charAt(0).toUpperCase() + out.slice(1);
  }).join('');
