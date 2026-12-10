/* Pages + router */
(function (EC) {
  const app = EC.$('#app');

  /* ---------- small animated scenes for activity cards ---------- */
  EC.mini = function (kind) {
    switch (kind) {
      case 'somtam':
        return `<div class="mini-somtam" aria-hidden="true">
          <div class="bubbles">${['happy', 'angry', 'worried', 'content'].map((f, i) => `<span style="--i:${i}">${EC.face(f, 34)}</span>`).join('')}</div>
          <div class="mini-bowl">
            <svg viewBox="0 0 160 90"><ellipse cx="80" cy="26" rx="70" ry="14" fill="#7d3f28"/><path d="M10 26a70 14 0 0 0 140 0c-4 36-30 58-70 58S14 62 10 26z" fill="#fff" stroke="#5a4032" stroke-width="2"/><path d="M72 58c0-6 8-6 8 0 0-6 8-6 8 0 0 6-8 10-8 10s-8-4-8-10z" fill="#f28b8b"/></svg>
            <div class="mini-pile">${['papaya', 'tomato', 'bean', 'chili', 'lime', 'carrot'].map((k, i) => `<span style="--i:${i}">${EC.ingredient(k, 30)}</span>`).join('')}</div>
            <div class="mini-pestle"></div>
          </div>
          <div class="mini-side l">${EC.ingredient('papaya', 46)}</div><div class="mini-side r">${EC.ingredient('lime', 34)}${EC.ingredient('chili', 34)}</div>
        </div>`;
      case 'bouquet':
        return `<div class="mini-bouquet" aria-hidden="true">${['p_hydrangea', 'p_lily', 'p_delphinium', 'p_sakura', 'p_hibiscus'].map((f, i) => `<span class="mb" style="--i:${i}">${EC.flowerIcon(f, 46)}</span>`).join('')}
          <svg class="mb-wrap" viewBox="0 0 100 70"><path d="M15 10 50 68 85 10z" fill="#fbeedc" stroke="#5a4032" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="40" r="6" fill="#f2a9b4" stroke="#5a4032" stroke-width="1.6"/></svg></div>`;
      case 'timeline':
        return `<div class="mini-art">${EC.art.classroom()}</div>`;
      default:
        return `<div class="mini-art">${(EC.art[kind] || EC.art.notebook)()}</div>`;
    }
  };

  function progress(n) {
    const d = [0, 1, 2, 3].map(i => EC.stepDone(n, i));
    return { steps: d, a1: d[0], r1: d[1], r2: d[2], sum: d[3], pct: Math.round(d.filter(Boolean).length / 4 * 100) };
  }

  // status of a week: done / current / locked
  function weekState(n) {
    if (EC.weekDone(n)) return 'done';
    return EC.isOpen(n, 0) ? 'current' : 'locked';
  }

  // the single "what to do next" card
  function nextCard() {
    const nx = EC.nextStep();
    if (!nx) return `<section class="next-card done">${EC.art.stars()}<div><span class="tag">ยินดีด้วย</span><h3>คุณทำครบทั้ง 8 สัปดาห์แล้ว 🌙</h3><p>ย้อนดูบันทึกการเดินทางของคุณได้ที่ “บันทึกของฉัน”</p>
      <a class="btn cta" href="#/journal">ดูบันทึกของฉัน ${EC.icon('arrow')}</a></div></section>`;
    const w = EC.WEEKS[nx.w - 1];
    const art = nx.i === 0 ? EC.mini(w.acts[0].art) : nx.i === 3 ? `<div class="mini-art">${EC.art.heartHands()}</div>` : `<div class="mini-art">${EC.art.journal()}</div>`;
    const desc = nx.i === 0 ? w.acts[0].desc : nx.i === 3 ? 'บันทึกความรู้สึกและสิ่งที่ได้เรียนรู้หลังจบสัปดาห์นี้ เพื่อปลดล็อกสัปดาห์ถัดไป' : w.acts[1].desc;
    return `<section class="next-card theme-${w.theme}">
      <div class="nc-text"><span class="tag">ขั้นตอนถัดไปของคุณ · สัปดาห์ที่ ${w.n}</span>
        <h3>${EC.stepLabel(w.n, nx.i)}</h3><p>${desc}</p>
        <a class="btn cta" href="${EC.stepHref(w.n, nx.i)}">${nx.w === 1 && nx.i === 0 ? 'เริ่มโปรแกรม' : 'ทำต่อ'} ${EC.icon('arrow')}</a></div>
      <div class="nc-art">${art}</div>
    </section>`;
  }

  // vertical path of the 4 steps of one week
  function weekPath(w) {
    return `<ol class="wpath">${[0, 1, 2, 3].map(i => {
      const done = EC.stepDone(w.n, i), open = EC.isOpen(w.n, i);
      const st = done ? 'done' : open ? 'current' : 'locked';
      const icon = done ? 'tick' : open ? (i === 0 ? w.acts[0].icon : i === 3 ? 'heart' : 'pencil') : 'lock';
      const inner = `<span class="wp-ic">${EC.icon(icon)}</span><span class="wp-t"><small>ขั้นตอนที่ ${i + 1}</small><b>${EC.stepLabel(w.n, i)}</b>
        <em>${done ? 'ทำแล้ว' : open ? 'ทำขั้นตอนนี้ได้เลย' : 'ปลดล็อกเมื่อทำขั้นตอนก่อนหน้าเสร็จ'}</em></span>`;
      return `<li class="${st}">${open ? `<a href="${EC.stepHref(w.n, i)}">${inner}${!done ? `<span class="btn sm green">เริ่ม ${EC.icon('arrow')}</span>` : ''}</a>` : `<div aria-disabled="true">${inner}</div>`}</li>`;
    }).join('')}</ol>`;
  }

  /* ---------- pages ---------- */
  function home() {
    return `<div class="home">
      <section class="hero">
        <div class="hero-l">${EC.art.teacher()}</div>
        <div class="hero-c">
          <span class="hero-kicker">โปรแกรมออนไลน์ 8 สัปดาห์</span>
          <h1 class="hero-title"><span>ดูแลอารมณ์ครู</span></h1>
          <p>เสริมทักษะการกำกับอารมณ์<br>เพื่อการสอนเด็กออทิสติกอย่างมีพลัง</p>
        </div>
        <div class="hero-r">${EC.art.books()}</div>
      </section>
      ${nextCard()}
      <h2 class="sec-title"><span class="dash l"></span>เส้นทาง 8 สัปดาห์ของฉัน<span class="dash r"></span></h2>
      <p class="sec-sub">ทำไปทีละขั้นตอน — สัปดาห์ถัดไปจะปลดล็อกเมื่อทำสัปดาห์ก่อนหน้าครบ</p>
      <div class="week-cards">${EC.WEEKS.map(w => {
        const st = weekState(w.n), p = progress(w.n);
        const body = `<b>สัปดาห์ที่ ${w.n}</b><span>${w.title}</span>
          <i class="wk-ic">${EC.icon(st === 'locked' ? 'lock' : st === 'done' ? 'tick' : w.icon)}</i>
          <span class="wk-bar"><span style="width:${p.pct}%"></span></span>`;
        return st === 'locked' ? `<div class="wk theme-${w.theme} locked" style="--i:${w.n}" aria-disabled="true" title="ยังล็อกอยู่">${body}</div>`
          : `<a class="wk theme-${w.theme} ${st}" href="#/week/${w.n}" style="--i:${w.n}">${body}</a>`;
      }).join('')}</div>
      <section class="about">
        <div class="about-art">${EC.art.heartHands()}</div>
        <div><h2>เกี่ยวกับโปรแกรม</h2><p>โปรแกรมออนไลน์ 8 สัปดาห์ เพื่อดูแลอารมณ์ เข้าใจตนเอง และเพิ่มพลังในการสอน — ใช้แนวคิดการกำกับอารมณ์ของ Thompson (1994) ร่วมกับการฝึกสติ (Bishop et al., 2004) และการสะท้อนตนเอง (Grant et al., 2002) แต่ละสัปดาห์มีกิจกรรมหลัก 1 กิจกรรม เขียนสะท้อนตนเอง 2 ครั้ง และบันทึกความรู้สึกท้ายสัปดาห์</p>
          <div class="mee">${[['eye', 'Monitoring', 'ติดตามและตระหนักรู้อารมณ์ของตนเอง'], ['scale', 'Evaluating', 'ประเมินอารมณ์และพิจารณาสถานการณ์'], ['gear', 'Modifying', 'ปรับเปลี่ยนการตอบสนองอย่างเหมาะสม']].map(([i, t, d]) => `<div>${EC.icon(i)}<b>${t}</b><small>${d}</small></div>`).join('')}</div>
        </div>
      </section>
    </div>`;
  }

  function program() {
    return `<div class="program">
      <h1 class="page-title">โปรแกรม 8 สัปดาห์</h1>
      <p class="page-sub">ทำตามลำดับทีละขั้นตอน: กิจกรรมที่ 1 → เขียนสะท้อนตนเอง 2 ครั้ง → บันทึกความรู้สึกท้ายสัปดาห์ แล้วสัปดาห์ถัดไปจะปลดล็อก</p>
      ${nextCard()}
      <div class="prog-list">${EC.WEEKS.map(w => {
        const p = progress(w.n), st = weekState(w.n);
        return `<article class="prog-item theme-${w.theme} ${st}">
          <div class="pi-num">${st === 'locked' ? EC.icon('lock') : w.n}</div>
          <div class="pi-body"><h3>สัปดาห์ที่ ${w.n} · ${w.title} <small>(${w.phase})</small></h3>
            <div class="pi-steps">${[0, 1, 2, 3].map(i => `<span class="${p.steps[i] ? 'on' : ''}">${p.steps[i] ? EC.icon('tick') : ''}${EC.stepShort[i]}</span>`).join('')}</div>
          </div>
          <div class="pi-prog"><span class="ring" style="--p:${p.pct}">${p.pct}%</span>
            ${st === 'locked' ? `<span class="lock-note">${EC.icon('lock')} ยังล็อกอยู่</span>` : `<a class="btn sm soft" href="#/week/${w.n}">เข้าสู่สัปดาห์ ${EC.icon('arrow')}</a>`}</div>
        </article>`;
      }).join('')}</div>
    </div>`;
  }

  function weekOverview(w) {
    const inner = `
      <section class="wk-hero">
        <div class="wk-hero-art">${(EC.art[w.art] || EC.art.teacher)()}</div>
        <div class="wk-hero-c"><span class="tag">สัปดาห์ที่ ${w.n}</span><h1>${w.title}</h1><p>(${w.phase})</p></div>
        <div class="wk-hero-art r">${w.n % 2 ? EC.art.books() : EC.art.classroom()}</div>
      </section>
      <p class="wk-desc">${w.desc}</p>
      <section class="panel mt"><h3>${EC.icon('flag')} ขั้นตอนของสัปดาห์นี้ <small>ทำตามลำดับ ขั้นตอนถัดไปจะปลดล็อกเมื่อทำขั้นตอนก่อนหน้าเสร็จ</small></h3>${weekPath(w)}</section>
      <div class="two">
        <section class="panel"><h3>${EC.icon('target')} เป้าหมายของสัปดาห์นี้</h3><ul class="ticks">${w.goals.map(g => `<li>${g}</li>`).join('')}</ul></section>
        <section class="panel"><h3>${EC.icon('bulb')} สิ่งที่จะได้ฝึก</h3><div class="skills">${w.skills.map(([i, t]) => `<div>${EC.icon(i)}<span>${t}</span></div>`).join('')}</div></section>
      </div>`;
    return EC.weekShell(w, 'overview', inner);
  }

  function summarize(e) {
    const d = e.data || {};
    const chips = (arr) => (arr || []).filter(Boolean).map(x => `<span class="chip sm">${EC.esc(x)}</span>`).join(' ');
    const para = (label, v) => v ? `<p><b>${label}</b> ${EC.esc(v)}</p>` : '';
    if (e.kind === 'a2') {
      return (d.parts || []).map((p, i) => {
        const label = (d.labels || [])[i] || '';
        if (Array.isArray(p) && (d.questions || [])[i]) {
          const qs = d.questions[i];
          return p.map((v, k) => v ? `<p><b>${EC.esc(qs[k] || label)}</b><br>${EC.esc(v)}</p>` : '').join('');
        }
        if (Array.isArray(p)) return p.length ? `<p><b>${EC.esc(label)}:</b> ${chips(p)}</p>` : '';
        return (p.sel?.length || p.text) ? `<p><b>${EC.esc(label)}:</b> ${chips(p.sel)} ${EC.esc(p.text || '')}</p>` : '';
      }).join('') || '<p class="muted">—</p>';
    }
    if (e.kind === 'summary') return (d.mood ? `<p><b>ความรู้สึกท้ายสัปดาห์:</b> ${chips([d.mood])}</p>` : '') + para('สิ่งที่ได้เรียนรู้:', d.text) + para('ดูแลตัวเองสัปดาห์หน้า:', d.care);
    let h = '';
    if (e.week === 1 && e.kind === 'a1' && d.emotions?.length && EC.somtamSVG) { const ids = EC.SOMTAM.filter(s => d.emotions.includes(EC.EMO[s.id])).map(s => s.id); if (ids.length) h += `<div class="bq-thumb st-thumb">${EC.somtamSVG(ids, { signals: (d.signals || []).length, mixed: true })}</div>`; }
    if (e.week === 2 && e.kind === 'a1' && d.ids?.length && EC.bouquetSVG) h += `<div class="bq-thumb">${EC.bouquetSVG(d.ids.map((id, i) => ({ id, slot: i })), d.deco)}</div>`;
    if (d.img) h += `<img class="thumb" src="${d.img}" alt="ภาพจากกิจกรรม ${EC.esc(e.title)}">`;
    if (d.emotions?.length) h += `<p><b>อารมณ์:</b> ${chips(d.emotions)}</p>`;
    if (d.signals?.length) h += `<p><b>สัญญาณ:</b> ${chips(d.signals)}</p>`;
    if (d.decoNames) h += `<p><b>การตกแต่งช่อ:</b> ${chips([d.decoNames.wrap, d.decoNames.ribbon, d.decoNames.filler])}</p>`;
    if (d.triggers?.length) h += `<p><b>สิ่งกระตุ้น:</b> ${chips(d.triggers)}</p>`;
    if (d.names) h += Object.entries({ keep: 'อยากเก็บไว้', unsure: 'ยังไม่รู้จะจัดการยังไง', drop: 'อยากวางลง' }).map(([k, t]) => d.names[k]?.length ? `<p><b>${t}:</b> ${chips(d.names[k])}</p>` : '').join('');
    if (d.strategies?.length) h += `<p><b>วิธีกำกับอารมณ์:</b> ${chips(d.strategies)}</p>`;
    if (d.items?.length) h += `<ul class="star-items">${d.items.map(x => `<li>⭐ ${EC.esc(x)}</li>`).join('')}</ul>`;
    if (d.meanings?.length) h += d.meanings.map(m => para(m.name + ' =', m.v || '…')).join('');
    if (d.prompts) h += d.prompts.filter(Boolean).map(x => `<p>${EC.esc(x)}</p>`).join('');
    h += para('เหตุการณ์:', d.event) + para('สิ่งที่เห็น:', d.see) + para('สิ่งที่คิด:', d.think) + para('อยากจำไว้:', d.memo);
    if (d.seq) h += para('ก่อน:', d.seq[0]) + para('ขณะ:', d.seq[1]) + para('หลัง:', d.seq[2]);
    if (d.obs) h += ['อารมณ์ของฉัน:', 'สิ่งกระตุ้น:', 'การตอบสนอง:', 'สิ่งที่ได้เรียนรู้:'].map((l, i) => para(l, d.obs[i])).join('');
    h += para('บันทึก:', d.note);
    return h || '<p class="muted">—</p>';
  }
  EC.summarize = summarize;

  /* step 4: end-of-week feelings record (required, unlocks next week) */
  const MOODS = ['happy', 'content', 'calm', 'hopeful', 'proud', 'tired', 'worried', 'stressed', 'confused', 'sad'];
  function weekSummary(w) {
    const prev = EC.store.find(w.n, 'summary')[0]?.data || {};
    const entries = EC.store.byWeek(w.n).filter(e => e.kind !== 'summary').sort((a, b) => a.kind.localeCompare(b.kind) || (a.session || 0) - (b.session || 0));
    const inner = `
      ${EC.actHeader(w, 'ขั้นตอนสุดท้าย', 'บันทึกความรู้สึกท้ายสัปดาห์', `หลังจบกิจกรรมของสัปดาห์ที่ ${w.n} ลองหยุดสักครู่ แล้วบันทึกความรู้สึกและสิ่งที่ได้เรียนรู้ของคุณ`, EC.art.heartHands())}
      <div class="stepper" id="sumSt">
        ${EC.briefFor('summary')}
        ${EC.stepTrack(['ตอนนี้ฉันรู้สึกอย่างไร', 'สิ่งที่ฉันได้เรียนรู้', 'ดูแลตัวเองสัปดาห์หน้า'])}
        <section class="step-card" data-step="0">
          <h2 class="step-h">ตอนนี้ หลังจบสัปดาห์ที่ ${w.n} ฉันรู้สึกอย่างไร?</h2>
          <div class="face-grid big" id="sumMood">${MOODS.map(m => `<button type="button" class="face-opt" aria-pressed="${prev.moodId === m}" data-v="${m}"><span class="sq"></span>${EC.face(m, 54)}<b>${EC.EMO[m]}</b></button>`).join('')}</div>
        </section>
        <section class="step-card" data-step="1">
          <h2 class="step-h">สัปดาห์นี้ ฉันได้เรียนรู้อะไรเกี่ยวกับตนเองและการสอน?</h2>
          <textarea class="ta big" id="sumNote" rows="5" maxlength="1000" placeholder="เขียนสั้น ๆ 2–3 ประโยค...">${EC.esc(prev.text || '')}</textarea>
          ${entries.length ? `<details class="recap"><summary>${EC.icon('book')} ดูสิ่งที่ฉันบันทึกไว้ในสัปดาห์นี้</summary>${entries.map(e => `<article class="entry"><h4>${EC.esc(e.title)}</h4>${summarize(e)}</article>`).join('')}</details>` : ''}
        </section>
        <section class="step-card" data-step="2">
          <h2 class="step-h">สัปดาห์หน้า ฉันจะดูแลอารมณ์ของตัวเองอย่างไร?</h2>
          <textarea class="ta big" id="sumCare" rows="4" maxlength="500" placeholder="เช่น หายใจลึก ๆ ก่อนเข้าห้องเรียน, พักดื่มน้ำเมื่อรู้สึกตึงเครียด...">${EC.esc(prev.care || '')}</textarea>
        </section>
        ${EC.stepNav(w.n < 8 ? `บันทึกและปลดล็อกสัปดาห์ที่ ${w.n + 1}` : 'บันทึกและจบโปรแกรม')}
      </div>`;
    return EC.weekShell(w, 'summary', inner);
  }
  function mountSummary(w) {
    const mood = EC.$('#sumMood');
    mood.addEventListener('click', e => {
      const b = e.target.closest('.face-opt'); if (!b) return;
      EC.$$('.face-opt', mood).forEach(x => x.setAttribute('aria-pressed', x === b));
      b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing');
    });
    EC.stepper(EC.$('#sumSt'), {
      steps: [
        { title: 'ตอนนี้ฉันรู้สึกอย่างไร', hint: 'แตะเลือก <b>1 ความรู้สึก</b> ที่ตรงกับใจคุณที่สุดในตอนนี้', validate: () => EC.need.pick(EC.$$('[aria-pressed="true"]', mood).length, 'กรุณาเลือกความรู้สึก 1 ข้อ') },
        { title: 'สิ่งที่ฉันได้เรียนรู้', hint: 'เขียน <b>สิ่งที่ได้เรียนรู้</b> จากสัปดาห์นี้ (ย้อนดูบันทึกของสัปดาห์นี้ได้ด้านล่าง)', validate: () => EC.need.text(EC.$('#sumNote')) },
        { title: 'ดูแลตัวเองสัปดาห์หน้า', hint: 'ตั้งใจ <b>1 วิธี</b> ที่จะใช้ดูแลอารมณ์ของตนเองในสัปดาห์หน้า', validate: () => EC.need.text(EC.$('#sumCare')) }
      ],
      onFinish() {
        const m = EC.$('[aria-pressed="true"]', mood).dataset.v;
        EC.store.upsert({ week: w.n, kind: 'summary', title: 'บันทึกความรู้สึกท้ายสัปดาห์', data: { moodId: m, mood: EC.EMO[m], text: EC.$('#sumNote').value.trim(), care: EC.$('#sumCare').value.trim() } });
        if (w.n === 8) { EC.celebrate(); return; }
        EC.unlocked(w.n + 1);
      }
    });
  }

  EC.unlocked = function (n) {
    const nw = EC.WEEKS[n - 1];
    const ov = document.createElement('div');
    ov.className = 'celebrate';
    ov.innerHTML = `<div class="cel-card theme-${nw.theme}"><div class="unlock-ic">${EC.icon('lock')}</div>
      <h2>ปลดล็อกสัปดาห์ที่ ${n} แล้ว!</h2><p><b>${nw.title}</b><br>(${nw.phase})</p>
      <a class="btn cta" href="#/week/${n}">ไปสัปดาห์ที่ ${n} ${EC.icon('arrow')}</a></div>`;
    document.body.appendChild(ov);
    EC.$('a', ov).addEventListener('click', () => ov.remove());
    ov.addEventListener('click', e => { if (e.target === ov) { ov.remove(); location.hash = '#/week/' + n; } });
    setTimeout(() => EC.$('.unlock-ic', ov).classList.add('open'), 350);
    setTimeout(() => EC.burst(innerWidth / 2, innerHeight / 2 - 60, { count: 30, shapes: ['star', 'heart'], dist: 180, min: 8, max: 16, duration: 1400 }), 500);
  };

  function journal() {
    const all = EC.store.all();
    const groups = EC.WEEKS.map(w => [w, all.filter(e => e.week === w.n)]).filter(([, es]) => es.length);
    return `<div class="journal-page">
      <div class="jp-head"><div><h1 class="page-title">บันทึกของฉัน</h1><p class="page-sub">${EC.mode === 'server' ? 'บันทึกของคุณเก็บไว้ในระบบอย่างปลอดภัย' : 'ทุกบันทึกเก็บไว้ในเบราว์เซอร์นี้เท่านั้น'} · ทั้งหมด ${all.length} รายการ</p></div>
        <div class="jp-actions"><button type="button" class="btn ghost sm" id="jpExport">${EC.icon('download')} ดาวน์โหลด (JSON)</button>
        <button type="button" class="btn ghost sm" id="jpPrint">${EC.icon('clipboard')} พิมพ์</button></div></div>
      ${groups.length ? groups.map(([w, es]) => `
        <section class="jp-week theme-${w.theme}"><h2><span class="pill-week">สัปดาห์ที่ ${w.n}</span> ${w.title}</h2>
          ${es.sort((a, b) => EC.STEPS.findIndex(s => s[0] === a.kind && s[1] === (a.session || 0)) - EC.STEPS.findIndex(s => s[0] === b.kind && s[1] === (b.session || 0)))
            .map(e => `<article class="entry"><h4>${EC.esc(e.title)} <small>${EC.dateTH(e.at)}</small></h4>${summarize(e)}</article>`).join('')}
        </section>`).join('') : `<div class="empty">${EC.art.journal()}<p>ยังไม่มีบันทึก<br><a class="btn cta" href="#/week/1/a1">เริ่มกิจกรรมแรก: ส้มตำความรู้สึก ${EC.icon('arrow')}</a></p></div>`}
    </div>`;
  }

  /* ---------- login: anonymous participant code (teachers) / username+password (researcher) ---------- */
  function loginPage() {
    return `<div class="auth">
      <div class="auth-art">${EC.art.teacher()}<h2>ดูแลอารมณ์ครู</h2><p>โปรแกรมออนไลน์ 8 สัปดาห์<br>เสริมทักษะการกำกับอารมณ์สำหรับครูผู้สอนเด็กออทิสติก</p></div>
      <div class="auth-card panel">
        <form id="loginForm" class="auth-form">
          <h3 class="auth-h">${EC.icon('user')} เข้าสู่ระบบ</h3>
          <p class="auth-help">กรอกชื่อผู้ใช้และรหัสผ่านที่ได้รับจากผู้วิจัย เช่น ชื่อผู้ใช้ <b>AAA1</b><br><small>ยังไม่มีบัญชีหรือลืมรหัสผ่าน? กรุณาติดต่อผู้วิจัย</small></p>
          <label>ชื่อผู้ใช้<input name="username" class="login-in" autocomplete="username" autocapitalize="characters" spellcheck="false" placeholder="เช่น AAA1" required></label>
          <label>รหัสผ่าน<input name="password" class="login-in" type="password" inputmode="numeric" autocomplete="current-password" placeholder="รหัสผ่าน" required></label>
          <label class="show-pw"><input type="checkbox" id="showPw"> แสดงรหัสผ่าน</label>
          <p class="auth-err" role="alert"></p>
          <button class="btn brown full" type="submit">เข้าสู่ระบบ ${EC.icon('arrow')}</button>
        </form>
        <div class="privacy-note">${EC.icon('eye')}<div><b>การรักษาความเป็นส่วนตัว</b><p>ระบบไม่เก็บชื่อ อีเมล หรือข้อมูลที่ระบุตัวตนของคุณ ข้อมูลทั้งหมดเชื่อมกับชื่อผู้ใช้ที่ผู้วิจัยกำหนดเท่านั้น และใช้เพื่อการวิจัยตามหลักจริยธรรมการวิจัย
          <br><b>กรุณาอย่าระบุชื่อจริง</b> ของตนเอง เด็ก หรือโรงเรียน ในบันทึก</p></div></div>
        <details class="admin-login">
          <summary>เข้าสู่ระบบด้วยรหัสผู้เข้าร่วม (ถ้าได้รับเป็นรหัสชุดเดียว)</summary>
          <form id="codeForm" class="auth-form">
            <input name="code" class="code-input" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="รหัสผู้เข้าร่วม" aria-label="รหัสผู้เข้าร่วม" required>
            <p class="auth-err" role="alert"></p>
            <button class="btn ghost full" type="submit">เข้าสู่ระบบด้วยรหัส ${EC.icon('arrow')}</button>
          </form>
        </details>
      </div>
    </div>`;
  }
  function mountLogin() {
    const codeIn = EC.$('#codeForm .code-input');
    // auto-format as XXXX-XXXX while typing
    codeIn.addEventListener('input', () => {
      const pos = codeIn.selectionStart;
      codeIn.value = codeIn.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
      try { codeIn.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
    });
    const submit = (form, url) => form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = EC.$('button[type=submit]', form), err = EC.$('.auth-err', form);
      btn.disabled = true; err.textContent = '';
      try {
        const r = await EC.api('POST', url, Object.fromEntries(new FormData(form)));
        await EC.setUser(r.user);
        updateUserUI();
        location.hash = r.user.role === 'admin' ? '#/admin' : (sessionStorage.getItem('ec_next') || '#/');
        sessionStorage.removeItem('ec_next');
      } catch (ex) { err.textContent = ex.message; }
      btn.disabled = false;
    });
    submit(EC.$('#codeForm'), '/api/login-code');
    submit(EC.$('#loginForm'), '/api/login');
    EC.$('#showPw').addEventListener('change', e => { EC.$('#loginForm [name=password]').type = e.target.checked ? 'text' : 'password'; });
    setTimeout(() => EC.$('#loginForm [name=username]').focus(), 100);
  }

  /* ---------- admin ---------- */
  const fmt = (t) => t ? EC.dateTH(new Date(t).getTime()) : '—';
  function doneMap(done) {
    const m = {}; (done || []).forEach(d => { m[d.week] = m[d.week] || {}; m[d.week][d.kind + (d.session || '')] = 1; }); return m;
  }
  let lastCodes = [];
  async function adminPage() {
    const { users } = await EC.api('GET', '/api/admin/users');
    const people = users.filter(u => u.role === 'teacher');
    const admins = users.filter(u => u.role === 'admin');
    const total = users.reduce((s, u) => s + u.entry_count, 0);
    const finished = people.filter(u => { const m = doneMap(u.done); return EC.WEEKS.every(w => m[w.n]?.a1 && m[w.n]?.a21 && m[w.n]?.a22 && m[w.n]?.summary); }).length;
    const nextOf = (u) => { const m = doneMap(u.done); for (const w of EC.WEEKS) for (const [k, t] of [['a1', 'กิจกรรม 1'], ['a21', 'สะท้อน 1'], ['a22', 'สะท้อน 2'], ['summary', 'บันทึกท้ายสัปดาห์']]) if (!m[w.n]?.[k]) return `สัปดาห์ ${w.n} · ${t}`; return 'ครบแล้ว ✓'; };
    return `<div class="admin">
      <div class="jp-head"><div><h1 class="page-title">หน้าผู้ดูแลระบบ</h1><p class="page-sub">ผู้เข้าร่วมทุกคนใช้รหัสแบบไม่ระบุตัวตน — เก็บเอกสารจับคู่รหัสกับรายชื่อไว้แยกต่างหากอย่างปลอดภัย (นอกระบบนี้)</p></div>
        <div class="jp-actions"><a class="btn green sm" href="/api/admin/export.csv">${EC.icon('download')} ข้อมูลทั้งหมด (CSV / Excel)</a>
        <a class="btn ghost sm" href="/api/admin/export.json">${EC.icon('download')} JSON (ข้อมูลดิบ + ภาพ)</a></div></div>
      <div class="stats">
        <div><b>${people.length}</b><span>รหัสผู้เข้าร่วมทั้งหมด</span></div>
        <div><b>${people.filter(u => u.last_login_at).length}</b><span>เข้าใช้งานแล้ว</span></div>
        <div><b>${total}</b><span>บันทึกทั้งหมด</span></div>
        <div><b>${finished}</b><span>ทำครบ 8 สัปดาห์</span></div>
      </div>
      <section class="panel code-gen"><h3>${EC.icon('plus')} สร้างผู้ใช้ (รหัสผู้เข้าร่วม)</h3>
        <p class="muted">สร้างบัญชีผู้ใช้ให้ครู 1 คนต่อ 1 รหัส ครูใช้รหัสนี้เข้าสู่ระบบได้ทันทีโดยไม่ต้องลงทะเบียนหรือใส่ชื่อ เลือกวิธีสร้างได้ 3 แบบ</p>
        <div class="gen-tabs" role="tablist">
          <button type="button" class="on" data-mode="random">${EC.icon('sparkle')} สุ่มรหัส</button>
          <button type="button" data-mode="sequence">${EC.icon('layers')} เรียงลำดับ (T001, T002 …)</button>
          <button type="button" data-mode="custom">${EC.icon('pencil')} พิมพ์รหัสเอง</button>
        </div>
        <form id="genCodes" class="gen-form" data-mode="random">
          <div class="gm" data-show="random"><p class="gen-hint">ระบบสุ่มรหัส 8 ตัว เช่น <b class="code-txt">K7PM-3QXA</b> — ปลอดภัยที่สุด เดายาก</p>
            <label>จำนวนผู้ใช้ <input type="number" name="count" min="1" max="200" value="10"></label></div>
          <div class="gm" data-show="sequence" hidden><p class="gen-hint">สร้างรหัสเรียงตามเลขประจำตัวผู้เข้าร่วม ตัวอย่าง: <b class="code-txt" id="seqPreview">T001-K7PM, T002-QX3A …</b></p>
            <div class="gen-grid">
              <label>ตัวอักษรนำหน้า <input name="prefix" value="T" maxlength="10" placeholder="เช่น T, EXP, CTL"></label>
              <label>เริ่มที่เลข <input type="number" name="start" min="0" value="1"></label>
              <label>จำนวนผู้ใช้ <input type="number" name="seqCount" min="1" max="200" value="10"></label>
              <label>จำนวนหลัก <select name="pad"><option>2</option><option selected>3</option><option>4</option></select></label>
            </div>
            <label class="chk-line"><input type="checkbox" name="secure" checked> เพิ่มตัวอักษรสุ่ม 4 ตัวต่อท้าย <small>(แนะนำ — ป้องกันไม่ให้ครูเดารหัสของคนอื่น เช่น จาก T001 ไป T002)</small></label></div>
          <div class="gm" data-show="custom" hidden><p class="gen-hint">พิมพ์รหัสที่ต้องการ บรรทัดละ 1 รหัส (ตัวอักษรภาษาอังกฤษ ตัวเลข และ - ยาว 3–20 ตัว) <b>อย่าใช้ชื่อจริงหรือข้อมูลที่ระบุตัวตน</b></p>
            <textarea name="codes" rows="5" class="ta" placeholder="EXP-01-K7PM&#10;EXP-02-QX3A&#10;CTL-01-B4NZ"></textarea>
            <p class="gen-warn">⚠️ รหัสสั้นหรือเรียงกันง่าย (เช่น A1, A2) อาจถูกเดาได้ ควรผสมตัวอักษรที่คาดเดายาก</p></div>
          <div class="gen-row"><button class="btn brown" type="submit">${EC.icon('plus')} สร้างผู้ใช้</button>
            <a class="btn ghost" href="/api/admin/codes.csv">${EC.icon('download')} รายการรหัสทั้งหมด (CSV)</a></div>
        </form>
        <div id="newCodes">${lastCodes.length ? codeList(lastCodes) : ''}</div>
      </section>
      <section class="panel mt"><h3>${EC.icon('people')} ผู้เข้าร่วม</h3>
        ${people.length ? `<div class="table-wrap"><table class="utable">
          <thead><tr><th>รหัสผู้เข้าร่วม</th><th>ความก้าวหน้า (สัปดาห์ 1–8)</th><th>ขั้นตอนถัดไป</th><th>บันทึก</th><th>เข้าใช้ล่าสุด</th><th></th></tr></thead>
          <tbody>${people.map(u => { const m = doneMap(u.done); return `<tr>
            <td><b class="code-txt">${EC.esc(u.display_name)}</b>${u.last_login_at ? '' : '<br><small class="chip sm">ยังไม่เคยเข้าใช้</small>'}</td>
            <td><div class="wkprog">${EC.WEEKS.map(w => `<span class="theme-${w.theme}" title="สัปดาห์ ${w.n}: กิจกรรม ${m[w.n]?.a1 ? '✓' : '–'} · สะท้อน 1 ${m[w.n]?.a21 ? '✓' : '–'} · สะท้อน 2 ${m[w.n]?.a22 ? '✓' : '–'} · บันทึกท้ายสัปดาห์ ${m[w.n]?.summary ? '✓' : '–'}">
              <em>${w.n}</em>${['a1', 'a21', 'a22', 'summary'].map(k => `<i class="${m[w.n]?.[k] ? 'on' : ''}"></i>`).join('')}</span>`).join('')}</div></td>
            <td><small>${nextOf(u)}</small></td>
            <td>${u.entry_count}</td><td><small>${fmt(u.last_login_at)}</small></td>
            <td class="acts"><a class="btn sm soft" href="#/admin/user/${u.id}">ดูบันทึก</a>
              <a class="btn sm ghost" href="/api/admin/export.csv?user=${u.id}" title="ดาวน์โหลด CSV">${EC.icon('download')}</a>
              ${u.code ? "" : `<button type="button" class="btn sm ghost" data-reset="${u.id}" data-name="${EC.esc(u.display_name)}" title="ตั้งรหัสผ่านใหม่">${EC.icon("refresh")}</button>`}
              <button type="button" class="btn sm ghost danger" data-deluser="${u.id}" data-name="${EC.esc(u.display_name)}" title="ลบผู้ใช้นี้">${EC.icon('trash')}</button></td>
          </tr>`; }).join('')}</tbody></table></div>` : '<p class="muted">ยังไม่มีรหัสผู้เข้าร่วม — สร้างรหัสได้ด้านบน</p>'}
      </section>
      <details class="panel mt admin-accts"><summary><h3>${EC.icon('user')} บัญชีผู้วิจัย / ผู้ดูแลระบบ (${admins.length})</h3></summary>
        <ul class="admin-list">${admins.map(u => `<li><b>@${EC.esc(u.username)}</b> <small>เข้าใช้ล่าสุด ${fmt(u.last_login_at)}</small>
          <button type="button" class="btn sm ghost" data-reset="${u.id}" data-name="${EC.esc(u.username)}">${EC.icon('refresh')} ตั้งรหัสผ่านใหม่</button>
          ${u.id !== EC.user.id ? `<button type="button" class="btn sm ghost danger" data-deluser="${u.id}" data-name="@${EC.esc(u.username)}">${EC.icon('trash')}</button>` : ''}</li>`).join('')}</ul>
        <form id="newUser" class="new-user">
          <input name="username" placeholder="ชื่อผู้ใช้ผู้วิจัย เช่น researcher2" pattern="[a-zA-Z0-9._\\-]{3,32}" required>
          <input name="password" placeholder="รหัสผ่าน (≥ 8 ตัว)" minlength="8" required>
          <button class="btn brown" type="submit">เพิ่มบัญชีผู้วิจัย</button>
        </form>
      </details>
    </div>`;
  }
  function codeList(codes) {
    return `<div class="code-out"><div class="co-head"><b>รหัสที่สร้างใหม่ ${codes.length} รหัส</b>
      <button type="button" class="btn sm ghost" id="copyCodes">${EC.icon('clipboard')} คัดลอกทั้งหมด</button>
      <button type="button" class="btn sm ghost" id="printCodes">${EC.icon('clipboard')} พิมพ์บัตรรหัส</button></div>
      <ol class="code-grid">${codes.map(c => `<li><span class="code-txt">${c}</span></li>`).join('')}</ol></div>`;
  }
  function mountAdmin() {
    const bindCodeTools = () => {
      EC.$('#copyCodes')?.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(lastCodes.join('\n')); EC.toast('คัดลอกรหัสแล้ว ✓', 'ok'); } catch (e) { EC.toast('คัดลอกไม่สำเร็จ — เลือกข้อความแล้วคัดลอกเองได้'); }
      });
      EC.$('#printCodes')?.addEventListener('click', () => {
        const w = window.open('', '_blank');
        if (!w) { EC.toast('เบราว์เซอร์บล็อกหน้าต่างใหม่ กรุณาอนุญาตป๊อปอัป'); return; }
        w.document.write(`<!doctype html><meta charset="utf-8"><title>บัตรรหัสผู้เข้าร่วม</title>
          <style>body{font-family:'Mali','IBM Plex Sans Thai',sans-serif;margin:16px}.g{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
          .c{border:1.5px dashed #9a7b5f;border-radius:12px;padding:14px;break-inside:avoid}.c b{font-size:28px;letter-spacing:3px;display:block;margin:6px 0}
          small{color:#666}</style>
          <div class="g">${lastCodes.map(c => `<div class="c">โปรแกรมออนไลน์ ดูแลอารมณ์ครู<br>รหัสผู้เข้าร่วมของคุณ<b>${c}</b><small>เข้าสู่ระบบที่ ${location.origin} ด้วยรหัสนี้ · กรุณาเก็บรหัสไว้เป็นความลับ</small></div>`).join('')}</div>
          <script>print()<\/script>`);
        w.document.close();
      });
    };
    bindCodeTools();
    const gen = EC.$('#genCodes');
    EC.$$('.gen-tabs button').forEach(b => b.addEventListener('click', () => {
      EC.$$('.gen-tabs button').forEach(x => x.classList.toggle('on', x === b));
      gen.dataset.mode = b.dataset.mode;
      EC.$$('.gm', gen).forEach(m => m.hidden = m.dataset.show !== b.dataset.mode);
    }));
    const seqPreview = () => {
      const f = new FormData(gen), pre = String(f.get('prefix') || '').toUpperCase().replace(/[^A-Z0-9-]/g, ''), st = +f.get('start') || 0, pad = +f.get('pad') || 3;
      const sfx = f.get('secure') ? ['-K7PM', '-QX3A'] : ['', ''];
      EC.$('#seqPreview').textContent = `${pre}${String(st).padStart(pad, '0')}${sfx[0]}, ${pre}${String(st + 1).padStart(pad, '0')}${sfx[1]} …`;
    };
    gen.addEventListener('input', seqPreview); seqPreview();
    gen.addEventListener('submit', async e => {
      e.preventDefault();
      const f = new FormData(gen), mode = gen.dataset.mode;
      const body = mode === 'random' ? { mode, count: +f.get('count') }
        : mode === 'sequence' ? { mode, prefix: f.get('prefix'), start: +f.get('start'), count: +f.get('seqCount'), pad: +f.get('pad'), secure: !!f.get('secure') }
        : { mode, codes: String(f.get('codes') || '') };
      if (mode === 'custom' && !body.codes.trim()) { EC.toast('กรุณาพิมพ์รหัสอย่างน้อย 1 รหัส'); return; }
      const btn = EC.$('button[type=submit]', gen); btn.disabled = true;
      try {
        const r = await EC.api('POST', '/api/admin/codes', body);
        lastCodes = r.codes;
        EC.toast(`สร้างผู้ใช้แล้ว ${r.codes.length} คน ✓${r.skipped?.length ? ` · ข้าม ${r.skipped.length}: ${EC.esc(r.skipped.slice(0, 3).join(', '))}` : ''}`, r.codes.length ? 'ok' : 'err');
        await route();
      } catch (ex) { EC.toast(EC.esc(ex.message), 'err'); btn.disabled = false; }
    });
    EC.$('#newUser').addEventListener('submit', async e => {
      e.preventDefault();
      try { await EC.api('POST', '/api/admin/users', Object.fromEntries(new FormData(e.target))); EC.toast('เพิ่มบัญชีผู้วิจัยแล้ว ✓', 'ok'); route(); }
      catch (ex) { EC.toast(EC.esc(ex.message), 'err'); }
    });
    EC.$$('[data-reset]').forEach(b => b.addEventListener('click', async () => {
      const pw = prompt(`ตั้งรหัสผ่านใหม่ให้ ${b.dataset.name} (อย่างน้อย 6 ตัวอักษร)`);
      if (!pw) return;
      try { await EC.api('POST', `/api/admin/users/${b.dataset.reset}/password`, { password: pw }); EC.toast('ตั้งรหัสผ่านใหม่แล้ว ✓', 'ok'); }
      catch (ex) { EC.toast(EC.esc(ex.message), 'err'); }
    }));
    EC.$$('[data-deluser]').forEach(b => b.addEventListener('click', async () => {
      if (!confirm(`ลบ ${b.dataset.name} และบันทึกทั้งหมดของรหัสนี้? การลบย้อนกลับไม่ได้`)) return;
      try { await EC.api('DELETE', `/api/admin/users/${b.dataset.deluser}`, {}); route(); }
      catch (ex) { EC.toast(EC.esc(ex.message), 'err'); }
    }));
  }
  async function adminUserPage(id) {
    const [{ users }, { entries }] = await Promise.all([EC.api('GET', '/api/admin/users'), EC.api('GET', `/api/admin/users/${id}/entries`)]);
    const u = users.find(x => x.id === +id);
    if (!u) return '<p>ไม่พบผู้ใช้</p>';
    const groups = EC.WEEKS.map(w => [w, entries.filter(e => e.week === w.n)]).filter(([, es]) => es.length);
    return `<div class="journal-page">
      <p class="crumbs"><a href="#/admin">หน้าผู้ดูแลระบบ</a> › ${EC.esc(u.display_name)}</p>
      <div class="jp-head"><div><h1 class="page-title">รหัส <span class="code-txt">${EC.esc(u.display_name)}</span></h1>
        <p class="page-sub">สร้างรหัสเมื่อ ${fmt(u.created_at)} · บันทึก ${entries.length} รายการ</p></div>
        <div class="jp-actions"><a class="btn green sm" href="/api/admin/export.csv?user=${u.id}">${EC.icon('download')} ดาวน์โหลด CSV</a>
        <button type="button" class="btn ghost sm" onclick="print()">${EC.icon('clipboard')} พิมพ์</button></div></div>
      ${groups.length ? groups.map(([w, es]) => `<section class="jp-week theme-${w.theme}"><h2><span class="pill-week">สัปดาห์ที่ ${w.n}</span> ${w.title}</h2>
        ${es.map(e => `<article class="entry"><h4>${EC.esc(e.title)} <small>${EC.dateTH(e.at)}</small></h4>${summarize(e)}</article>`).join('')}</section>`).join('')
        : '<div class="empty"><p>รหัสนี้ยังไม่มีบันทึก</p></div>'}
    </div>`;
  }

  /* ---------- user menu ---------- */
  function updateUserUI() {
    const btn = EC.$('#userBtn'), adminLink = EC.$('#adminNav');
    const isAdmin = EC.user?.role === 'admin';
    adminLink.hidden = !isAdmin;
    btn.title = EC.user ? (EC.user.isCode ? `รหัสผู้เข้าร่วม ${EC.user.displayName}` : `@${EC.user.username}`) : 'โปรไฟล์';
    EC.$('#userName').textContent = EC.user ? EC.user.displayName : '';
  }
  EC.$('#userBtn').addEventListener('click', e => {
    e.stopPropagation();
    const menu = EC.$('#userMenu');
    if (EC.mode !== 'server') { EC.toast('โหมดออฟไลน์: ข้อมูลถูกเก็บในเบราว์เซอร์นี้เท่านั้น'); return; }
    if (!EC.user) { location.hash = '#/login'; return; }
    menu.innerHTML = `<div class="um-head">${EC.user.isCode ? `<small>รหัสผู้เข้าร่วม</small><b class="code-txt">${EC.esc(EC.user.displayName)}</b>` : `<b>${EC.esc(EC.user.displayName)}</b><small>@${EC.esc(EC.user.username)}</small>`}</div>
      ${EC.user.role === 'admin' ? `<a href="#/admin">${EC.icon('chart')} หน้าผู้ดูแลระบบ</a>` : ''}
      <a href="#/journal">${EC.icon('book')} บันทึกของฉัน</a>
      ${EC.user.isCode || EC.user.role !== 'admin' ? '' : `<button type="button" id="umPw">${EC.icon('gear')} เปลี่ยนรหัสผ่าน</button>`}
      <button type="button" id="umOut">${EC.icon('back')} ออกจากระบบ</button>`;
    menu.hidden = !menu.hidden;
    EC.$('#umOut').onclick = async () => { await EC.api('POST', '/api/logout', {}).catch(() => {}); await EC.setUser(null); updateUserUI(); menu.hidden = true; location.hash = '#/login'; };
    if (EC.$('#umPw')) EC.$('#umPw').onclick = async () => {
      menu.hidden = true;
      const current = prompt('รหัสผ่านเดิม'); if (!current) return;
      const next = prompt('รหัสผ่านใหม่ (อย่างน้อย 8 ตัวอักษร)'); if (!next) return;
      try { await EC.api('POST', '/api/me/password', { current, next }); EC.toast('เปลี่ยนรหัสผ่านแล้ว ✓', 'ok'); } catch (ex) { EC.toast(EC.esc(ex.message), 'err'); }
    };
  });
  document.addEventListener('click', e => { if (!e.target.closest('#userMenu')) EC.$('#userMenu').hidden = true; });

  /* ---------- router ---------- */
  const mounts = { somtam: EC.mountSomtam, bouquet: EC.mountBouquet, notebook: EC.mountNotebook, paint: EC.mountPaint, fill: EC.mountFill, boxes: EC.mountBoxes, timeline: EC.mountTimeline, stars: EC.mountStars };
  const renders = { 1: ['somtam', EC.renderSomtam], 2: ['bouquet', EC.renderBouquet], 3: ['notebook', EC.renderNotebook], 4: ['paint', EC.renderPaint], 5: ['fill', EC.renderFill], 6: ['boxes', EC.renderBoxes], 7: ['timeline', EC.renderTimeline], 8: ['stars', EC.renderStars] };

  let routeSeq = 0;
  async function route() {
    const seq = ++routeSeq;
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    let nav = 'home', after = null;
    document.body.className = '';
    EC.$('#userMenu').hidden = true;
    // login guard (server mode only)
    if (EC.mode === 'server' && !EC.user && parts[0] !== 'login') {
      if (parts.length) sessionStorage.setItem('ec_next', location.hash);
      location.replace('#/login'); return;
    }
    if (parts[0] === 'login' && (EC.mode !== 'server' || EC.user)) { location.replace('#/'); return; }
    if (parts[0] === 'admin' && EC.user?.role !== 'admin') { location.replace('#/'); return; }
    document.body.classList.toggle('authed', !!EC.user || EC.mode === 'local');
    if (parts[0] === 'login') { nav = ''; app.innerHTML = loginPage(); after = mountLogin; document.body.classList.add('on-login'); }
    else if (parts[0] === 'admin') {
      nav = 'admin';
      app.innerHTML = '<p class="loading">กำลังโหลดข้อมูล…</p>';
      try {
        const html = parts[1] === 'user' ? await adminUserPage(parts[2]) : await adminPage();
        if (seq !== routeSeq) return;
        app.innerHTML = html; after = parts[1] === 'user' ? null : mountAdmin;
      } catch (ex) { app.innerHTML = `<p class="loading">โหลดข้อมูลไม่สำเร็จ: ${EC.esc(ex.message)}</p>`; }
    }
    else if (!parts.length) { app.innerHTML = home(); }
    else if (parts[0] === 'program') { nav = 'program'; app.innerHTML = program(); }
    else if (parts[0] === 'journal') { nav = 'journal'; app.innerHTML = journal(); after = mountJournal; }
    else if (parts[0] === 'library') { nav = 'library'; app.innerHTML = EC.renderLibrary(); after = EC.mountLibrary; }
    else if (parts[0] === 'week') {
      nav = 'program';
      const w = EC.WEEKS[(+parts[1] || 1) - 1] || EC.WEEKS[0];
      const sub = parts[2];
      const stepI = sub === 'a1' ? 0 : sub === 'a2' ? (parts[3] === '2' ? 2 : 1) : sub === 'summary' ? 3 : 0;
      if (!EC.isOpen(w.n, stepI)) {
        const nx = EC.nextStep();
        EC.toast(`${EC.icon('lock')} ขั้นตอนนี้ยังล็อกอยู่ — ทำ <b>สัปดาห์ที่ ${nx.w}: ${EC.stepShort[nx.i]}</b> ให้เสร็จก่อนนะคะ`);
        location.replace(sub ? EC.stepHref(nx.w, nx.i) : '#/week/' + nx.w); return;
      }
      document.body.className = 'wk-' + w.theme;
      if (sub === 'a1') { const [k, r] = renders[w.n]; app.innerHTML = r(w); after = mounts[k]; }
      else if (sub === 'a2') { const s = parts[3] === '2' ? 2 : 1; app.innerHTML = EC.renderReflect(w, s); after = () => EC.mountReflect(w, s); }
      else if (sub === 'summary') { app.innerHTML = weekSummary(w); after = () => mountSummary(w); }
      else app.innerHTML = weekOverview(w);
    } else { app.innerHTML = home(); }
    EC.$$('.mainnav a').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
    EC.hydrateIcons(document);
    window.scrollTo({ top: 0 });
    app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
    if (after) after();
  }

  function mountJournal() {
    EC.$('#jpPrint').addEventListener('click', () => window.print());
    EC.$('#jpExport').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(EC.store.raw(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'emotion-care-journal.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }
  EC.$('#bellBtn').addEventListener('click', () => {
    const nx = EC.nextStep();
    EC.toast(nx ? `ขั้นตอนถัดไปของคุณ: <b>สัปดาห์ที่ ${nx.w} · ${EC.stepShort[nx.i]}</b> 🌿` : 'คุณทำครบทั้ง 8 สัปดาห์แล้ว 🎉');
  });

  // expose the (wrapping) top bar height so sticky elements sit just below it
  const setTopH = () => document.documentElement.style.setProperty('--topbar-h', (EC.$('.topbar').offsetHeight + 6) + 'px');
  setTopH(); window.addEventListener('resize', setTopH);
  window.addEventListener('hashchange', route);
  EC.hydrateIcons(document);
  EC.boot().then(() => {
    if (EC.mode === 'local') EC.$('#userName').textContent = '';
    updateUserUI();
    route();
  });
})(window.EC);
