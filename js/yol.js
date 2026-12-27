/* Yol kurucu ve en kısa çözüm (tarayıcıda window.YOL, Node'da module.exports). */
(function (g) {
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const HARF = { U: 0, R: 1, D: 2, L: 3 };
  const anahtar = (x, y) => `${x},${y}`;

  // Bölge verisinden taşları, hedefleri ve bölüm başlangıçlarını kurar.
  // b.yol bir dizi ya da aday dizileri listesi olabilir; her aday ve aşağı-yukarı aynası denenir,
  // sınır içinde kalan, eski taşlara değmeyen ilk şekil seçilir.
  const AYNA = { U: 'D', D: 'U', L: 'L', R: 'R' };
  const aynala = s => [...s].map(h => AYNA[h]).join('');
  function dene(taslar, i, x, y, b, yol, kollar) {
    const uyari = [], yeni = new Map(), bas = [x, y], ana = [[x, y]]; let komsu = 0;
    const koy = (px, py, kol) => {
      if (py < 2 || py > 7) uyari.push(`satır sınırı dışında: ${px},${py}`);
      if (px < 1) uyari.push(`sütun sınırı dışında: ${px},${py}`);
      const k = anahtar(px, py);
      const eski = taslar.get(k);
      if (eski && !(px === bas[0] && py === bas[1])) {
        if (kol) uyari.push(`kol eski bir taşa değiyor: ${px},${py}`);
        else if (!b.eskiYol) uyari.push(`yol eski bir taşın üstünden geçiyor: ${px},${py}`);
      }
      if (!eski && !yeni.has(k)) yeni.set(k, { x: px, y: py, bolum: i });
    };
    for (const h of yol) { x += DX[HARF[h]]; y += DY[HARF[h]]; koy(x, y); ana.push([x, y]); }
    for (const [s, kyol] of kollar) {
      let [kx, ky] = ana[s] || ana[0];
      for (const h of kyol) { kx += DX[HARF[h]]; ky += DY[HARF[h]]; koy(kx, ky, true); }
    }
    // yeni taşlar eski bölümlerin taşlarına (başlangıç taşı dışında) değmemeli: istenmeyen kısa yol açar
    for (const t of yeni.values()) for (let d = 0; d < 4; d++) {
      const k = taslar.get(anahtar(t.x + DX[d], t.y + DY[d]));
      if (k && !(k.x === bas[0] && k.y === bas[1]) && !(b.eskiYol && ana.some(([ax, ay]) => ax === k.x && ay === k.y)))
        komsu++;
    }
    return { uyari, komsu, yeni, bas, hedef: [x, y], ana, yol, kollar, ayna: false };
  }
  function varyantlar(yol) {
    const parcalar = []; for (const h of yol) { const s = parcalar[parcalar.length - 1]; if (s && s[0] === h) s[1]++; else parcalar.push([h, 1]); }
    const fark = [0, -1, 1, -2, 2], sonuc = [];
    const n = parcalar.length, sinir = Math.min(n, 6);
    const gez = (i, acc, sapma) => {
      if (i === sinir) { const s = acc.concat(parcalar.slice(sinir)).map(([h, l]) => h.repeat(l)).join(''); if (s !== yol) sonuc.push([sapma, s]); return; }
      for (const f of fark) { const l = parcalar[i][1] + f; if (l >= 1) gez(i + 1, acc.concat([[parcalar[i][0], l]]), sapma + Math.abs(f)); }
    };
    gez(0, [], 0);
    return sonuc.sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }
  // en kısa kart sayısı (yürünebilir taş kümesiyle), bulunamazsa Infinity
  function bfs(yuru, x, y, yon, hx, hy) {
    const gor = new Map([[`${x},${y},${yon}`, 0]]), q = [[x, y, yon]];
    while (q.length) {
      const [cx, cy, cd] = q.shift(), g = gor.get(`${cx},${cy},${cd}`);
      if (cx === hx && cy === hy) return { n: g, yon: cd };
      const ad = [[cx, cy, (cd + 1) % 4], [cx, cy, (cd + 3) % 4]];
      if (yuru(cx + DX[cd], cy + DY[cd])) ad.push([cx + DX[cd], cy + DY[cd], cd]);
      for (const [nx, ny, nd] of ad) { const k = `${nx},${ny},${nd}`; if (!gor.has(k)) { gor.set(k, g + 1); q.push([nx, ny, nd]); } }
    }
    return { n: Infinity, yon };
  }
  // kısa yol denetimi: eski taşlar bölümü kısaltıyorsa aday geçersiz
  function kisaYolVar(taslar, r, b, yon) {
    // yan yolu olmayan bölümde ölçü asıl yoldur (yol kendi içinde de kısa yol açmasın); yan yollu bölümde bölümün kendi taşları
    const kendi = (b.kollar || []).length ? new Set([...r.yeni.keys(), anahtar(...r.bas), ...r.ana.map(([x, y]) => anahtar(x, y))]) : new Set(r.ana.map(([x, y]) => anahtar(x, y)));
    const tum = k => taslar.has(k) || r.yeni.has(k);
    const a = bfs((x, y) => tum(anahtar(x, y)), ...r.bas, yon, ...r.hedef);
    const k = bfs((x, y) => kendi.has(anahtar(x, y)) && tum(anahtar(x, y)), ...r.bas, yon, ...r.hedef);
    r.sonYon = k.yon;
    return a.n < k.n;
  }
  function adaylariAl(b, duzen, dongu) {
    const temel = Array.isArray(b.yol) ? b.yol : [b.yol], ilk = temel[0];
    const liste = [];
    if (duzen) liste.push({ yol: duzen.yol, ayna: duzen.ayna });
    for (const c of temel) { liste.push({ yol: c, ayna: false }); if (!b.sabit) liste.push({ yol: aynala(c), ayna: true }); }
    if (!b.sabit && !dongu) for (const c of temel) for (const v of varyantlar(c).slice(0, 40)) liste.push({ yol: v, ayna: false }, { yol: aynala(v), ayna: true });
    const gorulen = new Set();
    return liste.filter(a => { const k = a.yol + a.ayna; if (gorulen.has(k)) return false; gorulen.add(k); return true; })
      .map(a => ({ ...a, kollar: (b.kollar || []).map(([s, k]) => [Math.min(a.yol.length - 1, Math.round(s * a.yol.length / ilk.length)), a.ayna ? aynala(k) : k]) }));
  }
  // Bütün bölümleri sırayla yerleştirir; bir bölüme yer kalmazsa önceki bölümün başka şeklini dener (geri izleme).
  function kur(R, duzen = (g.DUZEN || {})[R.id], sinir = 5000) {
    const taslar = new Map(), secim = [];
    let deneme = 0;
    const yerlestir = (i, x, y, yon) => {
      if (i === R.bolumler.length) return true;
      const b = R.bolumler[i], gecerli = [];
      adaylariAl(b, duzen && duzen[i], R.dongu).forEach((a, sira) => {
        const r = dene(taslar, i, x, y, b, a.yol, a.kollar); r.ayna = a.ayna;
        if (r.uyari.length) return;
        if (kisaYolVar(taslar, r, b, yon)) return;
        // tasarıma yakınlık + yolun ortada bitmesi (sonraki bölümlere yer kalsın) + sağa ilerleme
        const [hx, hy] = r.hedef, sagda = Math.max(...[...r.yeni.values()].map(t => t.x), hx) - hx;
        r.puan = (duzen && sira === 0 ? -1e6 : 0) + sira * .6 + Math.abs(hy - 4.5) * 3 + sagda * 2 + r.komsu * 6;
        gecerli.push(r);
      });
      gecerli.sort((p, q) => p.puan - q.puan);
      for (const r of gecerli.slice(0, 4)) {
        if (++deneme > sinir) return false;
        for (const [k, t] of r.yeni) taslar.set(k, t);
        secim[i] = r;
        if (yerlestir(i + 1, ...r.hedef, r.sonYon)) return true;
        for (const k of r.yeni.keys()) taslar.delete(k);
      }
      return false;
    };
    if (!yerlestir(0, ...R.bas, R.yon)) {
      // geçerli bir düzen bulunamadı: açgözlü yerleştir, uyarılarla
      taslar.clear(); let [x, y] = R.bas, yon = R.yon;
      R.bolumler.forEach((b, i) => {
        let en = null;
        adaylariAl(b, duzen && duzen[i], R.dongu).forEach((a, sira) => {
          const r = dene(taslar, i, x, y, b, a.yol, a.kollar); r.ayna = a.ayna;
          if (kisaYolVar(taslar, r, b, yon)) r.uyari.push('eski taşlar kısa yol açıyor');
          const [hx, hy] = r.hedef;
          r.puan = r.uyari.length * 1000 + sira * .6 + Math.abs(hy - 4.5) * 3 + r.komsu * 6;
          if (!en || r.puan < en.puan) en = r;
        });
        for (const [k, t] of en.yeni) taslar.set(k, t); secim[i] = en; [x, y] = en.hedef; yon = en.sonYon ?? yon;
      });
    }
    const bolumler = R.bolumler.map((b, i) => ({ ...b, bas: secim[i].bas, hedef: secim[i].hedef, uyari: secim[i].uyari, komsu: secim[i].komsu, ana: secim[i].ana, secilenYol: secim[i].yol, ayna: secim[i].ayna }));
    return { taslar, bolumler };
  }

  // Bölüm i'de (x,y,yon) başlangıcından hedefe en kısa kart dizisi (genişlik öncelikli arama).
  function enKisa(dunya, i, x, y, yon) {
    const b = dunya.bolumler[i], [hx, hy] = b.hedef;
    const yuru = (px, py) => { const t = dunya.taslar.get(anahtar(px, py)); return t && t.bolum <= i; };
    const bas = `${x},${y},${yon}`, onceki = new Map([[bas, null]]), kuyruk = [[x, y, yon]];
    while (kuyruk.length) {
      const [cx, cy, cd] = kuyruk.shift();
      if (cx === hx && cy === hy) {
        const prog = []; let k = `${cx},${cy},${cd}`;
        while (onceki.get(k)) { const [o, kart] = onceki.get(k); prog.unshift(kart); k = o; }
        return { prog, sonYon: cd };
      }
      const simdi = `${cx},${cy},${cd}`;
      const adaylar = [['sag', cx, cy, (cd + 1) % 4], ['sol', cx, cy, (cd + 3) % 4]];
      if (yuru(cx + DX[cd], cy + DY[cd])) adaylar.unshift(['ileri', cx + DX[cd], cy + DY[cd], cd]);
      for (const [kart, nx, ny, nd] of adaylar) {
        const k = `${nx},${ny},${nd}`;
        if (!onceki.has(k)) { onceki.set(k, [simdi, kart]); kuyruk.push([nx, ny, nd]); }
      }
    }
    return null;
  }

  // Düz bir kart dizisini "tekrar" bloklarıyla en az karta sıkıştırır (tek kat döngü).
  const kartSay = p => p.reduce((t, k) => t + (typeof k === 'string' ? 1 : 1 + k.ic.length), 0);
  function sikistir1(s) {
    const n = s.length, f = Array(n + 1).fill(Infinity), geri = Array(n + 1); f[0] = 0;
    for (let i = 1; i <= n; i++) {
      if (f[i - 1] + 1 < f[i]) { f[i] = f[i - 1] + 1; geri[i] = [i - 1, s[i - 1]]; }
      for (let L = 1; L <= 12; L++) for (let k = 2; k * L <= i; k++) {
        const j = i - k * L, p = s.slice(j, j + L);
        let ayni = true;
        for (let t = 1; t < k && ayni; t++) for (let q = 0; q < L; q++) if (s[j + t * L + q] !== p[q]) { ayni = false; break; }
        if (ayni && f[j] + 1 + L < f[i]) { f[i] = f[j] + 1 + L; geri[i] = [j, { tekrar: k, ic: p }]; }
      }
    }
    const prog = []; for (let i = n; i > 0; i = geri[i][0]) prog.unshift(geri[i][1]);
    return prog;
  }
  // hedefte fazladan dönüş zararsızdır: sona bir dönüş eklemek deseni tamamlıyorsa onu da dene
  function sikistir(s) {
    let en = sikistir1(s);
    for (const son of [['sag'], ['sol'], ['sag', 'sag']]) { const p = sikistir1(s.concat(son)); if (kartSay(p) < kartSay(en)) en = p; }
    return en;
  }

  const YOL = { kur, enKisa, sikistir, kartSay, DX, DY };
  g.YOL = YOL;
  if (typeof module !== 'undefined') module.exports = YOL;
})(typeof window !== 'undefined' ? window : globalThis);
