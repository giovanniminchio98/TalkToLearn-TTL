import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, getLevel } from '../js/content.js';
import { scoreSpeech, tokenize } from '../js/score.js';
import { STRINGS } from '../js/i18n.js';

for (const c of COURSES) {
  test(`${c.id}: every level is complete and every row parses`, () => {
    for (const l of c.levels) {
      const cols = c.source.COLUMNS.length - (c.source.COLUMNS.includes('it') && c.base === 'en' && l !== 'A1' ? 1 : 0);
      for (const part of Object.values(c.source.LEVELS[l])) {
        for (const line of part.split('\n').filter((x) => x.trim() && !x.startsWith('#'))) {
          assert.equal(line.split('|').length, cols, `${l}: ${line}`);
        }
      }
      const d = getLevel(c, l);
      assert.ok(d.topics.length >= 7 && d.sentences.length >= 12 && d.texts.length >= 3, l);
    }
  });
  test(`${c.id}: no duplicate cards or sentences`, () => {
    for (const side of ['target', 'base']) {
      const seen = new Map(), dup = [];
      for (const l of c.levels) for (const g of [...getLevel(c, l).topics, { title: 'sentences', items: getLevel(c, l).sentences }]) for (const x of g.items) {
        if (seen.has(x[side])) dup.push(`${x[side]} (${seen.get(x[side])} / ${l} ${g.title})`);
        seen.set(x[side], `${l} ${g.title}`);
      }
      assert.deepEqual(dup, [], `${side}: ${dup.join('; ')}`);
    }
  });
  test(`${c.id}: saying a line perfectly scores 100`, () => {
    for (const l of c.levels) {
      const d = getLevel(c, l);
      for (const x of [...d.topics, ...d.texts].flatMap((g) => g.items).concat(d.sentences)) {
        assert.ok(tokenize(x.say, c.target).length, x.say);
        for (const f of x.forms) assert.equal(scoreSpeech(x.forms, [f.toUpperCase()], c.target).score, 100, f);
      }
    }
  });
}

test('both interface languages have the same strings', () => {
  assert.deepEqual(Object.keys(STRINGS.it).sort(), Object.keys(STRINGS.en).sort());
});
