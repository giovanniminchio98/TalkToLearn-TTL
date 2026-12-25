import { COURSES, getLevel, transliterate } from './content.js';
import { scoreSpeech } from './score.js';
import { canListen, speak, listen, finishListening, cancelListening } from './speech.js';
import * as store from './store.js';
import { STRINGS } from './i18n.js';
import { tipFor } from './tips.js';

const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const PASS = 80; // a sentence counts as "said well" from here
const GOOD = 60;

let course, level, t;
let screen = null; // state of the current exercise
let visit = 0; // bumped on every navigation, so late speech results are ignored

const ICONS = {
  cards: '<rect x="3" y="7" width="14" height="11" rx="2"/><path d="M7 7V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  read: '<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',
  progress: '<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/>',
};
const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const langName = (l) => ({ en: 'English', it: 'italiano' })[l];

/* ---------- shell ---------- */

function applyCourse() {
  course = COURSES.find((c) => c.id === store.get('course')) || null;
  if (!course) return;
  t = STRINGS[course.base];
  const saved = store.get('level')[course.id];
  level = course.levels.includes(saved) ? saved : 'A1';
  document.documentElement.lang = course.base;
  document.body.dataset.target = course.target;
}

function setLevel(l) {
  store.set('level', { ...store.get('level'), [course.id]: l });
  level = l;
}

function renderShell(tab) {
  const top = $('#top'), tabs = $('#tabs');
  if (tab === 'courses') { top.innerHTML = ''; tabs.innerHTML = ''; return; }
  const levels = course.levels.length > 1
    ? `<div class="levels" role="group" aria-label="${t.level}">${course.levels.map((l) =>
      `<button data-act="level" data-v="${l}" aria-pressed="${l === level}">${l}</button>`).join('')}</div>`
    : `<span class="only-level">${course.levels[0]}</span>`;
  top.innerHTML = `<a class="course" href="#/courses" aria-label="${t.change}: ${t.languages[course.target]}"><b>${t.languages[course.target]}</b><small>${t.change}</small></a>${levels}`;
  const tabIcons = { cards: 'cards', speak: 'mic', read: 'read', progress: 'progress' };
  tabs.innerHTML = Object.entries(tabIcons).map(([id, ic]) =>
    `<a href="#/${id}" ${id === tab ? 'aria-current="page"' : ''}>${icon(ic)}<span>${t[id]}</span></a>`).join('');
}

function route() {
  cancelListening();
  visit++;
  screen = null;
  applyCourse();
  const [tab, n] = location.hash.slice(2).split('/');
  if (!course || tab === 'courses') { renderShell('courses'); renderCourses(); }
  else {
    const name = ['cards', 'speak', 'read', 'progress'].includes(tab) ? tab : 'cards';
    renderShell(name);
    const data = getLevel(course, level);
    const i = n === undefined ? -1 : Number(n);
    if (name === 'cards') data.topics[i] ? startDeck(i) : renderTopics();
    else if (name === 'speak') startSpeaking();
    else if (name === 'read') data.texts[i] ? startReading(i) : renderTexts();
    else renderProgress();
  }
  window.scrollTo(0, 0);
}

const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

/* ---------- courses ---------- */

function renderCourses() {
  document.documentElement.lang = 'en';
  delete document.body.dataset.target;
  const card = (c) => `<button class="pick" data-act="course" data-v="${c.id}" data-target="${c.target}">
      <b>${STRINGS[c.base].languages[c.target]}</b><span>${c.levels.length > 1 ? 'A1 – B2' : 'A1 · base'}</span></button>`;
  const by = (base) => COURSES.filter((c) => c.base === base).map(card).join('');
  view.innerHTML = `
    <div class="intro"><h1>Talk to Learn</h1>
    <p>Turn a card, say it out loud. No typing.</p>
    <p lang="it">Gira una carta, dilla ad alta voce. Senza scrivere.</p></div>
    <section><h2>I speak English</h2><div class="picks">${by('en')}</div></section>
    <section lang="it"><h2>Parlo italiano</h2><div class="picks">${by('it')}</div></section>`;
}

/* ---------- shared speaking block ---------- */

const target = (text, cls = '') => `<span class="${cls}" lang="${course.target}">${esc(text)}</span>`;
const translit = (text) => (course.target === 'ru' ? `<span class="translit">${esc(transliterate(text))}</span>` : '');

const soundButtons = () => `<div class="row">
    <button class="quiet" data-act="listen">${icon('sound')}${t.listen}</button>
    <button class="quiet" data-act="slow">${icon('sound')}${t.slow}</button></div>`;

const micBlock = () => (canListen
  ? `<button class="mic" data-act="mic">${icon('mic')}<span>${t.sayIt}</span></button>`
  : `<p class="note">${t.noRec}</p><button class="mic" data-act="self"><span>${t.selfOk}</span></button>`);

