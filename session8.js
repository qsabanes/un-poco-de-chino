// U3.3 (S8).pdf. References use slide numbers unless marked as book pages.
export const session8Class = {
  id: 8,
  title: 'Familia y amigos',
  subtitle: 'Contar personas, presentar a familiares y amigos, e identificar a alguien o algo.',
  sources: ['U3.3 (S8).pdf'],
  topics: ['Clasificadores 口 y 个, y el número 两', 'Contar y enumerar con 几 y 和', '朋友 y preguntas con 这'],
  book: 'Camino al chino I · apoyo de U3',
};

export const session8Shared = {
  he: 'pp. 5–8',
  jia: 'pp. 4–18, 30, 39',
  you: 'pp. 5–23, 35–37',
  meiyou: 'pp. 21–23',
  ji: 'pp. 9–17, 30, 37',
  kou: 'pp. 4–16, 27, 31',
  ren: 'pp. 4–16, 25–27',
  baba: 'pp. 5, 23, 33',
  mama: 'pp. 5, 23, 33',
  gege: 'pp. 17, 21, 33',
  jiejie: 'pp. 17, 21–22, 33',
  didi: 'pp. 22, 33',
  meimei: 'pp. 22, 33',
  sui: 'pp. 22, 33',
  duoda: 'p. 17',
  ta: 'pp. 5, 9, 13–17, 22',
  'ta-f': 'pp. 21, 23, 30',
  tamen: 'p. 36',
  shi: 'pp. 23, 35–36, 39–43',
  ma: 'pp. 17, 36',
  shei: 'pp. 30, 43',
  shenme: 'p. 41',
  xuesheng: 'pp. 6, 25',
  'num-3': 'pp. 4–5, 21, 27, 35',
  'num-4': 'p. 4',
  'num-5': 'pp. 18, 21, 25',
  'num-6': 'p. 4',
};

const words = [
  ['ge-classifier', '个', 'ge', 'clasificador general (suele sonar neutro en estas frases)', 'estructuras', 'pp. 25–31'],
  ['liang', '两', 'liǎng', 'dos, delante de clasificadores', 'números', 'pp. 16, 31–32'],
  ['pengyou', '朋友', 'péngyou', 'amigo / amiga', 'personas', 'pp. 35–37'],
  ['zhe', '这', 'zhè', 'este / esta / esto', 'estructuras', 'pp. 39–43'],
  ['xiaoxuesheng', '小学生', 'xiǎoxuéshēng', 'estudiante de primaria', 'personas', 'p. 23'],
  ['xiongdijiemei', '兄弟姐妹', 'xiōngdì jiěmèi', 'hermanos y hermanas', 'familia', 'p. 23'],
  ['liang-kou-ren', '两口人', 'liǎng kǒu rén', 'dos miembros de una familia', 'expresiones', 'pp. 16, 31'],
  ['ji-ge-pengyou', '几个朋友', 'jǐ ge péngyou', 'cuántos amigos / amigas', 'expresiones', 'p. 37'],
  ['zhe-shi-shenme', '这是什么', 'Zhè shì shénme', '¿qué es esto?', 'expresiones', 'p. 41'],
  ['zhe-shi-shei', '这是谁', 'Zhè shì shéi', '¿quién es?', 'expresiones', 'p. 43'],
];

export const session8Vocabulary = words.map(([id, hanzi, pinyin, meaning, category, pages]) => ({
  id, hanzi, pinyin, meaning, category, source: 'S8 · ' + pages, extra: false,
}));

export function session8Priority(word) {
  if (['和', '口', '个', '两', '朋友', '这'].includes(word.hanzi)) return 0;
  if (['几', '两口人', '几个朋友', '这是什么', '这是谁'].includes(word.hanzi)) return 1;
  return 2;
}

const structure = (id, title, tag, body, pattern, examples, note, pages) => ({
  id, title, tag, body, pattern, examples, note, source: 'S8 · ' + pages + ' · explicación y ejemplos creados',
});

