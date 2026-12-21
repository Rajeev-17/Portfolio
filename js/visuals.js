/* Animated drawings for projects without a screenshot.
   Each one shows the technique at work. (x, w, h, t, colour) */
window.VISUALS = {
  // the Codemon app: pick a model, type a prompt, watch the code arrive
  codemon(x, w, h, t, c) {
    const models = ['Llama', 'Mistral', 'Qwen', 'DeepSeek'];       // first two local, last two on Modal
    const jobs = [
      [2, 'debounce a function', ['function debounce(fn, ms) {', '  let timer;', '  return (...args) => {', '    clearTimeout(timer);', '    timer = setTimeout(', '      () => fn(...args), ms);', '  };', '}']],
      [0, 'health check route', ["import express from 'express';", 'const app = express();', '', "app.get('/health', (req, res) => {", '  res.json({ ok: true });', '});', '', 'app.listen(3000);']],
      [3, 'count words in text', ['function countWords(text) {', '  const seen = {};', "  for (const w of text.split(' ')) {", '    seen[w] = (seen[w] || 0) + 1;', '  }', '  return seen;', '}']]
    ];
    const D = 7, q = t / D, i = Math.floor(q), s = (q - i) * D, [pick, ask, code] = jobs[i % 3], prev = jobs[(i + 2) % 3][0];
    const fs = Math.max(9.5, Math.min(16, w / 46)), bx = w * .05, by = h * .08, bw = w * .9, bh = h * .84, side = bw * .27, mx = bx + side, pad = fs * 1.1;
    const ui = (k = 1, wt = 500) => x.font = `${wt} ${fs * k}px "Funnel Display",sans-serif`, box = (a, b, d, e, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(a, b, d, e, r); x.fill(); };
    x.textBaseline = 'middle';
    box(bx, by, bw, bh, 14, '#181818');
    x.fillStyle = '#101010'; x.beginPath(); x.roundRect(bx, by, side, bh, [14, 0, 0, 14]); x.fill();
    x.strokeStyle = '#3d3d3d'; x.lineWidth = 1; x.beginPath(); x.roundRect(bx + .5, by + .5, bw - 1, bh - 1, 14); x.moveTo(mx, by); x.lineTo(mx, by + bh); x.stroke();
    // model list
    ui(1.1); x.fillStyle = '#fff'; x.fillText('Codemon', bx + pad, by + fs * 2);
    const row = k => by + fs * (k < 2 ? 6.6 + k * 2.7 : 9.6 + k * 2.7), sel = s < .95 ? prev : pick;
    ui(.86, 400); x.fillStyle = '#9a9a9a'; x.fillText('Local', bx + pad, by + fs * 4.7); x.fillText('Modal', bx + pad, by + fs * 13.1);
    const g = Math.min(1, Math.max(0, (s - .95) * 5)), ge = 1 - (1 - g) ** 3, hy = row(prev) + (row(pick) - row(prev)) * ge;
    box(bx + pad * .5, hy - fs * 1.15, side - pad, fs * 2.3, fs * .55, c);
    models.forEach((m, k) => { ui(.98); x.fillStyle = k === sel ? '#000' : '#d8d8d8'; x.fillText(m, bx + pad, row(k) + 1); });
    // prompt bar
    const ih = fs * 2.7, iy = by + bh - ih - pad, iw = bw - side - pad * 2, sent = s > 2.7, typed = sent || s < 1.4 ? '' : ask.slice(0, Math.floor((s - 1.4) * 21));
    box(mx + pad, iy, iw, ih, ih / 2, '#262626'); ui(1, 400);
    x.fillStyle = typed ? '#fff' : '#8f8f8f'; x.fillText(typed || (sent ? '' : 'Ask ' + models[sel]), mx + pad * 2, iy + ih / 2 + 1);
    if (typed && s % .6 < .35) { x.fillStyle = c; x.fillRect(mx + pad * 2 + x.measureText(typed).width + 2, iy + ih * .28, 2, ih * .44); }
    const press = Math.max(0, 1 - Math.abs(s - 2.7) * 7), sx = mx + pad + iw - ih / 2, r = ih * .36 * (1 - press * .15);
    x.fillStyle = typed || press ? c : '#4a4a4a'; x.beginPath(); x.arc(sx, iy + ih / 2, r, 0, 7); x.fill();
    x.strokeStyle = '#000'; x.lineWidth = Math.max(1.4, fs * .13); x.beginPath(); x.moveTo(sx, iy + ih / 2 + r * .45); x.lineTo(sx, iy + ih / 2 - r * .45); x.moveTo(sx - r * .38, iy + ih / 2 - r * .08); x.lineTo(sx, iy + ih / 2 - r * .45); x.lineTo(sx + r * .38, iy + ih / 2 - r * .08); x.stroke();
    // conversation
    const fade = Math.min(1, (D - s) * 3);
    if (sent) {
      const b = Math.min(1, (s - 2.7) * 4), be = 1 - (1 - b) ** 3; ui(1, 400); const aw = x.measureText(ask).width + fs * 2;
      x.globalAlpha = be * fade; const ay = by + pad + (1 - be) * fs * 3; box(mx + pad + iw - aw, ay, aw, fs * 2.4, fs * 1.2, '#fff'); x.fillStyle = '#000'; x.fillText(ask, mx + pad + iw - aw + fs, ay + fs * 1.2 + 1);
      const cy = by + pad + fs * 3.3, ch = iy - cy - pad * .8, lh = Math.min(fs * 1.75, (ch - fs * 3) / 8), left = Math.max(0, (s - 3.1) * 82);
      x.globalAlpha = Math.min(1, Math.max(0, (s - 2.95) * 4)) * fade; box(mx + pad, cy, iw, ch, fs * .8, '#0c0c0c');
      ui(.86, 400); x.fillStyle = '#9a9a9a'; x.fillText(models[pick] + (pick < 2 ? ', local' : ', Modal'), mx + pad * 1.8, cy + fs * 1.3);
      x.font = `400 ${fs * .93}px Menlo,Monaco,Consolas,monospace`; const cw = x.measureText('0').width; let n = left;
      code.forEach((line, k) => {
        let col = 0; if (n <= 0) return;
        for (const m of line.slice(0, Math.floor(n)).match(/'[^']*'?|[A-Za-z]+|\d+|\s+|[^\sA-Za-z\d']/g) || []) {
          x.fillStyle = /^(function|const|let|return|for|of|import|from)$/.test(m) ? c : m[0] === "'" || /^(\d+|true)$/.test(m) ? '#f7cf58' : /\w/.test(m) ? '#fff' : '#9a9a9a';
          x.fillText(m, mx + pad * 1.8 + col * cw, cy + fs * 2.9 + (k + .3) * lh); col += m.length;
        }
        if (n < line.length) { x.fillStyle = c; x.fillRect(mx + pad * 1.8 + col * cw + 2, cy + fs * 2.9 + (k + .3) * lh - fs * .55, cw * .8, fs * 1.1); }
        n -= line.length + 2;
      });
      x.globalAlpha = 1;
    }
    // the pointer: over to the model, click, then down to send
    const go = (a, b) => { const p = Math.min(1, Math.max(0, (s - a) / (b - a))); return p * p * (3 - 2 * p); }, a = go(.1, .85), b = go(1.5, 2.6), z = go(3, 3.8);
    const rest = [mx + bw * .5, by + bh * .66], P = [bx + side * .72, row(pick) + fs * .3], E = [sx, iy + ih * .6];
    const mix = k => { let v = rest[k] + (P[k] - rest[k]) * a; v += (E[k] - v) * b; return v + (rest[k] - v) * z; }, hit = Math.max(press, 1 - Math.min(1, Math.abs(s - .95) * 7));
    x.save(); x.translate(mix(0), mix(1)); const k = fs * .085 * (1 - hit * .18); x.scale(k, k); x.globalAlpha = 1 - .75 * z * (1 - go(6.6, 7));
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 17); x.lineTo(4.2, 13.2); x.lineTo(7, 19.5); x.lineTo(9.8, 18.2); x.lineTo(7, 12); x.lineTo(12.5, 12); x.closePath(); x.fillStyle = '#fff'; x.fill(); x.strokeStyle = '#000'; x.lineWidth = 1.4; x.stroke(); x.restore();
  },

  // Codemon: every model is a little pixel monster; the pixels of one rebuild into the next
  monsters(x, w, h, t, c) {
    // left halves, mirrored when drawn. # body, a accent, d shade, o eye
    const art = this.mons ??= [
      '..#.....|..##....|..###...|...#####|..######|.#######|.##oo###|.##oo###|.#######|.###aaaa|.#######|..######|..##.##.|..##.##.',
      '.......a|.......#|..######|.#######|##dddddd|##dooddd|##dooddd|##dddddd|.#######|...#####|.a.#####|.aa#####|....##..|...###..',
      '....####|..######|.#######|.#######|##oo####|##oo####|########|####aaaa|####aaaa|########|########|##.###.#|#...#..#|#...#...',
      '#....#..|##...##.|###..###|####.###|########|.##oo###|..#oo###|..######|...##aaa|...#aaaa|...#aaaa|....####|...###..|...##...'
    ].map(s => { const px = []; s.split('|').forEach((r, y) => [...r].forEach((k, i) => { if (k !== '.') px.push([i, y, k], [15 - i, y, k]); })); return px.sort((a, b) => (a[0] * 7 + a[1] * 13) % 17 - (b[0] * 7 + b[1] * 13) % 17); });
    const D = 3.4, q = t / D, i = Math.floor(q), s = (q - i) * D, A = art[i % 4], B = art[(i + 1) % 4], n = Math.max(A.length, B.length);
    const u = Math.min(w * .56 / 16, h * .56 / 14), hop = s > 1.5 ? Math.abs(Math.sin((s - 1.5) * 4.2)) * u * .9 : 0, ox = w / 2 - u * 8, oy = h * .43 - u * 7;
    const blink = s > 2.2 && s < 2.34, tone = k => k === 'a' ? c : k === 'd' ? '#5a5a5a' : k === 'o' ? (blink ? '#fff' : '#0d0d0d') : '#fff';
    // glow pad under its feet
    const land = Math.min(1, Math.max(0, (s - 1) * 2)); x.fillStyle = c; x.globalAlpha = .28 * land;
    x.beginPath(); x.ellipse(w / 2, oy + u * 14.7, u * (7 - hop / u), u * .75, 0, 0, 7); x.fill(); x.globalAlpha = 1;
    for (let k = 0; k < n; k++) {
      const a = A[k % A.length], b = B[k % B.length], r = (k * 37 % 101) / 101, p = Math.min(1, Math.max(0, (s - r * .45) / .85)), e = p * p * (3 - 2 * p), m = Math.sin(e * Math.PI), an = r * 40;
      const px = ox + (a[0] + (b[0] - a[0]) * e) * u + Math.cos(an) * m * u * 5, py = oy + (a[1] + (b[1] - a[1]) * e) * u + Math.sin(an) * m * u * 3.5 - (p === 1 ? hop : 0);
      const z = u * (1 - m * .45); x.fillStyle = m > .12 && r > .6 ? c : tone(e < .5 ? a[2] : b[2]);
      x.fillRect(px + (u - z) / 2, py + (u - z) / 2, z + (m ? 0 : .6), z + (m ? 0 : .6));
    }
    // the whole team below, the active one lit
    const v = Math.max(1.6, u * .2), gap = v * 25, y0 = h * .82;
    art.forEach((mon, k) => {
      const on = k === (s > .6 ? i + 1 : i) % 4, bx = w / 2 + (k - 1.5) * gap;
      x.fillStyle = on ? c : '#1c1c1c'; x.beginPath(); x.roundRect(bx - v * 11, y0 - v * 3, v * 22, v * 20, v * 4); x.fill();
      for (const [a, b, ch] of mon) if (ch !== 'o') { x.fillStyle = on ? '#000' : '#8a8a8a'; x.fillRect(bx - v * 8 + a * v, y0 + b * v, v + .3, v + .3); }
    });
  },

  // a reel of models spins, one locks in, and the same prompt is answered again
  gateway(x, w, h, t, c) {
    const M = [['Llama', 'Local'], ['Qwen', 'Modal'], ['Mistral', 'Local'], ['DeepSeek', 'Modal'], ['Gemma', 'Local'], ['Phi', 'Modal']];
    const D = 3.6, q = t / D, i = Math.floor(q), s = (q - i) * D, p = Math.min(1, s / .9), back = 1.4, e = 1 + (back + 1) * (p - 1) ** 3 + back * (p - 1) ** 2;
    const pos = i + e, cy = h / 2, big = Math.max(20, Math.min(50, w * .066)), gap = big * 1.7, lx = w * .08, split = w * .47;
    const F = (size, wt = 500) => `${wt} ${size}px "Funnel Display",sans-serif`, locked = Math.min(1, Math.max(0, (s - .55) * 4));
    x.textBaseline = 'middle';
    // the slot
    x.fillStyle = c; x.globalAlpha = .25 + .75 * locked; x.beginPath(); x.roundRect(lx - big * .5, cy - gap * .5, split - lx + big * .5, gap, gap * .28); x.fill(); x.globalAlpha = 1;
    // the reel, turning like a drum
    for (let k = Math.floor(pos) - 3; k <= Math.floor(pos) + 4; k++) {
      const a = (k - pos) * .5; if (Math.abs(a) > 1.45) continue;
      const y = cy + Math.sin(a) * gap * 2.05, sc = Math.cos(a), near = Math.max(0, 1 - Math.abs(k - pos) * 1.6);
      x.save(); x.translate(lx, y); x.scale(1, sc); x.font = F(big); x.globalAlpha = Math.max(near, sc * sc * .5); x.fillStyle = near > .5 && locked > .5 ? '#000' : '#fff';
      x.fillText(M[((k % 6) + 6) % 6][0], 0, big * .04); x.restore();
    }
    // the answer
    const [, kind] = M[(i + 1) % 6], px = w * .56, pw = w * .37, fs = Math.max(11, Math.min(17, w / 42)), ph = Math.min(h * .72, fs * 19), top = cy - ph / 2, pad = fs * 1.2;
    x.strokeStyle = c; x.lineWidth = 2; x.globalAlpha = locked; x.beginPath(); x.moveTo(split, cy); x.lineTo(split + (px - split) * locked, cy); x.stroke(); x.globalAlpha = 1;
    x.fillStyle = '#1b1b1b'; x.strokeStyle = locked > .5 ? c : '#444'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(px, top, pw, ph, 16); x.fill(); x.stroke();
    // the prompt never changes
    x.font = F(fs); const ask = 'Same prompt', aw = x.measureText(ask).width + fs * 1.6, ah = fs * 2.2;
    x.fillStyle = '#fff'; x.beginPath(); x.roundRect(px + pw - pad - aw, top + pad, aw, ah, ah / 2); x.fill(); x.fillStyle = '#000'; x.fillText(ask, px + pw - pad - aw + fs * .8, top + pad + ah / 2 + 1);
    // tokens stream in, word by word
    const y0 = top + pad + ah + fs * 1.5, W = pw - pad * 2, lh = fs * 1.45, rows = Math.floor((top + ph - pad - fs * 2 - y0) / lh);
    let n = Math.max(0, (s - .95) * 13), seed = i * 7 + 3; const out = s > D - .3 ? (D - s) / .3 : 1;
    for (let r = 0; r < rows; r++) for (let cx = 0; ;) {
      seed = (seed * 73 + 41) % 997; const len = W * (.1 + seed % 17 / 100), room = W * (r === rows - 1 ? .6 : 1) - cx;
      if (room < W * .1 || n <= 0) break;
      const ww = Math.min(len, room), g = Math.min(1, n); x.globalAlpha = g * out; x.fillStyle = n < 2 ? c : '#8c8c8c';
      x.beginPath(); x.roundRect(px + pad + cx, y0 + r * lh, ww * g, fs * .62, fs * .31); x.fill(); cx += ww + fs * .45; n--;
    }
    x.globalAlpha = locked * out; x.fillStyle = c; x.beginPath(); x.arc(px + pad + 4, top + ph - pad - fs * .2, 4, 0, 7); x.fill();
    x.fillStyle = '#c4c4c4'; x.font = F(fs); x.fillText(kind + ' model', px + pad + 15, top + ph - pad - fs * .15); x.globalAlpha = 1;
  },

  // a prompt is typed, then the page assembles itself
  generator(x, w, h, t, c) {
    const ask = 'a site for my coffee shop', q = t % 8, n = Math.min(ask.length, Math.floor(q * 14));
    const bw = Math.min(w * .82, 620), bx = (w - bw) / 2, fs = Math.max(14, Math.min(19, w / 34)), top = h * .09, ph = fs * 2.7;
    x.fillStyle = '#1b1b1b'; x.strokeStyle = '#555'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(bx, top, bw, ph, ph / 2); x.fill(); x.stroke();
    x.font = `400 ${fs}px "Funnel Sans",sans-serif`; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(ask.slice(0, n), bx + fs * 1.4, top + ph / 2 + 1);
    if (n < ask.length || q % 1 < .5) { x.fillStyle = c; x.fillRect(bx + fs * 1.4 + x.measureText(ask.slice(0, n)).width + 3, top + ph * .28, 2, ph * .44); }
    const y = top + ph + h * .05, H = h * .91 - y, out = Math.min(1, Math.max(0, (8 - q) * 2.5));
    x.save(); x.beginPath(); x.roundRect(bx, y, bw, H, 14); x.fillStyle = '#161616'; x.fill(); x.clip();
    // x, y, width, height, colour, order
    [[.04, .05, .14, .05, '#fff'], [.66, .05, .08, .05, '#666'], [.77, .05, .08, .05, '#666'], [.88, .05, .08, .05, c],
     [.04, .18, .44, .1, '#fff'], [.04, .31, .34, .05, '#777'], [.04, .42, .16, .09, c], [.54, .17, .42, .36, '#3a3a3a'],
     [.04, .62, .29, .32, '#2c2c2c'], [.355, .62, .29, .32, '#2c2c2c'], [.67, .62, .29, .32, '#2c2c2c']].forEach(([a, b, d, e, col], k) => {
      const p = Math.min(1, Math.max(0, (q - 2.1 - k * .16) * 2)), s = 1 - (1 - p) ** 4;
      x.globalAlpha = s * out; x.fillStyle = col; x.beginPath(); x.roundRect(bx + a * bw, y + b * H + (1 - s) * 40, d * bw, e * H, Math.min(10, e * H / 3)); x.fill();
    });
    x.globalAlpha = 1; x.restore();
  },

  // a macOS-style window: plain language in, commands out
  terminal(x, w, h, t, c) {
    const runs = [['find the five largest files', 'du -ah . | sort -rh | head -5'], ['start the dev server', 'npm run dev'], ['show what changed today', 'git log --since=midnight']];
    const q = t / 5.5, [ask, cmd] = runs[Math.floor(q) % 3], s = (q % 1) * 5.5, fs = Math.max(12, Math.min(18, w / 38));
    const bx = w * .07, by = h * .12, bw = w * .86, bh = h * .76, bar = Math.max(30, fs * 2.3), L = bx + fs * 1.3, r = Math.max(5, fs * .38);
    x.beginPath(); x.roundRect(bx, by, bw, bh, 12); x.fillStyle = '#1e1e1e'; x.fill();
    x.beginPath(); x.roundRect(bx, by, bw, bar, [12, 12, 0, 0]); x.fillStyle = '#3a3a3c'; x.fill();
    x.fillStyle = '#000'; x.fillRect(bx, by + bar, bw, 1);
    x.strokeStyle = '#5a5a5c'; x.lineWidth = 1; x.beginPath(); x.roundRect(bx + .5, by + .5, bw - 1, bh - 1, 12); x.stroke();
    ['#ff5f57', '#febc2e', '#28c840'].forEach((k, i) => { x.fillStyle = k; x.beginPath(); x.arc(bx + r * 3 + i * r * 3.4, by + bar / 2, r, 0, 7); x.fill(); });
    x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = '#d0d0d0'; x.font = `600 ${fs * .82}px -apple-system,"Segoe UI",sans-serif`; x.fillText('term', bx + bw / 2, by + bar / 2 + 1); x.textAlign = 'left';
    x.font = `400 ${fs}px Menlo,Monaco,Consolas,monospace`;
    const y = k => by + bar + (bh - bar) * (.14 + k * .165), put = (str, px, k, col) => { x.fillStyle = col; x.fillText(str, px, y(k)); return px + x.measureText(str).width; };
    const caret = (px, k) => { if (s % .9 < .5) { x.fillStyle = '#c8c8c8'; x.fillRect(px + 2, y(k) - fs * .6, fs * .55, fs * 1.2); } };
    const typed = ask.slice(0, Math.max(0, Math.floor(s * 20))), end = put(typed, put('~ ask ', L, 0, c), 0, '#fff');
    if (s < 1.7) caret(end, 0);
    if (s > 1.7) put('agent picks a command', L, 1, '#a0a0a0');
    if (s > 2.3) put(cmd.slice(0, Math.floor((s - 2.3) * 32)), put('~ % ', L, 2, '#28c840'), 2, '#fff');
    if (s > 3.6) { const p = Math.min(1, (s - 3.6) / .8), W = bw - fs * 2.6; x.fillStyle = '#3a3a3c'; x.fillRect(L, y(3) - 3, W, 6); x.fillStyle = c; x.fillRect(L, y(3) - 3, W * (1 - (1 - p) ** 3), 6); }
    if (s > 4.4) caret(put('done ', L, 4, '#fff'), 4);
  },

  // blocks of four kinds lift out of the library in turn
  components(x, w, h, t, c) {
    const K = ['Frontend', 'Backend', 'AI', 'Security'], g = Math.min(w, h) * .035, pad = w * .08, bw = (w - pad * 2 - g) / 2, bh = (h * .8 - g) / 2;
    const q = t / 2, on = Math.floor(q) % 4, f = q % 1, up = Math.sin(Math.min(1, f * 1.15) * Math.PI) ** .6 || 0, fs = Math.max(14, Math.min(22, w / 30));
    K.forEach((s, k) => {
      const a = k === on ? up : 0, bx = pad + (k % 2) * (bw + g), by = h * .1 + (k >> 1) * (bh + g) - a * h * .025, i = fs, iy = by + fs * 3, iw = bw - i * 2, ih = bh - fs * 4;
      x.fillStyle = '#1b1b1b'; x.strokeStyle = a > .3 ? c : '#3c3c3c'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(bx, by, bw, bh, 16); x.fill(); x.stroke();
      x.font = `500 ${fs}px "Funnel Display",sans-serif`; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(s, bx + i, by + fs * 1.6);
      const B = (px, py, pw, p, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(bx + i + px * iw, iy + py * ih, pw * iw, p * ih, 5); x.fill(); }, hot = a > .3 ? c : '#777';
      if (k === 0) { B(0, 0, .6, .22, '#4a4a4a'); B(0, .36, .85, .22, '#4a4a4a'); B(0, .72, .35, .28, hot); }
      if (k === 1) [0, .37, .74].forEach((p, j) => { B(0, p, 1, .26, '#3a3a3a'); B(.04, p + .09, .05 + .5 * (.5 + .5 * Math.sin(t * 1.3 + j * 2)), .08, j === 1 ? hot : '#888'); });
      if (k === 2) { B(.3, 0, .7, .28, '#3a3a3a'); B(0, .38, .75, .28, hot); B(.45, .76, .55, .24, '#3a3a3a'); }
      if (k === 3) { const r = Math.min(ih * .3, iw * .2), cx = bx + bw / 2, cy = iy + ih * .42; x.strokeStyle = hot; x.lineWidth = Math.max(3, r * .2); x.beginPath(); x.arc(cx, cy, r * .62, Math.PI, 0); x.stroke(); x.fillStyle = hot; x.beginPath(); x.roundRect(cx - r, cy, r * 2, r * 1.5, r * .25); x.fill(); }
    });
  },

  // a field of pixels; boxes follow whatever moves through it
  tracking(x, w, h, t, c) {
    const s = Math.max(13, w / 46), blobs = [0, 1, 2].map(i => ({
      x: w * (.5 + .34 * Math.sin(t * (.23 + i * .05) + i * 2.2)),
      y: h * (.5 + .3 * Math.cos(t * (.19 + i * .07) + i * 1.7)),
      r: Math.min(w, h) * (.15 - i * .025) }));
    for (let py = s / 2; py < h; py += s) for (let px = s / 2; px < w; px += s) {
      let hit = 0;
      const v = .1 + .07 * Math.sin(px * .012 + t * .5) * Math.cos(py * .015 - t * .3);
      for (const b of blobs) hit = Math.max(hit, Math.exp(-((px - b.x) ** 2 + (py - b.y) ** 2) / (b.r * b.r * .62)));
      x.fillStyle = hit > .3 ? '#fff' : '#8a8a8a';
      x.globalAlpha = Math.min(1, .35 + hit);
      x.beginPath(); x.arc(px, py, s * (v + hit * .33), 0, 7); x.fill();
    }
    x.globalAlpha = 1; x.lineWidth = 2; x.font = '500 14px "Funnel Sans",sans-serif'; x.textBaseline = 'middle';
    blobs.forEach((b, i) => {
      const r = b.r * 1.08, label = 'part ' + (i + 1) + '  ' + (.97 - i * .03 + .01 * Math.sin(t * 2 + i)).toFixed(2);
      x.strokeStyle = x.fillStyle = c; x.strokeRect(b.x - r, b.y - r, r * 2, r * 2);
      x.fillRect(b.x - r - 1, b.y - r - 24, x.measureText(label).width + 18, 24);
      x.fillStyle = '#000'; x.fillText(label, b.x - r + 8, b.y - r - 11);
    });
  },

  // a query lands among documents and pulls its nearest neighbours
  retrieval(x, w, h, t, c) {
    const pts = this.pts ??= [...Array(230)].map((_, i) => {
      const a = Math.random() * 6.28, r = Math.sqrt(-2 * Math.log(1 - Math.random() * .98)) * .075;
      const m = [[.2, .28], [.72, .22], [.5, .55], [.2, .78], [.82, .74]][i % 5];
      return [m[0] + r * Math.cos(a), m[1] + r * 1.15 * Math.sin(a)];
    });
    const stops = [[.27, .33], [.66, .3], [.55, .62], [.27, .7], [.75, .68]];
    const q = t / 3.4, i = Math.floor(q), f = Math.min(1, (q - i) * 2.6), e = 1 - (1 - f) ** 4;
    const A = stops[i % 5], B = stops[(i + 1) % 5];
    const qx = (A[0] + (B[0] - A[0]) * e) * w, qy = (A[1] + (B[1] - A[1]) * e) * h;
    const near = pts.map((p, k) => [Math.hypot(p[0] * w - qx, p[1] * h - qy), k]).sort((a, b) => a[0] - b[0]).slice(0, 7).map(a => a[1]);
    x.fillStyle = '#7d7d7d';
    for (const p of pts) { x.beginPath(); x.arc(p[0] * w, p[1] * h, 2.6, 0, 7); x.fill(); }
    x.strokeStyle = c; x.lineWidth = 1.5;
    for (const k of near) {
      const px = pts[k][0] * w, py = pts[k][1] * h;
      x.globalAlpha = .75; x.beginPath(); x.moveTo(qx, qy); x.lineTo(px, py); x.stroke();
      x.globalAlpha = 1; x.fillStyle = c; x.beginPath(); x.arc(px, py, 5, 0, 7); x.fill();
    }
    x.fillStyle = '#fff'; x.beginPath(); x.arc(qx, qy, 9, 0, 7); x.fill();
    x.globalAlpha = .5 * (1 - (q - i)); x.strokeStyle = '#fff';
    x.beginPath(); x.arc(qx, qy, 9 + 60 * (q - i), 0, 7); x.stroke(); x.globalAlpha = 1;
  },

  // a tool-calling loop: the pulse is the agent's current step
  agents(x, w, h, t, c) {
    const N = { Alert: [.13, .5], Plan: [.37, .5], Logs: [.6, .18], Code: [.6, .5], Tests: [.6, .82], 'Open PR': [.85, .5] };
    const path = ['Alert', 'Plan', 'Logs', 'Plan', 'Code', 'Tests', 'Code', 'Tests', 'Plan', 'Open PR'];
    const q = (t / 1.05) % (path.length + .6), i = Math.min(path.length - 2, Math.floor(q));
    const f = Math.min(1, q - i), e = f * f * (3 - 2 * f), from = path[i], to = path[i + 1];
    const P = n => [N[n][0] * w, N[n][1] * h], done = new Set(path.slice(0, i + 1)), at = f > .85 ? to : from;
    x.lineWidth = 1.5;
    for (const [a, b] of [['Alert', 'Plan'], ['Plan', 'Logs'], ['Plan', 'Code'], ['Code', 'Tests'], ['Plan', 'Tests'], ['Plan', 'Open PR']]) {
      const [ax, ay] = P(a), [bx, by] = P(b);
      x.strokeStyle = (a === from && b === to) || (b === from && a === to) ? c : '#3a3a3a';
      x.beginPath(); x.moveTo(ax, ay);
      if (b === 'Open PR') x.bezierCurveTo(w * .5, h * .3, w * .72, h * .3, bx, by); else x.lineTo(bx, by);
      x.stroke();
    }
    const [ax, ay] = P(from), [bx, by] = P(to);
    let px = ax + (bx - ax) * e, py = ay + (by - ay) * e;
    if (to === 'Open PR') {
      const m = 1 - e, B = (a, b, d, g) => m ** 3 * a + 3 * m * m * e * b + 3 * m * e * e * d + e ** 3 * g;
      px = B(ax, w * .5, w * .72, bx); py = B(ay, h * .3, h * .3, by);
    }
    x.fillStyle = c; x.beginPath(); x.arc(px, py, 8, 0, 7); x.fill();
    const fs = Math.max(13, Math.min(19, w / 34));
    x.font = `500 ${fs}px "Funnel Display",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (const n in N) {
      const [nx, ny] = P(n), bw = x.measureText(n).width + fs * 1.7, bh = fs * 2.5, on = n === at;
      x.fillStyle = on ? c : '#161616'; x.strokeStyle = on ? c : done.has(n) ? '#fff' : '#4a4a4a';
      x.beginPath(); x.roundRect(nx - bw / 2, ny - bh / 2, bw, bh, bh / 2); x.fill(); x.stroke();
      x.fillStyle = on ? '#000' : '#fff'; x.fillText(n, nx, ny + 1);
    }
    x.textAlign = 'left';
  },

  // attention between two languages, one output word at a time
  attention(x, w, h, t, c) {
    const A = ['where', 'is', 'the', 'night', 'train'], B = ['dónde', 'está', 'el', 'tren', 'nocturno'], to = [0, 1, 2, 4, 3];
    const q = t / 1.5, i = Math.floor(q) % 5, f = Math.min(1, (q % 1) * 2.4), e = 1 - (1 - f) ** 3;
    const fs = Math.max(13, Math.min(26, w / 25));
    x.font = `500 ${fs}px "Funnel Display",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    const X = k => w * (.12 + .19 * k), y0 = h * .24, y1 = h * .76, g = fs * 1.2;
    for (let b = 0; b < 5; b++) for (let a = 0; a < 5; a++) {
      const wt = to[b] === a ? 1 : .22 / (1 + Math.abs(to[b] - a)), on = b === i;
      x.strokeStyle = on ? c : '#fff'; x.globalAlpha = on ? Math.min(1, wt + .15) * e : wt * .16; x.lineWidth = on ? 1 + wt * 5 : 1.2;
      x.beginPath(); x.moveTo(X(a), y0 + g); x.bezierCurveTo(X(a), h * .5, X(b), h * .5, X(b), y1 - g); x.stroke();
    }
    x.globalAlpha = 1;
    A.forEach((s, k) => { x.fillStyle = to[i] === k ? c : '#fff'; x.fillText(s, X(k), y0); });
    B.forEach((s, k) => { x.fillStyle = k === i ? c : k < i ? '#fff' : '#777'; x.fillText(s, X(k), y1); });
    x.textAlign = 'left';
  }
};