function play(rate) {
  const ok = speak(screen.item.say, course.target, rate);
  if (!ok) message(t.noVoice(t.languages[course.target].toLowerCase()));
}

function message(text) {
  const box = $('#result');
  if (box) box.innerHTML = `<p class="note">${esc(text)}</p>`;
}

const band = (s) => (s >= PASS ? 'ok' : s >= GOOD ? 'near' : 'miss');

function resultHtml(r, item) {
  // Advise on the longest word that went wrong; if nothing matched, a tip would be noise.
  const wrong = r.words.filter((w) => w.state === 'miss' || w.state === 'near')
    .map((w) => ({ ...w, text: w.text.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '') }));
  const missed = wrong.sort((a, b) => b.text.length - a.text.length)[0];
  const tip = missed && (r.score >= 25 || item.forms[0].split(' ').length === 1) && tipFor(course.id, missed.text);
  const verdict = r.score >= PASS ? t.great : r.score >= GOOD ? t.good : t.low;
  const best = store.bestScore(course.id, item.id);
  return `<div class="result ${band(r.score)}">
    <div class="score"><b>${r.score}</b><span>${verdict}${best > r.score ? `<small>${t.best(best)}</small>` : ''}</span></div>
    <p class="words" lang="${course.target}">${r.words.map((w) => `<span class="w-${w.state}">${esc(w.text)}</span>`).join(' ')}</p>
    <p class="heard"><small>${t.heard}</small> ${target(r.heard)}</p>
    ${tip ? `<p class="tip"><b>${esc(missed.text)}</b> ${esc(tip)}</p>` : ''}
  </div>`;
}

async function record() {
  const btn = $('.mic');
  if (btn.classList.contains('on')) { finishListening(); return; }
  const at = visit, item = screen.item;
  const here = () => at === visit && screen?.item === item;
  btn.classList.add('on');
  btn.innerHTML = `${icon('stop')}<span>${t.stop}</span>`;
  message(t.listening);
  try {
    const heard = await listen(course.target, (txt) => { if (here()) message(txt); });
    if (!here()) return;
    const r = scoreSpeech(item.forms, heard, course.target);
    store.saveScore(course.id, item.id, r.score);
    $('#result').innerHTML = resultHtml(r, item);
    screen.onScore?.(r.score);
    $('#result').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } catch (err) {
    if (here() && err.message !== 'aborted') {
      const code = err.message === 'service-not-allowed' ? 'not-allowed' : err.message;
      message(t.errors[code] || t.errors.other);
    }
  } finally {
    if (here()) {
      btn.classList.remove('on');
      btn.innerHTML = `${icon('mic')}<span>${t.sayIt}</span>`;
    }
  }
}

/* ---------- cards ---------- */

function renderTopics() {
  const { topics } = getLevel(course, level);
  view.innerHTML = `<h1>${t.topicsTitle}</h1><ul class="list">${topics.map((g, i) => {
    const known = g.items.filter((x) => store.isKnown(course.id, x.id)).length;
    return `<li><a href="#/cards/${i}"><b>${esc(g.title)}</b><small>${t.known(known, g.items.length)}</small>
      <span class="bar" style="--p:${known / g.items.length}"></span></a></li>`;
  }).join('')}</ul>`;
}

function startDeck(i, all = false) {
  const topic = getLevel(course, level).topics[i];
  const queue = topic.items.filter((x) => all || store.isDue(course.id, x.id));
  screen = { kind: 'deck', index: i, topic, queue, practised: false };
  renderCard();
}

const deckHead = (title, right = '') => `<div class="head"><button class="back" data-act="back" aria-label="${t.back}">${icon('back')}</button><h1>${esc(title)}</h1><span>${right}</span></div>`;

function renderCard() {
  const s = screen;
  if (!s.queue.length) {
    view.innerHTML = `${deckHead(s.topic.title)}<div class="done"><h2>${s.practised ? t.doneTitle : t.nothingDue}</h2>
      <p>${s.practised ? t.doneText : t.nothingDueText}</p>
      <button class="primary" data-act="back">${t.otherTopic}</button>
      <button class="quiet" data-act="all">${t.practiseAll}</button></div>`;
    return;
  }
  const item = (s.item = s.queue[0]);
  s.flipped = false;
  s.onScore = () => flip(true);
  const foreign = `<span class="big" lang="${course.target}">${esc(item.target)}</span>${translit(item.say)}`;
  const native = `<span class="big">${esc(item.base)}</span>`;
  const [front, back] = store.get('targetFirst') ? [foreign, native] : [native, foreign];
  const other = store.get('targetFirst') ? langName(course.base) : t.languages[course.target];
  view.innerHTML = `${deckHead(s.topic.title, t.left(s.queue.length))}
    <button class="card" data-act="flip">
      <span class="face front"><span class="line">${front}</span><small>${t.tapFlip}</small></span>
      <span class="face rear" aria-hidden="true"><span class="line">${back}</span><small>${t.tapBack}</small></span>
    </button>
    <div class="grade" hidden>
      <button class="no" data-act="grade" data-v="0">${t.again}</button>
      <button class="yes" data-act="grade" data-v="1">${t.knew}</button></div>
    ${soundButtons()}${micBlock()}
    <div id="result" aria-live="polite"></div>
    <button class="link" data-act="swap">${t.swap(other)}</button>`;
}

