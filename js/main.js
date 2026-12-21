{
  const D = window.PORTFOLIO, $ = id => document.getElementById(id), root = document.documentElement;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => `&#${m.charCodeAt()};`);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const F = ['see', 'speak', 'act'], colors = F.map(f => getComputedStyle(root).getPropertyValue('--' + f).trim());
  const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';

  /* ---------- content ---------- */
  document.title = `${D.name}, ${D.role}`;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = e.dataset.t.split('.').reduce((o, k) => o[k], D));
  const words = D.hero.words, parts = D.hero.line.split(' '), last = parts.pop();
  const line = (i, html) => `<span class="ln" style="--i:${i}"><span>${html}</span></span>`;
  $('headline').innerHTML = `<span class="sr">${esc(D.name)} ${esc(D.hero.line)} ${esc(words.map(w => w.word).join(', '))}.</span><span aria-hidden="true">`
    + line(0, esc(D.name)) + line(1, esc(parts.join(' ')))
    + line(2, `${esc(last)} <span class="word" id="word">${words.map((w, i) => `<i${i ? '' : ' class="on"'}>${esc(w.word)}.</i>`).join('')}</span>`) + '</span>';
  $('next').innerHTML = words.map((w, i) => `<button type="button" class="${F[i]}" style="--p:${+w.p}" aria-pressed="${!i}"><b><span>${esc(w.word)}</span><span>${(+w.p).toFixed(2)}</span></b><u></u><small>${esc(w.note)}</small></button>`).join('');

  $('projects').innerHTML = D.projects.map(p => `<li><article class="card ${esc(p.field)}">
    <div class="txt"><span class="kind">${[words[F.indexOf(p.field)]?.note, p.year].filter(Boolean).map(esc).join(', ')}</span>
      <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
      <div class="res"><strong>${esc(p.result)}</strong><span>${esc(p.resultLabel)}</span></div>
      <div class="tags">${p.stack.map(esc).join(', ')}</div>
      <div class="links">${p.live ? `<a class="btn" href="${esc(p.live)}"${ext(p.live)}>View project<span class="sr">: ${esc(p.title)}</span></a>` : ''}${p.code ? `<a class="btn" href="${esc(p.code)}"${ext(p.code)}>Source code<span class="sr">: ${esc(p.title)}</span></a>` : ''}</div></div>
    <div class="vis">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy">` : `<canvas data-v="${esc(p.visual)}" data-f="${esc(p.field)}" aria-hidden="true"></canvas>`}</div></article></li>`).join('');

  $('jobs').innerHTML = D.experience.map(j => `<li class="io"><span>${esc(j.when)}</span><h3>${esc(j.role)}<small>${esc(j.place)}</small></h3><p>${esc(j.what)}</p></li>`).join('');
  $('photo').innerHTML = `<img src="${esc(D.photo)}" alt="Portrait of ${esc(D.name)}">`;
  $('abouttext').innerHTML = D.about.text.map(p => `<p>${esc(p)}</p>`).join('');
  $('facts').innerHTML = D.about.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('mail').textContent = D.email; $('mail').href = 'mailto:' + D.email;
  $('copyright').textContent = `© ${new Date().getFullYear()} ${D.name}, ${D.location}`;
  $('socials').innerHTML = (D.resume ? [{ label: 'Résumé', url: D.resume }] : []).concat(D.socials).map(s => `<a href="${esc(s.url)}"${ext(s.url)}>${esc(s.label)}</a>`).join('');

  /* ---------- hero ---------- */
  const portrait = window.startPortrait(D.heroPhoto || D.photo, colors, D.heroStill);
  const btns = [...$('next').children], opts = [...$('word').children];
  let cur = 0, hold = calm;
  const say = i => {
    if (i === cur) return;
    opts.forEach((o, k) => o.className = k === i ? 'on' : k === cur ? 'out' : '');
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    cur = i; portrait.setWord(i);
  };
  // cycles by itself until the visitor picks a word
  btns.forEach((b, i) => b.onclick = () => { hold = true; say(i); });
  const timer = setInterval(() => {
    if (hold) return clearInterval(timer);
    if (!document.hidden && scrollY < innerHeight / 2 && !$('next').matches(':hover,:focus-within')) say((cur + 1) % 3);
  }, 4200);

  /* ---------- project drawings: only run while on screen ---------- */
  const live = new Set();
  const paint = (c, t) => {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight, x = c.getContext('2d');
    if (!w) return;
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    window.VISUALS[c.dataset.v]?.(x, w, h, t, colors[F.indexOf(c.dataset.f)] || '#fff');
  };
  let loop = 0;
  const tick = ms => { live.forEach(c => paint(c, calm ? 5 : ms / 1000 + 2)); loop = live.size && !calm ? requestAnimationFrame(tick) : 0; };
  const watch = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target));
    if (!loop) loop = requestAnimationFrame(tick);
  });
  document.querySelectorAll('canvas[data-v]').forEach(c => watch.observe(c));

  /* ---------- skills ---------- */
  const map = $('map'), note = $('skillnote'), hint = 'Linked skills work together. Pick one to see how.';
  const skills = F.flatMap(f => D.skills[f].map(s => ({ s, f, used: Object.keys(D.skillSets).filter(k => D.skillSets[k].includes(s)) })));
  const links = [];
  skills.forEach((a, i) => skills.forEach((b, j) => { if (j > i && a.used.some(u => b.used.includes(u))) links.push([i, j]); }));
  note.textContent = hint;
  let mode;
  const layout = () => {
    const w = map.clientWidth, list = w < 800, key = list ? 'list' : w;
    if (key === mode) return;
    mode = key;
    map.classList.toggle('list', list);
    const btn = (k, i) => `<button type="button" class="${k.f}" data-i="${i}" style="font-size:${17 + Math.min(3, k.used.length) * 6}px">${esc(k.s)}</button>`;
    if (list) { map.innerHTML = F.map(f => `<div>${skills.map((k, i) => k.f === f ? btn(k, i) : '').join('')}</div>`).join(''); return; }
    map.innerHTML = `<svg aria-hidden="true">${links.map(() => '<line/>').join('')}</svg>` + skills.map(btn).join('');
    // centre x, centre y, ring width, ring height (as parts of the map)
    const h = map.clientHeight, C = { see: [.17, .47, .12, .37], speak: [.475, .55, .1, .32], act: [.825, .5, .125, .43] }, els = [...map.querySelectorAll('button')];
    const hub = {}, seat = {};
    skills.forEach((k, i) => { if (!(k.f in hub) || k.used.length > skills[hub[k.f]].used.length) hub[k.f] = i; });
    const n = els.map((el, i) => {
      const f = skills[i].f, [cx, cy, rx, ry] = C[f], mid = hub[f] === i, a = mid ? 0 : (seat[f] = (seat[f] ?? -1) + 1) / (D.skills[f].length - 1) * Math.PI * 2 - Math.PI / 2;
      return { mid, x: w * (cx + (mid ? 0 : Math.cos(a) * rx)), y: h * (cy + (mid ? 0 : Math.sin(a) * ry)), w: el.offsetWidth / 2 + 7, h: el.offsetHeight / 2 + 8 };
    });
    // push overlapping labels apart; the middle one stays put
    for (let s = 0; s < 500; s++) {
      for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) {
        const a = n[i], b = n[j], ox = a.w + b.w - Math.abs(a.x - b.x), oy = a.h + b.h - Math.abs(a.y - b.y);
        if (ox <= 0 || oy <= 0) continue;
        if (ox < oy) { const d = ox / 2 * (a.x < b.x ? 1 : -1); if (!a.mid) a.x -= d; if (!b.mid) b.x += d; }
        else { const d = oy / 2 * (a.y < b.y ? 1 : -1); if (!a.mid) a.y -= d; if (!b.mid) b.y += d; }
      }
      n.forEach(p => { p.x = Math.min(w - p.w, Math.max(p.w, p.x)); p.y = Math.min(h - p.h, Math.max(p.h, p.y)); });
    }
    els.forEach((el, i) => el.style.transform = `translate(${n[i].x - el.offsetWidth / 2}px,${n[i].y - el.offsetHeight / 2}px)`);
    map.querySelectorAll('line').forEach((l, i) => {
      const [a, b] = links[i].map(k => n[k]);
      for (const [k, v] of [['x1', a.x], ['y1', a.y], ['x2', b.x], ['y2', b.y]]) l.setAttribute(k, v);
    });
  };
  const pick = i => {
    const near = new Set([i]), k = skills[i];
    links.forEach(l => { if (l.includes(i)) l.forEach(j => near.add(j)); });
    map.querySelectorAll('line').forEach((l, j) => l.setAttribute('class', links[j].includes(i) ? 'on ' + k.f : ''));
    map.classList.toggle('pick', i >= 0);
    map.querySelectorAll('button').forEach(b => { b.classList.toggle('on', near.has(+b.dataset.i)); b.classList.toggle('me', +b.dataset.i === i); });
    note.textContent = !k ? hint : k.used.length ? `${k.s}: part of ${k.used.join(' and ')}.` : `${k.s}: part of my everyday toolkit.`;
  };
  const at = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
  for (const ev of ['pointerover', 'focusin', 'click']) map.addEventListener(ev, at);
  map.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') pick(-1); });
  map.addEventListener('focusout', () => pick(-1));
  layout(); new ResizeObserver(layout).observe(map);
  document.fonts?.ready.then(() => { mode = 0; layout(); });

  /* ---------- scrolling ---------- */
  let lenis;
  if (window.Lenis && !calm) {
    lenis = new window.Lenis({ lerp: .11 });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  const menu = open => {
    root.classList.toggle('open', open);
    $('burger').setAttribute('aria-expanded', open); $('burger').textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) lenis?.stop(); else lenis?.start();
  };
  $('burger').onclick = () => menu(!root.classList.contains('open'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { menu(false); $('burger').focus(); } });
  matchMedia('(min-width:821px)').addEventListener('change', () => menu(false));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    if (root.classList.contains('open')) menu(false);
    const to = a.hash && document.querySelector(a.hash);
    if (!to) return e.preventDefault();
    if (!lenis) return;
    e.preventDefault(); history.replaceState(null, '', a.hash);
    lenis.scrollTo(to, { duration: 1.4 });
    to.tabIndex = -1; to.style.outline = 'none'; to.focus({ preventScroll: true });
  });

  const cards = [...document.querySelectorAll('.stack li')], sticky = matchMedia('(min-width:900px) and (min-height:680px)');
  let was = 0;
  const onScroll = () => {
    const y = scrollY, past = y > innerHeight * .8;
    $('nav').classList.toggle('solid', past);
    if (Math.abs(y - was) > 6) { $('nav').classList.toggle('away', y > was && past); was = y; }
    // each card steps back as the next one covers it
    const on = sticky.matches && !calm, tops = on ? cards.map(c => c.getBoundingClientRect().top) : [];
    cards.forEach((c, i) => {
      const k = on && i < cards.length - 1 ? Math.min(1, Math.max(0, 1 - (tops[i + 1] - 100) / (innerHeight * .75))) : 0, a = c.firstElementChild;
      a.style.transform = k ? `scale(${1 - k * .05})` : ''; a.style.setProperty('--dim', k * .55);
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  if (!calm) {
    root.classList.add('go');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rise,.io').forEach(e => io.observe(e));
  }

  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(D.email); $('copy').textContent = 'Copied'; }
    catch { getSelection().selectAllChildren($('mail')); $('copy').textContent = 'Selected, press Ctrl+C'; }
    setTimeout(() => $('copy').textContent = 'Copy email', 2200);
  };
}
