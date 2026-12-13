/* Алгоритмдештирүү жана программалоонун негиздери · ПОВ-1-25 · 14–17-декабрь 2026
   Ар бир тапшырманын tests массиви автоматтык текшерүү үчүн. */
const NOMUT = (f, arg) => `(()=>{const a=${arg};const k=JSON.stringify(a);${f}(a);return JSON.stringify(a)===k})()`;

window.COURSE = {
  key: 'algo25',
  topic: 'Алгоритмдештирүү',
  title: 'Алгоритмдештирүү жана программалоонун негиздери',
  sub: '14–17-декабрдагы 4 сабак: массивдер, сорттоо, саптар жана функциялар. Ар бир сабакта JavaScriptте функция жазасыз, система аны тесттер менен өзү текшерип, баа коёт. Кийинки сабак мурдагы тапшырма аткарылганда гана ачылат.',
  lessons: [
  /* ======================= 1 ======================= */
  {
    id: 'l1', short: 'Массивдер: издөө', day: 'Дүйшөмбү', date: '14.12.2026', pair: '1-пара', kind: 'Практикалык иш №9',
    title: 'Бир өлчөмдүү массивдер: перебор жана издөө',
    goal: 'Массивди түзүүнү, индекс боюнча кайрылууну, цикл менен переборду жана сызыктуу издөөнү үйрөнүү.',
    theory: `
<p><b>Массив</b> – бир ат менен аталган, номерленген элементтердин тизмеги: <code>const a = [5, 3, 8];</code></p>
<ul>
<li>Индекстер <b>0дөн</b> башталат: <code>a[0]</code> – биринчи, акыркысы – <code>a[a.length - 1]</code>.</li>
<li><code>a.length</code> – узундугу, <code>a.push(x)</code> – аягына кошуу.</li>
<li>Перебор: <code>for (let i = 0; i &lt; a.length; i++)</code> – индекс керек болсо; <code>for (const x of a)</code> – маанилер гана.</li>
</ul>
<h3>Сызыктуу издөө</h3>
<p>Элементтерди биринен соң бирин салыштырабыз. Табылса – индексин кайтарабыз, табылбаса – <code>-1</code>. Эң жаман учурда <code>a.length</code> салыштыруу болот. Даяр <code>indexOf()</code> жана <code>includes()</code> методдору да ичинде ушундай перебор жасайт.</p>
<pre>function linearSearch(arr, x) {
  for (let i = 0; i &lt; arr.length; i++) {
    if (arr[i] === x) return i;   // табылды
  }
  return -1;                      // табылган жок
}
console.log(linearSearch(["Айбек", "Нурай", "Бекзат"], "Нурай")); // 1</pre>
<h3>Объекттердин массиви</h3>
<pre>const products = [
  { name: "Калем",  price: 30 },
  { name: "Дептер", price: 60 }
];
for (const p of products) console.log(p.name, p.price);</pre>
<div class="note">Функция натыйжаны <code>return</code> менен кайтарышы керек – система ошол маанини текшерет. <code>console.log</code> өзүңүздүн текшерүүңүз үчүн гана.</div>`,
    ws: {
      fns: ['linearSearch', 'numbered', 'addName', 'countGrade', 'allIndexes', 'cheaper', 'reversed', 'swapEnds', 'searchCount'],
      starter: `// 1. Сызыктуу издөө: x табылса индексин, табылбаса -1 кайтаргыла.
//    indexOf / includes колдонбоңуз – цикл менен жазыңыз.
function linearSearch(arr, x) {

}

// 2. ["Айбек", "Нурай"]  →  ["0: Айбек", "1: Нурай"]
function numbered(arr) {

}

// 3. Атты trim() кылып, бош эмес жана кайталанбаган болсо push кылып true,
//    болбосо эч нерсе кошпой false кайтаргыла.
function addName(arr, name) {

}

// 4. Баалар массивинде g деген баа канча жолу кездешет?
function countGrade(grades, g) {

}

// 5. x кездешкен БАРДЫК индекстердин массиви: allIndexes([2,7,2], 2) → [0, 2]
function allIndexes(arr, x) {

}

// 6. Баасы maxPrice'тан АРЗАН товарлардын аттары: [{name, price}, ...] → ["Калем", ...]
function cheaper(products, maxPrice) {

}

// 7а. Массивди тескери тартипте жаңы массив кылып кайтаргыла (reverse() колдонбой).
function reversed(arr) {

}

// 7б. Биринчи жана акыркы элементтин ордун алмаштырган ЖАҢЫ массив.
function swapEnds(arr) {

}

// Кошумча: сызыктуу издөө канча салыштыруу жасайт? (табылбаса arr.length)
function searchCount(arr, x) {

}

// Текшерүү үчүн:
console.log(linearSearch(["Айбек", "Нурай", "Бекзат"], "Бекзат"));
`
    },
    tasks: [
      {id: 'linear', text: '<code>linearSearch(arr, x)</code> – сызыктуу издөө: индексти же <code>-1</code> кайтарат, <code>indexOf</code>/<code>includes</code> колдонулбайт.', tests: [
        {c: "linearSearch(['Айбек','Нурай','Бекзат'], 'Бекзат')", exp: 2},
        {c: 'linearSearch([5,3,8,3], 3)', exp: 1},
        {c: 'linearSearch([5,3,8], 7)', exp: -1},
        {c: 'linearSearch([], 1)', exp: -1},
        {x: '!/indexOf|includes|findIndex|\\.find\\(/.test(String(linearSearch))', m: 'indexOf / includes / find колдонбой, цикл менен жазыңыз.'}]},
      {id: 'numbered', text: '<code>numbered(arr)</code> – ар бир элементтин алдына индексин жазат: <code>"0: Айбек"</code>.', tests: [
        {c: "numbered(['Айбек','Нурай','Эмир'])", exp: ['0: Айбек', '1: Нурай', '2: Эмир']},
        {c: 'numbered([])', exp: []}]},
      {id: 'add', text: '<code>addName(arr, name)</code> – бош же кайталанган атты кошпойт (<code>false</code>), болбосо <code>push</code> кылып <code>true</code> кайтарат.', tests: [
        {x: "(()=>{const a=['Айбек'];return addName(a,'Нурай')===true&&a.length===2&&a[1]==='Нурай'})()", m: "addName(['Айбек'], 'Нурай') атты массивге кошуп, true кайтарышы керек."},
        {x: "(()=>{const a=['Айбек'];return addName(a,'  Эмир  ')===true&&a[1]==='Эмир'})()", m: 'Аттын эки жагындагы боштуктарды trim() менен алып салыңыз.'},
        {x: "(()=>{const a=['Айбек'];return addName(a,'   ')===false&&a.length===1})()", m: 'Бош атты кошпоңуз жана false кайтарыңыз.'},
        {x: "(()=>{const a=['Айбек'];return addName(a,'Айбек')===false&&a.length===1})()", m: 'Кайталанган атты кошпоңуз жана false кайтарыңыз.'}]},
      {id: 'grade', text: '<code>countGrade(grades, g)</code> – <code>[5,3,4,5,2,4,5]</code> массивинде «5» жана «2» баалардын санын цикл менен эсептейт.', tests: [
        {c: 'countGrade([5,3,4,5,2,4,5], 5)', exp: 3},
        {c: 'countGrade([5,3,4,5,2,4,5], 2)', exp: 1},
        {c: 'countGrade([4,4,3], 5)', exp: 0}]},
      {id: 'all', text: '<code>allIndexes(arr, x)</code> – изделген сан бир нече жолу кездешсе, бардык индекстерин кайтарат.', tests: [
        {c: 'allIndexes([2,7,2,9,2], 2)', exp: [0, 2, 4]},
        {c: 'allIndexes([1,2,3], 5)', exp: []},
        {c: 'allIndexes([4], 4)', exp: [0]}]},
      {id: 'cheap', text: '<code>cheaper(products, maxPrice)</code> – киргизилген баадан <b>арзан</b> товарлардын аттарын кайтарат (табылбаса бош массив).', tests: [
        {c: "cheaper([{name:'Калем',price:30},{name:'Дептер',price:60},{name:'Сызгыч',price:45}], 50)", exp: ['Калем', 'Сызгыч']},
        {c: "cheaper([{name:'Ноутбук',price:50000}], 100)", exp: []},
        {c: "cheaper([{name:'Өчүргүч',price:50}], 50)", exp: []}]},
      {id: 'rev', text: '<code>reversed(arr)</code> – тескери тартиптеги жаңы массив (<code>reverse()</code>сиз); <code>swapEnds(arr)</code> – биринчи жана акыркы элементтин ордун алмаштырат. Баштапкы массив өзгөрбөйт.', tests: [
        {c: 'reversed([1,2,3,4])', exp: [4, 3, 2, 1]},
        {c: 'reversed([])', exp: []},
        {x: '!/\\.reverse\\s*\\(/.test(String(reversed))', m: 'reverse() колдонбой, цикл менен аягынан баштап чыгарыңыз.'},
        {x: NOMUT('reversed', '[1,2,3]'), m: 'reversed баштапкы массивди өзгөртпөшү керек – жаңы массив түзүңүз.'},
        {c: 'swapEnds([1,2,3,4])', exp: [4, 2, 3, 1]},
        {c: 'swapEnds([7])', exp: [7]},
        {x: NOMUT('swapEnds', '[1,2,3]'), m: 'swapEnds баштапкы массивди өзгөртпөшү керек: алгач көчүрмө алыңыз ([...arr]).'}]},
      {id: 'cnt', extra: true, text: '<code>searchCount(arr, x)</code> – сызыктуу издөө канча салыштыруу жасаганын кайтарат (10, 100, 1000 элементте сынап көрүңүз).', tests: [
        {c: 'searchCount([4,8,15,16], 15)', exp: 3},
        {c: 'searchCount([4,8,15,16], 99)', exp: 4},
        {c: 'searchCount(Array.from({length:1000},(_,i)=>i), 999)', exp: 1000},
        {c: 'searchCount([], 1)', exp: 0}]}
    ],
    quiz: [
      {q: 'Эмне үчүн массивдин биринчи элементинин индекси 0?', o: ['Индекс – массивдин башынан канча элемент жылыш керектигин көрсөтөт; биринчиге жылыш 0', 'JavaScript 1ди колдой албайт', 'Бул туура эмес, индекс 1ден башталат', 'Нөл эң кичине оң сан'], a: 0, e: 'Индекс – башынан эсептелген жылыш (offset).'},
      {q: 'Массивдин акыркы элементин кантип алабыз?', o: ['<code>a[a.length]</code>', '<code>a[a.length - 1]</code>', '<code>a[-1]</code>', '<code>a.last</code>'], a: 1, e: 'Индекстер 0дөн башталгандыктан акыркысы length − 1.'},
      {q: 'Классикалык <code>for</code> менен <code>for...of</code> циклинин айырмасы?', o: ['Айырмасы жок', '<code>for...of</code> тезирээк', 'Классикалык <code>for</code> индекс берет, <code>for...of</code> маанилерди гана берет', '<code>for...of</code> объекттер менен гана иштейт'], a: 2},
      {q: '1000 элементтүү массивде сызыктуу издөө эң жаман учурда канча салыштыруу жасайт?', o: ['10', '500', '1000', '1'], a: 2, e: 'Изделген элемент акырында же жок болсо – баарын салыштырабыз.'}
    ]
  },
  /* ======================= 2 ======================= */
  {
    id: 'l2', short: 'Сумма, мин/макс, сорттоо', day: 'Шейшемби', date: '15.12.2026', pair: '2-пара', kind: 'Практикалык иш №10',
    title: 'Сумма, орточо, минимум, максимум. Сорттоо',
    goal: 'Массивде сумма, орточо, минимум/максимум табуу жана тандап, көбүк менен сорттоону жазуу.',
    theory: `
<h3>Сумма жана орточо</h3>
<pre>let s = 0;
for (const x of a) s += x;
const avg = a.length ? s / a.length : 0;   // бош массивде 0гө бөлбөйбүз</pre>
<h3>Минимум жана максимум</h3>
<p>Баштапкы маани – массивдин <b>биринчи элементи</b>. <code>max = 0</code> деп алсак, бардык сандар терс болгондо ката берет: <code>[-5, -2]</code> массивинин максимуму 0 болуп калат.</p>
<pre>let max = a[0];
for (let i = 1; i &lt; a.length; i++) if (a[i] > max) max = a[i];</pre>
<h3>Тандап сорттоо (selection sort)</h3>
<p>Ар бир кадамда калган бөлүктөн эң кичинесин таап, алдыга коебуз. Сорттоо <b>көчүрмөдө</b> жасалат, баштапкы массив бузулбайт.</p>
<pre>function selectionSort(src) {
  const a = [...src];
  for (let i = 0; i &lt; a.length - 1; i++) {
    let m = i;
    for (let j = i + 1; j &lt; a.length; j++) if (a[j] &lt; a[m]) m = j;
    [a[i], a[m]] = [a[m], a[i]];
  }
  return a;
}</pre>
<h3>Көбүк менен сорттоо (bubble sort)</h3>
<p>Коңшу элементтерди салыштырып, туура эмес тартипте турса алмаштырабыз. Ар бир өтүүдө эң чоңу аягына «калкып» чыгат. Эки алгоритмдин тең татаалдыгы <b>n²</b>: 1000 элементке болжол менен 1 000 000 салыштыруу.</p>
<h3>Кокус сандар</h3>
<pre>const r = Math.floor(Math.random() * (max - min + 1)) + min;  // min..max</pre>
<h3>Даяр sort</h3>
<pre>[10, 9, 100].sort();               // [10, 100, 9] – саптай салыштырат!
[10, 9, 100].sort((a, b) => a - b); // [9, 10, 100]
students.sort((a, b) => b.score - a.score); // кемүү тартибинде</pre>`,
    ws: {
      fns: ['randomArray', 'sum', 'average', 'minMax', 'countAboveAverage', 'selectionSort', 'bubbleSort', 'rating', 'binarySearch'],
      starter: `// 1. n кокус бүтүн сандан (min..max) массив түзгүлө.
function randomArray(n, min, max) {

}

// 2. Сумма (reduce'сиз, цикл менен) жана орточо (бош массивде 0).
function sum(a) {

}
function average(a) {

}

// 3. { min, max } объектин кайтаргыла. Math.min / Math.max колдонбоңуз!
function minMax(a) {

}

// 4. Орточодон ЧОҢ элементтердин саны.
function countAboveAverage(a) {

}

// 5. Тандап сорттоо: жаңы сорттолгон массив, .sort() колдонбой.
function selectionSort(src) {

}

// 6. Көбүк менен сорттоо: { sorted: [...], swaps: алмаштыруулардын саны }
function bubbleSort(src) {

}

// 7. Тайпанын рейтинги: [{name, score}] → балл боюнча КЕМҮҮ тартибинде жаңы массив.
function rating(students) {

}

// Кошумча: сорттолгон массивде бинардык издөө (left, right, mid). Табылбаса -1.
function binarySearch(sorted, x) {

}

const arr = randomArray(20, 1, 100);
console.log(arr);
console.log(selectionSort(arr));
`
    },
    tasks: [
      {id: 'rand', text: '<code>randomArray(n, min, max)</code> – 20 кокус сандан (1–100) массив түзөт.', tests: [
        {x: '(()=>{const a=randomArray(20,1,100);return Array.isArray(a)&&a.length===20})()', m: 'randomArray(20, 1, 100) 20 элементтүү массив кайтарышы керек.'},
        {x: '(()=>{const a=randomArray(2000,1,100);return a.every(v=>Number.isInteger(v)&&v>=1&&v<=100)})()', m: 'Бардык элементтер 1ден 100гө чейинки бүтүн сан болушу керек: Math.floor(Math.random() * (max - min + 1)) + min'},
        {x: '(()=>{const a=randomArray(2000,1,100);return new Set(a).size>60&&a.includes(1)&&a.includes(100)})()', m: 'Сандар кокус болушу жана min, max чектери да чыгышы керек (формуладагы +1ди текшериңиз).'},
        {x: 'randomArray(5,3,3).every(v=>v===3)', m: 'min = max болсо, баары ошол сан болушу керек.'}]},
      {id: 'sum', text: '<code>sum(a)</code> жана <code>average(a)</code> – цикл менен сумма жана орточо (бош массивде 0).', tests: [
        {c: 'sum([1,2,3,4])', exp: 10}, {c: 'sum([])', exp: 0}, {c: 'sum([-5,5,10])', exp: 10},
        {c: 'average([2,4,6])', exp: 4}, {c: 'average([1,2])', exp: 1.5}, {c: 'average([])', exp: 0},
        {x: '!/reduce/.test(String(sum))', m: 'sum функциясын reduce колдонбой, цикл менен жазыңыз.'}]},
      {id: 'mm', text: '<code>minMax(a)</code> – <code>{min, max}</code>; терс сандарда да туура иштейт, <code>Math.min/max</code>сиз.', tests: [
        {c: 'minMax([3,9,1,7])', exp: {min: 1, max: 9}},
        {c: 'minMax([-5,-2,-9])', exp: {min: -9, max: -2}},
        {c: 'minMax([42])', exp: {min: 42, max: 42}},
        {x: '!/Math\\.(min|max)/.test(String(minMax))', m: 'Math.min / Math.max колдонбой, цикл менен табыңыз.'}]},
      {id: 'above', text: '<code>countAboveAverage(a)</code> – орточодон чоң элементтердин саны.', tests: [
        {c: 'countAboveAverage([1,2,3,4,5])', exp: 2}, {c: 'countAboveAverage([5,5,5])', exp: 0}, {c: 'countAboveAverage([10,0])', exp: 1}]},
      {id: 'sel', text: '<code>selectionSort(src)</code> – тандап сорттоо: жаңы массив, баштапкысы өзгөрбөйт, <code>.sort()</code> колдонулбайт.', tests: [
        {c: 'selectionSort([5,2,9,1,5])', exp: [1, 2, 5, 5, 9]}, {c: 'selectionSort([])', exp: []}, {c: 'selectionSort([-3,10,0])', exp: [-3, 0, 10]},
        {x: NOMUT('selectionSort', '[3,1,2]'), m: 'Баштапкы массив өзгөрбөшү керек: const a = [...src] менен көчүрмө алыңыз.'},
        {x: '!/\\.sort\\s*\\(/.test(String(selectionSort))', m: '.sort() колдонбой, алгоритмди өзүңүз жазыңыз.'}]},
      {id: 'bub', text: '<code>bubbleSort(src)</code> – көбүк менен сорттоо, алмаштыруулардын санын эсептейт: <code>{sorted, swaps}</code>.', tests: [
        {c: 'bubbleSort([3,2,1])', exp: {sorted: [1, 2, 3], swaps: 3}},
        {c: 'bubbleSort([1,2,3])', exp: {sorted: [1, 2, 3], swaps: 0}},
        {c: 'bubbleSort([2,1,3,1])', exp: {sorted: [1, 1, 2, 3], swaps: 3}},
        {c: 'bubbleSort([4,3,2,1]).swaps', exp: 6},
        {x: NOMUT('bubbleSort', '[3,1,2]'), m: 'Баштапкы массив өзгөрбөшү керек.'},
        {x: '!/\\.sort\\s*\\(/.test(String(bubbleSort))', m: '.sort() колдонбоңуз.'}]},
      {id: 'rate', text: '<code>rating(students)</code> – тайпанын рейтинги: балл боюнча кемүү тартибинде (жаңы массив).', tests: [
        {c: "rating([{name:'Айбек',score:70},{name:'Нурай',score:95},{name:'Эмир',score:82}])", exp: [{name: 'Нурай', score: 95}, {name: 'Эмир', score: 82}, {name: 'Айбек', score: 70}]},
        {c: "rating([{name:'А',score:1}])", exp: [{name: 'А', score: 1}]},
        {x: NOMUT('rating', "[{name:'А',score:1},{name:'Б',score:9}]"), m: 'Баштапкы массив өзгөрбөшү керек: [...students].sort(...)'}]},
      {id: 'bin', extra: true, text: '<code>binarySearch(sorted, x)</code> – сорттолгон массивде бинардык издөө (<code>left</code>, <code>right</code>, <code>mid</code>).', tests: [
        {c: 'binarySearch([1,3,5,7,9,11], 7)', exp: 3}, {c: 'binarySearch([1,3,5,7,9,11], 1)', exp: 0}, {c: 'binarySearch([1,3,5,7,9,11], 11)', exp: 5},
        {c: 'binarySearch([1,3,5,7,9,11], 4)', exp: -1}, {c: 'binarySearch([], 1)', exp: -1},
        {x: "(()=>{let n=0;const b=Array.from({length:1024},(_,i)=>i*2);const p=new Proxy(b,{get(t,k){if(typeof k==='string'&&/^\\d+$/.test(k))n++;return t[k]}});binarySearch(p,1500);binarySearch(p,1501);return n<=60})()", m: 'Бул бинардык издөө эмес: 1024 элементте 11–12 кадамдан ашпашы керек. Ар бир кадамда аралыкты экиге бөлүңүз.'}]}
    ],
    quiz: [
      {q: 'Эмне үчүн максимумду издөөдө <code>max = 0</code> деп баштоо туура эмес болушу мүмкүн?', o: ['0 сан эмес', 'Бардык элементтер терс болсо, жооп 0 болуп калат', 'Цикл иштебей калат', 'Туура, ката жок'], a: 1},
      {q: 'Тандап сорттоонун идеясы кайсы?', o: ['Коңшуларды алмаштыруу', 'Массивди экиге бөлүү', 'Калган бөлүктөн эң кичинесин таап, алдыга коюу', 'Кокус аралаштыруу'], a: 2},
      {q: 'Сорттоо эмне үчүн көчүрмөдө (<code>[...src]</code>) жасалды?', o: ['Тезирээк иштеши үчүн', 'Баштапкы маалымат бузулбашы үчүн', 'JavaScript талап кылат', 'Эс тутумду үнөмдөө үчүн'], a: 1},
      {q: 'Алгоритмдин татаалдыгы <b>n²</b> деген эмнени билдирет?', o: ['Элементтер 2 эсе көбөйсө, иш 4 эсе көбөйөт', 'Алгоритм 2 жолу иштейт', 'Массивдин узундугу n²', 'Иш n эсе азаят'], a: 0}
    ]
  },
  /* ======================= 3 ======================= */
  {
    id: 'l3', short: 'Саптар', day: 'Шаршемби', date: '16.12.2026', pair: '2-пара', kind: 'Лабораториялык иш №4',
    title: 'Саптар',
    goal: 'Сап методдорун колдонуп, текстти иштетүү: саноо, издөө, алмаштыруу, форматтоо.',
    theory: `
<p>Сап (string) – символдордун тизмеги. Сапка массивдей кайрылабыз: <code>s[0]</code>, <code>s.length</code>, бирок сап <b>өзгөрбөйт</b> (immutable): ар бир метод жаңы сап кайтарат.</p>
<h3>Негизги методдор</h3>
<ul>
<li><code>toLowerCase()</code>, <code>toUpperCase()</code> – регистр; <code>trim()</code> – эки четиндеги боштуктар.</li>
<li><code>split(" ")</code> – сапты массивге бөлөт, <code>join("")</code> – массивди сапка бириктирет.</li>
<li><code>includes()</code>, <code>indexOf()</code>, <code>slice(a, b)</code>, <code>replaceAll(a, b)</code>.</li>
<li><code>s.split(/\\s+/)</code> – бир же бир нече боштук боюнча бөлүү (регулярдык туюнтма).</li>
<li><code>/[^\\p{L}\\p{N}]+/u</code> – «тамга да, сан да эмес» символдор (кыргыз тамгалары да эсептелет).</li>
</ul>
<h3>Палиндром</h3>
<p>Салыштыруудан мурун регистрди жана ашыкча белгилерди бирдей кылуу керек:</p>
<pre>function isPalindrome(s) {
  const t = s.toLowerCase().replace(/[^\\p{L}\\p{N}]/gu, "");
  return t === [...t].reverse().join("");
}
isPalindrome("А роза упала на лапу Азора"); // true</pre>
<h3>Сөздөрдү объект менен саноо</h3>
<pre>const freq = {};
for (const w of words) freq[w] = (freq[w] || 0) + 1;
// { кар: 3, жана: 2 }</pre>
<div class="note">Үндүү тамгалар: <code>а е ё и о ө у ү ы э ю я</code> (жана латын <code>a e i o u</code>).</div>`,
    ws: {
      fns: ['textStats', 'countVowels', 'isPalindrome', 'longestWord', 'replaceWord', 'shortName', 'wordFreq', 'caesar'],
      starter: `// 1. { chars, words, sentences }
//    chars – символдордун саны (s.length), words – боштук менен бөлүнгөн сөздөр,
//    sentences – . ! ? белгилеринин топтору ("..." бир сүйлөм).
function textStats(s) {

}

// 2. Үндүү тамгалардын саны (чоң/кичине тамга маанилүү эмес).
function countVowels(s) {

}

// 3. Палиндромбу? Регистр, боштук жана тыныш белгилери эсепке алынбайт.
function isPalindrome(s) {

}

// 4. Эң узун сөз (тыныш белгилерисиз). Бирдей болсо – биринчиси. Бош сапта "".
function longestWord(s) {

}

// 5. from сөзүн to менен бардык жерде алмаштыргыла.
function replaceWord(s, from, to) {

}

// 6. "асанов  алмаз бакытович" → "Асанов А.Б."
function shortName(full) {

}

// 7. Сөздөрдүн кайталанышы: "Кар, кар жана КАР" → { кар: 3, жана: 1 }
function wordFreq(s) {

}

// Кошумча: Цезарь шифри (латын тамгалары, k оң же терс болушу мүмкүн).
function caesar(s, k) {

}

console.log(textStats("Салам, дүйнө! Бүгүн кар жаады."));
`
    },
    tasks: [
      {id: 'stats', text: '<code>textStats(s)</code> – тексттеги символ, сөз жана сүйлөм санын эсептейт.', tests: [
        {c: "textStats('Салам, дүйнө! Бүгүн кар жаады.')", exp: {chars: 30, words: 5, sentences: 2}},
        {c: "textStats('  Эй...  кел  ')", exp: {chars: 14, words: 2, sentences: 1}},
        {c: "textStats('')", exp: {chars: 0, words: 0, sentences: 0}}]},
      {id: 'vow', text: '<code>countVowels(s)</code> – үндүү тамгалардын санын табат (кыргыз жана латын).', tests: [
        {c: "countVowels('Кыргызстан')", exp: 3}, {c: "countVowels('ӨМҮР')", exp: 2}, {c: "countVowels('Hello World')", exp: 3}, {c: "countVowels('брр')", exp: 0}]},
      {id: 'pal', text: '<code>isPalindrome(s)</code> – палиндромду текшерет.', tests: [
        {c: "isPalindrome('Казак')", exp: true}, {c: "isPalindrome('А роза упала на лапу Азора')", exp: true},
        {c: "isPalindrome('Салам')", exp: false}, {c: "isPalindrome('12321')", exp: true}]},
      {id: 'long', text: '<code>longestWord(s)</code> – эң узун сөздү табат.', tests: [
        {c: "longestWord('Мен колледжде окуйм')", exp: 'колледжде'}, {c: "longestWord('Ал, бир; эки!')", exp: 'бир'},
        {c: "longestWord('Программалоо!!!')", exp: 'Программалоо'}, {c: "longestWord('')", exp: ''}]},
      {id: 'repl', text: '<code>replaceWord(s, from, to)</code> – сөздү издеп, бардык жерде алмаштырат (<code>replaceAll</code>).', tests: [
        {c: "replaceWord('кар жаады, кар эриди', 'кар', 'жамгыр')", exp: 'жамгыр жаады, жамгыр эриди'},
        {c: "replaceWord('aaa', 'a', 'b')", exp: 'bbb'}, {c: "replaceWord('салам', 'х', 'у')", exp: 'салам'}]},
      {id: 'name', text: '<code>shortName(full)</code> – аты-жөнүн «Асанов А.Б.» форматына келтирет.', tests: [
        {c: "shortName('Асанов Алмаз Бакытович')", exp: 'Асанов А.Б.'},
        {c: "shortName('  асанов   алмаз   бакытович ')", exp: 'Асанов А.Б.'},
        {c: "shortName('ТОКТОГУЛОВА айпери')", exp: 'Токтогулова А.'}]},
      {id: 'freq', text: '<code>wordFreq(s)</code> – сөздөрдүн кайталанышын санайт (кичине тамга менен, тыныш белгилерисиз).', tests: [
        {c: "wordFreq('Кар, кар жана КАР. Жана жамгыр')", exp: {'кар': 3, 'жана': 2, 'жамгыр': 1}},
        {c: "wordFreq('')", exp: {}}, {c: "wordFreq('бир')", exp: {'бир': 1}}]},
      {id: 'caes', extra: true, text: '<code>caesar(s, k)</code> – Цезарь шифри: латын тамгаларын k орунга жылдырат, башкалары өзгөрбөйт.', tests: [
        {c: "caesar('abc', 1)", exp: 'bcd'}, {c: "caesar('XYZ', 3)", exp: 'ABC'}, {c: "caesar('Hello, World!', 5)", exp: 'Mjqqt, Btwqi!'},
        {c: "caesar('bcd', -1)", exp: 'abc'}, {c: "caesar('abc', 27)", exp: 'bcd'}, {c: "caesar('Салам', 3)", exp: 'Салам'}]}
    ],
    quiz: [
      {q: '<code>split</code> менен <code>join</code> эмне кылат?', o: ['Экөө тең сапты өчүрөт', '<code>split</code> сапты массивге бөлөт, <code>join</code> массивди сапка бириктирет', '<code>split</code> сапты чоң тамгага айлантат', '<code>join</code> эки сапты салыштырат'], a: 1},
      {q: 'Сап «өзгөрбөйт» (immutable) деген эмнени билдирет?', o: ['Сапты окууга болбойт', '<code>s[0] = "x"</code> сапты өзгөртпөйт; методдор жаңы сап кайтарат', 'Сап бир гана жолу түзүлөт', 'Сапта сан болбойт'], a: 1},
      {q: 'Салыштыруудан мурун регистрди эмне үчүн бирдейлейбиз?', o: ['"Казак" менен "казак" бирдей сөз катары эсептелиши үчүн', 'Программа тез иштеши үчүн', 'Кыргыз тамгалары үчүн гана', 'Керек эмес'], a: 0},
      {q: 'Сөздөрдү саноодо объект кантип жардам берет?', o: ['Сөздөрдү сорттойт', 'Ачкыч – сөз, маани – анын саны: <code>freq[w] = (freq[w] || 0) + 1</code>', 'Сөздөрдү өчүрөт', 'Объект колдонулбайт'], a: 1}
    ]
  },
  /* ======================= 4 ======================= */
  {
    id: 'l4', short: 'Функциялар', day: 'Бейшемби', date: '17.12.2026', pair: '1-пара', kind: 'Лабораториялык иш №5',
    title: 'Функциялар',
    goal: 'Өз функциялар китепканасын түзүү, <code>console.assert</code> менен тесттөө жана каталуу функцияны оңдоо.',
    theory: `
<p><b>Функция</b> – ат берилген, кайра колдонулуучу код бөлүгү. Параметрлерди алып, <code>return</code> менен натыйжа кайтарат.</p>
<pre>function gcd(a, b) { ... }          // декларация
const square = n => n * n;           // жебе функция</pre>
<p><b>Таза функция</b> тышкы өзгөрмөлөргө көз каранды эмес жана аларды өзгөртпөйт: бирдей аргументке дайыма бирдей жооп берет. Аны тесттөө оңой.</p>
<h3>Жөнөкөй сан</h3>
<pre>const isPrime = n => {
  if (n &lt; 2) return false;
  for (let i = 2; i * i &lt;= n; i++) if (n % i === 0) return false;
  return true;
};</pre>
<p><code>i * i &lt;= n</code> жетиштүү: эгер n = a·b болсо, a же b √n'ден ашпайт. 1 000 000 007 үчүн 31 623 кадам гана – n'ге чейин барсак миллиард кадам болот.</p>
<h3>console.assert</h3>
<pre>console.assert(isPrime(7) === true, "7 жөнөкөй");
console.assert(isPrime(9) === false, "9 жөнөкөй эмес");</pre>
<p>Шарт <code>true</code> болсо эч нерсе чыкпайт, <code>false</code> болсо консолго ката жазылат. «Иштетүү» баскычы канча assert өткөнүн көрсөтөт.</p>
<h3>Евклид алгоритми (ЭЧОБ)</h3>
<pre>while (b !== 0) [a, b] = [b, a % b];
return a;</pre>
<h3>Рекурсия</h3>
<p>Функция өзүн-өзү чакырат; токтоо шарты сөзсүз керек: <code>n! = n · (n − 1)!</code>, <code>0! = 1</code>.</p>
<div class="note">Мүчүлүштүктү табуу: браузерде F12 → Sources → сапка <b>breakpoint</b> коюп, өзгөрмөлөрдүн маанисин кадам сайын караңыз. Бул жерде <code>console.log</code> менен да текшерсеңиз болот.</div>`,
    ws: {
      fns: ['isPrime', 'factorial', 'gcd', 'max', 'average', 'reverse', 'sumEven', 'factorialRec'],
      starter: `// ====== lib.js: өз функциялар китепканаңыз ======

// 1. Жөнөкөй санбы? (i * i <= n)
function isPrime(n) {

}

// 2. n! (0! = 1)
function factorial(n) {

}

// 3. Эң чоң орток бөлүүчү (Евклид алгоритми)
function gcd(a, b) {

}

// 4. Массивдин эң чоңу (Math.max'сыз) жана орточосу (бош массивде 0)
function max(arr) {

}
function average(arr) {

}

// 5. Сапты тескери айлантуу: "салам" → "малас"
function reverse(s) {

}

// 6. ⚠ Бул функцияда КАТАЛАР бар! Жуп сандардын суммасын кайтарышы керек.
//    sumEven([1, 2, 3, 4]) → 6. Каталарды таап, оңдоңуз.
function sumEven(arr) {
  let s = 0;
  for (let i = 1; i <= arr.length; i++) {
    if (arr[i] % 2 === 1) s += arr[i];
  }
  return s;
}

// Кошумча: факториалды рекурсия менен (цикл колдонбой)
function factorialRec(n) {

}

// 7. Ар бир функцияга console.assert жазыңыз (жок дегенде 6 assert):
console.assert(isPrime(7) === true, "7 жөнөкөй");
`
    },
    tasks: [
      {id: 'prime', text: '<code>isPrime(n)</code> – жөнөкөй санды текшерет жана чоң сандарда тез иштейт.', tests: [
        {c: 'isPrime(2)', exp: true}, {c: 'isPrime(7)', exp: true}, {c: 'isPrime(9)', exp: false}, {c: 'isPrime(1)', exp: false},
        {c: 'isPrime(0)', exp: false}, {c: 'isPrime(-7)', exp: false}, {c: 'isPrime(97)', exp: true}, {c: 'isPrime(1000000007)', exp: true}]},
      {id: 'fact', text: '<code>factorial(n)</code> – n! эсептейт.', tests: [
        {c: 'factorial(0)', exp: 1}, {c: 'factorial(1)', exp: 1}, {c: 'factorial(5)', exp: 120}, {c: 'factorial(10)', exp: 3628800}]},
      {id: 'gcd', text: '<code>gcd(a, b)</code> – эң чоң орток бөлүүчү.', tests: [
        {c: 'gcd(12, 18)', exp: 6}, {c: 'gcd(17, 5)', exp: 1}, {c: 'gcd(0, 7)', exp: 7}, {c: 'gcd(100, 75)', exp: 25}]},
      {id: 'max', text: '<code>max(arr)</code> (<code>Math.max</code>сиз) жана <code>average(arr)</code>.', tests: [
        {c: 'max([3,9,2])', exp: 9}, {c: 'max([-4,-1,-9])', exp: -1},
        {x: '!/Math\\.max/.test(String(max))', m: 'Math.max колдонбой, цикл менен жазыңыз.'},
        {c: 'average([2,4,6,8])', exp: 5}, {c: 'average([])', exp: 0}]},
      {id: 'rev', text: '<code>reverse(s)</code> – сапты тескери айлантат.', tests: [
        {c: "reverse('салам')", exp: 'малас'}, {c: "reverse('')", exp: ''}, {c: "reverse('ab c')", exp: 'c ba'}]},
      {id: 'fix', text: 'Каталуу <code>sumEven(arr)</code> функциясын оңдоңуз (жуп сандардын суммасы).', tests: [
        {c: 'sumEven([1,2,3,4])', exp: 6}, {c: 'sumEven([2,4,6])', exp: 12}, {c: 'sumEven([-2,3,-4])', exp: -6}, {c: 'sumEven([])', exp: 0}, {c: 'sumEven([7])', exp: 0}]},
      {id: 'assert', text: 'Жок дегенде <b>6</b> <code>console.assert</code> жазылып, баары өтөт.', tests: [
        {x: '__asserts.n >= 6', m: 'Жок дегенде 6 console.assert жазыңыз (ар бир функцияга бирден).'},
        {x: '__asserts.fail === 0', m: 'Кээ бир console.assert өткөн жок: «Иштетүү» баскычын басып, консолду караңыз.'}]},
      {id: 'rec', extra: true, text: '<code>factorialRec(n)</code> – факториал рекурсия менен (циклсиз).', tests: [
        {c: 'factorialRec(0)', exp: 1}, {c: 'factorialRec(5)', exp: 120}, {c: 'factorialRec(7)', exp: 5040},
        {x: '/factorialRec\\s*\\([^)]*-\\s*1/.test(String(factorialRec)) && !/\\bfor\\b|\\bwhile\\b/.test(String(factorialRec))', m: 'Функция өзүн-өзү чакырышы керек: factorialRec(n - 1). Цикл колдонбоңуз.'}]}
    ],
    quiz: [
      {q: 'Жөнөкөй санды текшерүүдө эмне үчүн <code>i * i &lt;= n</code> жетиштүү?', o: ['Эгер n = a·b болсо, көбөйтүүчүлөрдүн бири √n\'ден ашпайт', 'JavaScript чоң сандарды колдобойт', 'Жуп сандар үчүн гана', 'Бул туура эмес'], a: 0},
      {q: '<code>console.assert(шарт, "текст")</code> эмне кылат?', o: ['Шартты өзгөртөт', 'Программаны токтотот', 'Шарт false болсо консолго ката жазат', 'Текстти экранга чыгарат'], a: 2},
      {q: 'Таза функция деген эмне?', o: ['Комментарийсиз функция', 'Тышкы абалды өзгөртпөйт жана бирдей аргументке бирдей жооп берет', 'Бир саптан турган функция', 'return жок функция'], a: 1},
      {q: 'Рекурсивдүү функцияда эмне сөзсүз болушу керек?', o: ['Цикл', 'Глобалдык өзгөрмө', 'Токтоо шарты (база учуру)', 'console.log'], a: 2}
    ]
  }]
};
