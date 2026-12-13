/* JavaScript коддорун текшергич: студенттин коду Web Worker ичинде иштейт,
   ар бир тапшырманын тесттери (L.tasks[].tests) ошол эле жерде аткарылат.
   Тест түрлөрү: {c:'чакыруу', exp:маани} же {x:'логикалык туюнтма', m:'ката билдирүүсү'} */
(() => {
const WSRC = `
const logs = [], asserts = {n: 0, fail: 0};
const fmt = v => { if (typeof v === 'string') return v; if (typeof v === 'function') return 'function ' + (v.name || ''); try { const s = JSON.stringify(v); return s === undefined ? String(v) : s; } catch (e) { return String(v); } };
const con = {
  log: (...a) => logs.push(a.map(fmt).join(' ')), info: (...a) => logs.push(a.map(fmt).join(' ')),
  warn: (...a) => logs.push('⚠ ' + a.map(fmt).join(' ')), error: (...a) => logs.push('✗ ' + a.map(fmt).join(' ')),
  table: x => logs.push(fmt(x)),
  assert: (c, ...m) => { asserts.n++; if (!c) { asserts.fail++; logs.push('✗ Assertion failed: ' + m.map(fmt).join(' ')); } }
};
function deq(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9 || (Number.isNaN(a) && Number.isNaN(b));
  if (a === b) return true;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && deq(a[k], b[k]));
  }
  return false;
}
const nice = (e) => { const s = (e && e.message) || String(e); return /is not a function|is not defined/.test(s) ? s + ' (функция жазыла элекпи же аты туура эмеспи?)' : s; };
self.onmessage = e => {
  const {code, fns, tasks, mode} = e.data;
  let F = {}, loadErr = null;
  try {
    const body = code + '\\n;return {' + fns.map(n => n + ': typeof ' + n + ' !== "undefined" ? ' + n + ' : undefined').join(',') + '};';
    F = new Function('console', body)(con) || {};
  } catch (err) { loadErr = err; }
  if (mode === 'run') { postMessage({type: 'run', logs, err: loadErr ? (loadErr.name + ': ' + loadErr.message) : null, asserts}); return; }
  F.__src = code; F.__asserts = asserts; F.__logs = logs;
  for (const t of tasks) {
    let ok = true, msg = '';
    if (loadErr) { ok = false; msg = 'Код иштебей жатат: ' + loadErr.name + ': ' + loadErr.message; }
    else for (const c of t.tests) {
      try {
        const fn = new Function('F', 'deq', 'with (F) { return (' + (c.c || c.x) + '); }');
        const got = fn(F, deq);
        if (c.x) { if (!got) { ok = false; msg = c.m; break; } }
        else if (!deq(got, c.exp)) { ok = false; msg = c.c + '  →  ' + fmt(got) + '\\nкүтүлгөн: ' + fmt(c.exp); break; }
      } catch (err) { ok = false; msg = (c.c || c.m || '') + '\\n→ ката: ' + nice(err); break; }
    }
    postMessage({type: 'task', id: t.id, ok, msg: ok ? (t.okMsg || 'Бардык тесттер өттү') : msg});
  }
  postMessage({type: 'done'});
};`;
const WURL = URL.createObjectURL(new Blob([WSRC], {type: 'text/javascript'}));

function runWorker(payload, onMsg, ms = 4000) {
  return new Promise(resolve => {
    const w = new Worker(WURL);
    const timer = setTimeout(() => { w.terminate(); resolve('timeout'); }, ms);
    w.onmessage = e => { onMsg(e.data); if (e.data.type === 'done' || e.data.type === 'run') { clearTimeout(timer); w.terminate(); resolve('ok'); } };
    w.onerror = e => { e.preventDefault(); clearTimeout(timer); w.terminate(); onMsg({type: 'run', logs: [], err: e.message}); resolve('error'); };
    w.postMessage(payload);
  });
}
const esc = s => String(s).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));

window.RUNNER = {
  mount(el, L, ctx) {
    el.innerHTML = `<div class="panel ed"><div class="ph"><span>📄 script.js</span><div class="row">
        <button type="button" class="sm pri" data-a="run">▶ Иштетүү</button>
        <button type="button" class="sm" data-a="reset">Баштапкы код</button></div></div>
      <textarea spellcheck="false" aria-label="JavaScript коду" autocapitalize="off" autocomplete="off"></textarea></div>
      <div class="panel" style="margin-top:12px"><div class="ph"><span>Консоль (console.log)</span><button type="button" class="sm" data-a="clr">Тазалоо</button></div><div class="out" aria-live="polite"></div></div>`;
    const ta = el.querySelector('textarea'), out = el.querySelector('.out');
    ta.value = ctx.get('code', L.ws.starter);
    let tm; ta.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => ctx.set('code', ta.value), 300); });
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('  ', s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
    });
    const print = (html) => { out.insertAdjacentHTML('beforeend', html + '\n'); out.scrollTop = out.scrollHeight; };
    async function run() {
      ctx.set('code', ta.value); out.innerHTML = '';
      const st = await runWorker({code: ta.value, fns: L.ws.fns, tasks: [], mode: 'run'}, d => {
        d.logs.forEach(l => print(l.startsWith('✗') ? `<span class="e">${esc(l)}</span>` : esc(l)));
        if (d.err) print(`<span class="e">✗ ${esc(d.err)}</span>`);
        else print(`<span class="g">✓ Программа аткарылды${d.asserts.n ? ` · console.assert: ${d.asserts.n - d.asserts.fail}/${d.asserts.n} өттү` : ''}</span>`);
      });
      if (st === 'timeout') print('<span class="e">✗ Программа 4 секундда бүткөн жок: чексиз цикл болушу мүмкүн.</span>');
    }
    el.querySelector('[data-a=run]').onclick = run;
    el.querySelector('[data-a=clr]').onclick = () => { out.innerHTML = ''; };
    el.querySelector('[data-a=reset]').onclick = () => {
      if (!confirm('Кодуңуз өчүп, баштапкы шаблон кайра коюлат. Улантасызбы?')) return;
      ta.value = L.ws.starter; ctx.set('code', ta.value);
    };
    return {
      async check() {
        ctx.set('code', ta.value);
        const res = {};
        /* ар бир тапшырма өзүнчө Worker'де: чексиз цикл же жай алгоритм башкаларына тийбейт */
        for (const t of L.tasks) {
          const st = await runWorker({code: ta.value, fns: L.ws.fns, tasks: [{id: t.id, tests: t.tests, okMsg: t.okMsg}], mode: 'check'},
            d => { if (d.type === 'task') res[d.id] = {ok: d.ok, msg: d.msg}; }, 3000);
          if (!res[t.id]) res[t.id] = {ok: false, msg: st === 'timeout' ? 'Убакыт бүттү (3 сек): чексиз цикл же өтө жай алгоритм.' : 'Текшерилген жок'};
        }
        return res;
      }
    };
  }
};
})();
