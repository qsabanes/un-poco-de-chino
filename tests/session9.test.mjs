import assert from 'node:assert/strict';
import {classes,dialogues} from '../classes.js';
import {vocabulary,questions,grammarForSession,isCorrect,normalizeHanzi,makeSession} from '../data.js';
import {cardLibrary,cardsForScope,reviewQueue,flashDefaults,rateCard,validateFlashState} from '../cards.js';
import {session9Questions,session9BookTracks,session9ListeningHTML} from '../session9.js';
import {bookSupportHTML} from '../book-support.js';
assert.deepEqual(classes.map(c=>c.id),[1,2,3,4,5,6,7,8,9]);
// Adding S9 must not change earlier class membership, including the pulled S8.
assert.deepEqual([1,2,3,4,5,6,7,8].map(n=>cardsForScope('s'+n).length),[15,41,31,42,27,37,48,37]);
assert.equal(cardsForScope('s9').length,56);assert.equal(cardsForScope('class').length,221);
assert.equal(new Set(vocabulary.map(v=>v.id)).size,vocabulary.length);
assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
assert.equal(new Set(cardLibrary.map(c=>c.id)).size,cardLibrary.length);
for(const h of ['的','都','都不','都没有','不都','也都','照片','儿子','女儿','丈夫','妻子','男朋友','女朋友','猫','狗','只','我的','他们的','她们的'])assert.ok(cardsForScope('s9').some(c=>c.hanzi===h),h);
assert.deepEqual(reviewQueue(cardsForScope('s9'),{},'hanzi',7,1000).map(c=>c.hanzi),['的','都','都不','都没有','不都','也都','照片']);
for(const h of ['女儿','儿子']){const old=cardsForScope('book-s7').find(c=>c.hanzi===h),now=cardsForScope('s9').find(c=>c.hanzi===h);assert.equal(old.id,now.id);const saved={...flashDefaults(),records:{[old.id+'::hanzi']:rateCard(null,'good',1000)}};assert.deepEqual(validateFlashState(saved),saved);assert.ok(!cardsForScope('s7').some(c=>c.hanzi===h));}
for(const q of session9Questions){assert.ok(isCorrect(q,q.answer),q.id);assert.deepEqual(q.sessionIds,[9],q.id);if(q.options){assert.equal(new Set(q.options).size,q.options.length);assert.equal(q.options.filter(v=>v===q.answer).length,1);}if(q.tokens){const chars=s=>Array.from(normalizeHanzi(s)).sort().join('');assert.equal(chars(q.tokens.join('')),chars(q.answer),q.id);}}
for(const [id,input,ok] of [['de-reading','de5',true],['daughter-reading','nv3er2',true],['wife-reading','qi1zi5',true],['wife-reading','qi1zi3',false],['dou-reading','dou1',true],['dou-reading','du1',false]])assert.equal(isCorrect(questions.find(q=>q.id==='s9-'+id),input),ok,id);
for(const mode of ['daily','recognition','recognition-phrases']){const batch=makeSession({},false,mode,()=>.2,Date.now(),{session:9});assert.ok(batch.length);assert.ok(batch.every(q=>q.sessionIds.includes(9)));}
assert.equal(grammarForSession(9).length,7);assert.ok(dialogues[9].some(l=>l[1].includes('不都有')));
assert.deepEqual(session9BookTracks.map(t=>[t.id,t.page]),[['03-5',56],['03-3',45]]);
assert.ok(session9ListeningHTML().includes('data-book-track="03-5"'));assert.ok(session9ListeningHTML().includes('data-book-track="03-3"'));assert.ok(bookSupportHTML(9).includes('都不是'));
console.log('PASS: S9 content, negation contrast, answer validation, imported audio references and preserved S1–S8 decks and book progress.');
