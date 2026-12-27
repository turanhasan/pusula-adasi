/* Ses efektleri: WebAudio ile üretilen kısa efektler (konuşma değil).
   Müzik: lisanslı parçalar seçilince MUZIK listesine eklenecek; şimdilik boş. */
window.SES = (() => {
  let ctx = null, acik = localStorage.getItem('pusula-ses') !== '0';
  const MUZIK = {}; // ör. { giris: 'ses/giris.mp3', sahil: 'ses/sahil.mp3' }
  let calan = null;
  const al = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  function ton(f, sure, { tip = 'sine', ses = .18, kay = 0, gec = 0 } = {}) {
    if (!acik) return;
    const c = al(), t = c.currentTime + gec, o = c.createOscillator(), g = c.createGain();
    o.type = tip; o.frequency.setValueAtTime(f, t);
    if (kay) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + kay), t + sure);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(ses, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + sure);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + sure + .02);
  }
  function hisir(sure, { ses = .12, gec = 0, frekans = 900 } = {}) {
    if (!acik) return;
    const c = al(), t = c.currentTime + gec, n = c.sampleRate * sure, buf = c.createBuffer(1, n, c.sampleRate), v = buf.getChannelData(0);
    for (let i = 0; i < n; i++) v[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'bandpass'; f.frequency.value = frekans; g.gain.value = ses; s.buffer = buf;
    s.connect(f).connect(g).connect(c.destination); s.start(t);
  }
  const efekt = {
    tik: () => ton(660, .06, { tip: 'triangle', ses: .12 }),
    kart: () => { ton(520, .07, { tip: 'triangle', ses: .14 }); ton(780, .08, { tip: 'triangle', ses: .1, gec: .05 }); },
    sil: () => ton(300, .12, { tip: 'triangle', ses: .12, kay: -120 }),
    adim: () => { hisir(.18, { ses: .16, frekans: 500 }); ton(140, .12, { ses: .12, kay: -40, gec: .05 }); },
    don: () => ton(330, .3, { tip: 'square', ses: .05, kay: 220 }),
    bip: () => { ton(880, .12, { tip: 'square', ses: .08 }); ton(660, .18, { tip: 'square', ses: .08, gec: .14 }); },
    cam: () => [988, 1319, 1568, 1976].forEach((f, i) => ton(f, .35, { ses: .1, gec: i * .07 })),
    kazan: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => ton(f, .25, { tip: 'triangle', ses: .14, gec: i * .11 })),
    yildiz: i => ton(880 + i * 220, .3, { tip: 'triangle', ses: .12 }),
    tas: () => ton(420 + Math.random() * 160, .09, { tip: 'triangle', ses: .07 }),
    dalga: () => hisir(1.6, { ses: .05, frekans: 400 }),
    gok: () => { hisir(1.8, { ses: .25, frekans: 120 }); },
    odul: () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => ton(f, .6, { ses: .12, gec: i * .14 })),
    telsiz: () => { hisir(.25, { ses: .08, frekans: 2500 }); ton(1200, .08, { tip: 'square', ses: .04, gec: .22 }); },
  };
  function muzik(ad) {
    if (calan) { calan.pause(); calan = null; }
    if (!acik || !MUZIK[ad]) return;
    calan = new Audio(MUZIK[ad]); calan.loop = true; calan.volume = .35; calan.play().catch(() => {});
  }
  return {
    calar: ad => { try { efekt[ad] && efekt[ad](); } catch (e) { /* ses yoksa sessiz geç */ } },
    yildiz: i => { try { efekt.yildiz(i); } catch (e) {} },
    muzik,
    get acik() { return acik; },
    degistir() { acik = !acik; localStorage.setItem('pusula-ses', acik ? '1' : '0'); if (!acik && calan) calan.pause(); return acik; },
  };
})();
