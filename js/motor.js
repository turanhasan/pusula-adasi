/* Pusula Adası — oyun motoru. Kesintisiz dünya: bir bölgenin bölümleri aynı zeminde art arda açılır,
   Tosi bir bölümü bitirdiği yerden ve baktığı yönden bir sonrakine devam eder.
   Yön: 0 yukarı, 1 sağ, 2 aşağı, 3 sol. Koordinatlar dünya ızgarasında (sütun, satır). */
window.OYUN = (() => {
  const H = 104, OY = 48, { DX, DY } = YOL;
  const px = (x, y) => [x * H + H / 2, OY + y * H + H / 2];
  const YON_AD = ['yukarı', 'sağa', 'aşağı', 'sola'];
  const KARTLAR = {
    ileri: { ad: 'İleri git', sinif: 'k-ileri', ikon: '<path d="M15 26V6M6 14l9-9 9 9" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
    sag: { ad: 'Sağa dön', sinif: 'k-sag', ikon: '<path d="M8 26V15a7 7 0 0 1 7-7h9M18 3l6 5-6 5" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
    tekrar: { ad: 'Tekrarla', sinif: 'k-tekrar', ikon: '<path d="M6 13a9 9 0 0 1 16-5l2 2M24 4v6h-6M24 17a9 9 0 0 1-16 5l-2-2M6 26v-6h6" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
    sol: { ad: 'Sola dön', sinif: 'k-sol', ikon: '<path d="M22 26V15a7 7 0 0 0-7-7H6M12 3 6 8l6 5" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
  };
  const EN_COK_KART = 24;
  const $ = id => document.getElementById(id);

  /* ---------- kayıt ---------- */
  const KAYIT_ANAHTAR = 'pusula-kayit';
  let kayit = (() => { try { return JSON.parse(localStorage.getItem(KAYIT_ANAHTAR)) || {}; } catch (e) { return {}; } })();
  kayit.bolgeler = kayit.bolgeler || {};
  const kaydet = () => { try { localStorage.setItem(KAYIT_ANAHTAR, JSON.stringify(kayit)); } catch (e) {} };
  const bolgeKaydi = id => (kayit.bolgeler[id] = kayit.bolgeler[id] || { yildiz: [], acik: 0, yon: [], bitti: false });

  /* ---------- durum ---------- */
  let R = null, RI = 0, dunya = null, B = 0, prog = [], d = {}, calisiyor = false, hiz = 1, hata = 0, ipucuN = 0, telsizZ = null, elZ = null;
  const uyu = ms => window.HIZLI ? Promise.resolve() : new Promise(r => setTimeout(r, ms * hiz));
  function anim(ms, fn, duz = false) {
    if (window.HIZLI) { fn(1); return Promise.resolve(); }
    ms *= hiz;
    return new Promise(res => { const t0 = performance.now(); const s = t => { const k = Math.min(1, (t - t0) / ms); fn(duz ? k : k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2); k < 1 ? requestAnimationFrame(s) : res(); }; requestAnimationFrame(s); });
  }
  function ekle(cls, x, y, o = {}) {
    const e = document.createElement(o.tag || 'div'); e.className = cls;
    if (o.src) e.src = o.src; if (o.w) e.style.width = o.w + 'px';
    e.style.left = x + 'px'; e.style.top = y + 'px'; $('katman').appendChild(e); return e;
  }
  const kartEl = k => { const b = document.createElement('button'); b.className = 'kart ' + KARTLAR[k].sinif; b.dataset.kart = k; b.innerHTML = `<svg viewBox="0 0 30 30">${KARTLAR[k].ikon}</svg><span>${KARTLAR[k].ad}</span>`; return b; };
  const yonYaz = metin => metin.replace(/\{yon\}/g, `<span class="yon">${YON_AD[d.yon]}</span>`);

  /* ---------- kamera ---------- */
  let olcek = 1, kamX = 0, DUNYA_G = 0;
  function kamera(yumusak = true) {
    const kutu = $('sahne-kutu'); if (!kutu.clientHeight) return;
    olcek = kutu.clientHeight / 928;
    const b = dunya.bolumler[B];
    const xs = [b.bas[0], ...[...dunya.taslar.values()].filter(t => t.bolum === B).map(t => t.x)];
    const orta = (Math.min(...xs) + Math.max(...xs) + 1) / 2 * H;
    const gorunur = kutu.clientWidth / olcek;
    kamX = Math.max(0, Math.min(DUNYA_G - gorunur, orta - gorunur / 2));
    const s = $('sahne'); s.style.transition = yumusak && !window.HIZLI ? 'transform 1.6s cubic-bezier(.45,.05,.3,1)' : 'none';
    s.style.transform = `scale(${olcek}) translateX(${-kamX}px)`;
  }
  addEventListener('resize', () => { if (dunya && !$('oyun').hidden) kamera(false); });

  /* ---------- dünya ---------- */
  function rastgele(tohum) { let s = tohum; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function susle() {
    const r = rastgele(7 + RI * 31), taslar = [...dunya.taslar.values()];
    const bos = (x, y, yari) => taslar.every(t => Math.hypot(t.x - x, t.y - y) > yari + .55) && dunya.bolumler.every(b => Math.hypot(b.bas[0] - x, b.bas[1] - y) > yari + .4);
    const konan = [];
    const genis = DUNYA_G / H;
    for (let n = 0; n < genis * 1.7; n++) {
      const [ad, w] = R.susler[Math.floor(r() * R.susler.length)];
      const yari = w / H / 2, x = r() * genis, y = ad === 'palmiye' || ad === 'agac' ? (r() < .5 ? 6.9 + r() * .8 : 1.6 + r() * .4) : 1.8 + r() * 5.6;
      if (!bos(x, y, yari * .8) || konan.some(k => Math.hypot(k[0] - x, k[1] - y) < (k[2] + yari) * .9)) continue;
      konan.push([x, y, yari]);
      const [a, c] = px(x, y);
      const e = ekle('suslu', a, c, { tag: 'img', src: `img/${ad}.png`, w: w * (.85 + r() * .3) });
      e.style.transform = `translate(-50%,-50%) rotate(${Math.floor(r() * 360)}deg)`;
      if (ad !== 'palmiye' && ad !== 'agac') e.style.transform = `translate(-50%,-50%) rotate(${Math.floor(r() * 40 - 20)}deg)`;
      e.style.zIndex = ad === 'palmiye' || ad === 'agac' ? 4 : 0;
    }
  }
  function dunyaKur() {
    $('katman').innerHTML = '';
    dunya = YOL.kur(R);
    const mx = Math.max(...[...dunya.taslar.values()].map(t => t.x));
    DUNYA_G = (mx + 3) * H;
    $('sahne').style.width = DUNYA_G + 'px';
    $('zemin').src = R.zemin; $('zemin').style.width = DUNYA_G + 'px';
    susle();
    for (const t of dunya.taslar.values()) {
      const [a, c] = px(t.x, t.y);
      t.el = ekle('tas gizli', a, c, { tag: 'img', src: R.tas });
      t.el.style.transform = `translate(-50%,-50%) rotate(${((t.x * 7 + t.y * 13) % 5 - 2) * 2}deg)`;
    }
    d.hedefler = dunya.bolumler.map(b => { const [a, c] = px(...b.hedef); return ekle('hedef gizli' + (b.son ? ' buyuk' : ''), a, c, { tag: 'img', src: b.son ? R.odul : R.hedef }); });
    const kb = dunya.bolumler.findIndex(b => b.kiskacGelir);
    d.kiskacBas = kb < 0 ? 0 : kb;
    d.kiskac = ekle('kiskac yok', ...px(dunya.bolumler[0].bas[0] + 6, 2.2), { tag: 'img', src: 'img/kiskac.png' });
    d.kbalon = ekle('k-balon', 0, 0);
    d.on = ekle('on', 0, 0); d.on.innerHTML = '<svg viewBox="0 0 40 40"><path d="M20 4 36 30H4Z" fill="#ffd54a" stroke="#7a4a12" stroke-width="3" stroke-linejoin="round"/></svg>';
    d.tosi = ekle('tosi', 0, 0); d.tosi.innerHTML = '<div class="golge"></div><div class="govde"><div class="beden">' +
      ['yz yz-ys:yon-sol', 'yz yz-yg:yon-sag', 'yz yz-as:arka-sol', 'yz yz-ag:arka-sag', 'gv:govde', 'kafa:kafa']
        .map(p => { const [c, f] = p.split(':'); return `<img class="${c}" src="img/tosi-${f}.png" alt="">`; }).join('') + '</div></div>';
    tosiCanlandir();
  }
  // bölüm i'ye kadar olan taşları göster (i'den sonrakiler gizli)
  function taslariGoster(i) {
    for (const t of dunya.taslar.values()) { t.el.classList.toggle('gizli', t.bolum > i); t.el.classList.toggle('eski', t.bolum < i); t.el.classList.remove('acil', 'ipucu'); }
    d.hedefler.forEach((h, k) => { h.classList.toggle('gizli', k !== i); h.classList.remove('alindi'); });
  }
  async function yolAc(i) {
    const yeni = [...dunya.taslar.values()].filter(t => t.bolum === i);
    const b = dunya.bolumler[i];
    yeni.sort((p, q) => Math.hypot(p.x - b.bas[0], p.y - b.bas[1]) - Math.hypot(q.x - b.bas[0], q.y - b.bas[1]));
    for (const t of yeni) { t.el.classList.remove('gizli'); t.el.classList.add('acil'); SES.calar('tas'); await uyu(95); }
    d.hedefler[i].classList.remove('gizli');
  }
  function eskiBoya() { for (const t of dunya.taslar.values()) t.el.classList.toggle('eski', t.bolum < B); }

  /* ---------- bölüm ---------- */
  function bolumKur() {
    const b = dunya.bolumler[B], k = bolgeKaydi(R.id);
    k.yon[B] = d.yon; k.acik = Math.max(k.acik, B); kayit.son = { bolge: RI, bolum: B }; kaydet();
    $('o-bolge').textContent = R.ad;
    $('lv-ad').textContent = `${B + 1}. ${b.ad}`;
    $('gorev').innerHTML = yonYaz(b.gorev);
    $('lina-balon').textContent = b.lina;
    $('palet').innerHTML = '';
    for (const kk of b.kartlar || R.kartlar || ['ileri', 'sag', 'sol']) { const c = kartEl(kk); if (kk === b.yeniKart && !k.yildiz[B]) c.classList.add('yeni'); surukleBagla(c, { kaynak: 'palet', kart: kk }); $('palet').appendChild(c); }
    $('devam').hidden = true;
    d.bas = { x: d.x, y: d.y, yon: d.yon, aci: d.aci };
    const cozum = YOL.enKisa(dunya, B, d.x, d.y, d.yon);
    b.cozum = cozum ? cozum.prog : [];
    b.ozet = R.dongu ? sikistir(b.cozum) : b.cozum.slice();
    b.en = cozum ? kartSay(b.ozet) : 99;
    if (R.dongu && !b.sinir && b.en < b.cozum.length) b.sinirOto = b.en + 3; // döngüsüz çözüm sığmasın
    aktifBlok = -1;
    hata = 0; ipucuN = 0; $('ipucu').hidden = true;
    prog = []; programCiz(); eskiBoya(); bolumDugmeleri(); enerjiCiz();
    kiskacKonumla();
    if (b.baba) telsiz(b.baba);
    elGoster(B === 0 && !k.yildiz[0]);
  }
  function kiskacKonumla() {
    const b = dunya.bolumler[B];
    if (B < d.kiskacBas) { d.kiskac.classList.add('yok'); d.kbalon.textContent = ''; return; }
    const taslar = [...dunya.taslar.values()].filter(t => t.bolum <= B);
    const [bx, by] = b.bas;
    const adaylar = [];
    for (let dx = -1; dx <= 3; dx += .5) for (let dy = -2.5; dy <= 2.5; dy += .5) {
      const x = bx + dx, y = by + dy;
      if (y < 2.3 || y > 7.1) continue;
      if (taslar.some(t => Math.hypot(t.x - x, t.y - y) < 1)) continue;
      adaylar.push([x, y, Math.hypot(dx - 1.2, dy + 1.2)]);
    }
    adaylar.sort((p, q) => p[2] - q[2]);
    const [x, y] = adaylar[0] || [bx + 1, by - 1.4];
    const ilk = d.kiskac.classList.contains('yok');
    if (ilk) { const [a, c] = px(x + 5, y); d.kiskac.style.transition = 'none'; d.kiskac.style.left = a + 'px'; d.kiskac.style.top = c + 'px'; void d.kiskac.offsetWidth; d.kiskac.style.transition = ''; d.kiskac.classList.remove('yok'); }
    kiskacGit(x, y, b.kiskac || '');
  }
  function kiskacGit(x, y, soz) {
    const [a, c] = px(x, y), k = d.kiskac;
    k.classList.add('kosuyor');
    k.style.left = a + 'px'; k.style.top = c + 'px';
    d.kbalon.style.left = a + 'px'; d.kbalon.style.top = (c - 64) + 'px';
    d.kbalon.textContent = soz;
    setTimeout(() => k.classList.remove('kosuyor'), window.HIZLI ? 0 : 1400);
  }
  function telsiz(metin) {
    clearTimeout(telsizZ);
    $('telsiz-yazi').textContent = metin; $('telsiz').hidden = false; SES.calar('telsiz');
    telsizZ = setTimeout(() => { $('telsiz').hidden = true; }, Math.max(5000, metin.length * 70));
  }
  function elGoster(goster) {
    clearInterval(elZ); $('el').hidden = true;
    if (!goster) return;
    const yerles = () => {
      const hedef = prog.length >= 3 ? $('calis') : $('palet').firstElementChild;
      if (!hedef) return;
      const r = hedef.getBoundingClientRect(); const e = $('el');
      e.style.position = 'fixed'; e.style.left = (r.left + r.width * .62) + 'px'; e.style.top = (r.top + r.height * .35) + 'px'; e.hidden = false;
    };
    yerles(); elZ = setInterval(yerles, 400);
  }
  function sifirla() {
    Object.assign(d, { x: d.bas.x, y: d.bas.y, yon: d.bas.yon, aci: d.bas.aci });
    d.hedefler[B].classList.remove('alindi');
    document.querySelectorAll('#prog li').forEach(l => l.classList.remove('simdi', 'hata'));
    d.tosi.classList.remove('sevin', 'sendele');
    document.querySelectorAll('#katman .tebesir').forEach(e => e.remove());
    yerlestir();
  }
  function yerlestir() {
    const [a, c] = px(d.x, d.y);
    d.tosi.style.left = a + 'px'; d.tosi.style.top = c + 'px';
    d.tosi.querySelector('.govde').style.transform = `rotate(${d.aci}deg)`;
    const yon = ((Math.round(d.aci / 90) % 4) + 4) % 4;
    const [oa, oc] = px(d.x + DX[yon] * .72, d.y + DY[yon] * .72);
    d.on.style.left = oa + 'px'; d.on.style.top = oc + 'px'; d.on.style.transform = `translate(-50%,-50%) rotate(${d.aci}deg)`;
  }

  /* ---------- Tosi'nin yüzgeçleri ---------- */
  // Her "İleri git" tek bir kulaçtır: ön yüzgeçler öne uzanır, kumu geriye süpürür, Tosi tam o anda öne kayar.
  const tosi = { mod: 'dur', k: 0, adim: 0, yon: 1, parca: null };
  const sm = (a, b, k) => { const t = Math.min(1, Math.max(0, (k - a) / (b - a))); return t * t * (3 - 2 * t); };
  const ara = (a, b, t) => a + (b - a) * t;
  function kulac(k) {
    if (k < .42) return ara(0, 36, sm(0, .42, k));
    if (k < .84) return ara(36, -26, sm(.42, .84, k));
    return ara(-26, 0, sm(.84, 1, k));
  }
  const kalk = k => k < .42 ? Math.sin(Math.PI * k / .42) * .09 : 0;
  const ilerleme = k => .08 * k + .92 * sm(.38, .9, k);
  function tosiPoz(t) {
    const p = tosi.parca; if (!p || !d.tosi) return;
    const el = d.tosi, k = tosi.k;
    let ys = 0, yg = 0, as = 0, ag = 0, sb = 0, kafaY = 0, kafaA = 0, govY = 0, govS = 1;
    if (tosi.mod === 'yuru') {
      const on = kulac(k); ys = yg = on; sb = kalk(k);
      const it = k < .42 ? ara(0, 10, sm(0, .42, k)) : k < .84 ? ara(10, -16, sm(.42, .84, k)) : ara(-16, 0, sm(.84, 1, k));
      if (tosi.adim % 2) { as = it; ag = it * .3; } else { ag = it; as = it * .3; }
      kafaY = k < .42 ? ara(0, 2.5, sm(0, .42, k)) : ara(2.5, -2, sm(.42, .84, k)) * (1 - sm(.84, 1, k));
      govY = -Math.sin(Math.PI * sm(.4, .95, k)) * 1.6; govS = 1 + Math.sin(Math.PI * sm(.42, .9, k)) * .03;
      kafaA = Math.sin(Math.PI * 2 * k) * 3 * (tosi.adim % 2 ? 1 : -1);
    } else if (tosi.mod === 'don') {
      const on = kulac(k) * .8;
      if (tosi.yon > 0) { ys = on; yg = -on * .6; as = on * .4; ag = -on * .3; } else { yg = on; ys = -on * .6; ag = on * .4; as = -on * .3; }
      kafaA = Math.sin(Math.PI * k) * 8 * tosi.yon;
    } else if (el.classList.contains('sevin')) {
      const c = Math.abs(Math.sin(t / 150)); ys = yg = c * 40; as = ag = c * 12; sb = c * .06;
    } else if (el.classList.contains('sendele')) {
      const c = Math.sin(t / 45); ys = c * 22; yg = -c * 22; as = -c * 10; ag = c * 10;
    } else {
      const w = t / 2600 * Math.PI * 2;
      ys = Math.sin(w) * 6; yg = Math.sin(w + .6) * 6; as = Math.sin(w + 2) * 4; ag = Math.sin(w + 2.6) * 4;
      kafaY = Math.sin(w * .5) * .8; kafaA = Math.sin(w * .37) * 3;
    }
    p.ys.style.transform = `rotate(${ys}deg) scale(${1 + sb})`;
    p.yg.style.transform = `rotate(${-yg}deg) scale(${1 + sb})`;
    p.as.style.transform = `rotate(${as}deg)`;
    p.ag.style.transform = `rotate(${-ag}deg)`;
    p.kafa.style.transform = `translateY(${-kafaY}%) rotate(${kafaA}deg)`;
    p.beden.style.transform = tosi.mod === 'yuru' ? `translateY(${govY}%) scale(${2 - govS},${govS})` : '';
  }
  let tosiDongu = false;
  function tosiCanlandir() {
    const q = c => d.tosi.querySelector(c);
    tosi.parca = { ys: q('.yz-ys'), yg: q('.yz-yg'), as: q('.yz-as'), ag: q('.yz-ag'), kafa: q('.kafa'), beden: q('.beden') };
    if (tosiDongu) return; tosiDongu = true;
    const dongu = t => { if (!$('oyun').hidden) { tosiPoz(t); kiskacKare(t); } requestAnimationFrame(dongu); };
    requestAnimationFrame(dongu);
  }
  // Kıskaç'ın bacakları: iki yürüme karesi sırayla oynar
  const KISKAC_KARE = ['img/kiskac-y1.png', 'img/kiskac.png', 'img/kiskac-y2.png', 'img/kiskac.png'];
  KISKAC_KARE.forEach(u => { new Image().src = u; });
  let kki = 0, kson = 0;
  function kiskacKare(t) {
    const k = d.kiskac; if (!k) return;
    const hizli = k.classList.contains('kosuyor') || k.classList.contains('sevin');
    const sallaniyor = Math.sin(t / 3000 * Math.PI * 2) ** 2 > .25;
    if (t - kson > (hizli ? 110 : 190) && (hizli || sallaniyor)) { kki = (kki + 1) % 4; k.src = KISKAC_KARE[kki]; kson = t; }
    else if (!hizli && !sallaniyor && kki % 2) { kki = 0; k.src = KISKAC_KARE[1]; }
  }

  /* ---------- çalıştırma ---------- */
  const tasVar = (x, y) => { const t = dunya.taslar.get(`${x},${y}`); return t && t.bolum <= B; };
  function bip(metin) { const [a, c] = px(d.x, d.y); const e = ekle('bip', a, c); e.textContent = metin; setTimeout(() => e.remove(), 1500); }
  async function adim(sure) {
    const nx = d.x + DX[d.yon], ny = d.y + DY[d.yon], ox = d.x, oy = d.y;
    d.tosi.classList.add('yuruyor');
    if (!tasVar(nx, ny)) {
      await anim(220, k => { d.x = ox + DX[d.yon] * .35 * k; d.y = oy + DY[d.yon] * .35 * k; yerlestir(); });
      d.tosi.classList.remove('yuruyor'); d.tosi.classList.add('sendele'); bip('Bip! Taş yok!'); SES.calar('bip');
      await anim(300, k => { d.x = ox + DX[d.yon] * .35 * (1 - k); d.y = oy + DY[d.yon] * .35 * (1 - k); yerlestir(); });
      setTimeout(() => d.tosi.classList.remove('sendele'), 500);
      d.x = ox; d.y = oy; yerlestir(); return false;
    }
    tosi.mod = 'yuru'; tosi.adim++;
    setTimeout(() => SES.calar('adim'), 420 * hiz);
    await anim(sure, k => { tosi.k = k; const q = ilerleme(k); d.x = ox + (nx - ox) * q; d.y = oy + (ny - oy) * q; yerlestir(); }, true);
    tosi.mod = 'dur'; tosi.k = 0;
    d.tosi.classList.remove('yuruyor');
    d.x = nx; d.y = ny;
    if (R.tebesir) { // Tosi'nin kuyruğundaki tebeşir arkasında çizgi bırakır
      const [a, c] = px(ox, oy), yatay = oy === ny;
      const e = ekle('tebesir', a + (yatay ? (nx > ox ? 0 : -H) : -4), c + (yatay ? -4 : (ny > oy ? 0 : -H)));
      e.style.width = (yatay ? H : 8) + 'px'; e.style.height = (yatay ? 8 : H) + 'px';
    }
    return true;
  }
  async function don(yon) {
    const a0 = d.aci, fark = yon === 'sag' ? 90 : -90;
    d.yon = (d.yon + (yon === 'sag' ? 1 : 3)) % 4;
    d.tosi.classList.add('donuyor'); tosi.mod = 'don'; tosi.yon = fark > 0 ? 1 : -1;
    SES.calar('don');
    await anim(750, k => { tosi.k = k; d.aci = a0 + fark * k; yerlestir(); });
    tosi.mod = 'dur'; tosi.k = 0;
    d.tosi.classList.remove('donuyor');
    d.aci = a0 + fark; yerlestir();
  }
  // programı adımlara açar: her adım { kart, li, blok, tur, n }
  function adimlar() {
    const liste = [];
    prog.forEach((k, i) => {
      const li = $('prog').querySelector(`li[data-adres="${i}"]`);
      if (typeof k === 'string') liste.push({ kart: k, li });
      else for (let t = 1; t <= k.tekrar; t++) k.ic.forEach((kk, j) => liste.push({ kart: kk, li: $('prog').querySelector(`li[data-adres="${i}.${j}"]`), blok: li, tur: t, n: k.tekrar }));
    });
    return liste;
  }
  async function calistir() {
    if (calisiyor) return;
    if (!prog.length) { $('lina-balon').textContent = 'Önce deftere birkaç kart ekleyelim!'; return; }
    elGoster(false);
    const b = dunya.bolumler[B], [hx, hy] = b.hedef;
    sifirla(); calisiyor = true; $('calis').disabled = true;
    const liste = adimlar(), tum = [...document.querySelectorAll('#prog li')];
    const temizle = () => { tum.forEach(l => l.classList.remove('simdi')); document.querySelectorAll('#prog .tur').forEach(t => t.textContent = ''); };
    if (prog.some(k => typeof k === 'object' && !k.ic.length)) $('lina-balon').textContent = 'Boş bir Tekrarla bloğu var. İçine kart koymayı unutma!';
    for (let i = 0; i < liste.length; i++) {
      const a = liste[i];
      temizle();
      if (a.li) { a.li.classList.add('simdi'); a.li.scrollIntoView({ block: 'nearest' }); }
      if (a.blok) { a.blok.classList.add('simdi'); a.blok.querySelector('.tur').textContent = `${a.tur}/${a.n} · `; }
      if (a.kart === 'ileri') {
        if (!await adim(1000)) {
          a.li?.classList.add('hata');
          $('lina-balon').innerHTML = `Bu kartta Tosi'nin önünde taş yoktu. Kırmızı karta bak: Tosi o anda <span class="yon">${YON_AD[d.yon]}</span> bakıyordu.`;
          return bitir(false);
        }
      } else await don(a.kart);
      if (d.x === hx && d.y === hy && liste.slice(i + 1).every(k => k.kart !== 'ileri')) break; // hedefte sadece dönüş kaldıysa bitir
      await uyu(220);
    }
    temizle();
    if (d.x === hx && d.y === hy) return bitir(true);
    $('lina-balon').textContent = `Tosi durdu ama ${b.son ? R.odulAd.toLowerCase() : 'deniz camına'} varamadı. Birkaç kart daha mı lazım?`;
    bitir(false);
  }
  function bitir(kazandi) {
    calisiyor = false; $('calis').disabled = false;
    const b = dunya.bolumler[B];
    if (!kazandi) {
      hata++;
      if (hata >= 2) $('ipucu').hidden = false;
      setTimeout(() => { if (!calisiyor) sifirla(); }, 2300);
      return;
    }
    d.hedefler[B].classList.add('alindi'); SES.calar(b.son ? 'odul' : 'cam');
    d.tosi.classList.add('sevin'); d.kiskac.classList.add('sevin');
    setTimeout(() => d.kiskac.classList.remove('sevin'), 1500);
    const n = kartSay(prog), y = n <= b.en ? 3 : n <= b.en + 2 ? 2 : 1;
    const k = bolgeKaydi(R.id);
    k.yildiz[B] = Math.max(k.yildiz[B] || 0, y); k.acik = Math.max(k.acik, Math.min(B + 1, dunya.bolumler.length - 1));
    if (b.son) k.bitti = true;
    kaydet();
    setTimeout(() => { SES.calar('kazan'); [0, 1, 2].forEach(i => i < y && setTimeout(() => SES.yildiz(i), 250 + i * 160)); }, 500);
    $('devam-yildiz').innerHTML = [0, 1, 2].map(i => `<span class="${i < y ? '' : 'bos'}">★</span>`).join('');
    $('devam-yazi').textContent = b.kazan + (y < 3 ? ` (${b.en} kartla da olur!)` : '');
    $('devam-git').textContent = b.son ? `${R.odulAd}! ▶` : 'Yola devam ▶';
    $('devam').hidden = false; bolumDugmeleri(); enerjiCiz(true);
  }
  async function devamEt() {
    $('devam').hidden = true;
    const b = dunya.bolumler[B];
    if (b.son) { odulGoster(); return; }
    calisiyor = true; $('calis').disabled = true;
    d.tosi.classList.remove('sevin');
    // Tosi hedefte değilse (programda fazladan dönüş kalmışsa bile) bulunduğu yerden devam eder
    B++;
    prog = []; programCiz();
    kamera(true);
    await uyu(700);
    await yolAc(B);
    calisiyor = false; $('calis').disabled = false;
    bolumKur();
  }
  function odulGoster() {
    $('odul-ad').textContent = R.odulAd;
    const sira = ['ilk', 'ikinci', 'üçüncü', 'dördüncü'][RI] || '';
    $('odul-yazi').textContent = `Tosi'nin pili doldu ve ${R.odulAd.toLowerCase()} bulundu! Pusulanın ${sira} parçası artık sizde.`;
    $('odul').hidden = false; SES.calar('odul');
  }

  /* ---------- ipucu ---------- */
  function ipucu() {
    const b = dunya.bolumler[B]; if (!b.cozum.length) return;
    const ad = { ileri: 'İleri git', sag: 'Sağa dön', sol: 'Sola dön' };
    const grupla = dizi => { const g = []; for (const k of dizi) { const s = g[g.length - 1]; if (s && s[0] === k) s[1]++; else g.push([k, 1]); } return g.map(([k, n]) => `<b>${ad[k]}${n > 1 ? ' ×' + n : ''}</b>`).join(' → '); };
    const oz = b.ozet, adimSay = o => typeof o === 'string' ? 1 : o.tekrar * o.ic.length;
    ipucuN = Math.min(oz.length, ipucuN + Math.max(1, Math.ceil(oz.length / 4)));
    const parcalar = [], gecici = [];
    const bosalt = () => { if (gecici.length) parcalar.push(grupla(gecici.splice(0))); };
    for (const o of oz.slice(0, ipucuN)) { if (typeof o === 'string') gecici.push(o); else { bosalt(); parcalar.push(`<b>🔁 ${o.tekrar} kez tekrarla [</b>${grupla(o.ic)}<b>]</b>`); } }
    bosalt();
    $('lina-balon').innerHTML = '💡 Benim fikrim: ' + parcalar.join(' → ') + (ipucuN < oz.length ? ' … sonrasını sen bul!' : '');
    // yolu taşlarda parlat
    const n = oz.slice(0, ipucuN).reduce((t, o) => t + adimSay(o), 0);
    let x = d.bas.x, y = d.bas.y, yon = d.bas.yon;
    for (const t of dunya.taslar.values()) t.el.classList.remove('ipucu');
    for (const k of b.cozum.slice(0, n)) {
      if (k === 'sag') yon = (yon + 1) % 4; else if (k === 'sol') yon = (yon + 3) % 4; else { x += DX[yon]; y += DY[yon]; dunya.taslar.get(`${x},${y}`)?.el.classList.add('ipucu'); }
    }
    SES.calar('tik');
  }

  /* ---------- program: dokun-ekle ve sürükle-bırak ----------
     prog öğeleri: 'ileri' | 'sag' | 'sol' | { tekrar: n, ic: [...] } (tek kat; tekrar içinde tekrar yok).
     Adres: [i] ana listede, [i, j] i'inci tekrar bloğunun içinde. */
  let aktifBlok = -1; // dokunulan kartın gireceği tekrar bloğu (-1: ana liste)
  const { kartSay, sikistir } = YOL;
  const listeAl = adres => adres.length ? prog[adres[0]].ic : prog;
  function programCiz() {
    const ol = $('prog'); ol.innerHTML = '';
    if (aktifBlok >= prog.length || typeof prog[aktifBlok] !== 'object') aktifBlok = -1;
    prog.forEach((k, i) => ol.appendChild(satirYap(k, [i])));
    const bb = dunya && dunya.bolumler[B], sinir = bb && (bb.sinir || bb.sinirOto), n = kartSay(prog);
    $('sayac').textContent = sinir ? `${n}/${sinir} kart` : n ? `${n} kart` : '';
    $('sayac').classList.toggle('dolu', !!sinir && n >= sinir);
  }
  function silButon(adres) {
    const x = document.createElement('button'); x.className = 'sil'; x.textContent = '✕'; x.title = 'Sil';
    x.onclick = e => { e.stopPropagation(); if (calisiyor) return; listeAl(adres.slice(0, -1)).splice(adres[adres.length - 1], 1); if (adres.length === 1 && adres[0] === aktifBlok) aktifBlok = -1; programCiz(); sifirla(); SES.calar('sil'); };
    return x;
  }
  function satirYap(k, adres) {
    const li = document.createElement('li'); li.dataset.adres = adres.join('.');
    if (typeof k === 'string') {
      const c = kartEl(k); surukleBagla(c, { kaynak: 'prog', adres, kart: k });
      li.append(c, silButon(adres)); return li;
    }
    // tekrar bloğu
    li.className = 'blok' + (adres[0] === aktifBlok ? ' aktif' : '');
    const bas = document.createElement('div'); bas.className = 'blok-bas';
    const c = kartEl('tekrar'); c.querySelector('span').innerHTML = `<b class="tur"></b>${k.tekrar} kez tekrarla`;
    surukleBagla(c, { kaynak: 'prog', adres, kart: k });
    const eksi = document.createElement('button'), arti = document.createElement('button');
    eksi.className = arti.className = 'sayi'; eksi.textContent = '−'; arti.textContent = '+';
    eksi.onclick = e => { e.stopPropagation(); if (!calisiyor && k.tekrar > 2) { k.tekrar--; programCiz(); sifirla(); SES.calar('tik'); } };
    arti.onclick = e => { e.stopPropagation(); if (!calisiyor && k.tekrar < 9) { k.tekrar++; programCiz(); sifirla(); SES.calar('tik'); } };
    bas.append(c, eksi, arti, silButon(adres));
    bas.onclick = () => { if (calisiyor) return; aktifBlok = aktifBlok === adres[0] ? -1 : adres[0]; programCiz(); };
    const ic = document.createElement('ol'); ic.className = 'ic'; ic.dataset.blok = adres[0];
    k.ic.forEach((kk, j) => ic.appendChild(satirYap(kk, [adres[0], j])));
    li.append(bas, ic); return li;
  }
  function kartEkle(k, hedef = null) {
    if (calisiyor) return;
    const b = dunya.bolumler[B], sinir = b.sinir || b.sinirOto || EN_COK_KART;
    const ek = k === 'tekrar' ? 1 : 1;
    if (kartSay(prog) + ek > sinir) {
      $('lina-balon').innerHTML = sinir < EN_COK_KART ? `Kart hakkımız doldu! (${sinir} kart) <b>Tekrarla</b> kartıyla daha az kartla yapabiliriz.` : 'Defter doldu!';
      SES.calar('bip'); return;
    }
    // hedef: { adres: [] | [i], yer }
    if (!hedef) hedef = aktifBlok >= 0 ? { adres: [aktifBlok], yer: prog[aktifBlok].ic.length } : { adres: [], yer: prog.length };
    if (k === 'tekrar' && hedef.adres.length) hedef = { adres: [], yer: hedef.adres[0] + 1 }; // tekrar içinde tekrar yok
    const oge = k === 'tekrar' ? { tekrar: 2, ic: [] } : k;
    listeAl(hedef.adres).splice(hedef.yer, 0, oge);
    if (k === 'tekrar') aktifBlok = hedef.yer;
    else if (!hedef.adres.length && aktifBlok >= hedef.yer) aktifBlok++;
    programCiz(); sifirla(); SES.calar('kart');
    document.querySelectorAll('#palet .kart').forEach(c => c.classList.remove('yeni'));
    const li = $('prog').querySelector(`li[data-adres="${hedef.adres.concat([hedef.yer]).join('.')}"]`);
    if (li) { li.classList.add('geldi'); li.scrollIntoView({ block: 'nearest' }); }
  }
  let surukle = null;
  function surukleBagla(el, bilgi) {
    el.addEventListener('pointerdown', e => {
      if (calisiyor || e.button > 0) return;
      e.preventDefault();
      surukle = { el, bilgi, x0: e.clientX, y0: e.clientY, basladi: false };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', e => {
      if (!surukle || surukle.el !== el) return;
      if (!surukle.basladi && Math.hypot(e.clientX - surukle.x0, e.clientY - surukle.y0) > 8) surukleBasla(e);
      if (surukle.basladi) surukleTasi(e);
    });
    el.addEventListener('pointerup', e => {
      if (!surukle || surukle.el !== el) return;
      const s = surukle; surukle = null;
      if (!s.basladi) {
        if (s.bilgi.kaynak === 'palet') kartEkle(s.bilgi.kart);
        else if (typeof s.bilgi.kart === 'object') { aktifBlok = aktifBlok === s.bilgi.adres[0] ? -1 : s.bilgi.adres[0]; programCiz(); }
        return;
      }
      surukleBirak(s, e);
    });
    el.addEventListener('pointercancel', () => { if (surukle && surukle.el === el) surukleIptal(); });
  }
  function surukleBasla(e) {
    const s = surukle; s.basladi = true;
    const r = s.el.getBoundingClientRect();
    s.dx = e.clientX - r.left; s.dy = e.clientY - r.top;
    s.hayalet = s.el.cloneNode(true); s.hayalet.classList.add('hayalet');
    s.hayalet.style.width = r.width + 'px'; document.body.appendChild(s.hayalet);
    if (s.bilgi.kaynak === 'prog') s.el.closest('li').classList.add('tasinan');
    s.isaret = document.createElement('li'); s.isaret.className = 'isaret';
    surukleTasi(e);
  }
  // bırakma yeri: imleç bir tekrar bloğunun iç listesindeyse oraya, değilse ana listeye
  function birakmaYeri(e) {
    const ana = $('prog'), r = ana.getBoundingClientRect();
    const blokMu = surukle && (surukle.bilgi.kart === 'tekrar' || typeof surukle.bilgi.kart === 'object');
    let ol = ana, adres = [];
    if (!blokMu) for (const ic of ana.querySelectorAll('li.blok:not(.tasinan) > ol.ic')) {
      const q = ic.getBoundingClientRect();
      if (e.clientX > q.left - 10 && e.clientX < q.right + 10 && e.clientY > q.top - 6 && e.clientY < q.bottom + 4) { ol = ic; adres = [+ic.dataset.blok]; break; }
    }
    const satirlar = [...ol.children].filter(l => !l.classList.contains('isaret') && !l.classList.contains('tasinan'));
    let yer = satirlar.length;
    for (let i = 0; i < satirlar.length; i++) { const q = (satirlar[i].querySelector(':scope > .blok-bas') || satirlar[i]).getBoundingClientRect(); if (e.clientY < q.top + q.height / 2) { yer = i; break; } }
    const icinde = e.clientY > r.top - 30 && e.clientY < r.bottom + 30 && e.clientX > r.left - 40 && e.clientX < r.right + 40;
    return { ol, adres, yer, satirlar, icinde };
  }
  function surukleTasi(e) {
    const s = surukle, ana = $('prog'), r = ana.getBoundingClientRect();
    s.hayalet.style.left = (e.clientX - s.dx) + 'px'; s.hayalet.style.top = (e.clientY - s.dy) + 'px';
    const { ol, yer, satirlar, icinde } = birakmaYeri(e);
    s.isaret.remove();
    s.hayalet.classList.toggle('silinecek', !icinde && s.bilgi.kaynak === 'prog');
    if (icinde) { if (yer < satirlar.length) ol.insertBefore(s.isaret, satirlar[yer]); else ol.appendChild(s.isaret); }
    if (e.clientY > r.bottom - 20) ana.scrollTop += 8; if (e.clientY < r.top + 20) ana.scrollTop -= 8;
  }
  function surukleBirak(s, e) {
    const { adres, yer, icinde } = birakmaYeri(e);
    s.hayalet.remove(); s.isaret.remove();
    if (s.bilgi.kaynak === 'palet') { if (icinde) kartEkle(s.bilgi.kart, { adres, yer }); else programCiz(); return; }
    const kaynak = s.bilgi.adres, liste = listeAl(kaynak.slice(0, -1));
    const oge = liste.splice(kaynak[kaynak.length - 1], 1)[0];
    let hedefAdres = adres;
    // bir blok ana listeden çıkınca sonraki blokların numarası kayar
    if (kaynak.length === 1 && hedefAdres.length && hedefAdres[0] > kaynak[0]) hedefAdres = [hedefAdres[0] - 1];
    if (icinde) listeAl(hedefAdres).splice(yer, 0, oge); else SES.calar('sil'); // defterin dışına bırakılan kart silinir
    aktifBlok = -1;
    programCiz(); sifirla();
  }
  function surukleIptal() { if (surukle?.hayalet) { surukle.hayalet.remove(); surukle.isaret.remove(); } surukle = null; programCiz(); }

  /* ---------- göstergeler ---------- */
  function bolumDugmeleri() {
    const k = bolgeKaydi(R.id);
    $('bolumler').innerHTML = '';
    dunya.bolumler.forEach((_, i) => {
      const s = document.createElement('span'); s.textContent = i + 1;
      const y = k.yildiz[i] || 0;
      s.className = (i === B ? 'aktif ' : '') + (i > k.acik ? 'kapali ' : '') + (y ? 'y' + y : '');
      s.title = i > k.acik ? 'Henüz açılmadı' : `${i + 1}. ${dunya.bolumler[i].ad}`;
      s.onclick = () => { if (!calisiyor && i <= k.acik && i !== B) bolumeGit(i); };
      $('bolumler').appendChild(s);
    });
  }
  function enerjiCiz(dolsun) {
    const k = bolgeKaydi(R.id), n = k.yildiz.filter(Boolean).length, top = dunya.bolumler.length;
    $('e-dolu').style.width = (n / top * 100) + '%'; $('e-sayi').textContent = `${n}/${top}`;
    $('enerji').querySelector('img').src = R.hedef;
    if (dolsun) { $('enerji').classList.remove('dol'); void $('enerji').offsetWidth; $('enerji').classList.add('dol'); }
  }
  function bolumeGit(i) {
    const k = bolgeKaydi(R.id), b = dunya.bolumler[i];
    B = i; d.x = b.bas[0]; d.y = b.bas[1];
    d.yon = k.yon[i] ?? (i === 0 ? R.yon : (YOL.enKisa(dunya, i - 1, ...dunya.bolumler[i - 1].bas, k.yon[i - 1] ?? R.yon)?.sonYon ?? R.yon));
    d.aci = d.yon * 90;
    taslariGoster(i); yerlestir(); kamera(true); bolumKur();
  }

  /* ---------- dışarıya açık ---------- */
  function baslat(ri, bi) {
    RI = ri; R = BOLGELER[ri];
    dunyaKur();
    const k = bolgeKaydi(R.id);
    const i = bi ?? (k.bitti ? 0 : k.acik);
    B = i; const b = dunya.bolumler[i];
    d.x = b.bas[0]; d.y = b.bas[1]; d.yon = i === 0 ? R.yon : (k.yon[i] ?? R.yon); d.aci = d.yon * 90;
    taslariGoster(i); yerlestir();
    requestAnimationFrame(() => kamera(false));
    bolumKur();
  }
  addEventListener('DOMContentLoaded', () => {
    $('calis').onclick = calistir;
    $('bastan').onclick = () => { if (!calisiyor) { prog = []; programCiz(); sifirla(); SES.calar('sil'); } };
    $('devam-git').onclick = devamEt;
    $('devam-tekrar').onclick = () => { $('devam').hidden = true; d.tosi.classList.remove('sevin'); sifirla(); };
    $('ipucu').onclick = ipucu;
    $('o-hiz').onclick = () => { hiz = hiz === 1 ? .5 : 1; $('o-hiz').textContent = hiz === 1 ? '🐢' : '🐇'; $('o-hiz').title = hiz === 1 ? 'Normal hız' : 'Hızlı'; };
  });
  return {
    baslat, kamera: () => kamera(false), kayit: () => kayit, kaydet, bolgeKaydi,
    sifirlaKayit() { kayit = { bolgeler: {} }; kaydet(); },
    test: { get prog() { return prog; }, set prog(v) { prog = v; programCiz(); }, calistir, devamEt, get B() { return B; }, get dunya() { return dunya; }, get d() { return d; } },
  };
})();
