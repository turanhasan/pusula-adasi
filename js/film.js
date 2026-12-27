/* Hikâye filmi: hareketli çizgi roman. Her sahne bir resim + üstünde hareket eden katmanlar.
   Her replik kamerayı kendi hedefine götürür: kam: [merkezX%, merkezY%, yakınlık].
   Katman: { src | tur, x, y, w (sahnenin %'si), anim, gec (sn), z }.
   Sahne: gecis 'karart' | 'beyaz' | 'kay' (varsayılan yumuşak geçiş), efekt [...], ses, son: 'baslik'.
   Konuşmalar şimdilik yazı; gerçek sesler kaydedilince her satıra ses: 'ses/...mp3' eklenecek. */
window.FILMLER = {
  giris: [
    { img: 'img/film/f1.jpg', kam0: [50, 50, 1.08], efekt: ['parilti', 'sallan', 'marti'], ses: 'dalga', yazilar: [
      { kim: '', metin: 'Güneşli bir sabah Lina ve Babası küçük yelkenlileriyle denize açıldı.', kam: [55, 45, 1.02] },
      { kim: 'lina', metin: 'Baba, bak! Deniz pırıl pırıl!', kam: [30, 40, 1.35] },
      { kim: 'baba', metin: 'Bugün deniz tam bizim için, Lina. Dümen bende, gözcülük sende!', kam: [62, 42, 1.32] }] },
    { img: 'img/film/f2-plaka.jpg', yedek: 'img/film/f2.jpg', gecis: 'karart', kam0: [50, 40, 1.2], efekt: ['yagmur', 'simsek', 'sis', 'sars'], ses: 'gok',
      katman: [{ src: 'img/tekne.png', x: 52, y: 62, w: 24, anim: 'k-firtina' }, { tur: 'kopuk', x: 50, y: 88, w: 120, anim: 'k-kopuk' }], yazilar: [
      { kim: '', metin: 'Ama öğleden sonra gökyüzü karardı. Sis ve fırtına her yeri kapladı.', kam: [50, 45, 1.05] },
      { kim: 'baba', metin: 'Sıkı tutun Lina! Dalgalar büyüyor!', kam: [52, 60, 1.45] }] },
    { img: 'img/film/f3.jpg', kam0: [50, 50, 1.04], efekt: ['yagmur', 'sallan'], katman: [{ tur: 'girdap', x: 49, y: 47, w: 16, anim: 'k-girdap' }], yazilar: [
      { kim: 'lina', metin: 'Baba! Pusulam durmadan dönüyor! Hangi yöne gideceğiz?', kam: [47, 48, 1.5] },
      { kim: '', metin: 'Bütün gece dalgalar tekneyi bilinmeyen bir yere sürükledi…', kam: [50, 40, 1.0] }] },
    { img: 'img/film/f4.jpg', gecis: 'beyaz', kam0: [50, 50, 1.15], efekt: ['parilti', 'sis', 'marti'], ses: 'dalga',
      katman: [{ tur: 'yildiz', x: 53, y: 82, w: 7, anim: 'k-parla', gec: 6 }], yazilar: [
      { kim: '', metin: 'Sabah olduğunda haritada olmayan bir adanın kıyısındaydılar.', kam: [50, 45, 1.02] },
      { kim: 'baba', metin: 'Herkes iyi mi? Teknemiz biraz yaralanmış ama onu onarabilirim.', kam: [80, 45, 1.4] },
      { kim: 'lina', metin: 'Baba, şuraya bak! Kumda bir şey parlıyor!', kam: [38, 62, 1.35] }] },
    { img: 'img/film/parilti.jpg', gecis: 'kay', kam0: [50, 50, 1.02], efekt: ['parilti'], ses: 'cam',
      katman: [{ tur: 'yildiz', x: 50, y: 52, w: 14, anim: 'k-parla' }], yazilar: [
      { kim: '', metin: 'Lina kumu yavaşça eşeledi. Altından pırıl pırıl pirinç bir kabuk çıktı!', kam: [50, 55, 1.25] }] },
    { img: 'img/film/uyanis.jpg', kam0: [50, 50, 1.25], efekt: ['parilti'],
      katman: [{ tur: 'isik', x: 48, y: 42, w: 34 }], yazilar: [
      { kim: '', metin: 'Bu eski bir robot kaplumbağaydı! Fırtınadan beri kumun altında uyuyordu.', kam: [50, 50, 1.05] },
      { kim: 'tosi', metin: 'Bip… bip?', olay: 'isik', kam: [40, 48, 1.5] },
      { kim: 'lina', metin: 'Merhaba küçük kaplumbağa! Sana Tosi diyeceğim.', kam: [66, 38, 1.4] }] },
    { img: 'img/film/f5.jpg', gecis: 'karart', kam0: [50, 55, 1.2], efekt: ['parilti', 'simsek'],
      katman: [0, 1, 2, 3].map(i => ({ src: 'img/parca.png', x: 50, y: 58, w: 6, anim: 'k-savrul k-s' + i, gec: 1.2 + i * .35 })), yazilar: [
      { kim: '', metin: 'Tosi\'nin sırtı, adanın büyük pusulasıydı. Ama fırtına dört parçasını adanın dört bir yanına savurmuştu.', kam: [50, 50, 1.0] },
      { kim: '', metin: 'Parçalar olmadan Tosi yolu bilemez. Yalnızca kendi önünü bilir: ileri git, sağa dön, sola dön.', kam: [50, 60, 1.18] }] },
    { img: 'img/film/f6.jpg', kam0: [50, 50, 1.05], efekt: ['parilti'], ses: 'telsiz',
      katman: [{ tur: 'dalga', x: 69, y: 30, w: 12, anim: 'k-telsiz' }], yazilar: [
      { kim: 'baba', metin: 'Ben tekneyi onarırken sen Tosi\'yle parçaları bul. Bu telsizle hep konuşuruz.', kam: [72, 42, 1.3] },
      { kim: 'lina', metin: 'Tamam baba! Pusula tamamlanınca sis dağılır, eve dönüş yolunu görürüz!', kam: [28, 45, 1.3] }] },
    { img: 'img/film/yola-cikis.jpg', yedek: 'img/kapak.jpg', gecis: 'beyaz', kam0: [50, 60, 1.3], efekt: ['parilti', 'marti'], son: 'baslik', yazilar: [
      { kim: '', metin: 'Ve macera başladı…', kam: [50, 45, 1.0] }] },
  ],
  sahilSonu: [
    { img: 'img/film/o1.jpg', kb: [[0, 0, 1.04], [0, 1, 1.16]], efekt: ['parilti'], ses: 'odul', yazilar: [
      { kim: '', metin: 'Lina Kuzey parçasını Tosi\'nin kabuğuna yerleştirdi. Tık! Pusulanın kuzeyi ışıl ışıl parladı.' },
      { kim: 'tosi', metin: 'Bip bip biiiip!' },
      { kim: 'baba', metin: 'Lina! Işığı buradan bile görüyorum. Aferin size!' },
      { kim: 'baba', metin: 'Bu sahilde Tosi\'ye kendi gözünden yön vermeyi öğrendin. Sağı ve solu hep ona göre düşündün.' }] },
    { img: 'img/film/o2.jpg', kb: [[-1, 0, 1.03], [1, -1, 1.15]], efekt: ['parilti'], yazilar: [
      { kim: 'kiskac', metin: 'Bir sonraki parça şu ormanın içinde parlıyor! Ben de geliyorum!' },
      { kim: 'lina', metin: 'Orman çok büyük… ama Tosi\'yle her yolu buluruz.' }] },
    { img: 'img/film/orman.jpg', kb: [[0, 0, 1.03], [0, -2, 1.18]], efekt: ['sis', 'yesil'], yazilar: [
      { kim: '', metin: 'Ormanda ağaçlar gökyüzünü kapatır, yollar birbirine benzer. Tosi her dönemeçte başka bir yöne bakacak.' },
      { kim: '', metin: 'Orman yolu seni bekliyor…' }] },
  ],
  ormanSonu: [
    { img: 'img/film/o1.jpg', kb: [[0, 1, 1.16], [0, 0, 1.04]], efekt: ['parilti'], ses: 'odul', yazilar: [
      { kim: '', metin: 'Doğu parçası da Tosi\'nin kabuğuna oturdu. Artık pusulanın iki parçası parlıyor!' },
      { kim: 'tosi', metin: 'Bip bip! Bip bip!' },
      { kim: 'baba', metin: 'Lina, ormanda Tosi kaç kez başka yöne baktı, sen hep doğru yönü buldun. Gurur duyuyorum!' }] },
    { img: 'img/film/magara.jpg', kb: [[0, 0, 1.04], [0, 1, 1.16]], efekt: ['sis', 'parilti'], yazilar: [
      { kim: 'kiskac', metin: 'Şu tepedeki mağaraya bakın! İçeriden mavi bir ışık geliyor!' },
      { kim: '', metin: 'Mağaranın duvarlarında eski tebeşir desenleri var. Tosi aynı desenleri çizince taş kapılar açılacak…' },
      { kim: '', metin: 'Mağara seni bekliyor…' }] },
  ],
  magaraSonu: [
    { img: 'img/film/o1.jpg', kb: [[1, 0, 1.06], [-1, 1, 1.16]], efekt: ['parilti'], ses: 'odul', yazilar: [
      { kim: '', metin: 'Güney parçası da yerine oturdu. Pusulanın üç parçası şimdi pırıl pırıl!' },
      { kim: 'baba', metin: 'Lina, mağarada aynı hareketleri tekrar tekrar yaptırdın. Buna döngü diyoruz!' },
      { kim: 'lina', metin: 'Döngü! Bir kez yazıp çok kez çalıştırmak!' }] },
    { img: 'img/film/gemi.jpg', kb: [[0, 0, 1.04], [1, 0, 1.15]], efekt: ['parilti'], ses: 'dalga', yazilar: [
      { kim: 'kiskac', metin: 'Koyda kocaman eski bir gemi var! Benim akrabalarım orada yaşıyor!' },
      { kim: '', metin: 'Batık geminin tahtaları ile dalgalar arasında Tosi karar vermeyi öğrenecek: önü su mu, tahta mı?' },
      { kim: '', metin: 'Batık Gemi yolu çok yakında açılacak!' }] },
  ],
};


