{
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const main = $('#main');
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('cost.'+k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cost.'+k, JSON.stringify(v)); } catch {} }
};
const num = n => (Math.round(n*100)/100).toLocaleString('en-US', {maximumFractionDigits:2});
const fu = n => Math.abs(n) < .005 ? '0' : `${num(Math.abs(n))} (${n > 0 ? 'F' : 'U'})`;
const cls = n => Math.abs(n) < .005 ? '' : n > 0 ? 'F' : 'U';
const isAr = s => /^[^A-Za-z]*[\u0600-\u06FF]/.test(s.replace(/<[^>]*>/g, ''));
const pair = (en, ar, c='pair') => `<div class="${c}"><div class="ar">${ar}</div><div class="en">${en}</div></div>`;
const shuffle = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.random()*(i+1)|0; [a[i],a[j]] = [a[j],a[i]]; } return a; };
const step = s => isAr(s) ? `<div dir="rtl">${s}</div>` : `<div>${s.replace(/←/g, '→')}</div>`;

/* ---------- content blocks ---------- */
const treeNode = ([en, ar, v, kids]) => `<div class="tree"><div class="n">${ar}<br>${en}<b class="${cls(v)}">${fu(v)}</b></div>${kids ? `<div class="kids">${kids.map(treeNode).join('')}</div>` : ''}</div>`;
const tree = n => `<div class="scroll"><div class="tw">${treeNode(n)}</div></div>`;
const table = (cap, head, rows) => {
  const all = rows.flat().filter(Boolean), rtl = all.filter(isAr).length * 2 > all.length;
  const nums = !rtl && rows.every(r => r.slice(1).every(c => /^[\d\s,.()<>/b×kgh%·+−]*$/i.test(c)));
  const cell = c => `<bdi>${c}</bdi>`;
  return `<div class="scroll"><table dir="${rtl ? 'rtl' : 'ltr'}" class="${nums ? 'num' : ''}">${cap ? `<caption>${cap}</caption>` : ''}<thead><tr>${head.map(h => `<th>${cell(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
};
const journal = (en, ar, rows) => `<div class="scroll"><table dir="ltr" class="j"><caption><bdi>${en}</bdi> · <bdi>${ar}</bdi></caption><thead><tr><th>Account · الحساب</th><th>Debit مدين</th><th>Credit دائن</th></tr></thead><tbody>${rows.map(([e, a, d, c]) => `<tr><td class="${c ? 'cr' : ''}">${e}<small>${a}</small></td><td>${d ? num(d) : ''}</td><td>${c ? num(c) : ''}</td></tr>`).join('')}</tbody></table></div>`;
const block = ([t, a, b, c, d, e, g]) => ({
  p: () => pair(a, b),
  l: () => `<ul>${a.map(([e, r]) => `<li>${pair(e, r)}</li>`).join('')}</ul>`,
  f: () => pair(a, b, 'f'),
  t: () => table([b, a].filter(Boolean).map(x => `<bdi>${x}</bdi>`).join(' · '), c, d),
  s: () => `<div class="s">${a.map(step).join('')}</div>`,
  law: () => `<div class="law"><h3>${pair(a, b, 'lh')}</h3><div class="scroll"><div class="lt" dir="ltr">${c.map(x => Array.isArray(x) ? `<span class="t"><span class="ar" dir="rtl">${x[1]}</span><span class="en">${x[0]}</span></span>` : `<i>${x}</i>`).join('')}</div></div><div class="ls" dir="ltr">${d}</div>${e.length ? `<div class="s">${e.map((x, i) => i === e.length-1 && /\((F|U)\)$/.test(x) ? `<div class="${x.slice(-2, -1)} r">${x}</div>` : step(x)).join('')}</div>` : ''}<p class="lc">${g}</p></div>`,
  n: () => `<div class="note"><strong>انتبه</strong> ${a}</div>`,
  w: () => `<div class="note w"><strong>تصحيح للكتاب</strong> ${a}</div>`,
  j: () => journal(a, b, c),
  tree: () => tree(a),
  flow: () => `<div class="flow">${a.map(([e, r], i) => `<div><i>${i+1}</i><span class="ar">${r}</span> <span class="en">${e}</span></div>`).join('')}</div>`
})[t]();

/* ---------- progress ---------- */
let done = store.get('done', {});
const pct = c => Math.round(c.sec.filter((_, i) => done[c.n+'-'+i]).length / c.sec.length * 100);

/* ---------- home ---------- */
const lesDone = store.get('lessons', {}), at = store.get('at', store.get('walk', 0) ? {mat:store.get('walk', 0)} : {});
const nextLesson = () => LESSONS.find(l => at[l.id] && !lesDone[l.id]) || LESSONS.find(l => !lesDone[l.id]) || LESSONS[0];
function book() {
  const best = store.get('best', {});
  main.innerHTML = `<section class="band g"><h1>فصول الكتاب</h1><p style="margin:12px 0 24px">شرح الكتاب كاملاً بالعربية والإنجليزية، مع التمارين المحلولة والقوانين. ارجع إليها بعد الدروس.</p><ol class="chs">${CH.map(c => `<li><a href="#ch${c.n}"><span class="big">${c.n}</span><span><h3>${c.ar}</h3><small dir="ltr" style="text-align:right">${c.en}</small></span><span class="pr"><small>${pct(c)}% من الدروس${best[c.n] != null ? ` · أفضل اختبار ${best[c.n]}%` : ''}</small><span class="bar" style="display:block"><i style="width:${pct(c)}%"></i></span></span></a></li>`).join('')}</ol></section>`;
}
function home() {
  const cur = nextLesson(), started = LESSONS.some(l => at[l.id]), all = LESSONS.filter(l => lesDone[l.id]).length;
  const part = (n, t, p) => `<h2>${t}</h2><p class="pp">${p}</p><ol class="path">${LESSONS.map((l, i) => l.ch !== n ? '' : `<li><a href="#l-${l.id}" class="${lesDone[l.id] ? 'ok' : l === cur ? 'now' : ''}"><span class="big">${i+1}</span><span><h3>${l.t}</h3><small>${l.ex}</small></span><small>${lesDone[l.id] ? 'مكتمل' : at[l.id] ? `وصلت إلى الخطوة ${at[l.id]+1} من ${l.steps.length}` : steps(l.steps.length)}</small></a></li>`).join('')}</ol>`;
  main.innerHTML = `<section class="band"><div class="wk"><h1>${started ? 'أكمل من حيث توقفت' : 'ابدأ من الدرس الأول'}</h1>
  <p class="wt">الدروس مرتبة، وكل درس مثال واحد نحله خطوة خطوة. لا تنتقل إلى درس قبل أن تكمل الذي قبله.</p>
  <a class="btn primary go1" href="#l-${cur.id}">الدرس ${LESSONS.indexOf(cur)+1}: ${cur.t}</a><p class="wf">أكملت ${all} من ${LESSONS.length} درساً</p></div></section>
  <section class="band g"><div class="wk">${part(2, 'الفصل الثاني: كلفة الخطة', 'كيف نحسب ما يجب أن تكلفه الوحدة.')}${part(3, 'الفصل الثالث: انحرافات المواد والأجور', 'كيف نقارن الخطة بما حدث فعلاً.')}${part(4, 'الفصل الرابع: انحرافات التكاليف غير المباشرة', 'المعدلات أولاً، ثم أربع مجموعات من القوانين.')}
  <h2>الفصلان الأول والخامس</h2><p class="pp">للقراءة من صفحة الفصل، وليس لهما دروس خطوة بخطوة بعد.</p><div class="row"><a class="btn" href="#ch1">الفصل الأول: ${CH[0].ar}</a><a class="btn" href="#ch5">الفصل الخامس: ${CH[4].ar}</a></div></div></section>
  <section class="band"><div class="hero"><div><h2>شاهد الانحراف بعينك</h2><p>حرّك السعر والكمية الفعليين، وراقب كيف يتغير انحراف السعر وانحراف الكمية. افتحها بعد درس المواد.</p></div>
  <div class="fig"><svg id="pic" viewBox="0 0 600 350" direction="ltr" role="img" aria-label="رسم مستطيل الكلفة: الكمية أفقياً والسعر عمودياً"></svg>
  <div class="sl"><label for="hq">الكمية الفعلية AQ: <b id="hqv"></b> كغم<input type="range" id="hq" min="6000" max="10000" step="20" value="9400"></label>
  <label for="hp">السعر الفعلي AP: <b id="hpv"></b> د.ع<input type="range" id="hp" min="220" max="380" step="5" value="360"></label></div>
  <div class="nums" id="hn" aria-live="polite"></div>
  <div class="row" style="margin-top:12px"><button id="hb">أرقام مثال الكتاب (7,880 كغم و360)</button></div></div></div></section>
  <section class="band g"><h2>بعد الدروس: تدرّب للامتحان</h2><div class="go">
  <div><h3>المختبر</h3><p>أدخل أرقام أي مسألة لترى الانحرافات وخطوات الحل والقيد المحاسبي، أو جد رقماً مجهولاً، أو اطلب مسألة عشوائية.</p><a class="btn" href="#lab">افتح المختبر</a></div>
  <div><h3>الاختبارات</h3><p>${CH.reduce((t, c) => t+c.tf.length+c.mc.length, 0)} سؤالاً من أسئلة الكتاب مع الترجمة وسبب الإجابة.</p><a class="btn" href="#quiz">ابدأ اختباراً</a></div>
  <div><h3>البطاقات</h3><p>${CH.reduce((t, c) => t+c.terms.length, 0)} مصطلحاً إنجليزياً تحفظها بالتكرار.</p><a class="btn" href="#cards">راجع المصطلحات</a></div>
  <div><h3>تصحيحات الكتاب</h3><p>أخطاء مطبعية وحسابية وجدناها أثناء إعادة حل الأمثلة.</p><a class="btn" href="#notes">اطلع عليها</a></div></div></section>`;
  const q = $('#hq'), p = $('#hp');
  const draw = () => {
    const SQ = 8000, SP = 300, AQ = +q.value, AP = +p.value, r = Calc.direct({sq:SQ, sp:SP, aq:AQ, ap:AP});
    const x0 = 50, y0 = 310, X = v => x0+v/10400*535, Y = v => y0-v/400*290;
    const rect = (a, b, c, d, f, o='') => `<rect x="${X(Math.min(a,b))}" y="${Y(Math.max(c,d))}" width="${Math.abs(X(a)-X(b))}" height="${Math.abs(Y(c)-Y(d))}" fill="${f}" ${o}/>`;
    const col = v => v >= 0 ? 'var(--good)' : 'var(--bad)';
    const lab = (x, y, t, a='middle', w=600) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="15" font-weight="${w}">${t}</text>`;
    const pv = Math.abs(AP-SP) >= 25, qv = Math.abs(AQ-SQ) >= 900;
    $('#pic').innerHTML = rect(0, SQ, 0, SP, 'var(--plane2)') + rect(0, AQ, SP, AP, col(r.price), 'fill-opacity=".85"') + rect(SQ, AQ, 0, SP, col(r.qty), 'fill-opacity=".85"')
      + rect(0, SQ, 0, SP, 'none', 'stroke="var(--ink)" stroke-width="2.5"') + rect(0, AQ, 0, AP, 'none', 'stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 5"')
      + lab(X(3500), Y(135), 'الكلفة المعيارية 2,400,000')
      + (pv ? `<text x="${X(3500)}" y="${Y((SP+AP)/2)+5}" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--bg)">انحراف السعر</text>` : '')
      + (qv ? `<text transform="translate(${X((SQ+AQ)/2)+5} ${Y(150)}) rotate(-90)" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--bg)">انحراف الكمية</text>` : '')
      + lab(44, Y(SP)+5, 'SP', 'end') + (Math.abs(AP-SP) >= 20 ? lab(44, Y(AP)+5, 'AP', 'end') : '') + lab(X(SQ), 330, 'SQ') + (Math.abs(AQ-SQ) >= 600 ? lab(X(AQ), 330, 'AQ') : '') + lab(X(3500), 332, 'الكمية', 'middle', 400);
    $('#hqv').textContent = num(AQ); $('#hpv').textContent = num(AP);
    $('#hn').innerHTML = [['السعر', r.price], ['الكمية', r.qty], ['الكلي', r.total]].map(([t, v]) => `<div>${t}<b class="${cls(v)}">${fu(v)}</b></div>`).join('');
  };
  q.oninput = p.oninput = draw; $('#hb').onclick = () => { q.value = 7880; p.value = 360; draw(); }; draw();
}

/* ---------- animated solution ---------- */
const playBtn = (x='') => `<button class="primary mb" data-x="${x}">شاهد الحل متحركاً</button><div class="mp" hidden></div>`;
function player(b, sol) {
  let m; const box = b.nextElementSibling;
  b.onclick = () => { if (m) { m.stop(); m = null; } else { box.hidden = false; m = motion(box, sol, {parts, work, arTerm, sums, num}); }
    box.hidden = !m; b.textContent = m ? 'أغلق الحل المتحرك' : 'شاهد الحل متحركاً'; };
}

/* ---------- chapter ---------- */
function chapter(n) {
  const c = CH[n-1];
  main.innerHTML = `<section class="band"><div><p>الفصل ${n} · صفحات الكتاب <bdi dir="ltr">${c.pages}</bdi></p><h1>${c.ar}</h1><p class="eh" dir="ltr" style="text-align:right">${c.en}</p><p class="idea">${c.idea}</p>
  <ul class="goals">${c.goals.map(([e, a]) => `<li>${pair(e, a)}</li>`).join('')}</ul></div></section>
  <section class="band" style="padding-top:0"><div class="study"><div class="toc">${c.sec.map((s, i) => `<button data-to="s${i}" class="${done[n+'-'+i] ? 'ok' : ''}">${s.ar}</button>`).join('')}<button class="x" data-to="laws">القوانين وإيجاد المجهول</button><button class="x" data-to="ex">تمارين محلولة</button></div>
  <div>${c.sec.map((s, i) => `<article id="s${i}"><h2>${s.ar}<span class="en">${s.en}</span></h2>${s.b.map(block).join('')}<button class="done" data-d="${i}" aria-pressed="${!!done[n+'-'+i]}"></button></article>`).join('')}
  <article id="laws"><h2>القوانين وإيجاد المجهول<span class="en">Formulas and finding unknowns</span></h2>${n === 1 ? '<p>هذا الفصل نظري في معظمه، وقوانينه قليلة.</p>' : ''}<div>${sheet(n)}</div><p><a class="btn" href="#law">افتح ورقة القوانين للطباعة</a></p><h3>أدوات القوانين: جد المجهول</h3><div id="lw"></div></article>
  <article id="ex"><h2>تمارين محلولة<span class="en">Solved exercises</span></h2><p>حاول الحل على الورق أولاً ثم افتح الجواب. الأسئلة من الكتاب والحلول من إعداد هذا التطبيق.</p>
  ${c.ex.map(([r, t, e, a, sol], x) => `<div><details><summary><bdi>${r}</bdi>: ${t}</summary>${pair(e, a)}${c.tips && c.tips[r] ? `<p class="hint"><b>كيف تقرأ السؤال:</b> ${c.tips[r]}</p>` : ''}${sol.some(s => Array.isArray(s) && work(s[0])) ? playBtn(x) : ''}<details><summary>أظهر الحل</summary><div class="exs">${solve(sol)}</div></details></details></div>`).join('')}</article>
  <div class="row"><button class="primary" id="cq">اختبر نفسك في هذا الفصل</button>${n < 5 ? `<a class="btn" href="#ch${n+1}">الفصل التالي</a>` : ''}</div></div></div></section>`;
  const label = b => b.textContent = b.getAttribute('aria-pressed') === 'true' ? 'مكتمل. اضغط للتراجع' : 'فهمت هذا الدرس';
  $$('.done').forEach(b => { label(b); b.onclick = () => {
    const k = n+'-'+b.dataset.d, on = !done[k]; if (on) done[k] = 1; else delete done[k];
    store.set('done', done); b.setAttribute('aria-pressed', on); label(b); $(`.toc [data-to=s${b.dataset.d}]`).classList.toggle('ok', on); }; });
  $$('.mb').forEach(b => player(b, c.ex[b.dataset.x][4]));
  $$('.toc button').forEach(b => b.onclick = () => $('#'+b.dataset.to).scrollIntoView());
  $('#laws a').onclick = () => store.set('sheet', n);
  lawBox($('#lw'), LAWS.filter(m => m.ch === n));
  $('#cq').onclick = () => { store.set('qset', {ch:String(n), ty:'all', ct:'10', mode:'learn'}); location.hash = 'quiz'; };
}

/* ---------- law sheet ---------- */
const sheet = n => SHEET[n].map(([t, laws]) => `<section class="sg"><h3>${t}</h3>${laws.map(([e, a, x]) => { const [k, v] = e.split(' = '); return `<div class="sw"><p dir="ltr" lang="en"><b>${k}</b> = ${v}</p><p>${a}</p>${x ? `<small>${sums(x)}</small>` : ''}</div>`; }).join('')}</section>`).join('')
  +(n === 5 ? '<p class="hint">الانحرافات نفسها تُحسب بقوانين الفصلين الثالث والرابع.</p>' : '');
function law() {
  let n = store.get('sheet', 2);
  const draw = () => {
    main.innerHTML = `<section class="band"><div class="wk"><h1>قوانين كل فصل</h1><p class="wt np">كل قانون بالإنجليزية وتحته معناه بالعربية. ومع كل انحراف: متى يكون ملائماً F ومتى يكون غير ملائم U.</p>
    <div class="tabs scroll np">${CH.map((c, i) => `<button data-n="${i+1}" aria-pressed="${i+1 === n}">الفصل ${i+1}</button>`).join('')}</div>
    <h2>الفصل ${n}: ${CH[n-1].ar}</h2><div>${sheet(n)}</div><div class="row np"><button class="primary" id="pr">اطبع قوانين هذا الفصل</button><a class="btn" href="#ch${n}">افتح الفصل وتمارينه</a></div></div></section>`;
    $$('.tabs button').forEach(b => b.onclick = () => { n = +b.dataset.n; store.set('sheet', n); draw(); });
    $('#pr').onclick = () => print();
  };
  draw();
}

/* ---------- laws and unknowns ---------- */
const n4 = v => Math.abs(v) < 10 ? (Math.round(v*1e4)/1e4).toLocaleString('en-US', {maximumFractionDigits:4}) : num(v);
const sym = f => f.replace(/([+-] )([A-Z]+ \/ (?:[A-Z]+|\([^)]*\)))/g, '$1($2)').replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
const words = (f, m) => sym(f).replace(/[A-Z]+/g, x => m.v[x][0].replace(/ \(مثل.*\)/, ''));
const val = (m, x, v) => m.v[x][1] ? fu(v) : n4(v);
function lawBox(box, models, pick = 0) {
  const m = models[pick], keys = Object.keys(m.v);
  box.innerHTML = `${models.length > 1 ? `<div class="tabs scroll">${models.map((x, i) => `<button data-m="${i}" aria-pressed="${i === pick}">${x.ar}</button>`).join('')}</div>` : ''}
  <p style="margin:16px 0 8px">اضغط على أي قانون لترى صيغته عندما يكون المجهول رقماً آخر فيه.</p>
  <div class="laws">${m.r.map(([t, fs, x]) => `<details><summary>${t}${x ? ' <small>(علاقة مساعدة من التطبيق)</small>' : ''}<span class="lf" dir="ltr">${sym(fs[0])}</span></summary><p>${words(fs[0], m)}</p>${fs.slice(1).map(f => `<div class="un"><span>إذا كان المجهول <b>${m.v[f.split(' = ')[0]][0]}</b></span><span class="lf" dir="ltr">${sym(f)}</span></div>`).join('')}</details>`).join('')}</div>
  <h3 style="margin-top:32px">جد المجهول خطوة بخطوة</h3>
  <p style="margin-top:6px">اكتب ما أعطاك السؤال واترك الباقي فارغاً، ثم اختر المطلوب. إذا احتاج القانون رقماً ناقصاً، تجده الأداة من قانون آخر أولاً.${keys.some(k => m.v[k][1]) ? ' مع كل انحراف حدد: ملائم F أو غير ملائم U.' : ''}</p>${m.n ? `<div class="note" style="margin-top:14px">${m.n}</div>` : ''}
  <div class="ask"><p>${m.ex.t}</p><button id="sx">جرّب هذا المثال</button></div>
  <div class="fld" style="margin-top:18px">${keys.map(k => `<div><label for="u-${k}">${m.v[k][0]}<small>${k}</small></label><div class="vf"><input type="number" id="u-${k}" step="any" placeholder="؟">${m.v[k][1] ? `<select id="s-${k}" aria-label="نوع ${m.v[k][0]}"><option value="1">F</option><option value="-1">U</option></select>` : ''}</div></div>`).join('')}</div>
  <div class="set"><label for="uw">المطلوب<select id="uw"><option value="">كل ما يمكن إيجاده</option>${keys.map(k => `<option value="${k}">${m.v[k][0]} (${k})</option>`).join('')}</select></label></div>
  <div class="row"><button class="primary" id="ug">جد المجهول</button><button id="uc">امسح الأرقام</button></div><div id="uo" class="out" aria-live="polite" style="margin-top:22px"></div>`;
  const q = s => $(s, box), name = x => `${m.v[x][0]} <bdi>(${x})</bdi>`;
  const read = () => { const g = {}; keys.forEach(k => { const v = q('#u-'+k).value; if (v !== '') g[k] = m.v[k][1] ? Math.abs(+v)*q('#s-'+k).value : +v; }); return g; };
  const go = () => {
    const g = read(), w = q('#uw').value, o = q('#uo');
    if (!Object.keys(g).length) return o.innerHTML = '<p>اكتب رقماً واحداً على الأقل من معطيات السؤال.</p>';
    if (w && w in g) return o.innerHTML = `<p>كتبت قيمة ${name(w)} ضمن المعطيات. امسحها إذا كانت هي المجهول.</p>`;
    const r = Solve.run(m, g, w);
    const warn = r.bad.length ? `<div class="note w"><strong>راجع الأرقام</strong> المعطيات لا تتفق مع قانون: ${r.bad.map(i => m.r[i][0]).join('، ')}. تأكد من الأرقام ومن نوع الانحراف F أو U.</div>` : '';
    if (w && !(w in r.k)) {
      const c = r.miss.filter(x => x.no.length);
      return o.innerHTML = warn + `<p><b>المعطيات لا تكفي لإيجاد ${name(w)}.</b> ${c.length ? 'تحتاج أحد هذه الطرق:' : 'القسمة هنا على صفر، فلا توجد قيمة واحدة للمجهول.'}</p>` + c.slice(0, 3).map(x => `<div class="un"><span>من قانون ${m.r[x.li][0]}، ينقصك: <b>${x.no.map(name).join('، ')}</b></span><span class="lf" dir="ltr">${sym(x.f)}</span></div>`).join('');
    }
    if (!r.steps.length) return o.innerHTML = warn + '<p>لا يمكن استخراج رقم جديد من هذه المعطيات. أضف رقماً آخر من السؤال.</p>';
    o.innerHTML = warn + `<ol class="chain">${r.steps.map(s => `<li><b>نجد ${name(s.x)}</b> من قانون ${m.r[s.li][0]}<div class="s"><div>${s.x} = ${sym(s.e)}</div><div>${s.x} = ${sym(s.e).replace(/[A-Z]+/g, x => r.k[x] < 0 ? `(−${n4(-r.k[x])})` : n4(r.k[x]))}</div><div><b class="${m.v[s.x][1] ? cls(s.v) : ''}">${s.x} = ${val(m, s.x, s.v)}</b></div></div></li>`).join('')}</ol>` + (w ? `<p class="idea">الجواب: ${m.v[w][0]} = <bdi dir="ltr">${val(m, w, r.k[w])}</bdi></p>` : '');
  };
  const fill = g => keys.forEach(k => { q('#u-'+k).value = k in g ? (m.v[k][1] ? Math.abs(g[k]) : g[k]) : ''; if (m.v[k][1]) q('#s-'+k).value = g[k] < 0 ? -1 : 1; });
  $$('[data-m]', box).forEach(b => b.onclick = () => lawBox(box, models, +b.dataset.m));
  q('#ug').onclick = go; q('#uc').onclick = () => { fill({}); q('#uw').value = ''; q('#uo').innerHTML = ''; };
  q('#sx').onclick = () => { fill(m.ex.g); q('#uw').value = m.ex.w; go(); q('#uo').scrollIntoView({block:'nearest'}); };
}

