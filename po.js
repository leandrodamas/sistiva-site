/* Pó de tinta: milhares de pontos em WebGL que trocam de forma. Uso: Po.go('doc', x, y, escala, opacidade) */
const Po = (() => {
  const cv = document.getElementById('gl'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, gl = cv.getContext('webgl', { alpha: true, antialias: false });
  if (!gl) return { n: 0, go() {}, color() {} };
  const mob = innerWidth < 800, N = mob ? 7000 : 17000, T = Math.PI * 2;
  const VS = `attribute vec3 a,b;attribute vec2 r;uniform float k,t,q,sz;uniform vec2 v,o,m;uniform float s;varying float c,z;
  void main(){float e=clamp(k*1.7-r.x*.7,0.,1.);e=e*e*(3.-2.*e);vec3 p=mix(a,b,e);float w=sin(e*3.14159);
  p+=w*.55*vec3(sin(r.x*40.+t*1.4+p.y*3.),cos(r.y*37.+t*1.2+p.x*3.),sin(r.y*50.+t));
  p+=.014*vec3(sin(t*.9+r.x*60.),cos(t*.8+r.y*60.),sin(t+r.x*30.));
  vec2 n=m.x>5.?vec2(0.):m;float g=.34*sin(t*.35)+n.x*.22,h=n.y*.14;p=vec3(p.x*cos(g)+p.z*sin(g),p.y,p.z*cos(g)-p.x*sin(g));p=vec3(p.x,p.y*cos(h)-p.z*sin(h),p.z*cos(h)+p.y*sin(h));
  float f=2.6/(2.6-p.z);vec2 x=p.xy*f*s;x.x*=v.y/v.x;x+=o;vec2 d=x-m;d.x*=v.x/v.y;float l=length(d);x+=(l<.26?(.26-l)*.55*normalize(d+.0001):vec2(0.));
  gl_Position=vec4(x,0.,1.);gl_PointSize=sz*(.6+r.y*1.1)*f;c=step(.9,r.x);z=clamp(.55+p.z*.5,.25,1.);}`;
  const FS = `precision mediump float;varying float c,z;uniform float al;uniform vec3 ac;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(vec3(.075,.075,.06),ac,c),1.)*z*al*smoothstep(.5,.36,d);}`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return { n: 0, go() {}, color() {} }; gl.useProgram(P);
  const U = {}; for (const n of ['k', 't', 'q', 'sz', 'v', 'o', 'm', 's', 'al', 'ac']) U[n] = gl.getUniformLocation(P, n);
  const buf = (n, d, z) => { const b = gl.createBuffer(), l = gl.getAttribLocation(P, n); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, z, gl.FLOAT, false, 0, 0); return b; };
  const R = new Float32Array(N * 2).map(() => Math.random()), C = new Float32Array(N * 3); buf('r', R, 2);
  /* formas desenhadas em 2D e lidas pixel a pixel */
  const S = 240, dc = document.createElement('canvas'); dc.width = dc.height = S; const x = dc.getContext('2d', { willReadFrequently: true });
  const line = (w, ...p) => { x.lineWidth = w; x.beginPath(); p.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.stroke(); }, box = (a, b, c, d, w = 8, r = 12) => { x.lineWidth = w; x.beginPath(); x.roundRect(a, b, c, d, r); x.stroke(); };
  const DR = {
    s() { x.lineCap = 'butt'; for (let i = 0; i < 5; i++) { x.lineWidth = 7.5; x.beginPath(); x.arc(120, 78, 18 + i * 11, [-.6, -.42, -.24, -.1, .04][i], T / 4, true); x.stroke(); } x.lineWidth = 52; x.beginPath(); x.arc(120, 161, 40, -T / 4, 2.79); x.stroke(); },
    wave() { for (let i = 0; i < 19; i++) { const h = 14 + Math.abs(Math.sin(i * .9) * Math.cos(i * .33)) * 150; x.fillRect(16 + i * 11.4, 120 - h / 2, 6, h); } },
    doc() { box(52, 20, 136, 200); for (let i = 0; i < 7; i++) line(7, [76, 62 + i * 21], [[164, 150, 164, 120, 164, 158, 110][i], 62 + i * 21]); },
    cal() { box(28, 40, 184, 170); line(10, [28, 84], [212, 84]); line(10, [76, 24], [76, 56]); line(10, [164, 24], [164, 56]); for (let i = 0; i < 12; i++) { const a = 48 + i % 4 * 41, b = 102 + (i / 4 | 0) * 34; i === 6 ? x.fillRect(a - 6, b - 6, 34, 32) : x.fillRect(a + 4, b + 4, 13, 13); } },
    chat() { box(20, 28, 150, 92, 8, 26); line(8, [46, 60], [144, 60]); line(8, [46, 86], [112, 86]); x.beginPath(); x.roundRect(76, 136, 146, 78, 26); x.fill(); },
    olho() { x.lineWidth = 11; x.beginPath(); x.moveTo(12, 120); x.quadraticCurveTo(120, 6, 228, 120); x.quadraticCurveTo(120, 234, 12, 120); x.closePath(); x.stroke(); x.beginPath(); x.arc(120, 120, 42, 0, T); x.stroke(); x.beginPath(); x.arc(120, 120, 17, 0, T); x.fill(); },
    mao() { x.lineWidth = 10; [[70, 84], [170, 84], [120, 58]].forEach(([a, b], i) => { x.beginPath(); x.arc(a, b, i === 2 ? 27 : 20, 0, T); x.stroke(); }); x.beginPath(); x.arc(120, 172, 62, Math.PI, 0); x.stroke(); x.beginPath(); x.arc(46, 176, 46, Math.PI * 1.02, Math.PI * 1.62); x.stroke(); x.beginPath(); x.arc(194, 176, 46, Math.PI * 1.38, Math.PI * 1.98); x.stroke(); },
    check() { x.lineWidth = 11; x.beginPath(); x.arc(120, 120, 98, 0, T); x.stroke(); line(20, [72, 124], [106, 158], [170, 86]); },
    pin() { x.lineWidth = 12; x.beginPath(); x.arc(120, 88, 58, T * .4, T * .1); x.lineTo(120, 216); x.closePath(); x.stroke(); x.beginPath(); x.arc(120, 88, 22, 0, T); x.fill(); },
    vote() { box(34, 116, 172, 104); line(10, [70, 116], [170, 116]); box(78, 20, 84, 92, 8, 6); line(12, [96, 62], [114, 80], [146, 42]); },
    clin() { x.fillRect(94, 24, 52, 192); x.fillRect(24, 94, 192, 52); },
    bars() { [60, 100, 84, 138, 176].forEach((h, i) => x.fillRect(26 + i * 40, 212 - h, 28, h)); }
  };
  const mem = {}, make = n => {
    if (mem[n]) return mem[n]; const o = new Float32Array(N * 3);
    if (n === 'net') { const c = Array.from({ length: 13 }, (_, i) => { const y = 1 - i / 6, r = Math.sqrt(1 - y * y), a = i * 2.4; return [Math.cos(a) * r * .8, y * .8, Math.sin(a) * r * .8]; }); for (let i = 0; i < N; i++) { const p = c[i % 13]; if (i % 5 < 2) { const u = Math.random() * T, v = Math.acos(2 * Math.random() - 1), r = .085; o.set([p[0] + r * Math.sin(v) * Math.cos(u), p[1] + r * Math.cos(v), p[2] + r * Math.sin(v) * Math.sin(u)], i * 3); } else { const q = c[(i % 13 + 1 + i % 4) % 13], u = Math.random(); o.set([0, 1, 2].map(j => p[j] + (q[j] - p[j]) * u + (Math.random() - .5) * .012), i * 3); } } return mem[n] = o; }
    if (n === 'dust') { for (let i = 0; i < N; i++) { const u = Math.random() * T, v = Math.acos(2 * Math.random() - 1), r = .5 + Math.random() ** 2 * 1.3; o.set([r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u)], i * 3); } return mem[n] = o; }
    x.clearRect(0, 0, S, S); x.fillStyle = x.strokeStyle = '#000'; x.lineCap = x.lineJoin = 'round'; DR[n](); const d = x.getImageData(0, 0, S, S).data, L = []; for (let i = 0; i < S * S; i++) if (d[i * 4 + 3] > 120) L.push(i);
    for (let i = 0; i < N; i++) { const p = L[Math.random() * L.length | 0], loose = i % 40 === 0 ? 1.3 : 0; o.set([((p % S) + Math.random()) / S * 2 - 1 + (Math.random() - .5) * loose, 1 - ((p / S | 0) + Math.random()) / S * 2 + (Math.random() - .5) * loose, (Math.random() - .5) * (loose || .2)], i * 3); }
    return mem[n] = o;
  };
  let A = make('dust'), B = A, k = 1, now = 'dust', raf = 0, last = 0, tm = 3; const ba = buf('a', A, 3), bb = buf('b', B, 3), cur = { x: 0, y: 0, s: .5, al: 0 }, tg = { ...cur, al: 1 }, ms = [9, 9], mt = [0, 0], put = (b, d) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); };
  const size = () => { const q = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * q; cv.height = innerHeight * q; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.v, cv.width, cv.height); gl.uniform1f(U.sz, (mob ? 1.9 : 2.1) * q * Math.max(.8, innerHeight / 900)); wake(); };
  gl.uniform3f(U.ac, .16, .5, .43); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const frame = n => {
    raf = 0; const dt = Math.min(.05, (n - last) / 1000 || .016); last = n; tm += dt; k = calm ? 1 : Math.min(1, k + dt / 1.7); const f = calm ? 1 : 1 - Math.exp(-dt * 3.4); for (const p in cur) cur[p] += (tg[p] - cur[p]) * f; mt[0] += (ms[0] - mt[0]) * .12; mt[1] += (ms[1] - mt[1]) * .12;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(U.k, k); gl.uniform1f(U.t, calm ? 0 : tm); gl.uniform2f(U.o, cur.x, cur.y); gl.uniform1f(U.s, cur.s); gl.uniform1f(U.al, cur.al); gl.uniform2f(U.m, ms[0] > 5 ? 9 : mt[0], ms[0] > 5 ? 9 : mt[1]); gl.drawArrays(gl.POINTS, 0, N);
    if (!calm && !document.hidden && (cur.al > .01 || tg.al > .01)) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('resize', size); document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  if (matchMedia('(hover:hover)').matches && !calm) { addEventListener('pointermove', e => { const a = e.clientX / innerWidth * 2 - 1, b = 1 - e.clientY / innerHeight * 2; if (ms[0] > 5) { mt[0] = a; mt[1] = b; } ms[0] = a; ms[1] = b; }, { passive: true }); }
  size();
  return {
    n: N, color(r, g, b) { gl.uniform3f(U.ac, r / 255, g / 255, b / 255); wake(); },
    go(n, px = 0, py = 0, s = .62, al = 1) {
      Object.assign(tg, { x: px, y: py, s, al }); wake(); if (n === now) return; now = n; const D = make(n);
      for (let i = 0; i < N; i++) { let e = Math.min(1, Math.max(0, k * 1.7 - R[i * 2] * .7)); e = e * e * (3 - 2 * e); for (let j = 0; j < 3; j++) { const q = i * 3 + j; C[q] = A[q] + (B[q] - A[q]) * e; } }
      A = C.slice(); B = D; k = 0; put(ba, A); put(bb, B);
    }
  };
})();
