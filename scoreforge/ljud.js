"use strict";
// Allt ljud på sidan räknas ut här. Inga inspelningar och inga låtar, bara enstaka toner och vanliga ackord.
window.Ljud = (() => {
  let c, ut; const strangar = {};
  const igang = () => {
    if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); ut = c.createDynamicsCompressor(); ut.connect(c.destination); }
    if (c.state === "suspended") c.resume();
    return c.currentTime + 0.02;
  };
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  const piano = (m, vanta = 0, styrka = 0.2, langd = 2.2) => {
    const t = igang() + vanta, f = hz(m), g = c.createGain(), lp = c.createBiquadFilter();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(styrka, t + 0.006); g.gain.exponentialRampToValueAtTime(styrka * 0.4, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0004, t + langd);
    lp.type = "lowpass"; lp.frequency.setValueAtTime(Math.min(12000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(f * 3, t + 0.4); lp.connect(g).connect(ut);
    [[1, 1, "triangle"], [2, 0.32, "sine"], [3, 0.12, "sine"], [4.01, 0.06, "sine"]].forEach(([n, s, typ]) => { const o = c.createOscillator(), og = c.createGain(); o.type = typ; o.frequency.value = f * n; og.gain.value = s; o.connect(og).connect(lp); o.start(t); o.stop(t + langd + 0.1); });
  };
  // En knäppt sträng: brus som går runt i en slinga och mjuknar för varje varv
  const strang = (m, vanta = 0) => {
    const t = igang() + vanta;
    if (!strangar[m]) {
      const sr = c.sampleRate, n = Math.round(sr / hz(m)), b = c.createBuffer(1, sr * 2.6, sr), d = b.getChannelData(0);
      let mjuk = 0; for (let i = 0; i < n; i++) { mjuk += (Math.random() * 2 - 1 - mjuk) * 0.55; d[i] = mjuk; }
      for (let i = n; i < d.length; i++) d[i] = (d[i - n] + d[i - n + 1 > 0 ? i - n + 1 : 0]) * 0.4985;
      for (let i = 1; i <= 2000; i++) d[d.length - i] *= i / 2000;
      strangar[m] = b;
    }
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = strangar[m]; g.gain.value = 0.42; s.connect(g).connect(ut); s.start(t);
  };
  return { piano, strang };
})();
