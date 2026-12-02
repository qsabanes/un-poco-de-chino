import assert from 'node:assert/strict';
import {bookSupportHTML} from '../book-support.js';
import {cardsForScope, flashDefaults, rateCard, validateFlashState} from '../cards.js';
import {grammarForSession, isCorrect, makeSession, normalizeHanzi, questions} from '../data.js';
import {playSession8Listening, session8ListeningHTML, session8Questions} from '../session8.js';

const classDeck = cardsForScope('s8');
const bookDeck = cardsForScope('book-s7');
for (const word of ['和', '口', '个', '两', '朋友', '这']) {
  assert.ok(classDeck.slice(0, 6).some(card => card.hanzi === word), word);
}
assert.ok(!classDeck.some(card => ['女儿', '儿子'].includes(card.hanzi)));
for (const word of ['个', '两']) {
  const savedCard = bookDeck.find(card => card.hanzi === word);
  const classCard = classDeck.find(card => card.hanzi === word);
  assert.equal(classCard.id, savedCard.id);
  const saved = {...flashDefaults(), records: {[savedCard.id + '::hanzi']: rateCard(null, 'good', 1000)}};
  assert.deepEqual(validateFlashState(saved), saved);
}

const friend = questions.find(q => q.id === 'x2');
assert.deepEqual(friend.sessionIds, [8]);
assert.ok(isCorrect(friend, 'peng2you5'));
assert.ok(!isCorrect(friend, 'peng2you3'));
for (const q of session8Questions) {
  assert.ok(isCorrect(q, q.answer), q.id);
  if (q.options) assert.equal(q.options.filter(value => value === q.answer).length, 1, q.id);
  if (q.tokens) {
    const characters = value => Array.from(normalizeHanzi(value)).sort().join('');
    assert.equal(characters(q.tokens.join('')), characters(q.answer), q.id);
  }
}
for (const mode of ['daily', 'recognition', 'recognition-phrases']) {
  const batch = makeSession({}, false, mode, () => .2, Date.now(), {session: 8});
  assert.ok(batch.length, mode);
  assert.ok(batch.every(q => q.sessionIds.includes(8)), mode);
}
assert.equal(grammarForSession(8).length, 5);
assert.ok(bookSupportHTML(8).includes('52–53'));
assert.ok(session8ListeningHTML(true).includes('class="pinyin"'));
assert.ok(!session8ListeningHTML(false).includes('class="pinyin"'));

const status = {textContent: ''};
const button = {dataset: {s8Listen: '0'}, nextElementSibling: status};
globalThis.window = {};
playSession8Listening(button);
assert.match(status.textContent, /transcripción/);
let spoken;
globalThis.window = {
  SpeechSynthesisUtterance: class {
    constructor(text) { this.text = text; }
  },
  speechSynthesis: {
    getVoices: () => [{lang: 'es-ES'}, {lang: 'zh-CN'}],
    cancel() {},
    speak(utterance) { spoken = utterance; },
  },
};
playSession8Listening(button);
assert.equal(spoken.voice.lang, 'zh-CN');
assert.match(spoken.text, /妈妈/);
spoken.onend();
assert.equal(status.textContent, '');
delete globalThis.window;