/* ---------- quiz ---------- */
const BANK = CH.flatMap(c => [
  ...c.tf.map((q, i) => ({id:`${c.n}t${i}`, ch:c.n, ty:'tf', en:q[0], ar:q[1], o:['False · خطأ', 'True · صح'], a:q[2], why:q[3]})),
  ...c.mc.map((q, i) => ({id:`${c.n}m${i}`, ch:c.n, ty:'mc', en:q[0], ar:q[1], o:q[2], a:q[3], why:q[4]}))]);
function quiz() {
  const s = store.get('qset', {ch:'0', ty:'all', ct:'10', mode:'learn'}), miss = store.get('miss', []);
  const sel = (id, t, o) => `<label for="${id}">${t}<select id="${id}">${o.map(([v, x]) => `<option value="${v}" ${s[id] === v ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
  main.innerHTML = `<section class="band"><div class="quiz" id="qz"><h1>الاختبارات</h1><p>الأسئلة من الكتاب. الكتاب لا يتضمن مفتاح إجابات، فالإجابات والتعليلات هنا من إعداد التطبيق ومراجعة حسابياً.</p>
  <div class="set">${sel('ch', 'الفصل', [['0', 'كل الفصول'], ...CH.map(c => [String(c.n), 'الفصل '+c.n])])}${sel('ty', 'النوع', [['all', 'الكل'], ['tf', 'صح وخطأ'], ['mc', 'اختيار من متعدد']])}${sel('ct', 'عدد الأسئلة', [['5', '5'], ['10', '10'], ['20', '20'], ['999', 'كل المتاح']])}${sel('mode', 'الطريقة', [['learn', 'تعلّم: الجواب فوراً'], ['exam', 'امتحان: الجواب في النهاية']])}</div>
  <div class="row"><button class="primary" id="qs">ابدأ الاختبار</button>${miss.length ? `<button id="qm">راجع أخطائي (${miss.length})</button>` : ''}</div></div></section>`;
  $('#qs').onclick = () => {
    const o = Object.fromEntries(['ch', 'ty', 'ct', 'mode'].map(k => [k, $('#'+k).value])); store.set('qset', o);
    run(shuffle(BANK.filter(q => (o.ch === '0' || q.ch == o.ch) && (o.ty === 'all' || q.ty === o.ty))).slice(0, +o.ct), o.mode, o.ch);
  };
  if ($('#qm')) $('#qm').onclick = () => run(shuffle(BANK.filter(q => miss.includes(q.id))), 'learn', null);
}
function run(qs, mode, ch) {
  const ans = []; let i = 0; const box = $('#qz');
  const ask = () => {
    const q = qs[i];
    box.innerHTML = `<p>السؤال ${i+1} من ${qs.length} · الفصل ${q.ch}</p><div class="bar"><i style="width:${i/qs.length*100}%"></i></div>
    <div style="margin-top:22px;font-size:20px;font-weight:500">${pair(q.en, q.ar)}</div>
    <div class="opts">${(q.ty === 'tf' ? [1, 0] : q.o.map((_, k) => k)).map(k => `<button data-k="${k}"><b>${q.ty === 'tf' ? '' : 'ABCD'[k]}</b><bdi>${q.o[k]}</bdi></button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
    $$('.opts button').forEach(b => b.onclick = () => {
      const k = +b.dataset.k; ans[i] = k;
      let m = store.get('miss', []).filter(x => x !== q.id); if (k !== q.a) m.push(q.id); store.set('miss', m);
      if (mode === 'exam') return next();
      $$('.opts button').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      $('#fb').innerHTML = `<p style="margin-top:18px"><b>${k === q.a ? 'إجابة صحيحة.' : 'إجابة غير صحيحة.'}</b> <bdi>${q.why}</bdi></p><div class="row"><button class="primary" id="nx">${i+1 < qs.length ? 'السؤال التالي' : 'النتيجة'}</button></div>`;
      $('#nx').onclick = next; $('#nx').focus();
    });
  };
  const next = () => { i++; if (i < qs.length) ask(); else end(); };
  const end = () => {
    const ok = qs.filter((q, k) => ans[k] === q.a).length, p = Math.round(ok/qs.length*100);
    if (ch && ch !== '0') { const b = store.get('best', {}); b[ch] = Math.max(b[ch] || 0, p); store.set('best', b); }
    const bad = qs.map((q, k) => [q, ans[k]]).filter(([q, k]) => k !== q.a);
    box.innerHTML = `<h1>${p}%</h1><p>${ok} إجابة صحيحة من ${qs.length}.</p><div class="row"><button class="primary" id="ag">اختبار جديد</button></div>
    ${bad.length ? `<h2 style="margin:30px 0 8px">راجع هذه الأسئلة</h2>` + bad.map(([q, k]) => `<details open><summary>الفصل ${q.ch}</summary>${pair(q.en, q.ar)}<p>إجابتك: <bdi class="U">${q.o[k]}</bdi><br>الصحيح: <bdi class="F">${q.o[q.a]}</bdi><br><bdi>${q.why}</bdi></p></details>`).join('') : ''}`;
    $('#ag').onclick = quiz; scrollTo(0, 0);
  };
  ask();
}

/* ---------- flashcards ---------- */
function cards(ch = store.get('cch', 0)) {
  const known = store.get('known', {}), pool = CH.filter(c => !ch || c.n === ch).flatMap(c => c.terms);
  let deck = shuffle(pool.filter(t => !known[t[0]])), back = false;
  main.innerHTML = `<section class="band"><div class="quiz"><h1>بطاقات المصطلحات</h1><div class="tabs scroll">${[0, 1, 2, 3, 4, 5].map(k => `<button data-c="${k}" aria-pressed="${k === ch}">${k ? 'الفصل '+k : 'الكل'}</button>`).join('')}</div><div id="fc"></div></div></section>`;
  $$('[data-c]').forEach(b => b.onclick = () => { store.set('cch', +b.dataset.c); cards(+b.dataset.c); });
  const show = () => {
    const t = deck[0], k = pool.filter(t => known[t[0]]).length;
    $('#fc').innerHTML = `<p>حفظت ${k} من ${pool.length}</p><div class="bar"><i style="width:${k/pool.length*100}%"></i></div>` + (t
      ? `<button class="card ${back ? 'back' : ''}" id="fl"><bdi>${t[back ? 1 : 0]}</bdi><small>${back ? t[0] : 'اضغط لإظهار الترجمة'}</small></button><div class="row"><button class="primary" id="kn">أعرفه</button><button id="ag">كرره لاحقاً</button></div>`
      : `<p style="margin-top:24px">أنهيت كل بطاقات هذه المجموعة.</p><div class="row"><button class="primary" id="rs">أعد من البداية</button></div>`);
    if (!t) { $('#rs').onclick = () => { pool.forEach(t => delete known[t[0]]); store.set('known', known); cards(ch); }; return; }
    $('#fl').onclick = () => { back = !back; show(); $('#fl').focus(); };
    $('#kn').onclick = () => { known[t[0]] = 1; store.set('known', known); deck.shift(); back = false; show(); };
    $('#ag').onclick = () => { deck.push(deck.shift()); back = false; show(); };
  };
  show();
}

/* ---------- lab ---------- */
const res = rows => `<table class="num" dir="rtl"><thead><tr><th>الانحراف</th><th>القيمة</th></tr></thead><tbody>${rows.map(([t, v]) => `<tr><td>${t}</td><td class="${cls(v)}"><b>${fu(v)}</b></td></tr>`).join('')}</tbody></table>`;
const st = a => `<div class="s">${a.map(x => `<div>${x}</div>`).join('')}</div>`;
const side = (en, ar, v) => [`${en} (${v < 0 ? 'U' : 'F'})`, ar, v < 0 ? -v : 0, v > 0 ? v : 0];
const byDr = r => [...r.filter(x => x[2] > .005), ...r.filter(x => x[3] > .005)];
const directLab = labor => {
  const L = labor ? {q:'SH', a:'AH', p:'SR', c:'AR', pn:'معدل الأجر', qn:'وقت العمل', pe:'Labor rate variance', qe:'Labor time variance', src:['Wages control', 'مراقبة الأجور']}
    : {q:'SQ', a:'AQ', p:'SP', c:'AP', pn:'السعر', qn:'الكمية', pe:'Materials price variance', qe:'Materials quantity variance', src:['Materials inventory control', 'مراقبة مخزون المواد']};
  return {
    f: labor ? [['u', 'الإنتاج الفعلي', 'Units produced', 2000], ['s', 'الساعات المعيارية للوحدة', 'SH per unit', 2], ['sp', 'المعدل المعياري', 'SR', 70], ['aq', 'الساعات الفعلية', 'AH', 3900], ['ap', 'المعدل الفعلي', 'AR', 75]]
      : [['u', 'الإنتاج الفعلي', 'Units produced', 4000], ['s', 'الكمية المعيارية للوحدة', 'SQ per unit', 2], ['sp', 'السعر المعياري', 'SP', 300], ['aq', 'الكمية المستخدمة', 'AQ used', 7880], ['ap', 'السعر الفعلي', 'AP', 360], ['buy', 'الكمية المشتراة (اختياري)', 'AQ purchased', 0]],
    run: v => {
      const sq = v.u*v.s, r = Calc.direct({...v, sq});
      return tree(['Total', 'الكلي', r.total, [[labor ? 'Time' : 'Quantity', L.qn, r.qty], [labor ? 'Rate' : 'Price', L.pn, r.price]]])
        + st([`${L.q} = ${num(v.u)} × ${num(v.s)} = ${num(sq)}`, `${L.pe} = (${num(v.sp)} − ${num(v.ap)}) × ${num(v.aq)} = ${fu(r.price)}`, `${L.qe} = (${num(sq)} − ${num(v.aq)}) × ${num(v.sp)} = ${fu(r.qty)}`,
          `Total = ${num(sq*v.sp)} − ${num(v.aq*v.ap)} = ${fu(r.total)}`, ...(r.purchase ? [`Purchase price variance = (${num(v.sp)} − ${num(v.ap)}) × ${num(v.buy)} = ${fu(r.purchase)}`] : [])])
        + journal('Single plan entry', labor ? 'قيد تحميل الأجور' : 'قيد الصرف عند نقطة الاستخدام', byDr([['Work-in-process inventory', 'الإنتاج تحت التشغيل', sq*v.sp, 0], side(L.qe, 'انحراف '+L.qn, r.qty), side(L.pe, 'انحراف '+L.pn, r.price), [...L.src, 0, v.aq*v.ap]]));
    }
  };
};
const LABS = {
  mat: ['انحرافات المواد', directLab(false)],
  lab: ['انحرافات الأجور', directLab(true)],
  mix: ['المزج والعائد', {
    f: [['u', 'الإنتاج الفعلي', 'Units produced', 4000], ...['A', 'B', 'C'].flatMap((x, i) => [['s'+i, 'الكمية المعيارية للوحدة '+x, 'SQ per unit', [1.2, .4, 0][i]], ['p'+i, 'السعر المعياري '+x, 'SP', [800, 900, 0][i]], ['q'+i, 'الكمية الفعلية '+x, 'AQ', [5200, 1300, 0][i]], ['c'+i, 'السعر الفعلي '+x, 'AP', [820, 970, 0][i]]])],
    run: v => {
      const it = [0, 1, 2].map(i => ({x:'ABC'[i], sq:v.u*v['s'+i], sp:v['p'+i], aq:v['q'+i], ap:v['c'+i]})).filter(i => i.sq || i.aq);
      if (!it.some(i => i.sq) || !it.some(i => i.aq)) return '<p>أدخل كمية معيارية وكمية فعلية لمادة واحدة على الأقل.</p>';
      const r = Calc.mix(it), p = x => num(x*100)+'%';
      return tree(['Total', 'الكلي', r.total, [['Quantity', 'الكمية', r.qty, [['Mix', 'المزج', r.mix], ['Yield', 'العائد', r.yield]]], ['Price', 'السعر', r.price]]])
        + table('التفاصيل', ['', 'SM %', 'AM %', 'Price', 'Quantity', 'Mix', 'Yield'], r.rows.map((o, i) => [it[i].x, p(o.sm), p(o.am), fu(o.price), fu(o.qty), fu(o.mix), fu(o.yield)]))
        + '<p>للأجور: ضع الساعات بدل الكميات ومعدلات الأجر بدل الأسعار.</p>';
    }}],
  oh: ['التكاليف غير المباشرة', {
    f: [['cap', 'الطاقة الطبيعية (ساعات)', 'Normal capacity', 2000], ['bv', 'المتغيرة المخططة', 'Budgeted variable', 200000], ['bf', 'الثابتة المخططة', 'Budgeted fixed', 100000], ['u', 'الإنتاج الفعلي', 'Units produced', 950], ['h', 'الساعات المعيارية للوحدة', 'SH per unit', 2], ['ah', 'الساعات الفعلية', 'AH', 2050], ['av', 'المتغيرة الفعلية', 'Actual variable', 210000], ['af', 'الثابتة الفعلية', 'Actual fixed', 105000]],
    run: v => {
      if (!v.cap) return '<p>أدخل الطاقة الطبيعية، فهي مقام المعدلات.</p>';
      const sh = v.u*v.h, r = Calc.overhead({...v, sh});
      return tree(['Total overhead', 'غ.م الكلي', r.total, [['Controllable', 'القابل للرقابة', r.control, [['Spending', 'الإنفاق', r.spend, [['Variable', 'المتغير', r.vspend], ['Fixed', 'الثابت', r.fspend]]], ['Efficiency', 'الكفاءة', r.eff]]], ['Volume', 'الحجم', r.volume]]])
        + st([`Rates: variable ${num(r.vr)}, fixed ${num(r.fr)}, total ${num(r.tr)}`, `SH = ${num(v.u)} × ${num(v.h)} = ${num(sh)}`, `FBA standard hours = ${num(v.bf)} + ${num(sh)} × ${num(r.vr)} = ${num(r.fbs)}`, `FBA actual hours = ${num(v.bf)} + ${num(v.ah)} × ${num(r.vr)} = ${num(r.fba)}`, `Allocated = ${num(sh)} × ${num(r.tr)} = ${num(r.alloc)}`, `Actual = ${num(r.act)}`])
        + journal('Closing overhead (two-variance)', 'إقفال غ.م بانحرافين', byDr([['Standard overhead allocated', 'غ.م المعيارية المحمّلة', r.alloc, 0], side('Controllable variance', 'الانحراف القابل للرقابة', r.control), side('Volume variance', 'انحراف الحجم', r.volume), ['Overhead costs control', 'مراقبة غ.م', 0, r.act]]));
    }}],
  inc: ['الكلية والمتغيرة', {
    f: [['made', 'الوحدات المنتجة', 'Units produced', 1000], ['sold', 'الوحدات المباعة', 'Units sold', 800], ['price', 'سعر البيع', 'Selling price', 100], ['vc', 'الكلفة الصناعية المتغيرة للوحدة', 'Variable mfg. cost', 40], ['fmo', 'غ.م الثابتة', 'Fixed mfg. overhead', 20000], ['vm', 'تسويقية متغيرة للوحدة', 'Variable marketing', 5], ['fa', 'تسويقية وإدارية ثابتة', 'Fixed mkt. & admin.', 10000]],
    run: v => {
      if (!v.made || v.sold > v.made) return '<p>هذه الأداة تفترض عدم وجود مخزون أول المدة، فيجب ألا تزيد الوحدات المباعة على المنتجة.</p>';
      const r = Calc.income(v), m = n => n < 0 ? `(${num(-n)})` : num(n), pc = v.sold*(v.vc+r.f), vc = v.sold*v.vc, vm = v.sold*v.vm, R = v.sold*v.price;
      return table('التكاليف الكلية · Absorption', ['Detail · البيان', 'ID'], [['Revenue · الإيراد', m(R)], ['COGS · كلفة المبيعات', m(-pc)], ['<b>Gross margin · مجمل الربح</b>', m(R-pc)], ['Marketing and admin. · تسويقية وإدارية', m(-vm-v.fa)], ['<b>Operating income · الدخل</b>', `<b>${m(r.abs)}</b>`]])
        + table('التكاليف المتغيرة · Variable', ['Detail · البيان', 'ID'], [['Revenue · الإيراد', m(R)], ['Variable costs · المتغيرة', m(-vc-vm)], ['<b>Contribution margin · هامش المساهمة</b>', m(R-vc-vm)], ['Fixed costs · الثابتة', m(-v.fmo-v.fa)], ['<b>Operating income · الدخل</b>', `<b>${m(r.vari)}</b>`]])
        + st([`Fixed overhead per unit = ${num(v.fmo)} ÷ ${num(v.made)} = ${num(r.f)}`, `Difference = (${num(v.made)} − ${num(v.sold)}) × ${num(r.f)} = ${num(r.diff)}`]);
    }}]
};
function lab(k = store.get('lab', 'mat')) {
  store.set('lab', k);
  main.innerHTML = `<section class="band"><div><h1>المختبر</h1><p>غيّر أي رقم وتتحدث النتائج فوراً. الأرقام الابتدائية من أمثلة الكتاب${k === 'inc' ? '، عدا هذه الأداة فأرقامها توضيحية' : ''}.</p>
  <div class="tabs scroll">${Object.entries({...LABS, find:['إيجاد المجهول'], drill:['مسألة عشوائية']}).map(([i, l]) => `<button data-b="${i}" aria-pressed="${i === k}">${l[0]}</button>`).join('')}</div><div id="lb"></div></div></section>`;
  $$('[data-b]').forEach(b => b.onclick = () => lab(b.dataset.b));
  if (k === 'drill') return drill();
  if (k === 'find') return lawBox($('#lb'), LAWS);
  const L = LABS[k][1], saved = store.get('v.'+k, {});
  $('#lb').innerHTML = `<div class="lab"><div><div class="fld">${L.f.map(([i, a, e, d]) => `<label for="${k}-${i}">${a}<small>${e}</small><input type="number" id="${k}-${i}" min="0" step="any" value="${saved[i] ?? d}"></label>`).join('')}</div><div class="row"><button id="rs">أرقام المثال</button></div></div><div class="out" id="out" aria-live="polite"></div></div>`;
  const go = () => { const v = {}; L.f.forEach(([i]) => v[i] = Math.max(0, +$(`#${k}-${i}`).value || 0)); store.set('v.'+k, v); $('#out').innerHTML = L.run(v); };
  $$('#lb input').forEach(i => i.oninput = go);
  $('#rs').onclick = () => { store.set('v.'+k, {}); lab(k); }; go();
}
function drill() {
  const R = (a, b, s=1) => a + s*(Math.random()*((b-a)/s+1)|0), kind = R(0, 2); let text, ans, sol;
  if (kind < 2) {
    const u = R(500, 5000, 100), s = R(2, 6), sp = R(10, 90, 5), ap = sp + (Math.random() < .5 ? -1 : 1)*R(1, 4), aq = u*s + (Math.random() < .5 ? -1 : 1)*R(50, 400, 50), r = Calc.direct({sq:u*s, sp, aq, ap});
    const w = kind ? ['ساعات عمل', 'معدل', 'انحراف معدل الأجر LRV', 'انحراف الوقت LTV'] : ['كغم مواد', 'سعر', 'انحراف السعر MPV', 'انحراف الكمية MQV'];
    text = `أنتجت شركة ${num(u)} وحدة. المعيار للوحدة ${s} ${w[0]} بـ${w[1]} معياري ${sp} د.ع. الفعلي ${num(aq)} بـ${w[1]} ${ap} د.ع.`;
    ans = [[w[2], r.price], [w[3], r.qty], ['الانحراف الكلي', r.total]];
    sol = [`(${sp} − ${ap}) × ${num(aq)} = ${fu(r.price)}`, `(${num(u*s)} − ${num(aq)}) × ${sp} = ${fu(r.qty)}`, `${num(u*s*sp)} − ${num(aq*ap)} = ${fu(r.total)}`];
  } else {
    const cap = R(2000, 9000, 1000), vr = R(2, 9), fr = R(2, 9), sh = cap + R(-5, 5)*100, ah = sh + R(-3, 3)*50, av = ah*vr + R(-9, 9)*100, af = cap*fr + R(-9, 9)*100, r = Calc.overhead({cap, bv:cap*vr, bf:cap*fr, sh, ah, av, af});
    text = `الطاقة الطبيعية ${num(cap)} ساعة. المعدل المتغير ${vr} والثابت ${fr} د.ع للساعة. الساعات المعيارية ${num(sh)} والفعلية ${num(ah)}. غ.م الفعلية: متغيرة ${num(av)} وثابتة ${num(af)}. استخدم طريقة الانحرافات الثلاثة.`;
    ans = [['الإنفاق', r.spend], ['الكفاءة', r.eff], ['الحجم', r.volume]];
    sol = [`Budgeted fixed = ${num(cap)} × ${fr} = ${num(cap*fr)}`, `Spending = ${num(r.fba)} − ${num(r.act)} = ${fu(r.spend)}`, `Efficiency = ${num(r.fbs)} − ${num(r.fba)} = ${fu(r.eff)}`, `Volume = ${num(r.alloc)} − ${num(r.fbs)} = ${fu(r.volume)}`];
  }
  $('#lb').innerHTML = `<div class="quiz" style="margin:26px 0 0"><p style="font-size:20px">${text}</p><p style="margin-top:12px">اكتب قيمة كل انحراف واختر نوعه. إذا كان صفراً فاكتب 0.</p>
  ${ans.map(([t], i) => `<div class="set"><label for="d${i}">${t}<input type="number" id="d${i}" min="0" step="any"></label><label for="k${i}">النوع<select id="k${i}"><option value="1">ملائم F</option><option value="-1">غير ملائم U</option></select></label><p id="r${i}" style="align-self:end" aria-live="polite"></p></div>`).join('')}
  <div class="row"><button class="primary" id="ck">تحقق</button><button id="sw">أظهر الحل</button><button id="nw">مسألة أخرى</button></div><div id="so" style="margin-top:18px"></div></div>`;
  $('#ck').onclick = () => ans.forEach(([, v], i) => {
    const raw = $('#d'+i).value, x = Math.abs(+raw), ok = raw !== '' && Math.abs(x-Math.abs(v)) < .5 && (Math.abs(v) < .5 || $('#k'+i).value*v > 0);
    $('#r'+i).innerHTML = raw === '' ? 'لم تُجب بعد' : ok ? '<b class="F">صحيح</b>' : Math.abs(x-Math.abs(v)) < .5 ? '<b class="U">القيمة صحيحة والنوع خطأ</b>' : '<b class="U">راجع الحساب</b>';
  });
  $('#sw').onclick = () => $('#so').innerHTML = st(sol);
  $('#nw').onclick = drill;
}

/* ---------- glossary and corrections ---------- */
function glossary() {
  const all = CH.flatMap(c => c.terms.map(t => [...t, c.n])).sort((a, b) => a[0].localeCompare(b[0]));
  main.innerHTML = `<section class="band"><div><h1>قاموس المصطلحات</h1><label for="gs" style="margin-top:18px;max-width:460px">ابحث بالعربية أو الإنجليزية<input type="search" id="gs"></label><p id="gc" style="margin-top:12px" aria-live="polite"></p><div class="gl" id="gl"></div></div></section>`;
  const norm = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[\u064B-\u0652]/g, '');
  const go = () => { const q = norm($('#gs').value.trim()), r = all.filter(t => norm(t[0]+' '+t[1]).includes(q));
    $('#gc').textContent = r.length ? `${r.length} مصطلحاً` : 'لا يوجد مصطلح مطابق. جرّب كلمة أقصر.';
    $('#gl').innerHTML = r.map(t => `<div><span>${t[0]}</span><span>${t[1]}</span></div>`).join(''); };
  $('#gs').oninput = go; go();
}
function notes() {
  main.innerHTML = `<section class="band"><div style="max-width:900px;margin-inline:auto"><h1>تصحيحات على الكتاب</h1><p style="margin:14px 0 10px">أعدنا حساب أمثلة الشرح فوجدنا هذه الفروق. إذا اعتمد أستاذك رقماً مختلفاً فالتزم بما يقوله.</p>
  ${CH.map(c => { const w = c.sec.flatMap(s => s.b.filter(b => b[0] === 'w').map(b => [s.ar, b[1]])); return w.length ? `<h2 style="margin-top:30px">الفصل ${c.n}</h2>` + w.map(([s, t]) => `<div style="border-bottom:1px solid var(--line);padding:14px 0"><h3>${s}</h3><p>${t}</p></div>`).join('') : ''; }).join('')}</div></section>`;
}

