import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreSpeech } from '../js/score.js';

const s = (form, heard, lang) => scoreSpeech([].concat(form), [].concat(heard), lang).score;

test('recogniser spelling habits are not counted as mistakes', () => {
  assert.equal(s('I am forty-five years old.', "I'm 45 years old", 'en'), 100);
  assert.equal(s('We should not.', "we shouldn't", 'en'), 100);
  assert.equal(s('Eight euros.', '8 €', 'en'), 100);
  assert.equal(s('Kahdeksan euroa.', '8 €', 'fi'), 100);
  assert.equal(s('hyvää huomenta', 'hyväähuomenta', 'fi'), 100);
  assert.equal(s('Je me réveille à sept heures.', 'je me réveille à 7h', 'fr'), 100);
  assert.equal(s('Ils parlent.', 'il parle', 'fr'), 100);
  assert.equal(s('Я просыпаюсь в семь часов.', 'я просыпаюсь в 7:00', 'ru'), 100);
  assert.equal(s('ещё', 'еще', 'ru'), 100);
});

test('mistakes lower the score and are marked on the right word', () => {
  const r = scoreSpeech(['Where is the station?'], ['where is the banana'], 'en');
  assert.equal(r.score, 75);
  assert.deepEqual(r.words.map((w) => w.state), ['ok', 'ok', 'ok', 'miss']);
  assert.equal(s('Missä asema on?', 'täysin eri lause', 'fi'), 0);
  assert.ok(s('hello', 'well hello my good old friend', 'en') < 100);
});

test('Finnish ä/a and Russian й/и stay distinct', () => {
  assert.ok(s('äiti', 'aiti', 'fi') < 100);
  assert.ok(s('чай', 'чаи', 'ru') < 100);
});

test('the best alternative and accepted form wins', () => {
  assert.equal(s(['kyllä', 'joo'], ['juu', 'joo'], 'fi'), 100);
});
