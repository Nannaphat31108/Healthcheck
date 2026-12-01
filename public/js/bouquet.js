/* Week 2 · Activity 1 — ช่อดอกไม้ความรู้สึก
   Pressed-flower bouquet: picking a feeling makes its flower grow out of the wrap
   (stem draws, head pops, petals fall). Teachers decorate the bouquet themselves
   (wrapping paper, ribbon, filler flowers). Flowers also pop up from the meadow. */
(function (EC) {
  const INK = '#5a4032';
  // head positions in the bouquet (viewBox 0 0 300 360); stems start at BASE
  const SLOTS = [[150, 86], [106, 108], [194, 106], [70, 146], [230, 144], [128, 146], [172, 144], [150, 176], [92, 180], [208, 178], [124, 68], [178, 70], [56, 104], [244, 102], [150, 128]];
  const BASE = [150, 268];

  /* ---------- wrapping paper (colours come from CSS variables) ---------- */
  const wrapBack = `<g filter="url(#paperGrain)">
      <path d="M34 150Q60 132 82 146Q104 126 128 140Q150 122 172 140Q196 126 218 146Q240 132 266 150L150 338Z" style="fill:var(--wp-back)" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M82 146 150 336M218 146 150 336M128 140 150 336M172 140 150 336" style="stroke:var(--wp-line)" stroke-width="1.2" opacity=".7"/>
    </g>`;
  const wrapFront = `<g filter="url(#paperGrain)">
      <path d="M58 196Q100 222 168 208L150 340Z" style="fill:var(--wp-front)" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M242 192Q204 220 132 210L150 340Z" style="fill:var(--wp-front)" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M242 192Q204 220 132 210L150 340Z" fill="#000" opacity=".05"/>
      <path d="M80 212 148 334M218 210 152 334" style="stroke:var(--wp-line)" stroke-width="1.4" opacity=".8"/>
      <g class="print" style="display:var(--wp-print, none)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${92 + i * 3} ${226 + i * 12}h${44 - i * 4}M${170 - i * 2} ${228 + i * 12}h${40 - i * 4}" stroke="#8d8676" stroke-width="1.6" stroke-dasharray="3 2" opacity=".55"/>`).join('')}</g>
    </g>`;

  function ribbonSVG(rb) {
    if (rb.twine) {
      return `<g class="ribbon">${[0, 1, 2].map(i => `<path d="M${112 + i} ${268 + i * 3}Q150 ${280 + i * 3} ${188 - i} ${268 + i * 3}" stroke="${rb.c1}" stroke-width="2" fill="none"/>`).join('')}
        <path d="M150 276c-14-16-30-14-28-4s16 10 28 4zM150 276c14-16 30-14 28-4s-16 10-28 4z" fill="none" stroke="${rb.c1}" stroke-width="2.2"/>
        <path d="M148 278q-6 18-14 30M152 278q6 18 12 32" stroke="${rb.c1}" stroke-width="2" fill="none"/>
        <circle cx="150" cy="277" r="3.4" fill="${rb.c2}" stroke="${rb.c1}" stroke-width="1.5"/></g>`;
    }
    return `<g class="ribbon">
      <defs><linearGradient id="rbG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rb.c2}"/><stop offset="1" stop-color="${rb.c1}"/></linearGradient></defs>
      <path d="M110 266Q150 282 190 266l2 9Q150 292 108 275z" fill="url(#rbG)" stroke="${INK}" stroke-width="1.3"/>
      <path d="M150 276c-22-26-52-20-48-2 4 16 32 14 48 2z" fill="url(#rbG)" stroke="${INK}" stroke-width="1.5"/>
      <path d="M150 276c22-26 52-20 48-2-4 16-32 14-48 2z" fill="url(#rbG)" stroke="${INK}" stroke-width="1.5"/>
      <path d="M118 268q14-6 28 6M182 268q-14-6-28 6" stroke="#fff" stroke-width="1.4" opacity=".5" fill="none"/>
      <path d="M146 280l-18 46 13-5 6 11 5-50M154 280l16 46-12-5-7 11-3-50" fill="url(#rbG)" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
      <ellipse cx="150" cy="277" rx="8" ry="7" fill="${rb.c1}" stroke="${INK}" stroke-width="1.5"/>
    </g>`;
  }

  function fillerSVG(kind) {
    if (kind === 'gyp') {
      const spots = [[60, 128], [86, 92], [118, 60], [150, 52], [184, 58], [214, 90], [242, 126], [100, 140], [200, 134], [40, 170], [262, 166]];
      return spots.map(([x, y], i) => `<path d="M150 230Q${(150 + x) / 2} ${(230 + y) / 2 + 20} ${x} ${y + 8}" stroke="#9aa77f" stroke-width="1" fill="none"/>` +
        Array.from({ length: 9 }, (_, k) => { const a = k * 0.7 + i, d = 3 + (k % 3) * 3; return `<circle cx="${(x + Math.cos(a) * d).toFixed(1)}" cy="${(y + Math.sin(a) * d).toFixed(1)}" r="${(1.6 + (k % 2)).toFixed(1)}" fill="#fffdf6" stroke="#d8cfbb" stroke-width=".4"/>`; }).join('')).join('');
    }
    if (kind === 'euca') {
      const tips = [[52, 120], [96, 74], [204, 72], [250, 118], [150, 40]];
      return tips.map(([x, y]) => {
        let s = `<path d="M150 230Q${(150 + x) / 2} ${(230 + y) / 2} ${x} ${y}" stroke="#7c8c6a" stroke-width="1.4" fill="none"/>`;
        for (let t = .25; t < 1; t += .18) {
          const px = 150 + (x - 150) * t, py = 230 + (y - 230) * t - 8 * Math.sin(t * 3);
          s += `<ellipse cx="${(px - 7).toFixed(1)}" cy="${py.toFixed(1)}" rx="7" ry="5.5" fill="#a9b8a0" stroke="#7f9178" stroke-width=".6"/><ellipse cx="${(px + 7).toFixed(1)}" cy="${(py - 2).toFixed(1)}" rx="7" ry="5.5" fill="#b7c4ae" stroke="#7f9178" stroke-width=".6"/>`;
        }
        return s;
      }).join('');
    }
    return '';
  }

  function stemPath(hx, hy) {
    const [bx, by] = BASE;
    const mx = (bx + hx) / 2 + (hx - bx) * 0.12, my = (by + hy) / 2 + 18;
    return `M${bx} ${by}Q${mx.toFixed(1)} ${my.toFixed(1)} ${hx} ${hy + 10}`;
  }
  function leaf(hx, hy, side) {
    const [bx, by] = BASE;
    const t = 0.5, x = bx + (hx - bx) * t, y = by + (hy - by) * t;
    return `<g class="leaf" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${side > 0 ? 60 : -60})"><path d="M0 0C6 -6 7 -18 0 -26C-7 -18 -6 -6 0 0Z" fill="url(#pg-leaf)" stroke="#557a40" stroke-width=".6"/><path d="M0 -2V-23" stroke="#557a40" stroke-width=".5" opacity=".6"/></g>`;
  }

  /* A complete, static bouquet drawn from data — used for the mobile preview,
     the result card and the journal. items: [{ id, slot }] */
  EC.bouquetSVG = function (items, deco, cls = '') {
    EC.ensureFlowerDefs();
    const wp = EC.WRAPS.find(x => x.id === deco?.wrap) || EC.WRAPS[0];
    const rb = EC.RIBBONS.find(x => x.id === deco?.ribbon) || EC.RIBBONS[0];
    const fill = items.length ? fillerSVG(deco?.filler || EC.FILLERS[0].id) : '';
    const flowers = items.map(({ id, slot }) => {
      const f = EC.FLOWERS.find(x => x.id === id); if (!f) return '';
      const [hx, hy] = SLOTS[slot % SLOTS.length];
      return `<path d="${stemPath(hx, hy)}" fill="none" stroke="url(#stemG)" stroke-width="2.4" stroke-linecap="round"/>${slot % 2 ? leaf(hx, hy, hx < 150 ? -1 : 1) : ''}
        <g transform="translate(${hx} ${hy}) scale(1.18)">${EC.flowerHead(f.flower)}</g>`;
    }).join('');
    return `<svg viewBox="0 20 300 330" class="bq-static ${cls}" role="img" aria-label="ช่อดอกไม้ความรู้สึก"
      style="--wp-back:${wp.back};--wp-front:${wp.front};--wp-line:${wp.line};--wp-print:${wp.print ? 'inline' : 'none'}">
      ${wrapBack}<g class="filler on">${fill}</g>${flowers}${wrapFront}${ribbonSVG(rb).replace(/rbG/g, 'rbS' + rb.id)}</svg>`;
  };

  EC.renderBouquet = function (w) {
    EC.ensureFlowerDefs();
    const cards = EC.FLOWERS.map(f => `
      <button type="button" class="flower-card" data-id="${f.id}" aria-pressed="false" style="--fc:${f.color};--tag:${f.tag}">
        <span class="radio" aria-hidden="true"></span>
        <span class="fc-pic">${EC.flowerIcon(f.flower, 86)}</span>
        <span class="fc-name">${f.name}</span>
        <span class="fc-ex">${f.ex}</span>
      </button>`).join('');
    const chip = t => `<button type="button" class="tchip" aria-pressed="false">${t}</button>`;
    const trig = `
      <section class="trig-box t-pos"><div class="tb-h"><span class="tb-n">1</span><span><b>สิ่งที่ทำให้รู้สึกดี</b><small>เรื่องที่ทำให้คุณมีกำลังใจ</small></span><span class="tb-count" data-count="0"></span></div><div class="tchips">${EC.TRIGGERS_POS.map(chip).join('')}</div></section>
      <section class="trig-box t-neg"><div class="tb-h"><span class="tb-n">2</span><span><b>สิ่งที่ทำให้รู้สึกหนักใจ</b><small>เรื่องที่ทำให้เครียด กังวล หรือเหนื่อย</small></span><span class="tb-count" data-count="0"></span></div><div class="tchips">${EC.TRIGGERS_NEG.map(chip).join('')}</div></section>
      <section class="trig-box t-own"><div class="tb-h"><span class="tb-n">3</span><span><b>สิ่งกระตุ้นอื่น ๆ ของฉัน</b><small>ถ้าไม่มีในรายการ พิมพ์เพิ่มเองได้</small></span><span class="tb-count" data-count="0"></span></div>
        <div class="tchips" id="bqOwn"></div>
        <form class="add-trig" id="bqAdd"><input type="text" maxlength="60" placeholder="พิมพ์สิ่งกระตุ้นของคุณ แล้วกดเพิ่ม..." aria-label="เพิ่มสิ่งกระตุ้น"><button class="btn sm ghost" type="submit">${EC.icon('plus')} เพิ่ม</button></form></section>`;

    const deco = `
      <div class="deco-group"><h3>${EC.icon('palette')} กระดาษห่อช่อ</h3>
        <div class="deco-opts" id="bqWrap">${EC.WRAPS.map((p, i) => `<button type="button" class="deco-opt" data-id="${p.id}" aria-pressed="${i === 0}">
          <span class="wrap-sw" style="--a:${p.back};--b:${p.front}">${p.print ? '<i></i>' : ''}</span><small>${p.name}</small></button>`).join('')}</div></div>
      <div class="deco-group"><h3>${EC.icon('heart')} โบว์</h3>
        <div class="deco-opts" id="bqRib">${EC.RIBBONS.map((r, i) => `<button type="button" class="deco-opt" data-id="${r.id}" aria-pressed="${i === 0}">
          <svg viewBox="102 250 96 80" width="58" height="48" aria-hidden="true">${ribbonSVG(r).replace('id="rbG"', `id="rbG-${r.id}"`).replace(/url\(#rbG\)/g, `url(#rbG-${r.id})`)}</svg><small>${r.name}</small></button>`).join('')}</div></div>
      <div class="deco-group"><h3>${EC.icon('flower')} ดอกไม้แซม</h3>
        <div class="deco-opts" id="bqFill">${EC.FILLERS.map((f, i) => `<button type="button" class="deco-opt txt" data-id="${f.id}" aria-pressed="${i === 0}"><small>${f.name}</small></button>`).join('')}</div></div>`;

    const html = `${EC.actHeader(w, 1, 'ช่อดอกไม้ความรู้สึก',
      'กิจกรรมนี้ช่วยให้ครูได้สำรวจความรู้สึกของตนเองขณะสอนเด็กที่มีภาวะออทิซึมสเปกตรัม (Autism Spectrum Disorder)',
      `<div class="hero-flowers">${['p_hydrangea', 'p_lily', 'p_sakura'].map((f, i) => `<span style="--d:${i * .25}s">${EC.flowerIcon(f, 62)}</span>`).join('')}</div>`)}
      <div class="bouquet-grid">
        <div class="stepper" id="bqSteps">
          ${EC.briefFor('w2a1')}
          ${EC.stepTrack(['เลือกดอกไม้ความรู้สึก', 'ตกแต่งช่อดอกไม้', 'สิ่งกระตุ้นอารมณ์', 'ทบทวนช่อดอกไม้'])}
          <section class="step-card vintage" data-step="0">
            <span class="tag-note">เลือกได้หลายดอก</span>
            <h2 class="step-h">ขณะสอนเด็กออทิสติก คุณรู้สึกอย่างไรบ้าง?</h2>
            <p class="step-sub">แตะดอกไม้ที่ตรงกับความรู้สึก ดอกไม้จะเติบโตขึ้นมาในช่อของคุณ</p>
            <div class="bq-mirror" aria-live="polite"><div class="bm-svg"></div><span class="bm-label">ช่อของฉันตอนนี้</span></div>
            <div class="flower-grid">${cards}</div>
          </section>
          <section class="step-card vintage" data-step="1">
            <h2 class="step-h">ตกแต่งช่อดอกไม้ในแบบของคุณ</h2>
            <p class="step-sub">เลือกกระดาษห่อ โบว์ และดอกไม้แซม — ช่อดอกไม้จะเปลี่ยนตามทันที</p>
            <div class="bq-mirror" aria-live="polite"><div class="bm-svg"></div><span class="bm-label">ช่อของฉันตอนนี้</span></div>
            ${deco}
          </section>
          <section class="step-card" data-step="2">
            <h2 class="step-h">อะไรที่ทำให้เกิดความรู้สึกเหล่านั้น?</h2>
            <p class="step-sub">มี 3 กลุ่ม แตะเลือกในกลุ่มที่ตรงกับคุณ (เลือกได้หลายข้อ รวมแล้วอย่างน้อย 1 ข้อ)</p>
            <div id="bqTrig" class="trig-wrap">${trig}</div>
          </section>
          <section class="step-card" data-step="3">
            <h2 class="step-h">ทบทวนช่อดอกไม้ของคุณ</h2>
            <p class="step-sub">มองช่อดอกไม้อีกครั้ง แล้วเชื่อมโยงว่าสิ่งกระตุ้นใดทำให้เกิดความรู้สึกใด</p>
            <div class="bq-result" id="bqResult"></div>
            <div class="bq-recap" id="bqRecap"></div>
            <textarea class="ta big" id="bqNote" rows="4" maxlength="500" placeholder="เช่น เมื่อเด็กไม่ตอบสนอง ฉันรู้สึกกังวล แต่เมื่อเด็กทำกิจกรรมสำเร็จ ฉันรู้สึกภูมิใจ..."></textarea>
          </section>
          ${EC.stepNav('บันทึกเพื่อสิ้นสุดกิจกรรม')}
        </div>
        <section class="panel bq-panel">
          <h3>${EC.icon('bouquet')} ช่อดอกไม้ความรู้สึกของฉันวันนี้</h3>
          <div class="bq-stage" id="bqStage">
            <svg viewBox="0 0 300 360" class="bq-svg" id="bqSvg" aria-label="ช่อดอกไม้ความรู้สึก">
              <g class="rays">${[...Array(10)].map((_, i) => `<path d="M150 40l0 -14" transform="rotate(${i * 36 - 90} 150 170)" stroke="#f4c64e" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>
              <g id="bqBack">${wrapBack}</g>
              <g id="bqFiller" class="filler"></g>
              <g id="bqStems"></g>
              <g id="bqFront">${wrapFront}</g>
              <g id="bqRibbon"></g>
            </svg>
            <div class="bq-empty" id="bqEmpty">ช่อดอกไม้ยังว่างอยู่<br>เลือกดอกไม้ได้เลย 🌷</div>
            <div class="petal-layer" id="bqPetals"></div>
          </div>
          <div class="sel-row">${EC.icon('heart')} <b>อารมณ์ที่เลือก</b><div class="chips" id="bqChips"><span class="muted">—</span></div></div>
        </section>
      </div>
      <div class="meadow" id="bqMeadow" title="แตะทุ่งหญ้าเพื่อปลูกดอกไม้">
        <svg viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C150 20 300 30 450 50s300 10 450-14 220 6 300 20V90H0z" fill="#e3edc6"/><path d="M0 72C200 46 380 60 600 66s420-20 600 0V90H0z" fill="#d3e2ad"/></svg>
      </div>`;
    return EC.weekShell(w, 'a1', html);
  };

  EC.mountBouquet = function () {
    const svg = EC.$('#bqSvg'), stems = EC.$('#bqStems');
    const stage = EC.$('#bqStage'), petals = EC.$('#bqPetals');
    const chosen = new Map(); // id -> {slot, el}
    const NS = 'http://www.w3.org/2000/svg';
    const byId = (id) => EC.FLOWERS.find(x => x.id === id);
    const deco = { wrap: EC.WRAPS[0].id, ribbon: EC.RIBBONS[0].id, filler: EC.FILLERS[0].id };

    function toScreen(x, y) {
      const r = svg.getBoundingClientRect();
      return [r.left + x / 300 * r.width, r.top + y / 360 * r.height];
    }
    function rainPetals(color, n = 10) {
      if (EC.reduceMotion()) return;
      for (let i = 0; i < n; i++) {
        const p = document.createElement('span');
        p.className = 'petal';
        p.style.left = EC.rand(5, 95) + '%';
        p.style.setProperty('--c', color);
        p.style.setProperty('--dx', EC.rand(-60, 60) + 'px');
        p.style.animationDuration = EC.rand(1.8, 3) + 's';
        p.style.animationDelay = EC.rand(0, .5) + 's';
        petals.appendChild(p);
        setTimeout(() => p.remove(), 3800);
      }
    }

    /* ---------- decoration ---------- */
    function applyDeco(pop) {
      const wp = EC.WRAPS.find(x => x.id === deco.wrap), rb = EC.RIBBONS.find(x => x.id === deco.ribbon);
      svg.style.setProperty('--wp-back', wp.back); svg.style.setProperty('--wp-front', wp.front); svg.style.setProperty('--wp-line', wp.line);
      svg.style.setProperty('--wp-print', wp.print ? 'inline' : 'none');
      EC.$('#bqRibbon').innerHTML = ribbonSVG(rb);
      EC.$('#bqFiller').innerHTML = fillerSVG(deco.filler);
      EC.$('#bqFiller').classList.toggle('on', chosen.size > 0);
      if (pop) { const rib = EC.$('#bqRibbon .ribbon'); rib.classList.add('boing-svg'); svg.classList.remove('glow'); void svg.getBoundingClientRect(); svg.classList.add('glow'); }
      if (typeof refreshMirrors === 'function') refreshMirrors(pop);
    }
    [['#bqWrap', 'wrap'], ['#bqRib', 'ribbon'], ['#bqFill', 'filler']].forEach(([sel, key]) => {
      EC.$(sel).addEventListener('click', e => {
        const b = e.target.closest('.deco-opt'); if (!b) return;
        EC.$$('.deco-opt', EC.$(sel)).forEach(x => x.setAttribute('aria-pressed', x === b));
        deco[key] = b.dataset.id;
        applyDeco(true);
        const r = b.getBoundingClientRect(); EC.burst(r.left + r.width / 2, r.top + 10, { count: 6, shapes: ['dot', 'star'], up: true, dist: 30, min: 4, max: 7 });
      });
    });

    /* ---------- flowers ---------- */
    function add(id) {
      const f = byId(id);
      const used = new Set([...chosen.values()].map(v => v.slot));
      const slot = SLOTS.findIndex((_, i) => !used.has(i));
      if (slot < 0) return;
      const [hx, hy] = SLOTS[slot];
      const sway = document.createElementNS(NS, 'g');
      sway.setAttribute('class', 'sway');
      sway.style.animationDelay = (-Math.random() * 3) + 's';
      sway.style.setProperty('--sw', (hx < 150 ? -1 : 1) * EC.rand(1.5, 3) + 'deg');
      const stemG = document.createElementNS(NS, 'g');
      stemG.innerHTML = `<path class="stem" d="${stemPath(hx, hy)}" fill="none" stroke="url(#stemG)" stroke-width="2.4" stroke-linecap="round"/>${slot % 2 ? leaf(hx, hy, hx < 150 ? -1 : 1) : ''}`;
      const head = document.createElementNS(NS, 'g');
      head.setAttribute('transform', `translate(${hx} ${hy}) scale(1.18)`);
      head.innerHTML = `<g class="head pop" style="--rot:${EC.rand(-14, 14)}deg">${EC.flowerHead(f.flower)}</g>`;
      sway.appendChild(stemG); sway.appendChild(head);
      // later slots sit lower in the bouquet → draw them on top
      stems.appendChild(sway);
      chosen.set(id, { slot, el: sway });
      const path = EC.$('.stem', stemG);
      const len = path.getTotalLength();
      path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
      requestAnimationFrame(() => { path.style.transition = 'stroke-dashoffset .45s ease-out'; path.style.strokeDashoffset = 0; });
      setTimeout(() => {
        const [sx, sy] = toScreen(hx, hy);
        EC.burst(sx, sy, { count: 12, colors: [f.color, '#f4e3b5', '#fff'], shapes: ['dot', 'heart'], dist: 60, gravity: 20, min: 5, max: 10 });
        rainPetals(f.color, 7);
        svg.classList.remove('glow'); void svg.getBoundingClientRect(); svg.classList.add('glow');
      }, 380);
      updateUI();
    }
    function remove(id) {
      const c = chosen.get(id); if (!c) return;
      chosen.delete(id);
      const h = EC.$('.head', c.el);
      h.classList.remove('pop'); h.classList.add('wilt');
      setTimeout(() => c.el.remove(), EC.reduceMotion() ? 0 : 420);
      updateUI();
    }
    // live copies of the bouquet inside the step cards (shown on small screens)
    const items = () => [...chosen.entries()].map(([id, v]) => ({ id, slot: v.slot }));
    function refreshMirrors(flash) {
      const html = EC.bouquetSVG(items(), deco);
      EC.$$('.bq-mirror').forEach(m => {
        EC.$('.bm-svg', m).innerHTML = html;
        m.classList.toggle('empty', !chosen.size);
        if (flash) { m.classList.remove('flash'); void m.offsetWidth; m.classList.add('flash'); }
      });
    }
    function updateUI() {
      refreshMirrors(true);
      EC.$('#bqEmpty').classList.toggle('hide', chosen.size > 0);
      EC.$('#bqFiller').classList.toggle('on', chosen.size > 0);
      EC.$('#bqChips').innerHTML = chosen.size ? [...chosen.keys()].map(id => `<button type="button" class="chip" style="background:${byId(id).tag}" data-rm="${id}">${byId(id).name} <span aria-hidden="true">×</span></button>`).join('') : '<span class="muted">—</span>';
    }

    EC.$$('.flower-card').forEach(card => card.addEventListener('click', () => {
      const id = card.dataset.id;
      const on = !chosen.has(id);
      if (on && chosen.size >= SLOTS.length) return;
      card.classList.toggle('on', on); card.setAttribute('aria-pressed', on);
      const pic = EC.$('.fc-pic', card);
      pic.classList.remove('boing'); void pic.offsetWidth; pic.classList.add('boing');
      on ? add(id) : remove(id);
    }));
    EC.$('#bqChips').addEventListener('click', e => {
      const b = e.target.closest('[data-rm]'); if (!b) return;
      EC.$(`.flower-card[data-id="${b.dataset.rm}"]`).click();
    });

    /* ---------- triggers ---------- */
    const trigBox = EC.$('#bqTrig');
    const counts = () => EC.$$('.trig-box', trigBox).forEach(box => {
      const n = EC.$$('.tchip[aria-pressed="true"]', box).length, c = EC.$('.tb-count', box);
      c.textContent = n ? `เลือกแล้ว ${n}` : ''; c.dataset.count = n;
    });
    trigBox.addEventListener('click', e => {
      const b = e.target.closest('.tchip'); if (!b) return;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      if (on) { const r = b.getBoundingClientRect(); EC.burst(r.left + r.width / 2, r.top, { count: 6, shapes: ['dot'], up: true, dist: 30, min: 4, max: 7 }); }
      counts();
    });
    const addOwn = (t, on = true) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tchip'; b.textContent = t; b.setAttribute('aria-pressed', on);
      EC.$('#bqOwn').appendChild(b); counts();
    };
    EC.$('#bqAdd').addEventListener('submit', e => {
      e.preventDefault();
      const inp = EC.$('input', e.target), v = inp.value.trim(); if (!v) return;
      addOwn(v); inp.value = '';
    });

    /* ---------- meadow ---------- */
    const meadow = EC.$('#bqMeadow');
    const kinds = EC.FLOWERS.map(f => f.flower).filter(k => !['p_statice', 'p_lavender', 'p_clover', 'p_bell'].includes(k));
    function sprout(xPct, kind) {
      const s = document.createElement('div');
      s.className = 'sprout';
      s.style.left = xPct + '%';
      s.style.setProperty('--h', EC.rand(26, 52) + 'px');
      s.innerHTML = `<i class="st"></i><span class="bloom">${EC.flowerIcon(kind || EC.pick(kinds), 34)}</span>`;
      meadow.appendChild(s);
      setTimeout(() => s.classList.add('bye'), 5200);
      setTimeout(() => s.remove(), 6000);
    }
    meadow.addEventListener('click', e => {
      const r = meadow.getBoundingClientRect();
      sprout((e.clientX - r.left) / r.width * 100);
    });
    if (!EC.reduceMotion()) {
      [8, 22, 38, 61, 77, 92].forEach((x, i) => setTimeout(() => sprout(x), 250 + i * 220));
      const loop = setInterval(() => { if (!document.body.contains(meadow)) return clearInterval(loop); sprout(EC.rand(3, 97)); }, 1600);
    }

    /* ---------- restore previous ---------- */
    const prev = EC.store.find(2, 'a1')[0]?.data;
    if (prev?.deco) {
      Object.assign(deco, prev.deco);
      [['#bqWrap', 'wrap'], ['#bqRib', 'ribbon'], ['#bqFill', 'filler']].forEach(([sel, key]) => EC.$$('.deco-opt', EC.$(sel)).forEach(x => x.setAttribute('aria-pressed', x.dataset.id === deco[key])));
    }
    applyDeco(false);
    if (prev?.ids) prev.ids.filter(byId).forEach((id, i) => setTimeout(() => EC.$(`.flower-card[data-id="${id}"]`)?.click(), 300 + i * 220));
    if (prev?.triggers) {
      const known = new Set(EC.TRIGGERS);
      prev.triggers.filter(t => !known.has(t)).forEach(t => addOwn(t, false));
      EC.$$('.tchip', trigBox).forEach(b => { if (prev.triggers.includes(b.textContent)) b.setAttribute('aria-pressed', 'true'); });
      counts();
    }
    if (prev?.note) EC.$('#bqNote').value = prev.note;

    const picked = () => EC.$$('.tchip[aria-pressed="true"]', trigBox).map(b => b.textContent);
    const decoNames = () => ({ wrap: EC.WRAPS.find(x => x.id === deco.wrap).name, ribbon: EC.RIBBONS.find(x => x.id === deco.ribbon).name, filler: EC.FILLERS.find(x => x.id === deco.filler).name });
    const st = EC.stepper(EC.$('#bqSteps'), {
      steps: [
        { title: 'เลือกดอกไม้ความรู้สึก', hint: 'แตะเลือก <b>ดอกไม้</b> ที่ตรงกับความรู้สึกขณะสอน (เลือกได้หลายดอก) แล้วดูดอกไม้เติบโตในช่อ', validate: () => EC.need.pick(chosen.size, 'กรุณาเลือกดอกไม้อย่างน้อย 1 ดอก 🌸') },
        { title: 'ตกแต่งช่อดอกไม้', hint: 'เลือก <b>กระดาษห่อ โบว์ และดอกไม้แซม</b> ตามความชอบของคุณ' },
        { title: 'สิ่งกระตุ้นอารมณ์', hint: 'เลือก <b>สิ่งกระตุ้น</b> จาก 3 กลุ่ม: ① สิ่งที่ทำให้รู้สึกดี ② สิ่งที่ทำให้หนักใจ ③ สิ่งกระตุ้นของคุณเอง', validate: () => EC.need.pick(picked().length, 'กรุณาเลือกหรือเพิ่มสิ่งกระตุ้นอย่างน้อย 1 ข้อ') },
        { title: 'ทบทวนช่อดอกไม้', hint: '<b>ทบทวน</b> ช่อดอกไม้ แล้วเขียนเชื่อมโยงสิ่งกระตุ้นกับความรู้สึกของคุณ',
          enter: () => {
            const pos = new Set(EC.TRIGGERS_POS), neg = new Set(EC.TRIGGERS_NEG);
            const grp = (fn, cls) => picked().filter(fn).map(t => `<span class="chip ${cls}">${EC.esc(t)}</span>`).join(' ') || '<span class="muted">—</span>';
            const dn = decoNames();
            EC.$('#bqResult').innerHTML = `<div class="res-card">
              <div class="res-pic">${EC.bouquetSVG(items(), deco)}</div>
              <div class="res-info"><h3>${EC.icon('sparkle')} ผลลัพธ์ช่อดอกไม้ความรู้สึกของฉัน</h3>
                <ul class="res-legend">${items().map(({ id }) => `<li>${EC.flowerIcon(byId(id).flower, 36)}<span><b>${byId(id).name}</b><small>${byId(id).ex}</small></span></li>`).join('')}</ul>
                <p class="res-deco">${EC.icon('palette')} ${dn.wrap} · ${dn.ribbon} · ${dn.filler === 'ไม่ใส่' ? 'ไม่มีดอกไม้แซม' : dn.filler}</p>
                <div class="res-edit"><button type="button" class="btn ghost sm" data-goto="0">${EC.icon('pencil')} แก้ไขดอกไม้</button><button type="button" class="btn ghost sm" data-goto="1">${EC.icon('pencil')} แก้ไขการตกแต่ง</button></div>
              </div></div>`;
            EC.$$('#bqResult [data-goto]').forEach(b => b.addEventListener('click', () => st.show(+b.dataset.goto, true)));
            EC.$('#bqRecap').innerHTML = `<p><b>ดอกไม้ (ความรู้สึก):</b> ${[...chosen.keys()].map(id => `<span class="chip" style="background:${byId(id).tag}">${byId(id).name}</span>`).join(' ')}</p>
              <p><b>สิ่งที่ทำให้รู้สึกดี:</b> ${grp(t => pos.has(t), 'pos')}</p><p><b>สิ่งที่ทำให้หนักใจ:</b> ${grp(t => neg.has(t), 'neg')}</p><p><b>สิ่งกระตุ้นของฉัน:</b> ${grp(t => !pos.has(t) && !neg.has(t), '')}</p>`;
          },
          validate: () => EC.need.text(EC.$('#bqNote')) }
      ],
      onFinish() {
        const ids = [...chosen.keys()];
        EC.store.upsert({ week: 2, kind: 'a1', title: 'ช่อดอกไม้ความรู้สึก', data: { ids, emotions: ids.map(i => byId(i).name), deco: { ...deco }, decoNames: decoNames(), triggers: picked(), note: EC.$('#bqNote').value.trim() } });
        const r = stage.getBoundingClientRect();
        EC.burst(r.left + r.width / 2, r.top + r.height * .35, { count: 30, shapes: ['heart', 'star'], dist: 160, gravity: 40, min: 10, max: 18, duration: 1300 });
        rainPetals('#f8b7c4', 16);
        EC.toast('บันทึกช่อดอกไม้ความรู้สึกแล้ว ✓ ไปเขียนสะท้อนตนเองกันต่อ', 'ok');
        EC.goNext(1400);
      }
    });
  };
})(window.EC);