export const session8Grammar = [
  structure('count-people', 'Contar personas y miembros de la familia', '口 · 个',
    'Usa 口 para contar a los miembros de una familia como grupo. Con personas en general, estudiantes, amigos o un tipo de familiar, puedes usar 个.',
    'Número o 几 + clasificador + sustantivo',
    [
      ['四口人 / 四个人', 'sì kǒu rén / sì ge rén', 'cuatro miembros de una familia / cuatro personas'],
      ['她有三个弟弟。', 'Tā yǒu sān ge dìdi.', 'Tiene tres hermanos menores.'],
      ['你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', '¿Cuántos sois en tu familia?'],
    ], '几 ocupa el lugar del número y conserva el clasificador. 个 suele sonar neutro (ge) en estas frases; aislado se lee gè.', 'pp. 4–15, 21, 25–30'),
  structure('two-with-classifiers', 'Elegir 两 o 二', '两 · 二',
    'Para decir que hay dos personas o dos miembros de una familia, usa 两 delante de 个 o 口. Para el número dos al contar, y como parte de números como 二十三, usa 二.',
    '两 + 个 / 口 + 人',
    [
      ['她家有两口人。', 'Tā jiā yǒu liǎng kǒu rén.', 'Son dos en su familia.'],
      ['我有两个哥哥。', 'Wǒ yǒu liǎng ge gēge.', 'Tengo dos hermanos mayores.'],
      ['他二十三岁。', 'Tā èr shí sān suì.', 'Tiene veintitrés años.'],
    ], 'Compara 两个人, dos personas, con 二十个人, veinte personas.', 'pp. 16, 22, 31–32'),
  structure('join-with-he', 'Enumerar con 和', '和',
    '和 significa «y» al unir nombres o pronombres. En una lista, colócalo antes del último elemento.',
    'A、B 和 C',
    [
      ['我和妹妹', 'wǒ hé mèimei', 'mi hermana menor y yo'],
      ['她家有四口人：爸爸、妈妈、姐姐和她。', 'Tā jiā yǒu sì kǒu rén: bàba, māma, jiějie hé tā.', 'Son cuatro en su familia: su padre, su madre, su hermana mayor y ella.'],
    ], 'Al enumerar quién vive en casa, incluye a la persona de la que hablas si forma parte del grupo.', 'pp. 5–8, 14'),
  structure('count-friends', 'Preguntar cuántos amigos tiene alguien', '几个朋友',
    '朋友 significa «amigo» o «amiga» y se puede contar con 个. 几个朋友 pregunta cuántos amigos; 朋友吗 confirma si lo son.',
    'Persona + 有 + 几个朋友？',
    [
      ['她有几个朋友？', 'Tā yǒu jǐ ge péngyou?', '¿Cuántos amigos tiene?'],
      ['她有两个朋友。', 'Tā yǒu liǎng ge péngyou.', 'Tiene dos amigos.'],
      ['你们是朋友吗？', 'Nǐmen shì péngyou ma?', '¿Sois amigos?'],
    ], '朋友 se pronuncia péngyou, con la segunda sílaba neutra.', 'pp. 35–37'),
  structure('point-and-identify', 'Identificar personas y cosas', '这 · 谁 · 什么',
    'Usa 这是 para presentar lo que señalas. Pregunta con 谁 si quieres saber quién es la persona, y con 什么 si quieres saber qué es algo.',
    '这是 + 谁 / 什么 / nombre o sustantivo',
    [
      ['这是谁？', 'Zhè shì shéi?', '¿Quién es?'],
      ['这是我朋友。', 'Zhè shì wǒ péngyou.', 'Es mi amigo / amiga.'],
      ['这是什么？', 'Zhè shì shénme?', '¿Qué es esto?'],
      ['这是电话。', 'Zhè shì diànhuà.', 'Esto es un teléfono.'],
    ], '谁 y 什么 ya marcan la pregunta. Para confirmar una identidad, usa 吗: 这是你姐姐吗？', 'pp. 39–43'),
];

export const session8Dialogue = [
  ['A', '这是谁？', 'Zhè shì shéi?', '¿Quién es?'],
  ['B', '这是我朋友。她叫林月。', 'Zhè shì wǒ péngyou. Tā jiào Lín Yuè.', 'Es mi amiga. Se llama Lin Yue.'],
  ['A', '她家有几口人？', 'Tā jiā yǒu jǐ kǒu rén?', '¿Cuántas personas hay en su familia?'],
  ['B', '她家有两口人：妈妈和她。', 'Tā jiā yǒu liǎng kǒu rén: māma hé tā.', 'Son dos: su madre y ella.'],
  ['A', '她有几个朋友？', 'Tā yǒu jǐ ge péngyou?', '¿Cuántos amigos tiene?'],
  ['B', '她有三个朋友。', 'Tā yǒu sān ge péngyou.', 'Tiene tres amigos.'],
];

