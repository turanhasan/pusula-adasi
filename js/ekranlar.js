/* Ekran akışı: giriş (açılış animasyonu) → hikâye filmi → oyun; ada haritası; bölge sonu ödülü ve ara filmler. */
(() => {
  const $ = id => document.getElementById(id);
  const EKRANLAR = ['giris', 'film', 'harita', 'oyun'];
  const goster = ad => { EKRANLAR.forEach(e => { if (e !== 'film') $(e).hidden = e !== ad; }); };

  // Haritadaki bölgeler (img/harita.jpg üzerinde yüzde konum). veri.js'te olmayan bölgeler "yakında".
  const PINLER = [
    { id: 'sahil', ad: 'Sahil', x: 33, y: 73, resim: 'img/film/f4.jpg', yazi: 'Tosi\'ye yürümeyi ve dönmeyi öğret. Kuzey parçası burada bir yerde!' },
    { id: 'orman', ad: 'Orman', x: 26, y: 40, resim: 'img/film/orman.jpg', yazi: 'Yollar birbirine benziyor. Tosi her dönemeçte başka yöne bakıyor.' },
    { id: 'magara', ad: 'Mağara', x: 48, y: 43, resim: 'img/film/magara.jpg', yazi: 'Duvarlardaki tebeşir desenlerini çiz, taş kapılar açılsın.' },
    { id: 'gemi', ad: 'Batık Gemi', x: 79, y: 51, resim: 'img/film/gemi.jpg', yazi: 'Önün su mu, tahta mı? Tosi karar vermeyi öğrenecek.' },
    { id: 'bulut', ad: 'Bulut Tepesi', x: 70, y: 17, resim: 'img/film/bulut.jpg', yazi: 'Gözlemevi, Hubu ve tarif defteri. Pusulayı tamamla!' },
  ];

  /* ---------- giriş ---------- */
  function girisAc(acilis) {
    goster('giris');
    const g = $('giris');
    g.classList.remove('acilis'); void g.offsetWidth;
    if (acilis) g.classList.add('acilis');
    $('g-perde').style.opacity = acilis ? '' : '0';
    girisKiskac(); girisParilti();
    SES.muzik('kapak');
  }
  document.querySelectorAll('.g-ad span').forEach((s, i) => s.style.setProperty('--i', i));
  let gkZ = null;
  function girisKiskac() {
    const k = $('g-kiskac'), kareler = ['img/kiskac-y1.png', 'img/kiskac.png', 'img/kiskac-y2.png', 'img/kiskac.png'];
    let x = -160, yon = 1, i = 0, son = 0, bekle = 0;
    cancelAnimationFrame(gkZ);
    const adim = t => {
      if ($('giris').hidden) return;
      const W = innerWidth;
      if (bekle > t) { gkZ = requestAnimationFrame(adim); return; }
      x += yon * 1.6;
      if (x > W * .42 && x < W * .42 + 2) { bekle = t + 2600; kiskacKonus(x); } // ortada durup konuşur
      if (x > W + 40) { yon = -1; bekle = t + 3000; }
      if (x < -200) { yon = 1; bekle = t + 4000; }
      if (t - son > 110) { i = (i + 1) % 4; k.src = kareler[i]; son = t; }
      k.style.left = x + 'px';
      gkZ = requestAnimationFrame(adim);
    };
    gkZ = requestAnimationFrame(adim);
  }
  const KISKAC_SOZ = ['Merhaba! Ben Kıskaç!', 'Hadi, Oyna\'ya bas!', 'Adada parçalar var!', 'Tosi seni bekliyor!', 'Yengeçler yan yürür!'];
  let sozI = 0;
  function kiskacKonus(x) {
    const b = $('g-balon'); b.textContent = KISKAC_SOZ[sozI++ % KISKAC_SOZ.length];
    b.style.left = (x + 20) + 'px'; b.classList.remove('gor'); void b.offsetWidth; b.classList.add('gor');
    SES.calar('bip');
  }
  let gpZ = null;
  function girisParilti() {
    const cv = $('g-parilti'), g = cv.getContext('2d'); let p = [];
    cancelAnimationFrame(gpZ);
    const ciz = () => {
      if ($('giris').hidden) return;
      const W = cv.width = cv.clientWidth, H = cv.height = cv.clientHeight;
      if (p.length < 45 && Math.random() < .35) p.push({ x: Math.random() * W, y: H * (.45 + Math.random() * .55), f: 0, h: .015 + Math.random() * .03, r: 1.5 + Math.random() * 3 });
      g.clearRect(0, 0, W, H);
      for (const s of p) {
        s.f += s.h; const a = Math.sin(s.f * Math.PI);
        g.save(); g.translate(s.x, s.y); g.globalAlpha = Math.max(0, a); g.fillStyle = '#fff6d0';
        g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, 0); g.lineTo(s.r * .7, s.r * .7); g.lineTo(0, s.r * 3.2); } g.fill(); g.restore();
      }
      p = p.filter(s => s.f < 1);
      gpZ = requestAnimationFrame(ciz);
    };
    gpZ = requestAnimationFrame(ciz);
  }

  /* ---------- oyun ---------- */
  function oyunaGir(ri, bi) {
    goster('oyun');
    OYUN.baslat(ri, bi);
    SES.muzik(BOLGELER[ri].id);
  }
  function oyna() {
    SES.calar('tik');
    const k = OYUN.kayit();
    if (!k.film) { filmOynat('giris', () => { k.film = true; OYUN.kaydet(); oyunaGir(0, 0); }); return; }
    const son = k.son || { bolge: 0 };
    const R = BOLGELER[son.bolge];
    if (R && OYUN.bolgeKaydi(R.id).bitti && !BOLGELER[son.bolge + 1]) { haritaAc(); return; }
    oyunaGir(son.bolge);
  }
  function filmOynat(ad, sonra) { SES.muzik('film'); FILM.oynat(FILMLER[ad], sonra); }

  /* ---------- harita ---------- */
  function haritaAc(vurgu) {
    goster('harita'); SES.muzik('harita');
    const k = OYUN.kayit();
    const durum = PINLER.map((p, i) => {
      const veri = BOLGELER.findIndex(b => b.id === p.id);
      const oncekiBitti = i === 0 || OYUN.bolgeKaydi(PINLER[i - 1].id).bitti;
      return { ...p, veri, acik: oncekiBitti, kayit: OYUN.bolgeKaydi(p.id) };
    });
    const simdi = durum.filter(p => p.acik).pop();
    $('h-pinler').innerHTML = '';
    durum.forEach(p => {
      const b = document.createElement('button');
      b.className = 'pin' + (p.acik ? '' : ' kilitli') + (p === simdi ? ' simdi' : '');
      b.style.left = p.x + '%'; b.style.top = p.y + '%';
      const toplam = p.veri >= 0 ? BOLGELER[p.veri].bolumler.length : 20;
      const yildiz = p.kayit.yildiz.reduce((t, y) => t + (y || 0), 0);
      b.innerHTML = `<span class="p-tabela">${p.ad}${p.acik && p.veri >= 0 ? `<span class="p-yildiz">★ ${yildiz}/${toplam * 3}</span>` : ''}</span><span class="p-ayak"></span>` +
        (p === simdi ? '<img class="p-tosi" src="img/tosi.png" alt="">' : '');
      b.onclick = () => pinKart(p);
      $('h-pinler').appendChild(b);
    });
    // noktalı yol
    const pt = p => `${p.x * 16},${p.y * 9}`;
    let yol = '';
    for (let i = 1; i < durum.length; i++) {
      const a = durum[i - 1], c = durum[i], mx = (a.x + c.x) / 2 * 16, my = (a.y + c.y) / 2 * 9 + 40;
      yol += `<path class="${c.acik ? 'acik' : ''}" d="M${pt(a)} Q${mx},${my} ${pt(c)}"/>`;
    }
    $('h-yol').innerHTML = ""; // haritada yol zaten çizili
    $('h-pusula').innerHTML = 'Pusula ' + PINLER.slice(0, 4).map(p => `<img src="img/parca.png" class="${OYUN.bolgeKaydi(p.id).bitti ? '' : 'yok'}" alt="">`).join('');
    $('h-kart').hidden = true;
    if (vurgu) setTimeout(() => pinKart(durum.find(p => p.id === vurgu)), 600);
  }
  function pinKart(p) {
    SES.calar('tik');
    const kart = $('h-kart');
    let dugme = '';
    if (!p.acik) dugme = '<p><b>🔒 Önce önceki bölgeyi bitir.</b></p>';
    else if (p.veri < 0) dugme = '<p><b>🛠️ Bu bölge yapım aşamasında. Çok yakında!</b></p>';
    else {
      const bitti = p.kayit.bitti, acik = p.kayit.acik;
      dugme = `<div class="dugmeler"><button class="dg calis" id="hk-git">${bitti ? 'Yeniden oyna ▶' : acik ? `Devam et (${acik + 1}. bölüm) ▶` : 'Başla ▶'}</button><button class="dg bastan" id="hk-kapat">✕</button></div>`;
    }
    kart.innerHTML = `<img src="${p.resim}" alt="" onerror="this.style.display='none'"><h3>${p.ad}</h3><p>${p.yazi}</p>${dugme}`;
    kart.hidden = false;
    const git = $('hk-git'); if (git) git.onclick = () => { kart.hidden = true; oyunaGir(p.veri, p.kayit.bitti ? 0 : undefined); };
    const kapat = $('hk-kapat'); if (kapat) kapat.onclick = () => { kart.hidden = true; };
    if (!git) kart.onclick = () => { kart.hidden = true; };
    else kart.onclick = null;
  }

  /* ---------- bölge sonu ---------- */
  $('odul-tamam').onclick = () => {
    $('odul').hidden = true;
    const k = OYUN.kayit(), R = BOLGELER[k.son?.bolge ?? 0];
    const film = { sahil: 'sahilSonu', orman: 'ormanSonu', magara: 'magaraSonu' }[R.id];
    const sonra = () => haritaAc(PINLER[PINLER.findIndex(p => p.id === R.id) + 1]?.id);
    if (film) filmOynat(film, sonra); else sonra();
  };

  /* ---------- düğmeler ---------- */
  $('g-oyna').onclick = oyna;
  $('g-film').onclick = () => { SES.calar('tik'); filmOynat('giris', () => { OYUN.kayit().film = true; OYUN.kaydet(); girisAc(false); }); };
  $('g-harita').onclick = () => haritaAc();
  $('h-geri').onclick = () => girisAc(false);
  $('o-harita').onclick = () => haritaAc();
  const sesDugme = () => { const s = SES.acik ? '🔊' : '🔇'; $('g-ses').textContent = s; $('o-ses').textContent = s; };
  $('g-ses').onclick = $('o-ses').onclick = () => { SES.degistir(); sesDugme(); };
  sesDugme();
  let sifirOnay = 0;
  $('g-sifirla').onclick = () => {
    if (Date.now() - sifirOnay < 3000) { OYUN.sifirlaKayit(); $('g-sifirla').textContent = '✓'; setTimeout(() => { $('g-sifirla').textContent = '↺'; }, 1500); sifirOnay = 0; return; }
    sifirOnay = Date.now(); $('g-sifirla').textContent = '?'; $('g-sifirla').title = 'Tüm ilerleme silinsin mi? Onay için tekrar bas.';
    setTimeout(() => { if (sifirOnay && Date.now() - sifirOnay >= 2900) { $('g-sifirla').textContent = '↺'; $('g-sifirla').title = 'Yeni oyun'; } }, 3000);
  };

  /* ---------- başlangıç ---------- */
  const h = location.hash;
  if (h.startsWith('#test')) {
    // #test → Sahil'in 20 bölümünü en kısa çözümlerle oynar, başlıkta yıldızları yazar
    const ri = +(h.split('-')[1] || 0);
    window.HIZLI = true; OYUN.sifirlaKayit(); goster('oyun'); OYUN.baslat(ri, 0);
    (async () => {
      const T = OYUN.test, n = T.dunya.bolumler.length;
      for (let i = 0; i < n; i++) {
        const b = T.dunya.bolumler[i];
        T.prog = JSON.parse(JSON.stringify(b.ozet)); await T.calistir();
        if (i < n - 1) await T.devamEt();
      }
      const k = OYUN.bolgeKaydi(BOLGELER[ri].id);
      document.title = 'TEST ' + k.yildiz.join('') + (k.bitti ? ' BITTI' : '');
    })();
  } else if (h === '#harita') haritaAc();
  else if (h.startsWith('#oyun')) oyunaGir(+(h.split('-')[1] || 0), h.split('-')[2] === undefined ? undefined : +h.split('-')[2]);
  else if (h === '#film') filmOynat('giris', () => girisAc(false));
  else if (h === '#sahilsonu') filmOynat('sahilSonu', () => haritaAc('orman'));
  else kapiAc();

  /* ---------- kapı: dokun (sesin açılması için) → YaHaTu Game Studio → açılış ---------- */
  function kapiAc() {
    const k = $('kapi'); k.hidden = false; goster('');
    let gordu = false; try { gordu = !!sessionStorage.getItem('pusula-studyo'); } catch (e) {}
    k.onclick = () => {
      k.onclick = null; SES.calar('tik');
      const bitir = () => { k.classList.add('bitti'); girisAc(true); setTimeout(() => { k.hidden = true; k.classList.remove('bitti', 'studyo'); }, 650); };
      if (gordu) { bitir(); return; }
      try { sessionStorage.setItem('pusula-studyo', '1'); } catch (e) {}
      k.classList.add('studyo'); k.appendChild($('studio-sablon').content.cloneNode(true));
      setTimeout(() => SES.calar('odul'), 2300);
      const z = setTimeout(bitir, 4000);
      k.onclick = () => { clearTimeout(z); k.onclick = null; bitir(); };
    };
  }
})();