function flip(open = !screen.flipped) {
  if (screen.kind !== 'deck' || screen.flipped === open) return;
  screen.flipped = open;
  $('.card').classList.toggle('open', open);
  $('.front').setAttribute('aria-hidden', open);
  $('.rear').setAttribute('aria-hidden', !open);
  $('.grade').hidden = false;
}

function grade(knew) {
  const s = screen, item = s.queue.shift();
  cancelListening();
  store.gradeCard(course.id, item.id, knew);
  s.practised = true;
  if (!knew) s.queue.splice(Math.min(3, s.queue.length), 0, item); // see it again shortly
  renderCard();
  view.focus({ preventScroll: true });
}

/* ---------- speaking ---------- */

const words = (x) => x.say.split(' ').length;
const sample = (list) => list[Math.floor(Math.random() * list.length)];

function startSpeaking() {
  screen = { kind: 'speak', skipped: new Set(), item: null };
  nextSentence(false);
}

function nextSentence(skipping) {
  const s = screen, prev = s.item;
  cancelListening();
  if (skipping && prev) s.skipped.add(prev.id);
  const all = getLevel(course, level).sentences.filter((x) => x !== prev);
  let pool = all.filter((x) => !s.skipped.has(x.id));
  if (!pool.length) { s.skipped.clear(); pool = all; }
  const todo = pool.filter((x) => (store.bestScore(course.id, x.id) ?? 0) < PASS);
  if (todo.length) pool = todo;
  const shorter = skipping ? pool.filter((x) => words(x) < words(prev)) : [];
  s.item = sample(shorter.length ? shorter : pool);
  s.tries = 0;
  s.onScore = (score) => {
    s.tries++;
    const passed = score >= PASS;
    const btn = $('#move');
    btn.className = passed ? 'primary' : 'quiet';
    btn.textContent = passed ? t.next : t.skip;
    btn.dataset.act = passed ? 'next' : 'skip';
    if (!passed && s.tries >= 2) {
      btn.className = 'primary';
      $('#result').insertAdjacentHTML('beforeend', `<p class="note">${t.suggestSkip}</p>`);
    }
  };
  view.innerHTML = `<h1>${t.sayThis}</h1>
    ${skipping ? `<p class="note" role="status">${shorter.length ? t.easier : t.another}</p>` : ''}
    <div class="card flat"><span class="face"><span class="line">
      ${target(s.item.say, 'big')}${translit(s.item.say)}<span class="native">${esc(s.item.base)}</span></span></span></div>
    ${soundButtons()}${micBlock()}
    <div id="result" aria-live="polite"></div>
    <button class="quiet" id="move" data-act="skip">${t.skip}</button>`;
}

/* ---------- reading ---------- */

const textScores = (text) => text.items.map((x) => store.bestScore(course.id, x.id)).filter((x) => x !== undefined);
const mean = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);

function renderTexts() {
  view.innerHTML = `<h1>${t.textsTitle}</h1><ul class="list">${getLevel(course, level).texts.map((g, i) => {
    const got = textScores(g);
    return `<li><a href="#/read/${i}"><b>${esc(g.title)}</b><small>${t.sentencesN(g.items.length)}${got.length ? `, ${t.average(mean(got))}` : ''}</small>
      <span class="bar" style="--p:${got.length / g.items.length}"></span></a></li>`;
  }).join('')}</ul>`;
}

function startReading(i) {
  screen = { kind: 'read', index: i, text: getLevel(course, level).texts[i], at: 0, scores: {}, tr: false };
  renderReading();
}