const question = (id, type, skill, prompt, fields, pages) => ({
  id: 's8-' + id, type, skill, prompt, ...fields, source: 'S8 · ' + pages + ' · práctica creada',
});

export const session8Questions = [
  question('family-classifier', 'choice', 'Clasificadores', 'Completa «Son seis en su familia».',
    {hanzi: '他家有六 ___ 人。', options: ['口', '岁', '和'], answer: '口', explanation: '口 cuenta a los miembros de la familia como grupo.'}, 'pp. 4–5'),
  question('person-classifier', 'choice', 'Clasificadores', 'Completa «Ella tiene tres hermanos menores».',
    {hanzi: '她有三 ___ 弟弟。', options: ['个', '口', '岁'], answer: '个', explanation: 'Usa 个 para contar hermanos menores. 口 cuenta al grupo familiar en 三口人.'}, 'pp. 21, 25–27'),
  question('two-count', 'choice', 'Números', '¿Cómo dices «dos estudiantes»?',
    {options: ['两个学生', '二十个学生', '两口人'], answer: '两个学生', explanation: 'Para dos delante de 个, usa 两. 二十 significa veinte.'}, 'pp. 25, 31–32'),
  question('two-family', 'order', 'Construir frases', 'Ordena «Somos dos en mi familia».',
    {tokens: ['口', '人', '我家', '两', '有'], answer: '我家有两口人', explanation: '我家 + 有 + 两 + 口 + 人。'}, 'pp. 16, 31'),
  question('he-list', 'choice', 'Estructuras', 'Completa «Son tres en su familia: su padre, su madre y ella».',
    {hanzi: '她家有三口人：爸爸、妈妈 ___ 她。', options: ['和', '吗', '几'], answer: '和', explanation: '和 une el último elemento a la lista.'}, 'pp. 5–8'),
  question('family-order', 'order', 'Construir frases', 'Ordena «¿Cuántas personas hay en su familia?».',
    {tokens: ['几', '口', '她家', '人', '有'], answer: '她家有几口人', explanation: '几 pide la cantidad y va delante del clasificador 口.'}, 'pp. 9–15'),
  question('family-reading', 'choice', 'Lectura', 'Lee la descripción. ¿Cuántas hermanas mayores tiene?',
    {hanzi: '她家有四口人：妈妈、两个姐姐和她。', options: ['Dos', 'Tres', 'Cuatro'], answer: 'Dos', explanation: '两个姐姐 son dos hermanas mayores. 四口人 es el total de la familia.'}, 'pp. 17–23'),
  question('age-reading', 'choice', 'Lectura', '¿Cuántos años tiene y a qué hermano menciona?',
    {hanzi: '他二十二岁。他有一个弟弟，没有姐姐。', options: ['22 años y un hermano menor', '22 años y una hermana mayor', '20 años y un hermano mayor'], answer: '22 años y un hermano menor', explanation: '二十二岁 son 22 años. 一个弟弟 es un hermano menor.'}, 'pp. 17–23'),
  question('friend-count', 'order', 'Construir frases', 'Ordena «¿Cuántos amigos tiene él?».',
    {tokens: ['个', '朋友', '有', '几', '他'], answer: '他有几个朋友', explanation: '他 + 有 + 几 + 个 + 朋友。'}, 'pp. 35–37'),
  question('friend-confirm', 'choice', 'Diálogo', '¿Cómo confirmas si dos personas son amigas?',
    {options: ['他们是朋友吗？', '他有几个朋友？', '他家有几口人？'], answer: '他们是朋友吗？', explanation: '吗 convierte la afirmación 他们是朋友 en una pregunta de sí o no.'}, 'pp. 35–37'),
  question('who-vs-what', 'choice', 'Diálogo', 'Señalas a una persona. ¿Qué pregunta pide su identidad?',
    {options: ['这是谁？', '这是什么？', '这是你家吗？'], answer: '这是谁？', explanation: '谁 pregunta quién; 什么 pregunta qué.'}, 'pp. 39–43'),
  question('identify-object', 'order', 'Construir frases', 'Ordena «¿Qué es esto?».',
    {tokens: ['什么', '这', '是'], answer: '这是什么', explanation: '这 + 是 + 什么。什么 va en el lugar de la respuesta.'}, 'p. 41'),
  question('recognize-two', 'choice', 'Reconocer caracteres', 'Reconoce en caracteres la frase escrita en pinyin.',
    {kind: 'recognition', phrase: true, cue: 'Tā jiā yǒu liǎng kǒu rén.', options: ['她家有两口人。', '她家有两个朋友。', '她家有六口人。'], answer: '她家有两口人。', explanation: '两口人 son dos miembros de una familia.'}, 'pp. 16, 31'),
  question('recognize-who', 'choice', 'Reconocer caracteres', 'Reconoce la pregunta «¿Quién es?».',
    {kind: 'recognition', phrase: true, cue: 'Zhè shì shéi?', options: ['这是谁？', '这是什么？', '你是谁？'], answer: '这是谁？', explanation: '这 señala a la persona y 谁 pregunta por su identidad.'}, 'pp. 41–43'),
];

