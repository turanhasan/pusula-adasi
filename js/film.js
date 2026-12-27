/* Hikâye filmi oynatıcı: resimli sahneler, yavaş kamera (Ken Burns), alt yazı, efektler.
   Konuşmalar şimdilik yazı; gerçek sesler kaydedilince her satıra ses: 'ses/...mp3' eklenecek. */
window.FILMLER = {
  giris: [
    { img: 'img/film/f1.jpg', kb: [[0, 0, 1.05], [-3, 1, 1.16]], efekt: ['parilti'], ses: 'dalga', yazilar: [
      { kim: '', metin: 'Güneşli bir sabah Lina ve Babası küçük yelkenlileriyle denize açıldı.' },
      { kim: 'lina', metin: 'Baba, bak! Deniz pırıl pırıl!' },
      { kim: 'baba', metin: 'Bugün deniz tam bizim için, Lina. Dümen bende, gözcülük sende!' }] },
    { img: 'img/film/f2.jpg', kb: [[2, 0, 1.18], [-2, -1, 1.06]], efekt: ['yagmur', 'simsek', 'sis'], ses: 'gok', yazilar: [
      { kim: '', metin: 'Ama öğleden sonra gökyüzü karardı. Sis ve fırtına her yeri kapladı.' },
      { kim: 'baba', metin: 'Sıkı tutun Lina! Dalgalar büyüyor!' }] },
    { img: 'img/film/f3.jpg', kb: [[0, 0, 1.02], [0, 2, 1.14]], efekt: ['yagmur'], yazilar: [
      { kim: 'lina', metin: 'Baba! Pusulam durmadan dönüyor! Hangi yöne gideceğiz?' },
      { kim: '', metin: 'Bütün gece dalgalar tekneyi bilinmeyen bir yere sürükledi…' }] },
    { img: 'img/film/f4.jpg', kb: [[-2, 0, 1.12], [2, 0, 1.03]], efekt: ['parilti', 'sis'], ses: 'dalga', yazilar: [
      { kim: '', metin: 'Sabah olduğunda haritada olmayan bir adanın kıyısındaydılar.' },
      { kim: 'baba', metin: 'Herkes iyi mi? Teknemiz biraz yaralanmış ama onu onarabilirim.' },
      { kim: 'lina', metin: 'Baba, şuraya bak! Kumda bir şey parlıyor!' }] },
    { img: 'img/kapak.jpg', kb: [[0, 0, 1.04], [-1, 2, 1.18]], efekt: ['parilti'], yazilar: [
      { kim: '', metin: 'Kumun altından pirinç bir kabuk çıktı. Bu eski bir robot kaplumbağaydı!' },
      { kim: 'tosi', metin: 'Bip… bip?' },
      { kim: 'lina', metin: 'Merhaba küçük kaplumbağa! Sana Tosi diyeceğim.' }] },
    { img: 'img/film/f5.jpg', kb: [[0, 0, 1.16], [0, 0, 1.02]], efekt: ['parilti'], yazilar: [
      { kim: '', metin: 'Tosi\'nin sırtı, adanın büyük pusulasıydı. Ama fırtına dört parçasını adanın dört bir yanına savurmuştu.' },
      { kim: '', metin: 'Parçalar olmadan Tosi yolu bilemez. Yalnızca kendi önünü bilir: ileri git, sağa dön, sola dön.' }] },
    { img: 'img/film/f6.jpg', kb: [[1, 0, 1.03], [-1, 1, 1.14]], efekt: ['parilti'], ses: 'telsiz', yazilar: [
      { kim: 'baba', metin: 'Ben tekneyi onarırken sen Tosi\'yle parçaları bul. Bu telsizle hep konuşuruz.' },
      { kim: 'lina', metin: 'Tamam baba! Pusula tamamlanınca sis dağılır, eve dönüş yolunu görürüz!' },
      { kim: '', metin: 'Ve macera başladı…' }] },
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
  let sahneler = [], si = 0, yi = 0, bitti = null, zaman = null, efektler = [], parcacik = [], cizen = null, simsekZ = null;
  const sure = m => Math.max(3800, m.length * 62 + 1900);

  function oynat(liste, sonra) {
    sahneler = liste; si = 0; yi = -1; bitti = sonra;
    $('film').hidden = false; $('f-sahne').innerHTML = '';
    $('f-ilerleme').innerHTML = liste.map(() => '<i></i>').join('');
    efektBasla();
    sahneGoster(0);
  }
  function sahneGoster(i) {
    si = i; yi = -1;
    const s = sahneler[i];
    [...$('f-ilerleme').children].forEach((e, k) => e.classList.toggle('on', k <= i));
    const kare = document.createElement('div'); kare.className = 'f-kare';
    const img = new Image(); img.src = s.img; kare.appendChild(img); $('f-sahne').appendChild(kare);
    const [a, b] = s.kb, top = s.yazilar.reduce((t, y) => t + sure(y.metin), 0) + 1500;
    img.animate([{ transform: `translate(${a[0]}%,${a[1]}%) scale(${a[2]})` }, { transform: `translate(${b[0]}%,${b[1]}%) scale(${b[2]})` }],
      { duration: top * 1.3, easing: 'ease-in-out', fill: 'forwards' });
    requestAnimationFrame(() => requestAnimationFrame(() => kare.classList.add('gor')));
    const eskiler = [...$('f-sahne').children].slice(0, -1); setTimeout(() => eskiler.forEach(e => e.remove()), 1400);
    efektler = s.efekt || [];
    if (s.ses) SES.calar(s.ses);
    clearInterval(simsekZ);
    if (efektler.includes('simsek')) { const c = () => { $('f-simsek').classList.remove('cak'); void $('f-simsek').offsetWidth; $('f-simsek').classList.add('cak'); setTimeout(() => SES.calar('gok'), 300); }; setTimeout(c, 900); simsekZ = setInterval(c, 4200); }
    $('f-yazi').classList.remove('gor');
    clearTimeout(zaman); zaman = setTimeout(sonrakiYazi, 1100);
  }
  function sonrakiYazi() {
    const s = sahneler[si];
    yi++;
    if (yi >= s.yazilar.length) { if (si + 1 < sahneler.length) sahneGoster(si + 1); else bitir(); return; }
    const y = s.yazilar[yi], ad = { lina: 'Lina', baba: 'Baba', kiskac: 'Kıskaç', tosi: 'Tosi', hubu: 'Hubu' }[y.kim] || '';
    $('f-kim').textContent = ad; $('f-kim').className = 'f-kim ' + y.kim;
    $('f-metin').textContent = y.metin;
    $('f-yazi').classList.remove('gor'); void $('f-yazi').offsetWidth; $('f-yazi').classList.add('gor');
    if (y.kim === 'tosi') SES.calar('bip'); else if (y.kim === 'baba' && s.ses === 'telsiz') SES.calar('telsiz');
    clearTimeout(zaman); zaman = setTimeout(sonrakiYazi, sure(y.metin));
  }
  function bitir() {
    clearTimeout(zaman); clearInterval(simsekZ); cancelAnimationFrame(cizen); cizen = null;
    $('film').hidden = true; $('f-sahne').innerHTML = '';
    const b = bitti; bitti = null; if (b) b();
  }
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
        for (let i = 0; i < 260; i++) {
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
    $('film').addEventListener('click', e => { if (e.target.id === 'f-atla') return; SES.calar('tik'); sonrakiYazi(); });
    $('f-atla').addEventListener('click', e => { e.stopPropagation(); bitir(); });
    addEventListener('keydown', e => { if ($('film').hidden) return; if (e.key === 'Escape') bitir(); else if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') sonrakiYazi(); });
  });
  return { oynat, bitir };
})();
