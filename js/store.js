// Progress lives in this browser only (localStorage).
const KEY = 'talk-to-learn';
const DAY = 86400000;
const GAPS = [0, 1, 3, 7, 16, 35]; // days until a card returns, by box

const fresh = () => ({
  course: null, level: {}, rate: 1, targetFirst: true,
  cards: {}, speech: {}, days: {},
});

let data = fresh();
try { data = { ...data, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* start clean */ }

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode */ } };

const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const touch = () => {
  const k = dayKey(new Date());
  data.days[k] = (data.days[k] || 0) + 1;
};

export const get = (k) => data[k];
export const set = (k, v) => { data[k] = v; save(); };

export const card = (course, id) => data.cards[course]?.[id];
export const isDue = (course, id) => { const c = card(course, id); return !c || c.due <= Date.now(); };
export const isKnown = (course, id) => (card(course, id)?.box || 0) >= 1;

export function gradeCard(course, id, knew) {
  const box = knew ? Math.min((card(course, id)?.box || 0) + 1, GAPS.length - 1) : 0;
  const midnight = new Date().setHours(0, 0, 0, 0);
  (data.cards[course] ||= {})[id] = { box, due: knew ? midnight + GAPS[box] * DAY : 0 };
  touch();
  save();
}

export const bestScore = (course, id) => data.speech[course]?.[id];
export function saveScore(course, id, score) {
  const all = (data.speech[course] ||= {});
  all[id] = Math.max(all[id] ?? 0, score);
  touch();
  save();
}
export const allScores = (course) => Object.values(data.speech[course] || {});

export function streak() {
  const d = new Date();
  let n = 0;
  if (!data.days[dayKey(d)]) d.setDate(d.getDate() - 1); // today is not lost yet
  while (data.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export const todayCount = () => data.days[dayKey(new Date())] || 0;

export function resetCourse(course) {
  delete data.cards[course];
  delete data.speech[course];
  save();
}
