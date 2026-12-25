// Animated solution: one scene for each step of an exercise, drawn from the same data as the solution table
const MORE = {"Material":"المادة","Skilled":"الماهر","Semi-skilled":"نصف الماهر","Labor":"العمل","Manufacturing labor":"أجور التصنيع","Assembly labor":"أجور التجميع","Department hours":"ساعات القسم","Manufacturing hours":"ساعات التصنيع","Assembly hours":"ساعات التجميع","Direct materials":"المواد المباشرة","Labor hours":"ساعات العمل","Standard output per hour":"الإنتاج المعياري في الساعة","Recorded hours":"الساعات المسجلة","Total output":"إجمالي الإنتاج","SQ of":"الكمية المعيارية","AQ of":"الكمية الفعلية","SP":"السعر المعياري","AP":"السعر الفعلي","Total actual cost":"إجمالي الكلفة الفعلية","Variable share":"نسبة المتغيرة","Fixed share":"نسبة الثابتة","Normal capacity units":"وحدات الطاقة","Budgeted units":"الوحدات المخططة","Budgeted hours":"الساعات المخططة","Budgeted machine hours":"ساعات الماكنة المخططة","Yearly budgeted fixed overhead":"الثابتة المخططة للسنة","Yearly budgeted machine hours":"ساعات الماكنة للسنة","12 months":"12 شهراً","VOH spending":"إنفاق المتغيرة","VOH efficiency":"كفاءة المتغيرة","FOH spending":"إنفاق الثابتة","COGS before closing":"كلفة المبيعات قبل الإقفال","Net unfavorable variance":"صافي الانحراف غير الملائم"};
const motion = (box, sol, {parts, work, arTerm:known, sums, num}) => {
  // drop only the brackets that have no partner inside the term
  const bare = x => { const n = c => x.split(c).length-1; while (/^\(/.test(x) && (n('(') > n(')') || /^\([^()]*\)$/.test(x))) x = x.slice(1); while (/\)$/.test(x) && n(')') > n('(')) x = x.slice(0, -1); return x; };
  // Arabic of a term, also when a material or worker is named after it
  const arTerm = t => { const a = known(t) || MORE[t]; if (a) return a; const m = t.match(/^(?:(.*) )?([A-DXYZ]|\d|\((?:un)?skilled\))$/); if (!m) return ''; const b = m[1] ? known(m[1]) || MORE[m[1]] : 'المادة'; return b ? b+' '+({'(skilled)':'(ماهر)', '(unskilled)':'(غير ماهر)'}[m[2]] || m[2]) : ''; };
  const val = s => { // + − × ÷ / and brackets
    const t = s.replace(/,/g, '').match(/\d*\.?\d+|[()+−×÷/]/g) || []; let k = 0;
    const atom = () => { if (t[k] === '(') { k++; const v = sum(); k++; return v; } return +t[k++]; };
    const mul = () => { let v = atom(); while (/^[×÷/]$/.test(t[k])) v = t[k++] === '×' ? v*atom() : v/atom(); return v; };
    const sum = () => { let v = mul(); while (/^[+−]$/.test(t[k])) v = t[k++] === '+' ? v+mul() : v-mul(); return v; };
    return sum();
  };
  // scenes: a bold line on its own is the heading of the scenes after it
  const S = []; let head = '';
  sol.forEach(s => {
    if (typeof s === 'string' && /^<b>[^<]*<\/b>$/.test(s)) { head = s; return; }
    if (!Array.isArray(s)) { S.push({head:s.j ? '' : head, note:typeof s === 'string' ? s : '', j:s.j, t:s.t}); return; }
    const [big, law, , x] = s, w = work(big), [name, rhs] = law.split(' = ');
    let L = parts(rhs, true), N = parts(w[0], true);
    if (L.length !== N.length) { L = parts(rhs); N = parts(w[0]); }
    if (L.length !== N.length) { L = null; N = parts(w[0], true); }
    S.push({head, name, x:x || '', rhs, L, N, ex:w[0], res:w[1], key:name.replace(/ \([A-Z]+\)$/, '').toLowerCase()});
  });
  // where a number came from: an earlier result with the same value and the same name
  const from = (i, k) => { const c = S[i]; if (k%2) return -1; const n = bare(c.N[k]), l = (c.L ? bare(c.L[k]) : c.rhs.replace(/^Sum of /, '').replace('quantities', 'quantity')).toLowerCase(), same = (a, b) => a === b || (/^[\d,.]+$/.test(a+b) && val(a) === val(b));
    for (let p = i-1; p >= 0; p--) if (S[p].res && same(S[p].res, n) && (S[p].key === l || S[p].key.endsWith(' '+l))) return p; return -1; };
  // two bars for a variance: the two sides of its subtraction
  const sides = c => {
    if (!c.L || !/variance$/i.test(c.key)) return null;
    const g = /\(([^()]* − [^()]*)\)/, a = c.ex.match(g), b = c.rhs.match(g), top = parts(c.ex), tl = parts(c.rhs);
    const [n, l] = top.length === 3 && top[1] === '−' ? [[top[0], top[2]], [tl[0], tl[2]]] : a && b ? [a[1].split(' − '), b[1].split(' − ')] : [];
    if (!n || n.length !== 2 || l.length !== 2 || l.some(x => !x)) return null;
    const v = n.map(val); return v.every(isFinite) ? n.map((_, k) => ({v:v[k], l:bare(l[k]).split(/ [×−+÷] /).map(t => arTerm(t)).join(' × ')})) : null;
  };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, RATE = [['عادية', 1], ['سريعة', 1.7], ['بطيئة', .6]];
  let i = 0, rate = 0, on = !calm, an = [], clock = null, over = false;
  box.innerHTML = `<div class="ms"></div><div class="mt"><i></i></div>
    <div class="mc"><button class="primary" data-m="play"></button><button data-m="prev">السابقة</button><button data-m="next">التالية</button><button data-m="rate"></button><span></span></div><div class="mr" aria-label="النتائج"></div>`;
  const [stage, track, ctl, strip] = box.children, btn = k => ctl.querySelector(`[data-m=${k}]`);
  const labels = () => { btn('play').textContent = over ? 'أعد من البداية' : on ? 'إيقاف مؤقت' : 'تشغيل'; btn('rate').textContent = 'السرعة: '+RATE[rate][0]; btn('prev').disabled = !i; btn('next').disabled = i === S.length-1; ctl.lastChild.textContent = `الخطوة ${i+1} من ${S.length}`; };
  const go = (el, frames, delay, duration=420) => { if (!el) return; const a = el.animate(frames, {delay, duration, fill:'both', easing:'cubic-bezier(.2,.8,.2,1)'}); an.push(a); return a; };
  const rise = [{opacity:0, transform:'translateY(14px)'}, {opacity:1, transform:'none'}], pop = [{opacity:0, transform:'scale(.6)'}, {opacity:1, transform:'scale(1)'}];
  const tone = r => / U$/.test(r) ? 'U' : / F$/.test(r) ? 'F' : '';
  function draw() {
    an.forEach(a => a.cancel()); an = []; over = false;
    const c = S[i], src = c.res ? c.N.map((_, k) => from(i, k)) : [], b = c.res && sides(c), max = b && Math.max(b[0].v, b[1].v, 1e-9);
    const old = S.map((_, k) => k).filter(k => k < i && S[k].res), show = old.filter(k => src.includes(k) || old.indexOf(k) >= old.length-4);
    stage.innerHTML = (c.head ? `<p class="mh">${c.head}</p>` : '')+(c.res ? `<h3><span dir="ltr">${c.name}</span><small>${arTerm(c.name)}${c.x ? ' '+c.x : ''}</small></h3>
      ${c.L ? `<div class="me" dir="ltr">${c.L.map((l, k) => k%2 ? `<b class="mo">${c.N[k]}</b>` : `<div class="mv"><b>${c.N[k]}</b><span>${l}</span><small dir="rtl">${arTerm(bare(l)) || bare(l).split(/ [×−+÷] /).map(t => arTerm(t)).filter(Boolean).join(' × ')}</small></div>`).join('')}</div>` : `<div class="me" dir="ltr">${c.N.map((n, k) => k%2 ? `<b class="mo">${n}</b>` : `<div class="mv"><b>${n}</b></div>`).join('')}</div><p dir="ltr">${c.rhs}</p>`}
      ${c.L && c.L.some((l, k) => k%2 && l === '+' && c.N[k] === '−') ? '<p class="mw">في القانون نجمع الانحرافين. لكن أحدهما ملائم والآخر غير ملائم، لذلك نطرح ونأخذ إشارة الأكبر.</p>' : ''}
      ${b ? `<div class="mb2">${b.map(s => `<div><span>${s.l}</span><i><u style="width:${s.v/max*100}%"></u></i></div>`).join('')}</div>` : ''}
      <div class="mq" dir="ltr">= <b class="${tone(c.res)}">${c.res}</b>${tone(c.res) ? `<small dir="rtl">${tone(c.res) === 'U' ? 'غير ملائم' : 'ملائم'}</small>` : ''}</div>`
      : c.j ? `<h3><span dir="ltr">${c.j[0]}</span><small>${c.j[1]}</small></h3><div class="mj" dir="ltr">${c.j[2].map(([e, a, d, k]) => `<div class="${k ? 'cr' : ''}"><span>${e}<small dir="rtl">${a}</small></span><b>${num(d || k)}</b><em>${d ? 'مدين' : 'دائن'}</em></div>`).join('')}</div><p class="mz">مجموع المدين = مجموع الدائن = <bdi>${num(c.j[2].reduce((s, r) => s+r[2], 0))}</bdi></p>`
      : c.t ? `<div class="mj">${c.t[2].map(r => `<div>${r.map(x => `<span><bdi>${x}</bdi></span>`).join('')}</div>`).join('')}</div>` : `<p class="mn">${sums(c.note)}</p>`);
    strip.innerHTML = [...show, ...(c.res ? [i] : [])].map(k => `<span data-k="${k}"><small>${arTerm(S[k].name) || S[k].name}${S[k].x ? ' '+S[k].x : ''}</small><bdi class="${tone(S[k].res)}">${S[k].res}</bdi></span>`).join('');
    let t = 150; const q = s => [...stage.querySelectorAll(s)];
    q('.mh').forEach(e => go(e, rise, 0)); q('h3').forEach(e => { go(e, rise, t); t += 500; });
    if (c.res) {
      const cell = [...stage.querySelector('.me').children];
      cell.forEach(e => { go(e, rise, t, 360); t += e.className === 'mo' ? 120 : 330; }); t += 350;
      cell.forEach((e, k) => { if (e.className === 'mo') return; const n = e.firstChild, chip = src[k] >= 0 && strip.querySelector(`[data-k="${src[k]}"]`);
        if (chip) { const p = chip.lastChild.getBoundingClientRect(), r = n.getBoundingClientRect(); n.classList.add('got'); go(chip, [{outline:'3px solid transparent'}, {outline:'3px solid #ffe600'}, {outline:'3px solid transparent'}], t, 1100);
          go(n, [{opacity:0, transform:`translate(${p.x+p.width/2-r.x-r.width/2}px,${p.y+p.height/2-r.y-r.height/2}px) scale(.8)`}, {opacity:1, offset:.15}, {opacity:1, transform:'none'}], t, 1000); t += 900; }
        else { go(n, pop, t); t += 480; } });
      q('.mw').forEach(e => { go(e, rise, t); t += 1800; }); q('.mb2>div').forEach(e => { go(e, [{opacity:0}, {opacity:1}], t, 200); go(e.querySelector('u'), [{transform:'scaleX(0)'}, {transform:'none'}], t, 800); t += 500; }); if (b) t += 400;
      go(stage.querySelector('.mq'), pop, t, 500); t += 700; go(strip.lastChild, rise, t); t += 400;
    } else { q('.mj>div').forEach(e => { go(e, rise, t, 450); t += 850; }); q('.mz,.mn').forEach(e => { go(e, rise, t); t += 500; }); t += (c.note || '').length*35; }
    clock = go(track.firstChild, [{transform:'scaleX(0)'}, {transform:'none'}], 0, t+1800); clock.effect.updateTiming({easing:'linear'});
    clock.onfinish = () => { if (!box.isConnected) return; if (i < S.length-1) { i++; draw(); } else { over = true; on = false; labels(); } };
    an.forEach(a => { a.playbackRate = RATE[rate][1]; if (calm && a !== clock) a.finish(); if (!on) a.pause(); });
    if (calm) clock.pause(); labels();
  }
  const move = k => { i = k; on = !calm; draw(); };
  ctl.onclick = e => { const m = e.target.dataset.m; if (!m) return;
    if (m === 'prev' && i) move(i-1);
    if (m === 'next' && i < S.length-1) move(i+1);
    if (m === 'rate') { rate = (rate+1)%3; an.forEach(a => { a.playbackRate = RATE[rate][1]; }); labels(); }
    if (m === 'play') { if (over) { on = true; i = 0; draw(); return; } on = !on; an.forEach(a => { if (on) { if (a.playState === 'paused') a.play(); } else if (a.playState === 'running') a.pause(); }); labels(); } };
  draw();
  return {S, val, stop() { an.forEach(a => a.cancel()); box.innerHTML = ''; }};
};