/* ---------- step-by-step lesson ---------- */
// keep sums left to right inside Arabic sentences
const sums = t => t.replace(/\(?[\dA-Z][\w,.]*\)?(?: [FU]\b)?(?: [×÷−+=] \(?[\dA-Z][\w,./]*(?<![,.])\)?(?: [FU]\b)?)+/g, m => `<bdi dir="ltr">${m}</bdi>`);
const enLaw = t => t ? t.split('|').map(x => `<span class="el" dir="ltr"><b>Law:</b> ${x}</span>`).join('') : '';
// Arabic meaning of every term used in the laws
const TERMS = {"Materials purchase price variance":"انحراف سعر الشراء","Quantity purchased":"الكمية المشتراة","Total quantity per unit":"مجموع كميات الوحدة","Quantity per unit A":"كمية A للوحدة","Quantity per unit B":"كمية B للوحدة","Cost of normal idle time":"كلفة الضائع الطبيعي","Cost of abnormal idle time":"كلفة الضائع غير الطبيعي","Abnormal idle time":"الضائع غير الطبيعي","Total cost of idle time":"الكلفة الكلية للضائع","Overtime cost":"كلفة الإضافي","Half of actual rate":"نصف المعدل الفعلي","Total overhead costs":"إجمالي غير المباشرة","Activity level":"مستوى النشاط","Allocated overhead":"غير المباشرة المحمّلة","Total standard hours":"إجمالي الساعات المعيارية","Total actual hours":"إجمالي الساعات الفعلية","Purchase price variance":"انحراف سعر الشراء","Labor mix variance":"انحراف مزج العمل","Labor yield variance":"انحراف عائد العمل","Total price variance":"إجمالي انحراف السعر","Total rate variance":"إجمالي انحراف المعدل","Total time variance":"إجمالي انحراف الوقت","Direct labor hours":"ساعات العمل المباشر","Actual quantity per unit":"الكمية الفعلية للوحدة","Standard quantity per unit":"الكمية المعيارية للوحدة","Difference in quantity":"فرق الكمية","Actual overhead (assumed)":"الفعلية (تقدير)","Monthly budgeted fixed overhead":"الثابتة المخططة للشهر","Monthly budgeted machine hours":"ساعات الماكنة للشهر","Materials purchased at standard":"المشتراة بالسعر المعياري","Materials in WIP":"المواد في الإنتاج تحت التشغيل","Materials used at standard":"المستخدمة بالسعر المعياري","Labor in WIP":"الأجور في الإنتاج تحت التشغيل","Total unfavorable variances":"مجموع غير الملائمة","Total favorable variances":"مجموع الملائمة","Net variance":"صافي الانحراف","COGS after closing":"كلفة المبيعات بعد الإقفال","Cloth":"القماش","Buttons":"الأزرار","Direct labor":"الأجور","Indirect materials":"مواد غير مباشرة","Indirect labor":"أجور غير مباشرة","Fuel":"الوقود","Other costs":"تكاليف أخرى","Supervisory salaries":"رواتب المشرفين","Depreciation":"الاندثار","Quantity":"الكمية","Price":"السعر","Units":"الوحدات","Hours":"الساعات","Rate":"المعدل","Fixed cost":"الثابتة","Variable cost":"المتغيرة","DM":"المواد","DL":"الأجور","MOH":"غير المباشرة","Direct materials per unit":"مواد الوحدة","Direct materials costs":"كلفة المواد","Direct materials cost":"كلفة المواد","Direct labor per unit":"أجور الوحدة","Direct labor costs":"كلفة الأجور","Manufacturing overhead":"التكاليف غير المباشرة","Manufacturing overhead per unit":"غير المباشرة للوحدة","Fixed overhead per unit":"الثابتة للوحدة","Variable overhead per unit":"المتغيرة للوحدة","Overhead per unit":"غير المباشرة للوحدة","Standard cost per unit":"الكلفة المعيارية للوحدة","Total standard cost":"إجمالي الكلفة المعيارية","Cost per unit":"كلفة الوحدة","Fixed overhead rate":"معدل الثابتة","Variable overhead rate":"معدل المتغيرة","Overhead rate":"معدل غير المباشرة","Standard overhead rate":"معدل غير المباشرة","Total overhead rate":"المعدل الإجمالي","Total standard overhead rate":"المعدل الإجمالي","Standard variable overhead rate":"معدل المتغيرة","Standard fixed overhead rate":"معدل الثابتة","Standard variable rate":"معدل المتغيرة","Standard fixed rate":"معدل الثابتة","Budgeted overhead":"المبلغ المخطط","Total budgeted overhead":"إجمالي المخططة","Budgeted variable overhead":"المتغيرة المخططة","Budgeted fixed overhead":"الثابتة المخططة","Normal capacity":"الطاقة الطبيعية","Normal capacity hours":"ساعات الطاقة","Budgeted direct labor hours":"ساعات الأساس","Quantity per unit":"كمية الوحدة","Hours per unit":"ساعات الوحدة","Actual units":"الوحدات الفعلية","Standard quantity":"الكمية المعيارية","Actual quantity":"الكمية الفعلية","Standard price":"السعر المعياري","Actual price":"السعر الفعلي","Standard cost":"المعياري","Actual cost":"الفعلي","Total direct materials variance":"الانحراف الكلي للمواد","Materials quantity variance":"انحراف الكمية","Materials price variance":"انحراف السعر","Price variance":"انحراف السعر","Quantity variance":"انحراف الكمية","Mix variance":"انحراف المزج","Yield variance":"انحراف العائد","Total standard quantity":"إجمالي الكمية المعيارية","Total actual quantity":"إجمالي الكمية الفعلية","Standard quantity A":"المعيارية A","Standard quantity B":"المعيارية B","Actual quantity A":"الفعلية A","Actual quantity B":"الفعلية B","Standard quantity of material":"معيارية المادة","Actual quantity of material":"فعلية المادة","Standard mix %":"النسبة المعيارية","Actual mix %":"النسبة الفعلية","Materials mix variance":"انحراف المزج","Materials yield variance":"انحراف العائد","Total mix variance":"إجمالي المزج","Total yield variance":"إجمالي العائد","Mix variance A":"مزج A","Mix variance B":"مزج B","Yield variance A":"عائد A","Yield variance B":"عائد B","Total quantity variance":"إجمالي انحراف الكمية","Quantity variance A":"كمية A","Quantity variance B":"كمية B","Standard hours":"الساعات المعيارية","Actual hours":"الساعات الفعلية","Standard rate":"المعدل المعياري","Actual rate":"المعدل الفعلي","Total labor variance":"الانحراف الكلي للأجور","Labor rate variance":"انحراف المعدل","Labor time variance":"انحراف الوقت","Rate variance":"انحراف المعدل","Time variance":"انحراف الوقت","Total actual wages":"إجمالي الأجور الفعلية","Normal hours":"الساعات العادية","Overtime hours":"الساعات الإضافية","Normal idle time":"الضائع الطبيعي","Overtime premium":"علاوة الإضافي","Premium per hour":"زيادة الساعة","Total variable overhead":"مجموع المتغيرة","Total fixed overhead":"مجموع الثابتة","Variable overhead":"المتغيرة","Fixed overhead":"الثابتة","Total overhead":"الإجمالي","Flexible budget":"الموازنة المرنة","Flexible budget variance":"انحراف الموازنة المرنة","Actual overhead":"الفعلية","Actual variable overhead":"المتغيرة الفعلية","Actual fixed overhead":"الثابتة الفعلية","Difference in total overhead":"فرق المبلغ","Difference in hours":"فرق الساعات","Flexible budget for actual hours":"الموازنة للساعات الفعلية","Flexible budget for standard hours":"الموازنة للساعات المعيارية","Total overhead variance":"الانحراف الكلي","Controllable variance":"انحراف المراقبة","Volume variance":"انحراف الحجم","Efficiency variance":"انحراف الكفاءة","Spending variance":"انحراف الإنفاق","Efficiency":"الكفاءة","Spending":"الإنفاق","Volume":"الحجم","Total variable overhead variance":"كلي المتغيرة","Variable spending variance":"إنفاق المتغيرة","Variable efficiency variance":"كفاءة المتغيرة","Total fixed overhead variance":"كلي الثابتة","Fixed spending variance":"إنفاق الثابتة","Fixed volume variance":"حجم الثابتة","Variable spending":"إنفاق المتغيرة","Variable efficiency":"كفاءة المتغيرة","Fixed spending":"إنفاق الثابتة","Fixed volume":"حجم الثابتة"};
const arTerm = t => TERMS[t.replace(/ \([A-Z]+\)$/, '')] || '';
// split a formula at its operators: every one, or only those outside brackets
const parts = (e, deep) => { const o = []; let d = 0, c = ''; for (const w of e.split(' ')) { if (/^[×÷−+]$/.test(w) && (deep || !d)) { o.push(c.trim(), w); c = ''; continue; } d += (w.match(/\(/g) || []).length-(w.match(/\)/g) || []).length; c += ' '+w; } return [...o, c.trim()]; };
// "SQ = 2 × 4,000 = 8,000" -> the working and the result
const work = s => { const m = s.replace(/ ✓$/, '').match(/^(?:[^=]*? = |[^:]*: )?(.*\d.*) = ([\d,.]+(?: [FU])?)$/); return m && [m[1], m[2]]; };
// the law in a frame: words, Arabic, then the numbers under them, as on the lecture sheets
function lawTable(big, law) {
  const [name, rhs] = law.split(' = '), w = big && work(big); if (big && !w && /\d/.test(big)) return '';
  let L = parts(rhs, true), N = w && parts(w[0], true);
  if (N && N.length !== L.length) { L = parts(rhs); N = parts(w[0]); if (N.length !== L.length) return ''; }
  if (L.length < 3) return '';
  const row = (a, c, f) => `<tr class="${c}">${a.map((x, i) => `<td${i%2 ? ' class="op"' : ''}>${f(x, i)}</td>`).join('')}</tr>`, bare = x => x.replace(/^\(|\)$/g, '');
  return `<div class="scroll"><table class="lt2" dir="ltr"><caption><b>${name}</b><span dir="rtl">${arTerm(name)}</span></caption><tbody>${row(L, 'en', x => x)}${row(L, 'ar', (x, i) => i%2 ? '' : `<span dir="rtl">${arTerm(bare(x)) || bare(x).split(/ [×−+÷] /).map(arTerm).join(' × ')}</span>`)}${w ? row(N, 'nu', x => x)+`<tr class="re"><td colspan="${L.length}">= ${w[1]}</td></tr>` : ''}</tbody></table></div>`;
}
// a whole solution: what is required, the working with its law, the result
const solRow = (big, law, x='', xa=x) => { const w = work(big), n = law.split(' = ')[0]; return `<tr><td>${n}${x && ' '+x}<small dir="rtl">${arTerm(n)}${xa && ' '+xa}</small></td><td>${w[0]}<small>${law.split(' = ')[1]}</small></td><td><b>${w[1]}</b></td></tr>`; };
const solTable = rows => `<div class="scroll"><table class="sol" dir="ltr"><thead><tr><th>Required<small>المطلوب</small></th><th>Solution<small>الحل، والقانون تحته</small></th><th>Result<small>الناتج</small></th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
// chapter exercises: rows of one table until a note, journal or table comes between them
const solve = sol => { let o = '', r = []; const end = () => { if (r.length) o += solTable(r); r = []; };
  sol.forEach(s => { if (Array.isArray(s)) return r.push(solRow(...s)); end(); o += s.j ? journal(...s.j) : s.t ? table(...s.t) : `<p>${sums(s)}</p>`; }); end(); return o; };
LESSONS.forEach(l => {
  const r = l.steps.filter(s => s[5] && s[2] && work(s[2]) && !/^(سؤال من الكتاب|إذا )/.test(s[0])).map(s => [s[2], s[5], (s[0].match(/للمادة ([AB])/) || [])[1]]); l.sol = r;
  const k = l.steps.findIndex(s => s[0] === 'جرّب وحدك');
  l.steps.splice(k < 0 ? l.steps.length : k, 0, ['الحل كاملاً في جدول', 'هذا حل السؤال كله من أول خطوة إلى آخر خطوة. غطِّ عمود الناتج، وحاول أن تحسبه وحدك. أو شاهد الحل متحركاً من الزر.', '', '', null, '', solTable(r.map(s => solRow(...s)))]);
});
const answer = t => { const l = t.split('<br>').map(x => x.split('[[')), ok = x => x[1] && work(x[0]); return l.filter(ok).length < 3 ? answerLines(t) : solTable(l.filter(ok).map(x => solRow(x[0], x[1].replace(']]', ''))))+l.filter(x => !ok(x)).map(x => `<div class="al">${sums(x[0])}</div>`).join(''); };
const answerLines = t => t.split('<br>').map(l => { const [a, w] = l.split('[['); return `<div class="al">${sums(a)}${w ? enLaw(w.replace(']]', '')) : ''}</div>`; }).join('');
const qBox = q => `<div class="qb"><div dir="ltr" lang="en"><b>Question</b><p>${q[0]}</p></div><div><b>السؤال</b><p>${q[1]}</p></div></div>`;
const steps = n => n < 11 ? `${n} خطوات` : `${n} خطوة`;
function lesson(id) {
  const n = LESSONS.findIndex(l => l.id === id), L = LESSONS[n], S = L.steps, nx = LESSONS[n+1];
  let i = lesDone[id] ? 0 : Math.min(at[id] || 0, S.length-1);
  const known = k => S.slice(0, k+1).reduce((r, s) => Array.isArray(s[3]) ? s[3] : s[3] ? [...r, ...s[3].split('|')] : r, []);
  const draw = () => {
    const [t, p, big, , q, law, tb] = S[i], lt = law && lawTable(big, law), kn = known(i), last = i === S.length-1, rd = S.findIndex(x => x[0].startsWith('نقرأ')), prac = t === 'جرّب وحدك' && L.tq, full = prac || i === Math.max(rd, 0); at[id] = i; store.set('at', at);
    main.innerHTML = `<section class="band"><div class="wk"><p class="wf"><a href="#home">الدروس</a> / الدرس ${n+1}: ${L.t} (${L.ex})</p>
    <div class="bar"><i style="width:${(i+1)/S.length*100}%"></i></div><p class="wf">الخطوة ${i+1} من ${S.length}</p>
    <h1 tabindex="-1">${t}</h1>${full ? qBox(prac || L.q) : ''}${i === Math.max(rd, 0) ? playBtn() : ''}<p class="wt">${sums(p)}</p>${t === 'الحل كاملاً في جدول' ? playBtn() : ''}${tb ? (Array.isArray(tb) ? table(...tb) : tb) : ''}${lt || ''}${big && !lt ? `<div class="wb" dir="${isAr(big) ? 'rtl' : 'ltr'}">${big}</div>` : ''}${law && !lt ? `<div class="lw">${enLaw(law)}</div>` : ''}
    ${q ? `<details><summary>${sums(q[0])}</summary>${answer(q[1])}</details>` : ''}
    ${kn.length ? `<div class="wn"><span>ما عرفناه حتى الآن</span>${kn.map(k => `<bdi>${k}</bdi>`).join('')}</div>` : ''}
    ${full ? '' : `<details class="qd"><summary>نص السؤال كاملاً (English + عربي)</summary>${qBox(L.q)}</details>`}
    <div class="row">${i ? '<button id="wp">السابق</button>' : ''}<button class="primary" id="wx">${!last ? 'التالي' : nx ? 'أكملت. الدرس التالي: '+nx.t : 'أكملت كل الدروس'}</button></div>
    ${last ? `<p class="wf"><button class="lk" id="wr">أعد الدرس من البداية</button> أو <a href="#ch${L.ch}">افتح تمارين الفصل ${L.ch}</a></p>` : ''}</div></section>`;
    const go = k => () => { i = k; draw(); scrollTo(0, 0); $('.wk h1').focus({preventScroll:true}); };
    if ($('.mb')) player($('.mb'), L.sol);
    if (i) $('#wp').onclick = go(i-1); if (last) $('#wr').onclick = go(0);
    $('#wx').onclick = last ? () => { lesDone[id] = 1; store.set('lessons', lesDone); location.hash = nx ? 'l-'+nx.id : 'home'; } : go(i+1);
  };
  draw();
}

/* ---------- shell ---------- */
const NAV = [['home', 'الدروس'], ['book', 'فصول الكتاب'], ['law', 'القوانين'], ['quiz', 'اختبارات'], ['lab', 'المختبر'], ['cards', 'بطاقات'], ['glossary', 'القاموس'], ['notes', 'تصحيحات']];
$('#nav').innerHTML = NAV.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('');
const views = {home, book, law, walk:() => lesson(nextLesson().id), quiz, cards:() => cards(), lab:() => lab(), glossary, notes};
function route() {
  let h = location.hash.slice(1); const les = LESSONS.find(l => 'l-'+l.id === h); if (!les && !views[h] && !/^ch[1-5]$/.test(h)) h = 'home';
  const tab = les || h === 'walk' ? 'home' : /^ch/.test(h) ? 'book' : h;
  $$('#nav a').forEach(a => { if (a.hash === '#'+tab) { a.setAttribute('aria-current', 'page'); $('#nav').scrollLeft += a.getBoundingClientRect().left - $('#nav').getBoundingClientRect().left - 40; } else a.removeAttribute('aria-current'); });
  les ? lesson(les.id) : /^ch\d$/.test(h) ? chapter(+h[2]) : views[h](); scrollTo(0, 0);
}
const setLang = l => { document.body.dataset.lang = l; store.set('lang', l); $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l)); };
$$('#lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
setLang(store.get('lang', 'both'));
addEventListener('hashchange', () => { route(); main.focus({preventScroll:true}); });
route();
}