function renderReading() {
  const s = screen;
  cancelListening();
  if (s.at >= s.text.items.length) {
    const got = Object.values(s.scores);
    view.innerHTML = `${deckHead(s.text.title)}<div class="done"><h2>${t.textDone}</h2>
      <p>${got.length ? t.textScore(mean(got)) : t.textNoScore}</p>
      <button class="primary" data-act="back">${t.otherText}</button>
      <button class="quiet" data-act="reread">${t.readAgain}</button></div>`;
    return;
  }
  s.item = s.text.items[s.at];
  s.onScore = (score) => {
    s.scores[s.at] = Math.max(score, s.scores[s.at] ?? 0);
    const cur = $('.passage [aria-current]');
    cur.classList.remove('ok', 'near', 'miss');
    cur.classList.add(band(s.scores[s.at]));
    const btn = $('#move');
    btn.textContent = t.next;
    btn.className = score >= GOOD ? 'primary' : 'quiet';
  };
  view.innerHTML = `${deckHead(s.text.title, `${s.at + 1}/${s.text.items.length}`)}
    <p class="hint">${t.readHint}</p>
    <div class="passage" lang="${course.target}">${s.text.items.map((x, i) =>
      `<button data-act="sentence" data-v="${i}" class="${i in s.scores ? band(s.scores[i]) : ''}" ${i === s.at ? 'aria-current="true"' : ''}>${esc(x.say)}</button>`).join(' ')}</div>
    ${translit(s.item.say)}
    ${s.tr ? `<p class="native">${esc(s.item.base)}</p>` : ''}
    <div class="row"><button class="link" data-act="tr" aria-pressed="${s.tr}">${s.tr ? t.hideTr : t.showTr}</button>
    <button class="link" data-act="playall">${t.playAll}</button></div>
    ${soundButtons()}${micBlock()}
    <div id="result" aria-live="polite"></div>
    <button class="quiet" id="move" data-act="advance">${s.at in s.scores ? t.next : t.skipSentence}</button>`;
}

/* ---------- progress ---------- */

function renderProgress() {
  const scores = store.allScores(course.id);
  const rows = course.levels.map((l) => {
    const d = getLevel(course, l);
    const items = d.topics.flatMap((g) => g.items);
    const known = items.filter((x) => store.isKnown(course.id, x.id)).length;
    const said = d.sentences.filter((x) => (store.bestScore(course.id, x.id) ?? 0) >= PASS).length;
    const line = (label, a, b) => `<div><small>${label}</small><small>${a}/${b}</small><span class="bar" style="--p:${a / b}"></span></div>`;
    return `<li class="lvl"><b>${l}</b>${line(t.wordsKnown, known, items.length)}${line(t.saidWell, said, d.sentences.length)}</li>`;
  }).join('');
  const rate = store.get('rate');
  view.innerHTML = `<h1>${t.progress}</h1>
    <dl class="stats"><div><dd>${store.streak()}</dd><dt>${t.streak}</dt></div>
    <div><dd>${store.todayCount()}</dd><dt>${t.todayN}</dt></div>
    <div><dd>${scores.length ? mean(scores) : '–'}</dd><dt>${t.avg}</dt></div></dl>
    <ul class="list">${rows}</ul>
    <h2>${t.settings}</h2>
    <div class="setting"><span>${t.speed}</span><div class="levels" role="group" aria-label="${t.speed}">${[0.75, 1].map((r, i) =>
      `<button data-act="rate" data-v="${r}" aria-pressed="${rate === r}">${t.speeds[i]}</button>`).join('')}</div></div>
    <p class="fine">${t.scoreNote}</p><p class="fine">${t.privacy}</p>
    <button class="link danger" data-act="reset">${t.reset}</button>`;
}

/* ---------- actions ---------- */

const ACTIONS = {
  course: (v) => { store.set('course', v); go('#/cards'); },
  level: (v) => { setLevel(v); go(`#/${location.hash.slice(2).split('/')[0] || 'cards'}`); },
  back: () => go(screen.kind === 'read' ? '#/read' : '#/cards'),
  flip: () => flip(),
  grade: (v) => grade(v === '1'),
  all: () => startDeck(screen.index, true),
  swap: () => { cancelListening(); store.set('targetFirst', !store.get('targetFirst')); renderCard(); },
  listen: () => play(store.get('rate')),
  slow: () => play(0.55),
  mic: () => record(),
  self: () => {
    store.saveScore(course.id, screen.item.id, PASS);
    screen.onScore?.(PASS);
    if (screen.kind === 'speak') nextSentence(false);
    else if (screen.kind === 'read') { screen.at++; renderReading(); }
  },
  skip: () => nextSentence(true),
  next: () => nextSentence(false),
  sentence: (v) => { screen.at = Number(v); renderReading(); },
  advance: () => { screen.at++; renderReading(); },
  tr: () => { screen.tr = !screen.tr; renderReading(); },
  playall: () => {
    if (!speak(screen.text.items.map((x) => x.say).join(' '), course.target, store.get('rate'))) {
      message(t.noVoice(t.languages[course.target].toLowerCase()));
    }
  },
  reread: () => startReading(screen.index),
  rate: (v) => { store.set('rate', Number(v)); renderProgress(); },
  reset: () => { if (confirm(t.resetAsk)) { store.resetCourse(course.id); renderProgress(); } },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el) ACTIONS[el.dataset.act](el.dataset.v);
});
window.addEventListener('hashchange', route);
route();
