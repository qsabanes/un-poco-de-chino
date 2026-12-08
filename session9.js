// Session order is defined by U3.4 (S9).pdf. All practice below is original.
export const session9Class={id:9,title:'De quién es y quiénes son',subtitle:'Posesión con 的, grupos con 都, familia, parejas y mascotas.',sources:['U3.4 (S9).pdf'],topics:['的: posesión y orden de las palabras','都不 frente a 不都; orden 也都','Hijos, parejas y animales con 只'],book:'Camino al chino I · apoyo de U3'};
const words=[
 ['dou','都','dōu','todos / todas / ambos (antes del verbo)','estructuras','12–18'],
 ['dou-bu','都不','dōu bù','ninguno… (都 + negación antes del verbo)','estructuras','14'],
 ['dou-meiyou','都没有','dōu méiyǒu','ninguno tiene / ninguno hay, según el contexto','estructuras','14, 18'],
 ['bu-dou','不都','bù dōu','no todos…','estructuras','15'],
 ['ye-dou','也都','yě dōu','también todos / también ambos','estructuras','16–17'],
 ['zhaopian','照片','zhàopiàn','foto / fotografía','expresiones','1, 7–8, 44'],
 ['nver','女儿',"nǚ'ér",'hija','familia','26–29, 38'],
 ['erzi','儿子','érzi','hijo','familia','26–29, 38'],
 ['zhangfu','丈夫','zhàngfu','marido / esposo','familia','26–29, 38'],
 ['qizi','妻子','qīzi','mujer / esposa','familia','27–29, 38, 44'],
 ['nan-pengyou','男朋友','nán péngyou','novio','personas','26, 31–32'],
 ['nv-pengyou','女朋友','nǚ péngyou','novia','personas','26, 31–32'],
 ['nan','男','nán','hombre / masculino','personas','32–33'],
 ['nv','女','nǚ','mujer / femenino','personas','32–33, 40'],
 ['mao','猫','māo','gato / gata','animales','34–35'],
 ['gou','狗','gǒu','perro / perra','animales','28, 34–36'],
 ['zhi-animal','只','zhī','clasificador usado aquí para gatos y perros','estructuras','35'],
 ['san-zhi-mao','三只猫','sān zhī māo','tres gatos','expresiones','35'],
 ['liang-zhi-gou','两只狗','liǎng zhī gǒu','dos perros','expresiones','35'],
 ['wo-de','我的','wǒ de','mi / mío / mía','expresiones','2, 4, 9'],
 ['ni-de','你的','nǐ de','tu / tuyo / tuya','expresiones','2, 9'],
 ['nin-de','您的','nín de','su / suyo (de usted)','expresiones','9'],
 ['ta-de','他的','tā de','su / suyo (de él)','expresiones','9'],
 ['ta-f-de','她的','tā de','su / suyo (de ella)','expresiones','9'],
 ['women-de','我们的','wǒmen de','nuestro / nuestra','expresiones','9'],
 ['nimen-de','你们的','nǐmen de','vuestro / vuestra','expresiones','9'],
 ['tamen-de','他们的','tāmen de','su / suyo (de ellos o grupo mixto)','expresiones','9'],
 ['tamen-f-de','她们的','tāmen de','su / suyo (de ellas)','expresiones','9'],
 ['wo-de-laoshi','我的老师','wǒ de lǎoshī','mi profesor / profesora','expresiones','4'],
 ['wo-de-pengyou','我的朋友','wǒ de péngyou','mi amigo / amiga','expresiones','1, 11']
];
export const session9Vocabulary=words.map(([id,hanzi,pinyin,meaning,category,pages])=>({id,hanzi,pinyin,meaning,category,source:`S9 · pp. ${pages}`,extra:false}));
export const session9Shared={de:'pp. 1–11',ye:'pp. 12, 16–18',bu:'pp. 14–15',meiyou:'pp. 14, 26, 44',you:'pp. 12–18, 26–28',shi:'pp. 13–18',he:'pp. 21, 28',liang:'pp. 28, 35','ge-classifier':'pp. 26–28',zhe:'pp. 34, 43–44',pengyou:'pp. 6, 11, 30–32',baba:'pp. 2, 21–24, 38',mama:'pp. 8, 21–24, 38',gege:'pp. 5, 38',didi:'pp. 12, 17–18, 23',jiejie:'pp. 1, 17, 38',meimei:'pp. 1, 12, 17–18, 38',yeye:'pp. 1, 21, 38',nainai:'pp. 1, 38',waigong:'pp. 1, 38',waipo:'pp. 1, 38',laoshi:'pp. 2, 4, 13, 23–24',xuesheng:'pp. 2, 15, 27',danshi:'p. 1',sui:'pp. 1, 23, 26–28',jinnian:'pp. 1, 23, 26–28'};
export function session9Priority(word){const i=['的','都','都不','都没有','不都','也都','照片'].indexOf(word.hanzi);if(i>=0)return i;if(['女儿','儿子','丈夫','妻子','男朋友','女朋友','猫','狗','只'].includes(word.hanzi))return 8;return /\bS[1-8]\b/.test(word.classSource||word.source)?10:9;}
const g=(id,title,tag,body,pattern,examples,note,pages)=>({id,title,tag,body,pattern,examples,note,source:`S9 · pp. ${pages} · explicación y ejemplos creados`});
export const session9Grammar=[
 g('possession-de','De quién es: primero el poseedor','的','En chino, el poseedor va delante. 的 enlaza a quien posee o con quien se relaciona algo con el nombre que viene después.','Poseedor + 的 + nombre',[['我的老师','wǒ de lǎoshī','mi profesor/a'],['姐姐的朋友','jiějie de péngyou','el amigo o la amiga de la hermana mayor'],['她的照片','tā de zhàopiàn','su foto (de ella)']],'El orden se invierte respecto a «la foto de Anna»: 安娜的照片. 的 se lee de, con tono neutro. 他的 y 她的 suenan igual, pero indican poseedores distintos.','2–11'),
 g('omit-de','Cuándo puede omitirse 的','我妈妈 · 我的照片','Con pronombres y relaciones estrechas, como la familia, es habitual omitir 的. También se encuentra con 家 y otras relaciones cercanas. No lo suprimas automáticamente en cualquier combinación.','我（的）妈妈 / 我的照片',[['我妈妈 / 我的妈妈','wǒ māma / wǒ de māma','mi madre'],['我们家','wǒmen jiā','nuestra familia / nuestra casa'],['我的照片','wǒ de zhàopiàn','mi foto']],'Para «la foto de Anna», conserva 的: 安娜的照片. La omisión con familiares es una posibilidad, no una obligación.','8–11'),
 g('all-dou','Hablar de todos o de ambos','都','都 se coloca después del sujeto y antes del verbo o predicado. Abarca al grupo del que estás hablando: dos personas o más.','Sujeto plural + 都 + verbo o predicado',[['她们都是老师。','Tāmen dōu shì lǎoshī.','Todas ellas son profesoras.'],['我爸爸和妈妈都是老师。','Wǒ bàba hé māma dōu shì lǎoshī.','Mi padre y mi madre son profesores.'],['他们都二十岁。','Tāmen dōu èr shí suì.','Todos ellos tienen veinte años.']],'En la frase de edad no añadas 是 ni 有: 都 también puede ir ante un predicado sin verbo como 二十岁.','12–13, 18, 23'),
 g('dou-negation','Ninguno no es lo mismo que no todos','都不 · 不都','El orden cambia el alcance de la negación. 都不 niega para todo el grupo: ninguno. 不都 niega que se cumpla para todos: no todos. Con 有, la negación es 没有.','都 + 不 / 没有 ≠ 不 + 都',[['他们都不是老师。','Tāmen dōu bú shì lǎoshī.','Ninguno de ellos es profesor.'],['他们不都是老师。','Tāmen bù dōu shì lǎoshī.','No todos ellos son profesores.'],['她们都没有弟弟。','Tāmen dōu méiyǒu dìdi.','Ninguna de ellas tiene hermano menor.']],'不都 no equivale a «ninguno». 都没有 usa 没有 para negar 有; no se dice 都不有. Ante 是, 不 se pronuncia bú; ante 都, bù.','14–15, 18'),
 g('also-all','También todos: el orden es 也都','也 · 都 · 也都','也 añade «también» a una información anterior. 都 incluye a todo un grupo. Si aparecen juntos, 也 va delante de 都.','Sujeto + 也 + 都 + verbo',[['我有妹妹，你也有妹妹。','Wǒ yǒu mèimei, nǐ yě yǒu mèimei.','Tengo hermana menor y tú también.'],['我们都有妹妹。','Wǒmen dōu yǒu mèimei.','Todos nosotros tenemos hermana menor.'],['我们是学生，他们也都是学生。','Wǒmen shì xuésheng, tāmen yě dōu shì xuésheng.','Somos estudiantes y ellos también lo son todos.']],'Piensa en el contexto: 也 compara con otra persona o grupo; 都 abarca a los miembros del grupo actual. Si se combinan, usa 也都.','12, 16–18'),
 g('family-relations','Hijos, cónyuges y parejas','女儿 · 儿子 · 丈夫 · 妻子','女儿 y 儿子 son hija e hijo. 丈夫 y 妻子 son marido y esposa. 男朋友 y 女朋友 expresan novio y novia, mientras que 朋友 solo significa amigo o amiga.','Poseedor +（的）+ familiar o pareja',[['她的女儿','tā de nǚ’ér','su hija'],['我妻子和我儿子','wǒ qīzi hé wǒ érzi','mi esposa y mi hijo'],['他没有女朋友。','Tā méiyǒu nǚ péngyou.','Él no tiene novia.']],'En 女儿 se escribe apóstrofo para separar nǚ y ér. En 妻子、儿子 y 丈夫, la segunda sílaba es neutra en la lectura habitual que usamos para practicar.','26–33, 38'),
 g('animal-classifier','Contar gatos y perros','只 · 个 · 口','Usa 只 para contar los gatos y perros de estos ejemplos. El clasificador va entre el número y el animal. Para dos delante del clasificador, se usa 两.','Número + 只 + 猫 / 狗',[['三只猫','sān zhī māo','tres gatos'],['两只狗','liǎng zhī gǒu','dos perros'],['我有一只猫。','Wǒ yǒu yì zhī māo.','Tengo un gato.']],'No confundas 只, para estos animales, con 个, para contar personas en general, o 口, para el total de miembros humanos de una familia. Aquí 只 se lee zhī, con primer tono.','28, 34–35')
];
export const session9Dialogue=[['A','这是你家的照片吗？','Zhè shì nǐ jiā de zhàopiàn ma?','¿Esta es una foto de tu familia?'],['B','是的。这是我丈夫，这是我女儿。','Shì de. Zhè shì wǒ zhàngfu, zhè shì wǒ nǚ’ér.','Sí. Este es mi marido y esta es mi hija.'],['A','你丈夫是老师吗？','Nǐ zhàngfu shì lǎoshī ma?','¿Tu marido es profesor?'],['B','是的，我们都是老师。','Shì de, wǒmen dōu shì lǎoshī.','Sí, ambos somos profesores.'],['A','你们都有弟弟吗？','Nǐmen dōu yǒu dìdi ma?','¿Ambos tenéis hermano menor?'],['B','我们不都有弟弟。我有弟弟，我丈夫没有。','Wǒmen bù dōu yǒu dìdi. Wǒ yǒu dìdi, wǒ zhàngfu méiyǒu.','No ambos: yo tengo hermano menor y mi marido no.'],['A','这是什么？','Zhè shì shénme?','¿Qué es esto?'],['B','这是我女儿的猫。我们也有两只狗。','Zhè shì wǒ nǚ’ér de māo. Wǒmen yě yǒu liǎng zhī gǒu.','Es el gato de mi hija. También tenemos dos perros.']];
const q=(id,type,skill,prompt,fields,pages)=>({id:'s9-'+id,type,skill,prompt,...fields,source:`S9 · pp. ${pages} · práctica creada`});
export const session9Questions=[
 q('possessor','order','Posesión','Construye «el amigo de la hermana mayor».',{tokens:['朋友','姐姐','的'],answer:'姐姐的朋友',explanation:'El poseedor 姐姐 precede a 的 y al nombre 朋友.'},'2–7, 11'),
 q('photo-order','order','Posesión','Ordena «Esta es mi foto».',{tokens:['照片','这是','我的'],answer:'这是我的照片',explanation:'我的 + 照片: el poseedor va delante de la cosa poseída.'},'7–8'),
 q('de-reading','pinyin','Pinyin','Escribe el pinyin de la partícula de posesión 的.',{hanzi:'的',answer:'de',explanation:'En este uso se lee de, neutro. Se acepta de, de5 o de0.'},'2'),
 q('de-omit','choice','Posesión','¿Qué pareja puede significar «mi madre»?',{options:['我妈妈 / 我的妈妈','妈妈我 / 妈妈的我','我的 / 的妈妈'],answer:'我妈妈 / 我的妈妈',explanation:'Con un familiar y un pronombre se puede omitir 的. No es obligatorio omitirlo.'},'8'),
 q('keep-de-photo','choice','Posesión','¿Qué forma usarías para «la foto de Anna»?',{options:['安娜的照片','照片的安娜','安娜照片'],answer:'安娜的照片',explanation:'安娜 + 的 + 照片. No suprimas 的 siguiendo sin más el modelo de 我妈妈.'},'7–8'),
 q('his-hers','choice','Posesión','¿Cómo escribes «su foto», indicando que pertenece a ella?',{options:['她的照片','他的照片','我的照片'],answer:'她的照片',explanation:'她 = ella; 他 = él. Ambas formas se leen tā, así que los caracteres distinguen el poseedor.'},'9'),
 q('our','choice','Posesión','Completa «nuestro profesor».',{hanzi:'___ 老师',options:['我们的','你们的','她们的'],answer:'我们的',explanation:'我们 + 的 = nuestro / nuestra.'},'9'),
 q('photo-reading','pinyin','Pinyin','Escribe el pinyin de 照片.',{hanzi:'照片',answer:'zhàopiàn',explanation:'Zhàopiàn tiene dos cuartos tonos. Puedes escribir zhao4pian4.'},'7, 44'),
 q('all-place','order','都','Ordena «Todos nosotros somos estudiantes».',{tokens:['学生','我们','是','都'],answer:'我们都是学生',explanation:'El orden es sujeto + 都 + verbo + objeto.'},'12–13'),
 q('both','choice','都','Lee 我爸爸和妈妈都是老师. ¿Qué indica 都?',{options:['Que ambos son profesores.','Que solo uno es profesor.','Que ninguno es profesor.'],answer:'Que ambos son profesores.',explanation:'都 abarca a las dos personas del sujeto: padre y madre.'},'13, 23'),
 q('none','choice','Negación con 都','¿Qué significa 他们都不是老师？',{options:['Ninguno de ellos es profesor.','No todos ellos son profesores.','Todos ellos son profesores.'],answer:'Ninguno de ellos es profesor.',explanation:'都 + 不 niega para todos los miembros del grupo.'},'14'),
 q('not-all','choice','Negación con 都','¿Qué significa 他们不都是老师？',{options:['No todos ellos son profesores.','Ninguno de ellos es profesor.','Todos ellos son profesores.'],answer:'No todos ellos son profesores.',explanation:'不 + 都 significa no todos; no equivale a ninguno.'},'15'),
 q('mixed-group','choice','Negación con 都','De cuatro personas, dos son profesoras y dos no. ¿Qué frase encaja?',{options:['他们不都是老师。','他们都不是老师。','他们都是老师。'],answer:'他们不都是老师。',explanation:'La propiedad no se cumple para todos: 不都是老师.'},'14–15'),
 q('none-have','order','Negación con 都','Ordena «Ninguno de ellos tiene hermano menor».',{tokens:['弟弟','他们','没有','都'],answer:'他们都没有弟弟',explanation:'都 + 没有. 有 se niega con 没有, no con 不有.'},'14, 18'),
 q('not-all-have','order','Negación con 都','Ordena «No todos tenemos hermana mayor».',{tokens:['姐姐','我们','有','不都'],answer:'我们不都有姐姐',explanation:'不都 niega que todos tengan hermana mayor.'},'15'),
 q('also-all','order','也 y 都','Antes has dicho que tu grupo es de estudiantes. Ordena «Ellos también son todos estudiantes».',{tokens:['学生','都是','他们','也'],answer:'他们也都是学生',explanation:'Si aparecen juntos, el orden es 也都, antes del verbo.'},'16–17'),
 q('ye-vs-dou','choice','也 y 都','Yo soy profesor. Tú también eres profesor. Completa 我是老师，你 ___ 是老师。',{options:['也','的','只'],answer:'也',explanation:'也 añade que tú también cumples lo que se acaba de decir de otra persona.'},'12, 17'),
 q('all-age','choice','都','¿Qué frase dice que todos tienen 25 años?',{options:['他们都二十五岁。','他们都是二十五岁。','他们都有二十五岁。'],answer:'他们都二十五岁。',explanation:'都 va delante del predicado de edad, sin añadir 是 ni 有.'},'18'),
 q('dou-reading','pinyin','Pinyin','Escribe el pinyin de 都 cuando significa «todos».',{hanzi:'都',answer:'dōu',explanation:'En este uso, dōu tiene primer tono: dou1.'},'12'),
 q('daughter','choice','Familia','¿Qué significa 女儿?',{hanzi:'女儿',options:['Hija','Hermana menor','Esposa'],answer:'Hija',explanation:'女儿 nǚ’ér = hija. 妹妹 = hermana menor; 妻子 = esposa.'},'29, 38'),
 q('spouse','choice','Familia','¿Qué pareja corresponde a «marido, esposa»?',{options:['丈夫、妻子','哥哥、姐姐','儿子、女儿'],answer:'丈夫、妻子',explanation:'丈夫 zhàngfu y 妻子 qīzi nombran a los cónyuges.'},'29, 38'),
 q('girlfriend','choice','Personas','¿Qué palabra significa «novia»?',{options:['女朋友','朋友','妻子'],answer:'女朋友',explanation:'女朋友 = novia; 朋友 = amigo/a; 妻子 = esposa.'},'30–33'),
 q('wife-reading','pinyin','Pinyin','Escribe el pinyin de 妻子.',{hanzi:'妻子',answer:'qīzi',explanation:'Qīzi: primer tono + tono neutro. Puedes escribir qi1zi5.'},'29'),
 q('daughter-reading','pinyin','Pinyin','Escribe el pinyin de 女儿. Puedes usar v para ü.',{hanzi:'女儿',answer:"nǚ’ér",explanation:'Nǚ’ér: tercer tono + segundo tono. Puedes escribir nv3er2.'},'29'),
 q('cat-dog','choice','Animales','¿Qué pareja significa «gato, perro»?',{options:['猫、狗','狗、猫','女儿、儿子'],answer:'猫、狗',explanation:'猫 māo = gato; 狗 gǒu = perro.'},'34'),
 q('animal-classifier','choice','Clasificadores','Completa «tres gatos».',{hanzi:'三 ___ 猫',options:['只','口','岁'],answer:'只',explanation:'三只猫. Aquí 只 se lee zhī y cuenta animales.'},'35'),
 q('two-dogs','order','Clasificadores','Construye «dos perros».',{tokens:['狗','两','只'],answer:'两只狗',explanation:'两 + 只 + 狗. Para dos delante de un clasificador, usa 两.'},'35'),
 q('classifier-scope','choice','Clasificadores','Elige la serie correcta: «tres gatos / dos amigos / cinco personas de la familia».',{options:['三只猫 / 两个朋友 / 五口人','三个猫 / 两口朋友 / 五只人','三口猫 / 两只朋友 / 五个人'],answer:'三只猫 / 两个朋友 / 五口人',explanation:'只 para estos animales; 个 para amigos; 口 para el total familiar en 五口人.'},'35 · comparación con clasificadores anteriores'),
 q('relative-reading','choice','Lectura','Lee este ejemplo creado: 她有一个儿子。她儿子的妻子叫安娜。 ¿Quién es Anna respecto al hijo?',{options:['Su esposa','Su hija','Su hermana'],answer:'Su esposa',explanation:'她儿子的妻子 identifica a la esposa del hijo de ella. El poseedor aparece delante de 的.'},'26–28'),
 q('reading-pets','choice','Lectura','Lee: 我有两个朋友。他们都是学生。他们不都有猫。 ¿Qué sabemos?',{options:['Ambos son estudiantes, pero no ambos tienen gato.','Ninguno es estudiante.','Ambos tienen gato.'],answer:'Ambos son estudiantes, pero no ambos tienen gato.',explanation:'都是 incluye a ambos; 不都有 niega que los dos tengan gato.'},'12–18, 34–35'),
 q('recognize-owner','choice','Reconocer caracteres','Reconoce «la foto de ella».',{kind:'recognition',phrase:true,cue:'Tā de zhàopiàn',cueMeaning:'la foto de ella',options:['她的照片','他的照片','她的朋友'],answer:'她的照片',explanation:'她 distingue a la poseedora; 的 enlaza el poseedor y 照片.'},'7–9'),
 q('recognize-not-all','choice','Reconocer caracteres','Reconoce «no todos ellos son profesores».',{kind:'recognition',phrase:true,cue:'Tāmen bù dōu shì lǎoshī',options:['他们不都是老师。','他们都不是老师。','他们也都是老师。'],answer:'他们不都是老师。',explanation:'不都 = no todos; 都不 = ninguno.'},'14–16'),
 q('recognize-dogs','choice','Reconocer caracteres','Reconoce «dos perros».',{kind:'recognition',phrase:true,cue:'Liǎng zhī gǒu',options:['两只狗','三只猫','两个朋友'],answer:'两只狗',explanation:'两 = dos; 只 = clasificador; 狗 = perro.'},'35')
];
export const session9BookTracks=[{id:'03-5',page:56,title:'La familia de Lin Na',reference:'S9 · pp. 22–24',note:'Pregunta por el tamaño de su familia, la profesión de sus padres y la edad de sus hermanos. Abre las preguntas de comprensión de la p. 56.'},{id:'03-3',page:45,title:'La foto de la familia de Martín',reference:'S9 · pp. 43–45',note:'Escucha quién aparece en la foto y qué relación tiene con Martín. Después responde las preguntas de la p. 45.'}];
export function session9ListeningHTML(){return `<div class="note-box"><strong>Escucha del libro.</strong> Estas dos pistas corresponden a los diálogos trabajados en S9. Requieren que importes tus audios del libro en este navegador. Los ejercicios creados de lectura se practican por separado en el repaso.</div>${session9BookTracks.map(t=>`<section class="card spaced"><span class="tag">PISTA ${t.id}</span><h2>${t.title}</h2><p>${t.note}</p><button class="button secondary" data-book-track="${t.id}">Abrir pista ${t.id}</button><p class="source-note">${t.reference} · Camino al chino I, p. ${t.page} · correspondencia verificada en el libro.</p></section>`).join('')}`;}
