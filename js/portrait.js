/* Hero portrait: your photo, resolved out of noise the way a diffusion
   model makes an image. Bright pixels become particles; three coloured
   lights tint them. Plain WebGL, no library. */
window.startPortrait = function (src, colors, still = src) {
  const cv = document.getElementById('portrait'), hero = cv.parentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const plain = () => {
    document.getElementById('fallback').style.backgroundImage = `url("${still}")`;
    hero.classList.add('plain');
    return { setWord() {} };
  };
  const gl = cv.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return plain();

  const VS = `
  precision highp float;
  attribute vec3 a; attribute vec4 r; attribute float l;
  uniform vec2 res, ctr, mouse, look; uniform float h, form, t, dpr, sweep, push;
  uniform vec3 c0, c1, c2, cn; varying vec4 v;
  void main(){
    float k = smoothstep(r.x*.55, r.x*.55+.45, form);
    vec3 p = a;
    // one in nine never settles: it drifts off the shoulder and is replaced
    float loose = step(.89, r.y), life = fract(t*.055 + r.z);
    p.x -= loose*life*life*(1.1+r.w);
    p.y += loose*life*(sin(r.w*40.+t*.4)*.16 + life*.12);
    p += .0025*vec3(sin(t*.9+r.x*50.), cos(t*.8+r.y*50.), 0.);
    float s = sin(look.x), c = cos(look.x);
    p.xz = vec2(c*p.x + s*p.z, c*p.z - s*p.x);
    p.y += look.y*p.z;
    vec2 q = ctr + p.xy*h*.5*(1. + p.z*.08);
    // noise state, spread over the whole screen
    vec2 n = (r.zw*1.2-.1)*res;
    n += 26.*dpr*vec2(sin(t*.35+r.x*30.), cos(t*.3+r.y*30.));
    float mid = k*(1.-k);
    q = mix(n, q, k) + mid*h*.22*vec2(sin(q.y/h*9.+r.x*5.), cos(q.x/h*9.+r.y*5.));
    vec2 d = q - mouse; float R = h*.15, m = length(d);
    q += push*d/(m+1.)*R*.6*exp(-m*m/(R*R))*(.35+r.w);
    gl_Position = vec4(q/res*2.-1., 0., 1.);

    // three lights: left edge, right edge, scattered sparks
    float side = a.x + (r.w-.5)*.35;
    vec3 col = vec3(1.);
    col = mix(col, c0, smoothstep(-.12, -.62, side)*.95);
    col = mix(col, c1, smoothstep(.08, .5, side)*.95);
    col = mix(col, c2, step(.955, r.x));
    // a new word sends a band of its colour down the face
    float y = 1.3 - sweep*2.8;
    float band = exp(-pow(abs(a.y-y)*4.5, 2.));
    col = mix(col, cn, max(band, loose*.75));
    float al = mix(.30*r.w, .16 + .62*l, k) + band*.3*k;
    al *= 1. - loose*life*.9;
    v = vec4(col*al, al);
    gl_PointSize = dpr*mix(1.2+r.w, .9 + .7*l + .35*r.w + band*.6, k);
  }`.replace('smoothstep(-.12, -.62, side)', '(1.-smoothstep(-.5, .02, side))');
  const FS = `precision mediump float; varying vec4 v;
  void main(){ float d = length(gl_PointCoord-.5); gl_FragColor = v*(1.-smoothstep(.3,.5,d)); }`;

  const pr = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, code); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return plain(); }
    gl.attachShader(pr, s);
  }
  gl.linkProgram(pr); gl.useProgram(pr);
  const U = {}, u = n => U[n] ??= gl.getUniformLocation(pr, n);
  colors = colors.map(hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255));
  colors.forEach((c, i) => gl.uniform3fv(u('c' + i), c));
  gl.uniform3fv(u('cn'), colors[0]);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(5 / 255, 5 / 255, 5 / 255, 1);

  let W, H, dpr, count = 0, aspect = .8;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = Math.round(hero.clientWidth * dpr);
    H = cv.height = Math.round(hero.clientHeight * dpr);
    gl.viewport(0, 0, W, H);
    const phone = hero.clientWidth <= 820;
    const h = phone ? Math.min(H * .64, W * 1.12 / aspect) : Math.min(H * .97, W * .56 / aspect);
    gl.uniform2f(u('res'), W, H);
    gl.uniform1f(u('h'), h);
    gl.uniform1f(u('dpr'), dpr);
    gl.uniform2f(u('ctr'), W * (phone ? .54 : .765), phone ? H * .95 - h / 2 : h / 2 - H * .015);
  };

  const sample = img => {
    const w = 720, h = Math.round(w * img.naturalHeight / img.naturalWidth);
    aspect = w / h;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
    const px = x.getImageData(0, 0, w, h).data;       // throws when opened as file://
    const lum = new Float32Array(w * h); let top = 0;
    for (let i = 0; i < lum.length; i++) {
      lum[i] = (px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11) / 255;
      top = Math.max(top, lum[i]);
    }
    const N = innerWidth < 820 ? 60000 : 140000, out = new Float32Array(N * 8);
    const ease = (e, f, v) => { v = Math.min(1, Math.max(0, (v - e) / (f - e))); return v * v * (3 - 2 * v); };
    let n = 0;
    for (let tries = 0; n < N && tries < N * 60; tries++) {
      const X = Math.random(), Y = Math.random();
      let l = lum[(Y * h | 0) * w + (X * w | 0)] / (top || 1);
      // soften the picture's own edges so no photo ends in a hard rectangle
      l *= ease(0, .12, X) * ease(1, .88, X) * ease(0, .05, Y) * ease(1, .74, Y);
      if (l < .035 || Math.random() > Math.pow(l, 1.35)) continue;
      const cx = (X - .5) * 2, bulge = Math.sqrt(Math.max(0, 1 - cx * cx * 1.3));
      out.set([cx * aspect, 1 - Y * 2, bulge * .5 + l * .16,
        Math.random(), Math.random(), Math.random(), Math.random(), l], n++ * 8);
    }
    count = n;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, out, gl.STATIC_DRAW);
    [['a', 3, 0], ['r', 4, 12], ['l', 1, 28]].forEach(([name, s, off]) => {
      const loc = gl.getAttribLocation(pr, name);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, s, gl.FLOAT, false, 32, off);
    });
  };

  let mx = -9999, my = -9999, lx = 0, ly = 0, tx = 0, ty = 0, push = 0, over = 0;
  let sweepAt = -9, born = 0, raf = 0, seen = true;
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const b = hero.getBoundingClientRect();
    mx = (e.clientX - b.left) * dpr; my = H - (e.clientY - b.top) * dpr; over = 1;
    tx = (e.clientX / b.width - .6) * .5; ty = (e.clientY / b.height - .5) * .12;
  });
  hero.addEventListener('pointerleave', () => { over = tx = ty = 0; });

  const draw = ms => {
    const t = ms / 1000;
    born ||= t;
    lx += (tx + Math.sin(t * .35) * .05 - lx) * .05; ly += (ty - ly) * .05; push += (over - push) * .07;
    const gone = Math.min(1, Math.max(0, scrollY / hero.clientHeight * 1.25 - .12));
    const g = Math.min(1, (t - born) / 3), form = calm ? 1 : (1 - (1 - g) ** 3) * (1 - gone);
    gl.uniform1f(u('t'), calm ? 3 : t % 3600); gl.uniform1f(u('form'), form);
    gl.uniform2f(u('mouse'), mx, my); gl.uniform1f(u('push'), calm ? 0 : push);
    gl.uniform2f(u('look'), calm ? 0 : lx, calm ? 0 : ly);
    gl.uniform1f(u('sweep'), calm ? 1 : Math.min(1, (t - sweepAt) / 1.8));
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, count);
    raf = seen && !calm ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => { if (!raf && count) raf = requestAnimationFrame(draw); };

  const img = new Image();
  img.onload = () => {
    try { sample(img); } catch (e) { return plain(); }
    size(); wake();
    new ResizeObserver(() => { size(); wake(); }).observe(hero);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(hero);
  };
  img.onerror = plain;
  img.src = src;
  cv.addEventListener('webglcontextlost', () => { count = 0; seen = false; plain(); });

  return { setWord(i) { gl.uniform3fv(u('cn'), colors[i]); sweepAt = performance.now() / 1000; wake(); } };
};