export const session8Listening = [
  {
    hanzi: '我叫林月。我家有两口人。这是我妈妈，她叫林芳，四十三岁。',
    pinyin: 'Wǒ jiào Lín Yuè. Wǒ jiā yǒu liǎng kǒu rén. Zhè shì wǒ māma, tā jiào Lín Fāng, sì shí sān suì.',
    prompt: '¿Cuántas personas hay en su familia? ¿Cómo se llama su madre y qué edad tiene?',
    answer: 'Dos personas. Su madre se llama Lin Fang y tiene 43 años.',
  },
  {
    hanzi: '我叫周宁。我家有四口人：爸爸、妈妈、哥哥和我。我哥哥叫周明，二十四岁。',
    pinyin: 'Wǒ jiào Zhōu Níng. Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ. Wǒ gēge jiào Zhōu Míng, èr shí sì suì.',
    prompt: '¿Cuántas personas hay en su familia? ¿Cómo se llama su hermano mayor y qué edad tiene?',
    answer: 'Cuatro personas. Su hermano mayor se llama Zhou Ming y tiene 24 años.',
  },
];

export function session8ListeningHTML(showPinyin) {
  return `<section class="card"><h2>Escucha nombres y edades</h2>
    <p>Escucha cada presentación en mandarín y anota los datos que te pide la pregunta. La voz es la del dispositivo.</p>
    ${session8Listening.map(({hanzi, pinyin, prompt, answer}, i) => `<article class="example">
      <h3>Presentación ${i + 1}</h3>
      <p>${prompt}</p>
      <button class="button secondary" data-s8-listen="${i}">Escuchar presentación ${i + 1}</button>
      <p class="source-note" role="status"></p>
      <details><summary>Ver respuesta y transcripción</summary>
        <p>${answer}</p>
        <p class="hanzi" lang="zh-Hans">${hanzi}</p>
        ${showPinyin ? `<p class="pinyin" lang="zh-Latn-pinyin">${pinyin}</p>` : ''}
      </details>
    </article>`).join('')}
    <p class="source-note">Práctica creada a partir de la actividad de comprensión oral de S8, p. 33.</p>
  </section>`;
}

export function playSession8Listening(button) {
  const status = button.nextElementSibling;
  const item = session8Listening[Number(button.dataset.s8Listen)];
  const synth = window.speechSynthesis;
  const unavailable = 'El dispositivo no ha podido reproducir una voz en mandarín. Puedes abrir la transcripción.';
  if (!synth || !window.SpeechSynthesisUtterance) {
    status.textContent = unavailable;
    return;
  }
  synth.cancel();
  const utterance = new window.SpeechSynthesisUtterance(item.hanzi);
  const voices = synth.getVoices();
  const voice = voices.find(({lang}) => /^zh[-_](CN|Hans)([-_]|$)/i.test(lang))
    || voices.find(({lang}) => /^(zh|zh[-_]TW|cmn(?:[-_].*)?)$/i.test(lang));
  if (voices.length && !voice) {
    status.textContent = unavailable;
    return;
  }
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || 'zh-CN';
  utterance.rate = 0.8;
  utterance.onend = () => { status.textContent = ''; };
  utterance.onerror = ({error}) => {
    status.textContent = ['canceled', 'interrupted'].includes(error) ? '' : unavailable;
  };
  status.textContent = 'Reproduciendo…';
  synth.speak(utterance);
}