window.FILM = (() => {
  const $ = id => document.getElementById(id);
  const ADLAR = { lina: 'Lina', baba: 'Baba', kiskac: 'Kıskaç', tosi: 'Tosi', hubu: 'Hubu' };
  const YUZLER = { lina: 'img/lina.png', baba: 'img/baba.png', tosi: 'img/tosi.png', kiskac: 'img/kiskac.png' };
  let sahneler = [], si = 0, yi = 0, bitti = null, zaman = null, efektler = [], parcacik = [], cizen = null, simsekZ = null;
  let kamEl = null, kamAnim = null, yaziZ = null, yaziyor = false, sonKart = false;
  const sure = m => Math.max(2600, m.length * 55 + 1500);
  const uyku = ms => new Promise(r => setTimeout(r, ms));

  // kamera: [merkezX, merkezY, yakınlık] → transform (kenar görünmesin diye sınırlı)
  function kamDonustur([cx, cy, s]) {
    const sin = (s - 1) * 50;
    const tx = Math.max(-sin, Math.min(sin, -(cx - 50) * s)), ty = Math.max(-sin, Math.min(sin, -(cy - 50) * s));
    return `translate(${tx}%,${ty}%) scale(${s})`;
  }
  function kameraGit(hedef, ms) {
    if (!kamEl || !hedef) return;
    const simdi = getComputedStyle(kamEl).transform;
    if (kamAnim) { kamAnim.cancel(); kamAnim = null; }
    kamAnim = kamEl.animate([{ transform: simdi === 'none' ? kamDonustur([50, 50, 1]) : simdi }, { transform: kamDonustur(hedef) }],
      { duration: ms, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
  }

  function katmanYap(k) {
    let el;
    if (k.src) { el = new Image(); el.src = k.src; el.onerror = () => el.remove(); }
    else { el = document.createElement('div'); el.className = 'f-' + k.tur; if (k.tur === 'dalga') el.innerHTML = '<i></i><i></i><i></i>'; }
    el.classList.add('f-katman', ...(k.anim || '').split(' ').filter(Boolean));
    el.style.left = k.x + '%'; el.style.top = k.y + '%'; el.style.width = k.w + '%';
    if (k.gec) el.style.animationDelay = k.gec + 's';
    if (k.z) el.style.zIndex = k.z;
    return el;
  }

  function oynat(liste, sonra) {
    sahneler = liste; si = 0; yi = -1; bitti = sonra; sonKart = false;
    $('film').hidden = false; $('f-sahne').innerHTML = ''; $('f-son').classList.remove('gor');
    $('f-ilerleme').innerHTML = liste.map(() => '<i></i>').join('');
    efektBasla();
    sahneGoster(0);
  }
  function sahneGoster(i) {
    si = i; yi = -1;
    const s = sahneler[i];
    [...$('f-ilerleme').children].forEach((e, k) => e.classList.toggle('on', k <= i));
    const gecis = s.gecis || '';
    const perde = $('f-perde');
    perde.className = 'f-perde' + (gecis === 'karart' ? ' kara' : gecis === 'beyaz' ? ' beyaz' : '');
    const kur = () => {
      const kare = document.createElement('div'); kare.className = 'f-kare' + (gecis === 'kay' ? ' kay' : '');
      const kam = document.createElement('div'); kam.className = 'f-kam';
      const sal = document.createElement('div'); sal.className = 'f-sal' + ((s.efekt || []).includes('sallan') ? ' sallan' : '');
      const img = new Image(); img.src = s.img;
      if (s.yedek) img.onerror = () => { img.onerror = null; img.src = s.yedek; };
      sal.appendChild(img);
      (s.katman || []).forEach(k => sal.appendChild(katmanYap(k)));
      if ((s.efekt || []).includes('marti')) { const m = document.createElement('div'); m.className = 'f-martilar'; m.innerHTML = '<i></i><i></i><i></i>'; sal.appendChild(m); }
      kam.appendChild(sal); kare.appendChild(kam); $('f-sahne').appendChild(kare);
      kamEl = kam; kamAnim = null;
      kam.style.transform = kamDonustur(s.kam0 || (s.kb ? [50 - s.kb[0][0], 50 - s.kb[0][1], s.kb[0][2]] : [50, 50, 1.05]));
      requestAnimationFrame(() => requestAnimationFrame(() => kare.classList.add('gor')));
      const eskiler = [...$('f-sahne').children].slice(0, -1); setTimeout(() => eskiler.forEach(e => e.remove()), 1400);
      efektler = s.efekt || [];
      if (s.ses) SES.calar(s.ses);
      clearInterval(simsekZ);
      if (efektler.includes('simsek')) {
        const c = () => {
          $('f-simsek').classList.remove('cak'); void $('f-simsek').offsetWidth; $('f-simsek').classList.add('cak');
          if (efektler.includes('sars')) { $('f-sahne').classList.remove('sars'); void $('f-sahne').offsetWidth; $('f-sahne').classList.add('sars'); }
          setTimeout(() => SES.calar('gok'), 300);
        };
        setTimeout(c, 900); simsekZ = setInterval(c, 4200);
      }
      $('f-yazi').classList.remove('gor');
      clearTimeout(zaman); zaman = setTimeout(sonrakiYazi, 900);
    };
    if (gecis === 'karart' || gecis === 'beyaz') { perde.classList.add('kapan'); setTimeout(() => { kur(); perde.classList.remove('kapan'); }, i === 0 ? 0 : 750); }
    else kur();
  }
  function yaz(metin, bitince) {
    const p = $('f-metin'); clearInterval(yaziZ); yaziyor = true;
    let n = 0; p.textContent = '';
    p.dataset.tam = metin;
    yaziZ = setInterval(() => {
      n += 1; p.textContent = metin.slice(0, n);
      if (n >= metin.length) { clearInterval(yaziZ); yaziyor = false; bitince(); }
    }, 26);
  }
  function yaziyiTamamla() { clearInterval(yaziZ); yaziyor = false; $('f-metin').textContent = $('f-metin').dataset.tam || ''; }
  function sonrakiYazi() {
    if (sonKart) { bitir(); return; }
    const s = sahneler[si];
    yi++;
    if (yi >= s.yazilar.length) {
      if (si + 1 < sahneler.length) sahneGoster(si + 1);
      else if (s.son === 'baslik') baslikKarti();
      else bitir();
      return;
    }
    const y = s.yazilar[yi], ad = ADLAR[y.kim] || '';
    $('f-kim').textContent = ad; $('f-kim').className = 'f-kim k-' + (y.kim || 'yok');
    const yuz = $('f-yuz'); if (YUZLER[y.kim]) { yuz.src = YUZLER[y.kim]; yuz.hidden = false; } else yuz.hidden = true;
    $('f-yazi').classList.toggle('anlatici', !ad);
    $('f-yazi').classList.remove('gor'); void $('f-yazi').offsetWidth; $('f-yazi').classList.add('gor');
    const ms = sure(y.metin);
    if (y.kam) kameraGit(y.kam, Math.min(ms * 1.1, 6000));
    else if (yi === 0 && s.kb) kameraGit([50 - s.kb[1][0], 50 - s.kb[1][1], s.kb[1][2]], s.yazilar.reduce((t, x) => t + sure(x.metin), 0) * 1.2);
    if (y.olay === 'isik') { const k = document.querySelector('.f-kare:last-child .f-isik'); if (k) { k.classList.remove('yan'); void k.offsetWidth; k.classList.add('yan'); } }
    if (y.kim === 'tosi') SES.calar('bip'); else if (y.kim === 'baba' && s.ses === 'telsiz') SES.calar('telsiz');
    clearTimeout(zaman);
    yaz(y.metin, () => { clearTimeout(zaman); zaman = setTimeout(sonrakiYazi, ms - Math.min(ms - 1200, y.metin.length * 26)); });
  }
  function baslikKarti() {
    sonKart = true;
    $('f-yazi').classList.remove('gor');
    $('f-son').classList.add('gor'); SES.calar('odul');
    clearTimeout(zaman); zaman = setTimeout(bitir, 5200);
  }
  function bitir() {
    clearTimeout(zaman); clearInterval(simsekZ); clearInterval(yaziZ); cancelAnimationFrame(cizen); cizen = null;
    if (kamAnim) kamAnim.cancel(); kamAnim = null; kamEl = null; sonKart = false;
    $('film').hidden = true; $('f-sahne').innerHTML = ''; $('f-son').classList.remove('gor');
    const b = bitti; bitti = null; if (b) b();
  }
  function ileri() { if (yaziyor) { yaziyiTamamla(); clearTimeout(zaman); zaman = setTimeout(sonrakiYazi, 2200); } else sonrakiYazi(); }

  // efekt katmanı: yağmur, parıltı, sis, yeşil ışık
  function efektBasla() {
    const cv = $('f-efekt'), g = cv.getContext('2d');
    parcacik = [];
    const ciz = t => {
      const W = cv.width = cv.clientWidth, H = cv.height = cv.clientHeight;
      g.clearRect(0, 0, W, H);
      if (efektler.includes('sis')) {
        for (let i = 0; i < 6; i++) {
          const x = ((t / 90 + i * 260) % (W + 600)) - 300, y = H * (.35 + .1 * Math.sin(i * 1.7 + t / 4000));
          const r = g.createRadialGradient(x, y, 0, x, y, 340); r.addColorStop(0, 'rgba(235,240,240,.22)'); r.addColorStop(1, 'rgba(235,240,240,0)');
          g.fillStyle = r; g.fillRect(x - 340, y - 340, 680, 680);
        }
      }
      if (efektler.includes('yagmur')) {
        g.strokeStyle = 'rgba(210,225,240,.55)'; g.lineWidth = 1.6; g.beginPath();
        for (let i = 0; i < 300; i++) {
          const x = (i * 137.5 + t * .35) % (W + 200) - 100, y = (i * 91.3 + t * 1.6) % (H + 60) - 30;
          g.moveTo(x, y); g.lineTo(x - 9, y + 26);
        }
        g.stroke();
      }
      if (efektler.includes('parilti') || efektler.includes('yesil')) {
        if (parcacik.length < 60 && Math.random() < .5) parcacik.push({ x: Math.random() * W, y: H * (.3 + Math.random() * .7), v: .2 + Math.random() * .5, r: 1 + Math.random() * 2.6, f: Math.random() * 6 });
        const renk = efektler.includes('yesil') ? '200,255,170' : '255,236,160';
        for (const p of parcacik) {
          p.y -= p.v; p.f += .05;
          const a = Math.max(0, Math.sin(p.f)) * .9;
          g.fillStyle = `rgba(${renk},${a})`; g.beginPath(); g.arc(p.x + Math.sin(p.f * 2) * 6, p.y, p.r, 0, 7); g.fill();
        }
        parcacik = parcacik.filter(p => p.y > -10);
      }
      cizen = requestAnimationFrame(ciz);
    };
    cancelAnimationFrame(cizen); cizen = requestAnimationFrame(ciz);
  }
  addEventListener('DOMContentLoaded', () => {
    $('film').addEventListener('click', e => { if (e.target.id === 'f-atla') return; SES.calar('tik'); ileri(); });
    $('f-atla').addEventListener('click', e => { e.stopPropagation(); bitir(); });
    addEventListener('keydown', e => { if ($('film').hidden) return; if (e.key === 'Escape') bitir(); else if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') ileri(); });
  });
  return { oynat, bitir, get durum() { return { si, yi, sonKart }; } };
})();
