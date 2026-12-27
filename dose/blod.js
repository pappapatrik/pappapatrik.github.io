"use strict";
// Blodet på skärmen. Dropparna ritas som en höjdkarta i en liten bild, och grafikkortet gör den blank och våt.
// Blod.stank(x, y, kraft) kastar blod på en plats. Blod.rida(mitt) dränker skärmen, kör mitt() och rinner undan. Blod.lugn = true: inga nya droppar.
const Blod = (() => {
  const duk = document.getElementById("blod");
  const stilla = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = !stilla && duk.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  const av = { stank() {}, rida(mitt) { mitt(); }, start() {}, lugn: false };
  if (!gl) { duk.remove(); return av; }

  const VS = "attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
  const FS = `precision mediump float;varying vec2 u;uniform sampler2D k;uniform vec2 s;
  float h(vec2 d){return texture2D(k,u+d*s).a;}
  void main(){
    float m=h(vec2(0.));if(m<.3)discard;
    float a=smoothstep(.40,.52,m);
    vec2 g=vec2(h(vec2(1.5,0.))-h(vec2(-1.5,0.))+.5*(h(vec2(4.,0.))-h(vec2(-4.,0.))),h(vec2(0.,1.5))-h(vec2(0.,-1.5))+.5*(h(vec2(0.,4.))-h(vec2(0.,-4.))));
    vec2 q=u/s;g+=.05*vec2(sin(q.y*.021+sin(q.x*.013)*2.),sin(q.x*.017+q.y*.009))*smoothstep(.8,1.,m);
    vec3 n=normalize(vec3(-g*2.1,.55));
    vec3 l=normalize(vec3(-.45,-.75,.6));
    float d=max(dot(n,l),0.);
    float b=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),34.);
    float kant=pow(1.-n.z,2.);
    vec3 f=mix(vec3(.13,0.,.008),vec3(.60,.012,.02),d)+kant*vec3(.16,.0,.01)+b*vec3(1.,.82,.78)*.75;
    gl_FragColor=vec4(f,1.)*a*mix(.94,1.,smoothstep(.7,1.,m));
  }`;
  const pr = gl.createProgram();
  for (const [typ, kod] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(typ); gl.shaderSource(s, kod); gl.compileShader(s); gl.attachShader(pr, s);
  }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { duk.remove(); return av; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [n, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, n, v);

  let skarpa = 1, Q = 0.6, liten = 1; // bildens skärpa, höjdkartans storlek mot skärmen, dropparnas storlek (mindre på mobilen)
  const karta = document.createElement("canvas"), k = karta.getContext("2d");
  const spar = document.createElement("canvas"), t = spar.getContext("2d"); // spåren som droppar lämnar, torkar bort sakta
  const kula = document.createElement("canvas"); kula.width = kula.height = 64;
  { const c = kula.getContext("2d"), g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, `rgba(0,0,0,${Math.pow(1 - (i / 10) ** 2, 1.4).toFixed(3)})`);
    c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
  let B = 0, H = 0, tapp = [], droppar = [], rida = null, forra = 0, damm = 0, igang = false;
  const slump = (a, b) => a + Math.random() * (b - a);
  const boll = (c, x, y, rx, ry = rx, a = 1) => { c.globalAlpha = a; c.drawImage(kula, (x - rx * 1.6) * Q, (y - ry * 1.6) * Q, rx * 3.2 * Q, ry * 3.2 * Q); };

  // Dropparna håller sig mest i kanterna, så att det går att läsa
  const plats = () => { const s = innerWidth < 700 ? 0.045 : 0.055; const r = Math.random(), k = innerWidth < 700 ? 0.485 : 0.43; return B * (r < k ? slump(0.004, s) : r < k * 2 ? slump(1 - s, 0.985) : slump(s, 1 - s)); };
  const nyTapp = (x) => ({ x, r: slump(4, 9) * liten, l: 0, mal: slump(14, 60) * liten, v: slump(4, 15), vanta: slump(0, liten < 1 ? 16 : 9) });
  const matt = () => {
    const nyB = innerWidth, nyH = innerHeight;
    if (nyB === B && Math.abs(nyH - H) < 120) return; // mobilens adressrad ska inte börja om allt
    B = nyB; H = nyH; liten = B < 700 ? 0.55 : 1; Q = 0.6 * skarpa * (liten < 1 ? 1.5 : 1);
    duk.width = B * skarpa * (liten < 1 ? 1.5 : 1); duk.height = H * skarpa * (liten < 1 ? 1.5 : 1);
    karta.width = spar.width = Math.round(B * Q); karta.height = spar.height = Math.round(H * Q);
    gl.viewport(0, 0, duk.width, duk.height);
    gl.uniform2f(gl.getUniformLocation(pr, "s"), 1 / karta.width, 1 / karta.height);
    tapp = Array.from({ length: Math.round(Math.min(24, 6 + B / 95)) }, () => nyTapp(plats()));
    droppar = droppar.filter((d) => d.x < B);
  };
  // Orkar inte datorn ritas blodet i lägre skärpa
  let tid = 0, rutor = 0;
  const mat = (d) => { tid += d; rutor++; if (tid < 3) return; if (rutor / tid < 26 && skarpa > 0.4) { skarpa *= 0.65; B = 0; matt(); } tid = rutor = 0; };
  const ny = (x, y, r, v = 0, vx = 0) => droppar.length < 140 && droppar.push({ x, y, r, v, vx, vagg: Math.random() * 9, stopp: 0, gammal: 0, luft: vx !== 0 });

  const steg = (d, hela) => {
    k.globalCompositeOperation = "source-over"; k.clearRect(0, 0, karta.width, karta.height);
    damm += d;
    if (damm > 0.12) { t.globalCompositeOperation = "destination-out"; t.globalAlpha = 1; t.fillStyle = "rgba(0,0,0,.035)"; t.fillRect(0, 0, spar.width, spar.height); t.globalCompositeOperation = "source-over"; damm = 0; }
    // Kanten överst och det som hänger där
    for (const h of tapp) {
      if (h.vanta > 0) { if (!api.lugn) h.vanta -= d; }
      else h.l += h.v * d * (0.35 + 0.65 * (1 - h.l / h.mal) + (h.l > h.mal * 0.8 ? 1.5 : 0));
      const n = Math.max(1, Math.ceil(h.l / 5));
      boll(k, h.x, -h.r * 0.6, h.r * 3.4, h.r * 1.5);
      if (h.l > 0) { for (let i = 0; i <= n; i++) { const f = i / n; boll(k, h.x, h.l * f, h.r * (0.95 - 0.45 * Math.sin(f * 2.4)), undefined, 0.8); } boll(k, h.x, h.l, h.r * 1.05, h.r * 1.35); }
      if (h.l > h.mal) { ny(h.x, h.l, h.r * 1.05, 60); Object.assign(h, nyTapp(plats())); }
    }
    for (const p of droppar) {
      p.gammal += d;
      if (p.luft) { p.x += p.vx * d; p.y += p.v * d; p.v += 900 * d; p.vx *= 1 - 5 * d; if (p.gammal > p.landar) { p.luft = false; p.v = slump(0, 40); p.vx = 0; p.stopp = slump(0, 1.2); boll(t, p.x, p.y, p.r * 1.25); } }
      else {
        // Rinner ryckigt, som på glas
        if (p.stopp > 0) { p.stopp -= d; p.v *= 1 - 4 * d; } else { p.v += (60 + p.r * 34 - p.v) * d * 1.6; if (Math.random() < d * 0.55) p.stopp = slump(0.2, 1.1); }
        const y0 = p.y; p.y += p.v * d; p.x += Math.sin(p.y * 0.021 + p.vagg) * p.v * d * 0.1;
        p.r -= (p.y - y0) * 0.0042;
        for (let y = y0; y < p.y; y += 1.6) boll(t, p.x, y, p.r * 0.5, undefined, 0.6);
      }
      boll(k, p.x, p.y, p.r, p.r * (1.1 + Math.min(0.7, p.v / 500)));
    }
    droppar = droppar.filter((p) => p.y < H + 40 && p.r > 1.6);
    k.globalAlpha = 1; k.drawImage(spar, 0, 0);
    if (rida) ritaRida(hela);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, karta);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const ritaRida = (d) => {
    const r = rida; r.t += d;
    const ned = r.t < r.vand, f = ned ? r.t : r.t - r.vand;
    // Varje pelare rinner i sin egen takt. Först ner över sidan, sedan undan nedåt.
    const y = r.pelare.map((p) => H * 1.35 * Math.pow(Math.max(0, f - p.sen) / p.tid, 1.7));
    k.globalAlpha = 1; k.fillStyle = "#000"; k.beginPath();
    const steg = B / (y.length - 1), andra = ned ? -60 : H + 60;
    k.moveTo(-40 * Q, andra * Q); k.lineTo(-40 * Q, y[0] * Q);
    y.forEach((v, i) => { const x = i * steg, nx = x + steg, nv = y[i + 1] ?? v; k.bezierCurveTo((x + steg * 0.5) * Q, v * Q, (x + steg * 0.5) * Q, nv * Q, nx * Q, nv * Q); });
    k.lineTo((B + 80) * Q, andra * Q); k.fill();
    if (ned) y.forEach((v, i) => v > 0 && boll(k, i * steg, v - steg * 0.12, steg * 0.42, steg * 0.5));
    if (ned && Math.min(...y) > H + 60) { r.vand = r.t; r.mitt(); }
    if (!ned && Math.min(...y) > H + 60) { rida = null; for (let i = 0; i < 14; i++) ny(plats(), slump(-20, H * 0.5), slump(5, 9), 80); }
  };

  const varv = (nu) => {
    requestAnimationFrame(varv);
    const hela = (nu - forra) / 1000; forra = nu;
    if (document.hidden) return;
    if (hela < 0.5) mat(hela);
    steg(Math.min(0.04, hela), Math.min(0.15, hela));
  };
  const start = () => { if (igang) return; igang = true; matt(); addEventListener("resize", matt); requestAnimationFrame((n) => { forra = n; varv(n); }); };
  const api = {
    lugn: false, start,
    stank(x, y, kraft = 1) {
      boll(t, x, y, 16 * kraft, 13 * kraft);
      for (let i = 0; i < 16 * kraft; i++) { const v = Math.random() * 7, f = slump(120, 760) * kraft; ny(x, y, slump(2.2, 7.5) * (liten < 1 ? 0.75 : 1), Math.sin(v) * f - 160, Math.cos(v) * f || 1); const p = droppar[droppar.length - 1]; if (p) p.landar = slump(0.08, 0.3); }
    },
    rida(mitt) {
      start(); if (document.hidden) return mitt();
      rida = { t: 0, vand: 1e9, mitt, pelare: Array.from({ length: Math.max(6, Math.round(B / 125)) }, () => ({ sen: slump(0, 0.38), tid: slump(0.85, 1.2) })) };
    }
  };
  return api;
})();
