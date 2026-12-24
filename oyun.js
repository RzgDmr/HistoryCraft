{
  const oge = (id) => document.getElementById(id);
  // --- Kurallar: dengeyi değiştirmek için yalnız burayı düzenleyin
  const TUR_BASINA_HAMLE = 3,
    BEKLEME_SURESI = 5,
    HEDEF_SAYILARI = { ulke: 12, muttefik: 8, altin: 5000 },
    FETIH_BEDELI = [0, 100, 200, 350],
    ELCI_BEDELI = 20,
    BASLANGIC_PARASI = 250;
  const ulkeGeliri = (g) => 10 * g,
    ticaretYoluGeliri = (g) => 5 * g,
    ticaretKazanci = (g) => 30 * g,
    muttefikGeliri = (g) => 8 * g;
  const sinirla = (v, a = -100, b = 100) => Math.max(a, Math.min(b, v));

  // --- Durum. oyun düz JSON'dur; her değişiklikte tarayıcıya kaydedilir.
  let oyun = null,
    secilenUlke = null,
    ulkeler = {},
    ulkeKodlari = [],
    donem = '16',
    menuAcik = true,
    sesAcik = true;
  const KAYIT_ADI = 'historycraft-1',
    kayitOku = (k) => {
      try {
        return JSON.parse(localStorage.getItem(k));
      } catch {
        return null;
      }
    },
    kayitYaz = (k, v) => {
      try {
        v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
      } catch {}
    };
  const yeniOyun = (ev) => ({
    surum: 3,
    donem,
    ev,
    tohum: (Math.random() * 1e9) | 0,
    tur: 1,
    hamle: TUR_BASINA_HAMLE,
    altin: BASLANGIC_PARASI,
    sahip: [ev],
    muttefik: [],
    yol: {},
    fark: {},
    defter: [],
    olay: [],
    olayNo: 0,
    q: null,
    sev: { ulke: 1, muttefik: 1, altin: 1 },
    bitti: false,
  });
  // İki kişilik oyun: oyun nesnesi hep sıradaki oyuncuyu gösterir, öteki oyun.iki.diger içinde bekler. no: 0 ya da 1
  let oyuncuSayisi = 1,
    ilkSecilenUlke = null;
  const OYUNCU_ALANLARI = [
      'ev',
      'altin',
      'sahip',
      'muttefik',
      'yol',
      'fark',
      'defter',
      'olay',
      'sev',
      'hamle',
    ],
    OYUNCU_RENKLERI = ['#25d9c4', '#ff5c8a'];
  const rakipOyuncu = () => oyun?.iki?.diger,
    rakibinMi = (c) => !!rakipOyuncu()?.sahip.includes(c),
    oyuncuAd = (n) => metin('oyuncu', n + 1);
  function sirayiDegistir() {
    const d = oyun.iki.diger;
    oyun.iki.diger = Object.fromEntries(OYUNCU_ALANLARI.map((k) => [k, oyun[k]]));
    Object.assign(oyun, d);
    oyun.iki.no ^= 1;
    eskiSayac = null;
  }
  const hamleEngeli = (k, c) =>
    rakipOyuncu()?.ev == c
      ? metin('rakipEv')
      : rakibinMi(c) && k != 'fetih'
        ? metin('rakipT')
        : HAMLELER[k].engel(c);
  // --- Dil
  let dil = kayitOku('historycraft-dil') == 'en' ? 'en' : 'tr';
  const metin = (k, ...a) => {
    const v = METIN[dil][k];
    return typeof v == 'function' ? v(...a) : v;
  };
  const donemMetni = (d) =>
      dil == 'en'
        ? {
            ...DONEM[d],
            ...DONEM_EN[d],
            olaylar: DONEM[d].olaylar.map((o, i) => [o[0], ...DONEM_EN[d].olaylar[i]]),
          }
        : DONEM[d],
    suankiDonem = () => donemMetni(oyun ? oyun.donem : donem),
    soruMetni = (i) => (dil == 'en' ? SORULAR_EN[i] : SORULAR[i]);
  // Ulaşılan her hedef bir kat büyür; ülke hedefi haritadaki ülke sayısını geçemez
  const hedefSinirlari = () => {
    const v = oyun?.sev || { ulke: 1, muttefik: 1, altin: 1 };
    return {
      ulke: Math.min(ulkeKodlari.length, HEDEF_SAYILARI.ulke * v.ulke),
      muttefik: HEDEF_SAYILARI.muttefik * v.muttefik,
      altin: HEDEF_SAYILARI.altin * v.altin,
    };
  };

  // Her ülke çifti için oyuna özel, rastgele ama sabit başlangıç ilişkisi (-50..50)
  function sabitRastgele(s, t = oyun.tohum) {
    let h = t ^ 0x9e3779b9;
    for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
    h ^= h >>> 15;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
  }
  const baslangicIliskisi = (a, b) => {
    const p = a < b ? a + '-' + b : b + '-' + a;
    return Math.round((sabitRastgele(p) + sabitRastgele(p + 'x')) * 50 - 50);
  };
  const iliski = (c) => sinirla(baslangicIliskisi(oyun.ev, c) + (oyun.fark[c] || 0)),
    iliskiDegistir = (c, n) => {
      if (!benimMi(c)) oyun.fark[c] = sinirla(iliski(c) + n) - baslangicIliskisi(oyun.ev, c);
    };
  const benimMi = (c) => oyun.sahip.includes(c),
    muttefikMi = (c) => oyun.muttefik.includes(c),
    ulkeAdi = (c) => (dil == 'en' ? ulkeler[c].en : ulkeler[c].ad),
    ulkeTanitimi = (c) => (dil == 'en' ? ulkeler[c].men : ulkeler[c].m);
  window.ad = ulkeAdi; // dil.js'teki metinler ülke adını buradan yazar
  const komsuMu = (c) => ulkeler[c].k.some(benimMi),
    fetihBedeli = (c) => Math.round(FETIH_BEDELI[ulkeler[c].g] * (komsuMu(c) ? 1 : 1.5));
  const turGeliri = () =>
    oyun.sahip.reduce((t, c) => t + ulkeGeliri(ulkeler[c].g), 0) +
    oyun.muttefik.reduce((t, c) => t + muttefikGeliri(ulkeler[c].g), 0) +
    Object.entries(oyun.yol).reduce(
      (t, [c, n]) => t + (benimMi(c) ? 0 : n * ticaretYoluGeliri(ulkeler[c].g)),
      0,
    );
  const unvan = (v) => metin('unvan')[v <= -60 ? 0 : v <= -20 ? 1 : v < 20 ? 2 : v < 60 ? 3 : 4];
  const DURUM_RENKLERI = [
    [222, 60, 54],
    [240, 140, 80],
    [235, 212, 130],
    [128, 200, 110],
    [46, 184, 104],
  ];
  const durumRengi = (v) => {
    const t = (sinirla(v) + 100) / 50,
      i = Math.min(3, t | 0),
      f = t - i;
    return `rgb(${DURUM_RENKLERI[i].map((a, j) => Math.round(a + (DURUM_RENKLERI[i + 1][j] - a) * f))})`;
  };
  // İletiler dilden bağımsız saklanır: {n:tur, c:ülke, b:[başarılı mı, eylem], m:[metin anahtarı, ...değerler]}
  const olayEkle = (o) => {
    oyun.olay.unshift({ n: oyun.tur, ...o });
    oyun.olay.length = Math.min(oyun.olay.length, 12);
  };
  const iletiMetni = (o) =>
    typeof o == 'string'
      ? o
      : (o.b && suankiDonem()[o.b[0] ? 'iyi' : 'kotu'][o.b[1]]
          ? suankiDonem()[o.b[0] ? 'iyi' : 'kotu'][o.b[1]] + '. '
          : '') + metin(...o.m.map((x) => (x == '@para' ? suankiDonem().para : x)));
  const olayYaz = (o) =>
    typeof o == 'string'
      ? o
      : `${metin('turNo', o.n)}: ${o.c && ulkeler[o.c] ? ulkeAdi(o.c) + ': ' : ''}${iletiMetni(o)}`;
  const kucukHarf = (s) => s.toLocaleLowerCase(dil),
    sayi = (x, n = 2) => (Number.isFinite(x) ? x.toFixed(n).replace('.', dil == 'tr' ? ',' : '.') : '-');

  // --- Eylemler. PARA iletide para biriminin yerini tutar, dile göre yazılırken konur
  const PARA_BIRIMI = { toString: () => suankiDonem().para, toJSON: () => '@para' };
  const simgeCiz = (i) => `<svg viewBox="0 0 44 44" aria-hidden="true">${i}</svg>`;
  const HAMLELER = {
    ticaret: {
      z: 1,
      simge: simgeCiz(
        '<path d="M4 29h36l-6 9H11z" fill="#b5673a"/><path d="M4 29h36l-1.5 2.5H6z" fill="#e0925c"/><path d="M21 4h2v25h-2z" fill="#e8d6b0"/><path d="M23 6c11 3 13 12 13 19H23z" fill="#eef3fc"/><path d="M21 9C12 12 9 18 9 25h12z" fill="#ff8166"/>',
      ),
      bedel: () => 0,
      bilgi: (c) =>
        metin(
          'ticaretB',
          ticaretKazanci(ulkeler[c].g),
          suankiDonem().para,
          (oyun.yol[c] || 0) < 3 ? ticaretYoluGeliri(ulkeler[c].g) : 0,
          10,
        ),
      engel: (c) => (iliski(c) <= -60 ? metin('ticaretE') : ''),
      iyi: (c) => {
        const n = ticaretKazanci(ulkeler[c].g);
        oyun.altin += n;
        oyun.yol[c] = Math.min(3, (oyun.yol[c] || 0) + 1);
        iliskiDegistir(c, 10);
        return ['ticaretI', n, PARA_BIRIMI];
      },
      kotu: (c) => {
        iliskiDegistir(c, -5);
        return ['dustu', 5];
      },
    },
    elci: {
      z: 1,
      simge: simgeCiz(
        '<path d="M10 8h23v27H14z" fill="#f3e4c0"/><path d="M8 7a3.5 3.5 0 0 1 7 0v4H8zM12 34h23a3.5 3.5 0 0 1 0 5H15a3.5 3.5 0 0 1-3-5z" fill="#d8b877"/><path d="M18 15h11M18 20h11M18 25h7" stroke="#5a4526" stroke-width="1.8"/><circle cx="29" cy="30" r="5.5" fill="#ff8166"/>',
      ),
      bedel: () => ELCI_BEDELI,
      bilgi: () => metin('elciB'),
      engel: (c) => (iliski(c) >= 100 ? metin('elciE') : ''),
      iyi: (c) => {
        iliskiDegistir(c, 25);
        return ['elciI'];
      },
      kotu: (c) => {
        iliskiDegistir(c, -5);
        return ['dustu', 5];
      },
    },
    ittifak: {
      z: 2,
      simge: simgeCiz(
        '<path d="M8 4v37M36 4v37" stroke="#e8d6b0" stroke-width="2.6"/><path d="M9 6h15l-4 6 4 6H9z" fill="#25d9c4"/><path d="M35 17H20l4 6-4 6h15z" fill="#ffd98a"/>',
      ),
      bedel: () => 0,
      bilgi: (c) => metin('ittifakB', muttefikGeliri(ulkeler[c].g), suankiDonem().para),
      engel: (c) => (muttefikMi(c) ? metin('zatenM') : iliski(c) < 50 ? metin('durum50', iliski(c)) : ''),
      iyi: (c) => {
        oyun.muttefik.push(c);
        iliskiDegistir(c, Math.max(0, 80 - iliski(c)));
        return ['ittifakI'];
      },
      kotu: (c) => {
        iliskiDegistir(c, -10);
        return ['dustu', 10];
      },
    },
    fetih: {
      z: 3,
      simge: simgeCiz(
        '<path d="m6 4 24 24-3 3L4 8zM38 4 14 28l3 3L40 8z" fill="#d8e4f7"/><path d="m23 34 10-10 2.4 2.4-4 4 8 8-3 3-8-8-3 3zM21 34 11 24l-2.4 2.4 4 4-8 8 3 3 8-8 3 3z" fill="#ff8166"/>',
      ),
      bedel: fetihBedeli,
      bilgi: (c) => metin('fetihB', komsuMu(c)),
      engel: (c) =>
        muttefikMi(c) ? metin('seninM') : oyun.donem == 'bugun' && iliski(c) < 0 ? metin('oylama') : '',
      iyi: (c) => {
        const yakin = (x) => baslangicIliskisi(c, x) >= 30;
        ulkeKodlari
          .filter((x) => x != c && !benimMi(x) && (yakin(x) || ulkeler[c].k.includes(x)))
          .forEach((x) => iliskiDegistir(x, yakin(x) ? -15 : -8));
        oyun.sahip.push(c);
        const r = rakipOyuncu();
        if (r) {
          r.sahip = r.sahip.filter((x) => x != c);
          r.muttefik = r.muttefik.filter((x) => x != c);
          delete r.yol[c];
        }
        const g = oyun.muttefik.filter((x) => x != c && iliski(x) < 50);
        oyun.muttefik = oyun.muttefik.filter((x) => x != c && iliski(x) >= 50);
        return ['fetihI', c, g];
      },
      kotu: (c) => {
        iliskiDegistir(c, -30);
        return ['dustu', 30];
      },
    },
    savunma: {
      z: 2,
      simge: simgeCiz(
        '<path d="M22 3 6 9v12c0 10 8 16 16 20 8-4 16-10 16-20V9z" fill="#d8e4f7"/><path d="M22 7v29c-6-3-12-8-12-15v-9z" fill="#ff8166"/>',
      ),
      iyi: (c, h) => ['gecti', h],
      kotu: (c, h) => {
        if (h == oyun.ev) {
          const n = Math.round(oyun.altin * 0.25);
          oyun.altin -= n;
          return ['yitirdin', n, PARA_BIRIMI];
        }
        oyun.sahip = oyun.sahip.filter((x) => x != h);
        oyun.fark[h] = 0;
        delete oyun.yol[h];
        return ['cikti', h];
      },
    },
    donem: {
      z: 2,
      simge: simgeCiz(
        '<path d="M10 4h24M10 40h24" stroke="#e8d6b0" stroke-width="3.4" stroke-linecap="round"/><path d="M13 6h18c0 9-7 11-7 16s7 7 7 16H13c0-9 7-11 7-16s-7-7-7-16z" fill="#d8e4f7"/><path d="M16 11h12c-1 5-5 6-6 10-1-4-5-5-6-10zM15 36c1-5 5-6 7-9 2 3 6 4 7 9z" fill="#ff8166"/>',
      ),
      iyi: () => {
        const n = 40 + oyun.tur * 6;
        oyun.altin += n;
        return ['olayI', n, PARA_BIRIMI];
      },
      kotu: () => {
        const n = Math.round(oyun.altin * 0.15);
        oyun.altin -= n;
        return ['olayK', n, PARA_BIRIMI];
      },
    },
  };

  // Döneme uymayan simgelerin yerine geçenler: heybe, lokomotif, oy sandığı
  const DONEM_SIMGELERI = {
    13: {
      ticaret: simgeCiz(
        '<path d="M14 12c-7 6-10 12-10 18 0 7 6 10 18 10s18-3 18-10c0-6-3-12-10-18z" fill="#c98a4b"/><path d="M13 5h18l-4 7H17z" fill="#e8b878"/><path d="M14 12h16" stroke="#ff8166" stroke-width="3.4" stroke-linecap="round"/><circle cx="22" cy="26" r="6.5" fill="#ffd98a"/><path d="M22 22v8" stroke="#8a5a24" stroke-width="2.4"/>',
      ),
    },
    20: {
      ticaret: simgeCiz(
        '<path d="M6 16h20v15H6z" fill="#ff8166"/><path d="M26 9h12v22H26z" fill="#d8e4f7"/><path d="M29 13h6v7h-6z" fill="#1c2842"/><path d="M10 7h6v9h-6z" fill="#e8d6b0"/><path d="M2 31h38v3H2z" fill="#e8d6b0"/><circle cx="12" cy="35" r="5" fill="#25d9c4"/><circle cx="23" cy="35" r="5" fill="#25d9c4"/><circle cx="34" cy="35" r="5" fill="#25d9c4"/>',
      ),
    },
    bugun: {
      fetih: simgeCiz(
        '<path d="M12 4h20v18H12z" fill="#eef3fc"/><path d="m16 12 4 4 8-8" fill="none" stroke="#1a8f56" stroke-width="3.2"/><path d="M5 20h34v19H5z" fill="#ff8166"/><path d="M11 24h22" stroke="#0a1020" stroke-width="3" stroke-linecap="round"/>',
      ),
    },
  };
  const DONEM_RESIMLERI = {
    13: simgeCiz(
      '<path d="M4 34 22 10l18 24z" fill="#e8b878"/><path d="m22 10 5 24h-10z" fill="#8a4b2a"/><path d="M22 4v7l8-3.5z" fill="#ff8166"/><path d="M2 34h40v3H2z" fill="#c98a4b"/>',
    ),
    16: simgeCiz(
      '<path d="M5 29h34l-6 8H12z" fill="#b5673a"/><path d="M12 8h2v21h-2zM22 4h2v25h-2zM32 10h2v19h-2z" fill="#e8d6b0"/><path d="M7 11c8 1 9 9 1 13zM16 7c11 2 12 13 1 18zM27 12c9 1 10 9 1 12z" fill="#fff"/><path d="M24 4h7l-2 2 2 2h-7z" fill="#ff8166"/>',
    ),
    18: simgeCiz(
      '<circle cx="22" cy="17" r="13" fill="#ffd98a"/><path d="M22 4c-6 5-6 21 0 26 6-5 6-21 0-26z" fill="#ff8166"/><path d="m13 27 5 8M31 27l-5 8" stroke="#e8d6b0" stroke-width="1.6"/><path d="M17 35h10v6H17z" fill="#b5673a"/>',
    ),
    20: simgeCiz(
      '<path d="M4 15h36v4H4zM7 27h30v4H7z" fill="#ff8166"/><path d="M11 19v8M33 19v8" stroke="#e8d6b0" stroke-width="2"/><path d="M19 11h6l2 20-5 9-5-9z" fill="#d8e4f7"/><path d="M12 9h20" stroke="#ffd98a" stroke-width="3" stroke-linecap="round"/><path d="M15 37h14v3H15z" fill="#ff8166"/>',
    ),
    bugun: simgeCiz(
      '<circle cx="22" cy="22" r="13" fill="#3b8fd8"/><path d="M14 14c5-3 8 0 7 4s-6 3-6 7-5-2-4-6zM25 24c4-2 8 0 7 4s-6 5-7 2z" fill="#6fd08a"/><ellipse cx="22" cy="22" rx="20" ry="7" fill="none" stroke="#ffd98a" stroke-width="2" transform="rotate(-24 22 22)"/><circle cx="39" cy="14" r="3" fill="#fff"/>',
    ),
  };
  const hamleSimgesi = (t) => DONEM_SIMGELERI[oyun.donem]?.[t] || HAMLELER[t].simge;

  // --- Soru seçimi
  const ulkeEtiketleri = (c) => ulkeler[c].u || [c];
  const donemeUygunMu = (q) => {
    const [a, b] = suankiDonem().pencere;
    return q.t != null && q.t >= a && q.t <= b;
  };
  // Önce dönem, sonra hedef ülke gelir. Dönemden sonraki yıllar hiç sorulmaz.
  // Sorulan soru, o döneme uygun bütün sorular bitmeden yeniden gelmez (oyunlar arasında da). Bitince en eski sorulanlara dönülür.
  const SORULANLAR_KAYDI = 'historycraft-soruldu';
  let sorulanlar = kayitOku(SORULANLAR_KAYDI);
  if (!Array.isArray(sorulanlar)) sorulanlar = [];
  const sorulduIsaretle = (i) => {
    sorulanlar = sorulanlar.filter((x) => x != i);
    sorulanlar.push(i);
  };
  function soruSec(c, z) {
    const son = suankiDonem().pencere[1],
      uygun = (i) => !(SORULAR[i]?.t > son),
      gor = new Set(sorulanlar);
    let l = SORULAR.map((q, i) => i).filter((i) => uygun(i) && !gor.has(i));
    if (!l.length) l = sorulanlar.filter((i) => SORULAR[i] && uygun(i)).slice(0, 20);
    const E1 = ulkeEtiketleri(c),
      B = new Set(E1.map((m) => HARITA.bugun?.ulke[m]?.b).filter(Boolean));
    let en = -1e9,
      sc = l[0];
    l.forEach((i) => {
      const q = SORULAR[i];
      let p = donemeUygunMu(q) ? 90 : 0;
      p += q.u.some((u) => E1.includes(u)) ? 70 : q.u.some((u) => B.has(HARITA.bugun?.ulke[u]?.b)) ? 24 : 0;
      p -= 14 * Math.abs(q.z - z);
      p += sabitRastgele(i + 's' + sorulanlar.length) * 14;
      if (p > en) {
        en = p;
        sc = i;
      }
    });
    sorulduIsaretle(sc);
    kayitYaz(SORULANLAR_KAYDI, sorulanlar);
    return sc;
  }
  const siklariKaristir = () => {
    const a = [0, 1, 2, 3];
    for (let k = 3; k; k--) {
      const j = (Math.random() * (k + 1)) | 0;
      [a[k], a[j]] = [a[j], a[k]];
    }
    return a;
  };
  function soruSor(tip, c, h) {
    oyun.q = { tip, c, h, i: soruSec(c, HAMLELER[tip].z), sira: siklariKaristir(), cevap: null, metin: '' };
    ekraniCiz();
  }
  function hamleYap(tip, c) {
    const e = HAMLELER[tip],
      b = e.bedel(c);
    if (oyun.q || oyun.bitti || oyun.hamle < 1 || oyun.altin < b || hamleEngeli(tip, c) || benimMi(c)) return;
    oyun.altin -= b;
    oyun.hamle--;
    soruSor(tip, c);
  }
  function cevapla(k) {
    const q = oyun.q;
    if (!q || q.cevap != null) return;
    q.cevap = k;
    const ok = k == 0;
    if (!ok) q.son = Date.now() + BEKLEME_SURESI * 1000;
    oyun.defter.push({ i: q.i, ok });
    sesCal(ok);
    q.metin = { b: [ok, q.tip], m: HAMLELER[q.tip][ok ? 'iyi' : 'kotu'](q.c, q.h) };
    if (ok && q.tip == 'fetih') secilenUlke = oyun.ev;
    olayEkle({ ...q.metin, ...(q.tip == 'savunma' || q.tip == 'donem' ? {} : { c: q.c }) });
    ekraniCiz();
  }
  const kalanSaniye = (q) =>
    Math.max(0, Math.min(BEKLEME_SURESI, Math.ceil(((q?.son || 0) - Date.now()) / 1000)));
  function devamEt() {
    if (!oyun?.q || kalanSaniye(oyun.q)) return;
    const { tip: x, c, h, cevap } = oyun.q,
      ok = cevap == 0,
      son = () => Kure.parla(x == 'savunma' ? h : c, ok ? (x == 'fetih' ? 'fetih' : 'iyi') : 'kotu');
    oyun.q = null;
    if (x == 'savunma' || x == 'donem') {
      sonrakiTur();
      if (x == 'savunma' && oyun) son();
    } else {
      const son1 = hedefKontrol();
      ekraniCiz();
      if (!son1) ok && x != 'fetih' ? Kure.gonder(oyun.ev, c, son) : son();
    }
  }
  function turBitir() {
    if (oyun.q || oyun.bitti) return;
    const g = turGeliri();
    oyun.altin += g;
    olayEkle({ m: ['gelir', g, PARA_BIRIMI] });
    if (oyun.tur % 3 == 0 && oyun.tur / 3 <= suankiDonem().olaylar.length) {
      oyun.olayNo = oyun.tur / 3;
      return soruSor('donem', oyun.ev);
    }
    const T = ulkeKodlari
      .filter((c) => !benimMi(c) && !rakibinMi(c) && iliski(c) <= -50)
      .map((c) => [c, ulkeler[c].k.filter(benimMi)])
      .filter((x) => x[1].length);
    if (T.length && Math.random() < 0.3 + Math.min(0.3, T.length * 0.05)) {
      const [c, h] = T[(Math.random() * T.length) | 0];
      return soruSor('savunma', c, h.find((x) => x != oyun.ev) || h[0]);
    }
    sonrakiTur();
  }
  function sonrakiTur() {
    if (oyun.iki) {
      if (hedefKontrol()) return ekraniCiz();
      sirayiDegistir();
      if (!oyun.iki.no) oyun.tur++;
      oyun.hamle = TUR_BASINA_HAMLE;
      secilenUlke = null;
      ekraniCiz();
      Kure.git(oyun.ev, true);
      return siraPenceresi();
    }
    oyun.tur++;
    oyun.hamle = TUR_BASINA_HAMLE;
    hedefKontrol();
    ekraniCiz();
    turYazisi(metin('turNo', oyun.tur), metin('hamleKaldi', oyun.hamle));
  }
  const siraPenceresi = () =>
    pencereAc(
      metin('sira', oyun.iki.no),
      `<div class="devret" style="--u:${OYUNCU_RENKLERI[oyun.iki.no]}">${ulkeArmasi(oyun.ev)}<p><b>${ulkeAdi(oyun.ev)}</b><br>${metin('turNo', oyun.tur)}, ${metin('hamleKaldi', oyun.hamle)}</p></div><p>${metin('devret', oyun.iki.no)}</p><button class="ana buyuk" data-kapat autofocus>${metin('hazirim')}</button>`,
    );
  function oyunuBitir() {
    oyun.bitti = true;
    ekraniCiz();
    sonEkran();
  }
  const hedefAd = (k) =>
    k == 'ulke'
      ? oyun.donem == 'bugun'
        ? metin('birlikci')
        : metin('fatih')
      : k == 'muttefik'
        ? metin('elciU')
        : metin('tuccar');
  const hedefYazi = (k) =>
    `${hedefSinirlari()[k]} ${k == 'ulke' ? metin('hU') : k == 'muttefik' ? metin('hM') : metin('hA', suankiDonem().para)}`;
  function hedefKontrol() {
    oyun.sev ??= { ulke: 1, muttefik: 1, altin: 1 };
    if (oyun.sahip.length >= ulkeKodlari.length) return setTimeout(oyunuBitir);
    const h = hedefSinirlari(),
      v = { ulke: oyun.sahip.length, muttefik: oyun.muttefik.length, altin: oyun.altin },
      k = Object.keys(v).find((x) => v[x] >= h[x]);
    if (!k) return;
    if (oyun.iki) {
      oyun.kazanan = oyun.iki.no;
      oyun.bitti = true;
      setTimeout(sonEkran, azHareket ? 0 : 600);
      return true;
    }
    oyun.sev[k]++;
    setTimeout(() =>
      pencereAc(
        metin('basari')[k == 'ulke' && oyun.donem == 'bugun' ? 'birlik' : k],
        `${konfeti()}<p>${metin('basariM', oyun.ev, oyun.tur)}</p><p><b>${metin('yeniHedef', hedefYazi(k))}</b></p><div class="sat"><button class="ana" data-kapat>${metin('oynaDevam')}</button></div>`,
      ),
    );
  }

  // --- Ses
  let sesBaglami;
  function sesCal(ok) {
    if (!sesAcik) return;
    try {
      sesBaglami ??= new AudioContext();
      (ok ? [523, 659, 784] : [311, 247]).forEach((f, i) => {
        const o = sesBaglami.createOscillator(),
          g = sesBaglami.createGain(),
          t = sesBaglami.currentTime + i * 0.11;
        o.type = 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        o.connect(g).connect(sesBaglami.destination);
        o.start(t);
        o.stop(t + 0.3);
      });
    } catch {}
  }
  const sesSimge = () => {
    oge('sesAc').innerHTML =
      `<svg viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/>${sesAcik ? '<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>' : '<path d="m17 9.5 5 5m0-5-5 5"/>'}</svg>`;
    oge('sesAc').setAttribute('aria-pressed', sesAcik);
  };
  // Sesli okuma: hazır ses kayıtları (ses/). Kayıt yüklenemezse tarayıcının kendi sesi okur.
  const okuyucu = typeof speechSynthesis != 'undefined',
    oynatici = new Audio(),
    sesPaketleri = new Map();
  let calanDugme = null;
  const sesPaketiGetir = (ad) => {
    if (!sesPaketleri.has(ad)) {
      const s = fetch(`ses/${ad}.mp3`).then((r) => {
        if (!r.ok) throw 0;
        return r.arrayBuffer();
      });
      s.catch(() => sesPaketleri.delete(ad));
      sesPaketleri.set(ad, s);
    }
    return sesPaketleri.get(ad);
  };
  const sesAdi = (i) => `${dil}-${(i / 10) | 0}`;
  function sesiDurdur() {
    oynatici.pause();
    if (okuyucu) speechSynthesis.cancel();
    if (calanDugme) {
      calanDugme.textContent = calanDugme.dataset.ad;
      calanDugme = null;
    }
  }
  function tarayiciOku(m) {
    if (!okuyucu) return sesiDurdur();
    const u = new SpeechSynthesisUtterance(m),
      v = speechSynthesis.getVoices().filter((v) => v.lang.startsWith(dil));
    u.lang = dil == 'en' ? 'en-GB' : 'tr-TR';
    u.voice = v.find((v) => /natural|online|google|enhanced|premium/i.test(v.name)) || v[0] || null;
    u.rate = 0.96;
    u.onend = sesiDurdur;
    speechSynthesis.speak(u);
  }
  // ne: 'soru' (soru ve ekrandaki sırayla şıklar) ya da 'ders' (doğru yanıt ve konu anlatımı)
  async function seslendir(b, ne) {
    if (calanDugme == b) return sesiDurdur();
    sesiDurdur();
    const { i, sira } = oyun.q,
      d = dil,
      x = soruMetni(i);
    calanDugme = b;
    b.dataset.ad = b.textContent;
    b.textContent = metin('durdur');
    try {
      const [ana, harf] = await Promise.all([sesPaketiGetir(sesAdi(i)), sesPaketiGetir(d + '-harf')]);
      if (calanDugme != b) return;
      const u = SES[d][i],
        H = SES[d].harf,
        kes = (p, a, n) => p.slice(a, a + n),
        yer = (k) => u.slice(1, 1 + k).reduce((a, c) => a + c, u[0]),
        al1 = (k) => kes(ana, yer(k), u[1 + k]);
      const l =
        ne == 'ders'
          ? [al1(5)]
          : [
              al1(0),
              ...sira.flatMap((k, n) => [
                kes(
                  harf,
                  H.slice(0, n).reduce((a, c) => a + c, 0),
                  H[n],
                ),
                al1(1 + k),
              ]),
            ];
      if (oynatici.src) URL.revokeObjectURL(oynatici.src);
      oynatici.src = URL.createObjectURL(new Blob(l, { type: 'audio/mpeg' }));
      oynatici.onended = sesiDurdur;
      await oynatici.play();
    } catch (e) {
      if (calanDugme == b && e?.name != 'AbortError')
        tarayiciOku(
          ne == 'ders'
            ? `${metin('dogrusu')} ${x.y[0]}. ${ANLATIM[i][d]} ${x.a}`
            : `${x.s} ${sira.map((k, n) => `${'ABCD'[n]}. ${x.y[k]}`).join('. ')}`,
        );
    }
  }

  // --- Çizim
  const durumCubugu = (v) =>
    `<div class="cubuk" role="meter" aria-label="${metin('durum')}" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${Math.max(5, (v + 100) / 2)}%;background:${durumRengi(v)}"></i></div>`;
  const gucAdi = (c) => metin('guc')[ulkeler[c].g];
  const ulkeKunyesi = (c) =>
    `${ulkeler[c].b ? (dil == 'en' ? BOLGE_EN[ulkeler[c].b] : ulkeler[c].b) + ', ' + kucukHarf(gucAdi(c)) : gucAdi(c)}, ${ulkeler[c].d ? metin('ada') : metin('komsu', ulkeler[c].k.length)}`;
  function hedefler() {
    const h = hedefSinirlari();
    return [
      ['ulke', oyun.sahip.length],
      ['muttefik', oyun.muttefik.length],
      ['altin', oyun.altin],
    ]
      .map(
        ([k, n]) =>
          `<div class="hedef"><span><b>${hedefAd(k)}:</b> ${hedefYazi(k)}</span><b>${n}</b><div class="cubuk"><i style="width:${Math.min(100, (n / h[k]) * 100)}%"></i></div></div>`,
      )
      .join('');
  }
  const ulkeArmasi = (c) =>
    `<svg class="arma" viewBox="0 0 48 56" aria-hidden="true"><path d="M3 4c14 3 28 3 42 0v24c0 13-9 21-21 26C12 49 3 41 3 28z" fill="${Kure.renk(c)}" stroke="#fff" stroke-width="2.5"/><path d="M24 5.5V53C13 48 4.500 40 4.500 28V5.300c7 1 13 1 19.500.2z" fill="#000" opacity=".16"/><text x="24" y="37" text-anchor="middle">${ulkeAdi(c)[0]}</text></svg>`;
  const panelBasligi = (c, alt) =>
    `<div class="bas" style="--u:${Kure.renk(c)}">${ulkeArmasi(c)}<div><h2>${ulkeAdi(c)}</h2><p class="alt">${alt}</p></div></div>`;
  // Çubuklar eski değerinden yenisine kayar; içerik yalnız başka ülkeye geçince canlanır
  const eskiCubuk = {};
  let eskiPanel = '';
  function paneliCiz() {
    if (menuAcik) return;
    panelIcerigi();
    const p = oge('panel'),
      a = [oyun?.ev, secilenUlke, dil].join();
    if (a != eskiPanel) {
      eskiPanel = a;
      p.scrollTop = 0;
      p.classList.remove('gir');
      p.offsetWidth;
      p.classList.add('gir');
    }
    p.querySelectorAll('.cubuk i').forEach((e, i) => {
      const k = a + i,
        y = e.style.width,
        o = eskiCubuk[k];
      if (o && o != y) {
        e.style.width = o;
        e.offsetWidth;
        e.style.width = y;
      }
      eskiCubuk[k] = y;
    });
  }
  function panelIcerigi() {
    const p = oge('panel');
    const m = (c) => (ulkeTanitimi(c) ? `<p>${ulkeTanitimi(c)}</p>` : '');
    if (!oyun) {
      const h = hedefSinirlari();
      p.innerHTML = secilenUlke
        ? `${panelBasligi(secilenUlke, `${suankiDonem().ad}. ${ulkeKunyesi(secilenUlke)}`)}${m(secilenUlke)}${secilenUlke == ilkSecilenUlke ? `<p><b>${metin('secildi')}</b></p>` : `<button class="ana buyuk" data-basla="${secilenUlke}">${oyuncuSayisi == 2 ? oyuncuAd(ilkSecilenUlke ? 1 : 0) + ': ' : ''}${metin('basla', secilenUlke)}</button>`}<button data-menu>${metin('donemeDon')}</button>`
        : `<div><h2>${oyuncuSayisi == 2 ? oyuncuAd(ilkSecilenUlke ? 1 : 0) + ': ' : ''}${metin('ulkeniSec')}</h2><p class="alt">${suankiDonem().ad}, ${suankiDonem().yil}</p></div>${ilkSecilenUlke ? `<p><b>${oyuncuAd(0)}:</b> ${ulkeAdi(ilkSecilenUlke)}</p>` : ''}<p>${metin('cevir')}</p><button class="ana" data-bul>${metin('adiyla')}</button><button data-menu>${metin('donemeDon')}</button><p class="alt">${metin('hedefUc', h.ulke, h.muttefik, h.altin, suankiDonem().para)}</p>`;
      return;
    }
    let h = '';
    const kendi = !secilenUlke || benimMi(secilenUlke);
    if (!kendi) {
      const v = iliski(secilenUlke);
      h +=
        `${panelBasligi(secilenUlke, ulkeKunyesi(secilenUlke) + (muttefikMi(secilenUlke) ? ', ' + metin('muttefikin') : '') + (rakibinMi(secilenUlke) ? ', ' + metin('rakipYer', 1 - oyun.iki.no) : ''))}${m(secilenUlke)}
  <div class="durum"><b>${metin('durum')}</b>${durumCubugu(v)}<b>${v > 0 ? '+' : ''}${v}</b><span></span><span>${muttefikMi(secilenUlke) ? metin('muttefikin').replace(/^./, (x) => x.toLocaleUpperCase(dil)) : unvan(v)}</span></div><div>` +
        Object.keys(suankiDonem().e)
          .map((k) => {
            const e = HAMLELER[k],
              b = e.bedel(secilenUlke),
              n = oyun.bitti
                ? metin('bitti')
                : oyun.hamle < 1
                  ? metin('hamleYok')
                  : hamleEngeli(k, secilenUlke) ||
                    (oyun.altin < b ? metin('gerek', b, suankiDonem().para) : '');
            return `<button class="eylem" data-e="${k}" ${n ? 'disabled' : ''}>${hamleSimgesi(k)}<strong>${suankiDonem().e[k]}</strong><em>${b ? b + ' ' + suankiDonem().para : ''}</em><small>${n || e.bilgi(secilenUlke)}</small></button>`;
          })
          .join('') +
        '</div>';
    } else {
      const c = secilenUlke || oyun.ev,
        top = oyun.sahip.filter((x) => x != oyun.ev);
      h += `${panelBasligi(oyun.ev, `${metin('seninUlken')}. ${metin('gelirin', turGeliri(), suankiDonem().para)}`)}${c == oyun.ev ? m(c) : `<p><b>${metin('eskiden', c)}</b> ${ulkeTanitimi(c) || ''}</p>`}<p>${oyun.bitti ? metin('bitti') + '.' : `<b>${metin('baskaSec')}</b>`}</p>`;
      if (top.length)
        h += `<div><h3>${metin('topraklar')}: ${top.length}</h3><div class="toprak">${top.map((x) => `<button data-git="${x}">${ulkeAdi(x)}</button>`).join('')}</div></div>`;
    }
    const c = secilenUlke || oyun.ev,
      og = [...new Set(oyun.defter.map((d) => d.i))]
        .filter((i) => SORULAR[i].u.some((u) => ulkeEtiketleri(c).includes(u)))
        .slice(-3);
    if (og.length)
      h += `<div><h3>${metin('ogrendin')}</h3><ul class="liste">${og.map((i) => `<li><b>${soruMetni(i).y[0]}.</b> ${soruMetni(i).a}</li>`).join('')}</ul></div>`;
    if (kendi) {
      h += `<div><h3>${metin('hedefler')}</h3>${hedefler()}</div>`;
      if (oyun.olay.length)
        h += `<div><h3>${metin('olaylar')}</h3><ul class="liste">${oyun.olay
          .slice(0, 5)
          .map((o) => `<li>${olayYaz(o)}</li>`)
          .join('')}</ul></div>`;
    }
    h += `<div id="turbitir">${oyun.bitti ? `<button data-son>${metin('sonuclar')}</button><button class="ana" data-menu>${metin('yeniOyun')}</button>` : `<span class="can" aria-label="${metin('hamleKaldi', oyun.hamle)}"><span>${metin('hamle')}</span>${[1, 2, 3].map((i) => `<i class="${i <= oyun.hamle ? 'd' : ''}"></i>`).join('')}</span><button class="${oyun.hamle ? '' : 'ana'}" data-tur>${metin('turuBitir')}</button>`}</div>`;
    p.innerHTML = h;
  }
  function haritayiBoya() {
    if (oyun && !menuAcik) {
      Kure.boya(
        {
          ...Object.fromEntries((rakipOyuncu()?.sahip || []).map((c) => [c, 'rakip'])),
          ...Object.fromEntries(oyun.muttefik.map((c) => [c, 'dost'])),
          ...Object.fromEntries(oyun.sahip.map((c) => [c, 'benim'])),
        },
        oyun.ev,
        oyun.iki && { benim: OYUNCU_RENKLERI[oyun.iki.no], rakip: OYUNCU_RENKLERI[1 - oyun.iki.no] },
      );
      Kure.yolCiz(
        oyun.ev,
        [...new Set([...Object.keys(oyun.yol), ...oyun.muttefik])]
          .filter((c) => !benimMi(c))
          .map((c) => [c, muttefikMi(c) ? 'dost' : 'yol']),
      );
    } else {
      Kure.boya(ilkSecilenUlke && !menuAcik ? { [ilkSecilenUlke]: 'benim' } : {}, ilkSecilenUlke);
      Kure.yolCiz(null, []);
    }
    Kure.sec(menuAcik ? null : secilenUlke);
  }
  const SAYAC_SIMGELERI = {
    tur: '<path d="M6 3h12M6 21h12M7 3c0 6 4 6 4 9s-4 3-4 9M17 3c0 6-4 6-4 9s4 3 4 9"/>',
    altin:
      '<ellipse cx="12" cy="6.500" rx="7" ry="3"/><path d="M5 6.500v5.500c0 4 14 4 14 0V6.500M5 12v5.500c0 4 14 4 14 0V12"/>',
    ulke: '<path d="M4 21V9l3 2V8l3 2V6h4v4l3-2v3l3-2v12zM10 21v-5h4v5"/>',
    muttefik: '<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>',
  };
  let eskiSayac = null;
  function sayaclariCiz() {
    const kim = oge('kim'),
      iki = !menuAcik && oyun?.iki;
    document.body.classList.toggle('iki', !!iki);
    kim.hidden = !iki;
    if (iki) {
      kim.style.setProperty('--u', OYUNCU_RENKLERI[oyun.iki.no]);
      kim.innerHTML = `<b>${oyuncuAd(oyun.iki.no)}</b><span>${window.ad(oyun.ev)}</span>`;
    }
    for (const i of ['defterAc']) oge(i).hidden = !oyun;
    if (!oyun || menuAcik) {
      oge('sayac').innerHTML = '';
      eskiSayac = null;
      return;
    }
    const v = { tur: oyun.tur, altin: oyun.altin, ulke: oyun.sahip.length, muttefik: oyun.muttefik.length },
      ad = {
        tur: metin('tur'),
        altin: suankiDonem().para[0].toLocaleUpperCase(dil) + suankiDonem().para.slice(1),
        ulke: metin('ulke'),
        muttefik: metin('muttefik'),
      };
    if (!eskiSayac || !oge('sayac').children.length)
      oge('sayac').innerHTML = Object.keys(v)
        .map(
          (k) =>
            `<div data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${SAYAC_SIMGELERI[k]}</svg><dt></dt><dd>${v[k]}</dd></div>`,
        )
        .join('');
    for (const e of oge('sayac').children) {
      const k = e.dataset.k,
        a = eskiSayac?.[k] ?? v[k],
        b = v[k],
        dd = e.querySelector('dd');
      e.querySelector('dt').textContent = ad[k];
      if (a == b) {
        dd.textContent = b;
        continue;
      }
      if (k != 'tur') {
        const f = document.createElement('span');
        f.className = 'fark ' + (b > a ? 'arti' : 'eksi');
        f.textContent = (b > a ? '+' : '') + (b - a);
        e.append(f);
        setTimeout(() => f.remove(), 1500);
      }
      if (azHareket) {
        dd.textContent = b;
        continue;
      }
      const t0 = performance.now(),
        no = (e._n = (e._n || 0) + 1),
        ad1 = (n) => {
          if (e._n != no) return;
          const q = Math.min(1, (n - t0) / 700);
          dd.textContent = Math.round(a + (b - a) * (1 - (1 - q) ** 3));
          if (q < 1) requestAnimationFrame(ad1);
        };
      requestAnimationFrame(ad1);
    }
    eskiSayac = v;
  }
  const azHareket = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function turYazisi(b, a) {
    const e = oge('afis');
    e.innerHTML = `<b>${b}</b><span>${a}</span>`;
    e.classList.remove('gec');
    e.offsetWidth;
    e.classList.add('gec');
  }
  const konfeti = () =>
    `<div class="konfeti" aria-hidden="true">${[...Array(34)].map((_, i) => `<i style="--x:${(Math.random() * 100) | 0}%;--d:${(Math.random() * 0.7).toFixed(2)}s;--r:${(Math.random() * 900 - 450) | 0}deg;--c:${['#25d9c4', '#ff8166', '#ffd98a', '#eef3fc'][i % 4]}"></i>`).join('')}</div>`;
  let beklemeSayaci;
  const okuDugmesi = () => `<button data-oku>${metin('sesli')}</button>`;
  function soruCiz() {
    const d = oge('soru'),
      q = !menuAcik && oyun?.q;
    sesiDurdur();
    if (!q) {
      if (d.open) d.close();
      return;
    }
    sesPaketiGetir(sesAdi(q.i)).catch(() => {});
    sesPaketiGetir(dil + '-harf').catch(() => {});
    const s = soruMetni(q.i),
      bit = q.cevap != null,
      o = suankiDonem().olaylar[oyun.olayNo - 1],
      [b, a] =
        q.tip == 'savunma'
          ? [
              ulkeAdi(q.c),
              `${q.h == oyun.ev ? `${ulkeAdi(q.c)} ${suankiDonem().tehdit}` : metin('icinH', q.c, q.h)}. ${metin('savustur')}`,
            ]
          : q.tip == 'donem'
            ? [`${o[0]}: ${o[1]}`, o[2]]
            : [ulkeAdi(q.c), metin('icin', suankiDonem().e[q.tip])];
    d.innerHTML = `<div class="ust">${hamleSimgesi(q.tip)}<div><h2>${b}</h2><p>${a}</p></div><span class="zor z${SORULAR[q.i].z}">${metin('zor')[SORULAR[q.i].z - 1]}</span></div>
 <div class="ic"><p class="soru">${s.s}</p><div class="sik ${bit ? '' : 'yeni'}">${q.sira.map((k, n) => `<button data-c="${k}" style="--n:${n}" ${bit ? 'disabled' : ''} class="${bit ? (k == 0 ? 'dogru' : k == q.cevap ? 'yanlis' : '') : ''}"><kbd>${'ABCD'[n]}</kbd>${s.y[k]}</button>`).join('')}</div>
 ${bit ? `<div class="sonuc" role="status"><h3 class="${q.cevap == 0 ? 'ok' : 'yok'}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15"/><path d="${q.cevap == 0 ? 'm9 17 5 5 10-11' : 'm10.500 10.500 11 11m0-11-11 11'}"/></svg><span>${q.cevap == 0 ? metin('dogru') : metin('yanlis')} ${iletiMetni(q.metin)}</span></h3>${q.cevap == 0 ? `<p>${s.a}</p><details><summary>${metin('dahaCok')}</summary><p>${ANLATIM[q.i][dil]}</p></details>` : `<p class="dogrusu">${metin('dogrusu')} <b>${s.y[0]}</b></p><div class="ders"><h3>${metin('konu')}</h3><p>${ANLATIM[q.i][dil]}</p><p>${s.a}</p></div>`}<div class="sat"><button data-ders>${metin('anlatOku')}</button>${googleBaglantisi(q.i)}</div><button class="ana" id="devam" ${kalanSaniye(q) ? `disabled style="--s:${BEKLEME_SURESI}s"` : ''}>${kalanSaniye(q) ? metin('bekle', kalanSaniye(q)) : metin('devam')}</button></div>` : `<div class="sat">${okuDugmesi()}</div>`}</div>`;
    if (!d.open) d.showModal();
    clearInterval(beklemeSayaci);
    if (bit) {
      if (kalanSaniye(q))
        beklemeSayaci = setInterval(() => {
          const b = oge('devam'),
            n = kalanSaniye(q);
          if (!b || oyun?.q != q) return clearInterval(beklemeSayaci);
          if (n) return (b.textContent = metin('bekle', n));
          clearInterval(beklemeSayaci);
          b.disabled = false;
          b.textContent = metin('devam');
          if (document.activeElement == document.body || document.activeElement == d)
            b.focus({ preventScroll: true });
        }, 250);
      oge('devam').focus({ preventScroll: true });
      q.cevap == 0
        ? oge('devam').scrollIntoView({ block: 'nearest' })
        : d.querySelector('.sonuc').scrollIntoView({ block: 'start' });
    } else d.scrollTop = 0;
  }
  const googleBaglantisi = (i) => {
    const s = soruMetni(i),
      u = HARITA.bugun?.ulke[SORULAR[i].u[0]],
      q = /^[\d\s.-]+$|^MÖ|BC$/.test(s.y[0])
        ? s.s.slice(0, 70)
        : s.y[0] + ' ' + (u ? (dil == 'en' ? u.en : u.ad) : metin('tarih'));
    return `<a href="${'https://www.google.com/search?q=' + encodeURIComponent(q.replace(/[()"?]/g, ''))}" target="_blank" rel="noopener">${metin('google')}</a>`;
  };
  function ekraniCiz() {
    if (oyun && !menuAcik) {
      kayitYaz(KAYIT_ADI, oyun);
    }
    sayaclariCiz();
    haritayiBoya();
    paneliCiz();
    soruCiz();
  }
  // --- Dönem yükleme
  function haritaYukle(d) {
    return new Promise((ok, red) => {
      if (window.HARITA?.[d]) return ok();
      const s = document.createElement('script');
      s.src = `harita-${d}.js`;
      s.onload = ok;
      s.onerror = red;
      document.body.append(s);
    });
  }
  const ulkeleriSirala = () =>
    (ulkeKodlari = Object.keys(ulkeler).sort((a, b) => ulkeAdi(a).localeCompare(ulkeAdi(b), dil)));
  let istekNo = 0;
  async function donemSec(d) {
    const n = ++istekNo;
    donem = d;
    document.querySelectorAll('#donemler button').forEach((b) => {
      b.setAttribute('aria-checked', b.dataset.d == d);
      b.tabIndex = b.dataset.d == d ? 0 : -1;
    });
    try {
      await haritaYukle(d);
      await haritaYukle('bugun');
    } catch {
      return pencereAc(metin('haritaYok'), `<p>${metin('tekrarDene')}</p>${kapatDugmesi()}`);
    }
    if (n != istekNo) return;
    ulkeler = HARITA[d].ulke;
    ulkeleriSirala();
    bilgiKutusu();
    HARITA[d].halk ??= HALK.filter((h) => h[0].split(' ').includes(d)).map(([, x, y, a, b, m, n]) => ({
      x,
      y,
      ad: () => (dil == 'en' ? b : a),
      m: () => (dil == 'en' ? n : m),
    }));
    Kure.yukle(HARITA[d]);
    haritayiBoya();
  }
  function menuyuAc(ac) {
    menuAcik = ac;
    document.body.classList.toggle('menude', ac);
    oge('surdur').hidden = !kayitOku(KAYIT_ADI);
    Kure.don(ac);
    ilkSecilenUlke = null;
    if (ac) {
      oyun = null;
      secilenUlke = null;
      donemSec(donem);
    } else ekraniCiz();
    setTimeout(Kure.uzak, 60);
  }
  async function kayittanDevam() {
    const k = kayitOku(KAYIT_ADI);
    if (!k) return;
    await donemSec(k.donem);
    oyun = k;
    [...oyun.defter, ...(rakipOyuncu()?.defter || [])].forEach(
      (x) => sorulanlar.includes(x.i) || sorulanlar.push(x.i),
    );
    secilenUlke = oyun.q?.c || null;
    delete oyun.sinav;
    delete oyun.test;
    menuyuAc(false);
    setTimeout(() => Kure.git(secilenUlke || oyun.ev, true), 120);
    if (oyun.bitti) sonEkran();
  }

  // --- Pencereler
  function pencereAc(b, ic) {
    const d = oge('pencere');
    d.innerHTML = `<div class="ust"><h2>${b}</h2></div><div class="ic">${ic}</div>`;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
  }
  const kapatDugmesi = () => `<button data-kapat>${metin('kapat')}</button>`,
    yuzdeHesapla = (d, n) => (n ? Math.round((d / n) * 100) : 0);
  const dogruluk = () => {
    const n = oyun.defter.length,
      d = oyun.defter.filter((x) => x.ok).length;
    return metin('dogruluk', n, d, yuzdeHesapla(d, n));
  };
  function defteriAc() {
    const son = {};
    oyun?.defter.forEach((x) => (son[x.i] = x.ok));
    const l = Object.entries(son).sort((a, b) => a[1] - b[1]);
    pencereAc(
      metin('defterBas'),
      (l.length
        ? `<p>${dogruluk()}. ${metin('defterUst')}</p>` +
          l
            .map(
              ([i, ok]) =>
                `<div class="kayit ${ok ? '' : 'x'}"><b>${soruMetni(i).s}</b><span class="y">${soruMetni(i).y[0]}</span>${ok ? '' : `<span class="yn">${metin('yanlisin')}</span>`}${ok ? '' : `<p>${ANLATIM[i][dil]}</p>`}<p>${soruMetni(i).a} ${googleBaglantisi(i)}</p></div>`,
            )
            .join('')
        : `<p>${metin('defterBos')}</p>`) + kapatDugmesi(),
    );
  }
  function yardimAc() {
    pencereAc(
      metin('nasil'),
      `<ul>${metin(
        'yardimL',
        TUR_BASINA_HAMLE,
        Object.values(suankiDonem().e).map(kucukHarf).join(', '),
        suankiDonem().ad,
        hedefSinirlari(),
        suankiDonem().para,
        oyuncuSayisi == 2 || !!oyun?.iki,
      )
        .map((x) => `<li>${x}</li>`)
        .join('')}</ul><p class="alt">${metin('yardimN')}</p><div class="sat">${kapatDugmesi()}</div>`,
    );
  }
  // Geri alınamayan her adımdan önce sorulur
  const eminMi = (m, evet, veri) =>
    pencereAc(
      metin('emin'),
      `<p>${m}</p><div class="sat"><button class="ana" data-kapat>${metin('vazgec')}</button><button ${veri}>${evet}</button></div>`,
    );
  const turSor = () =>
    oyun.hamle && !oyun.bitti
      ? eminMi(metin('eminTur', oyun.hamle), metin('evetTur'), 'data-evet="tur"')
      : turBitir();
  function oyunMenu() {
    if (!oyun || oyun.bitti) return menuyuAc(true);
    pencereAc(
      metin('oyunMenu'),
      `<p>${metin('anaNot')}</p><button class="ana" data-kapat>${metin('oyunaDon')}</button><button data-menu>${metin('anaMenu')}</button><button data-bitir>${metin('oyunuBitir')}</button>`,
    );
  }
  function oyunaBasla(c) {
    if (oyuncuSayisi == 2 && !ilkSecilenUlke) {
      ilkSecilenUlke = c;
      secilenUlke = null;
      bilgiKutusu();
      haritayiBoya();
      return paneliCiz();
    }
    oyun = yeniOyun(ilkSecilenUlke || c);
    if (ilkSecilenUlke)
      oyun.iki = {
        no: 0,
        diger: Object.fromEntries(Object.entries(yeniOyun(c)).filter(([k]) => OYUNCU_ALANLARI.includes(k))),
      };
    ilkSecilenUlke = null;
    secilenUlke = null;
    ekraniCiz();
    Kure.git(oyun.ev, true);
    yardimAc();
  }
  function ulkeBul() {
    pencereAc(
      metin('bul'),
      `<input id="ara" placeholder="${metin('ulkeAdi')}" aria-label="${metin('ulkeAdi')}" autocomplete="off"><div id="bulunan"></div>${kapatDugmesi()}`,
    );
    bulunanlariCiz('');
    oge('ara').focus();
  }
  const bulunanlariCiz = (v) => {
    const l = ulkeKodlari.filter((c) => kucukHarf(ulkeAdi(c)).includes(kucukHarf(v.trim())));
    oge('bulunan').innerHTML =
      l.map((c) => `<button data-git="${c}">${ulkeAdi(c)}</button>`).join('') ||
      `<p>${metin('bulunamadi')}</p>`;
  };
  const ulkeSec = (c, uc) => {
    bilgiKutusu();
    secilenUlke = c;
    Kure.sec(c);
    if (uc) Kure.git(c, true);
    paneliCiz();
    oge('panel').scrollTop = 0;
  };

  // --- Sonuç ve araştırma
  const oranSatiri = (a, d, n) =>
    `<span>${a}</span><div class="cubuk"><i style="width:${yuzdeHesapla(d, n)}%"></i></div><b>${n ? `${d}/${n}` : '-'}</b>`;
  function sonEkran() {
    if (!oyun) return;
    if (oyun.iki) return ikiKisilikSonuc();
    const hata = [...new Set(oyun.defter.filter((d) => !d.ok).map((d) => d.i))],
      z = (n) => oyun.defter.filter((d) => SORULAR[d.i].z == n),
      v = oyun.sev || {},
      ul = Object.keys(HEDEF_SAYILARI)
        .filter((k) => v[k] > 1)
        .map(hedefAd);
    pencereAc(
      metin('sonBas', oyun.ev),
      `<p>${metin('sonOzet', oyun.tur, oyun.sahip.length, oyun.muttefik.length, oyun.altin, suankiDonem().para)} ${oyun.sahip.length >= ulkeKodlari.length ? metin('dunyaSenin') : ''}${ul.length ? ' <b>' + metin('ulasilan', ul.join(', ')) + '</b>' : ''}</p>
 <h3>${metin('yanitlarin')}</h3><div class="oran">${metin('zor')
   .map((a, i) => oranSatiri(a, z(i + 1).filter((d) => d.ok).length, z(i + 1).length))
   .join('')}</div>${hata.length ? `<p>${metin('duzelen', hata.length)}</p>` : ''}
 <h3>${metin('gercekte')}</h3><p>${suankiDonem().tarihte}</p>
 <div class="sat"><button data-defter>${metin('defteriAc')}</button><button data-menu>${metin('yeniOyun')}</button></div>`,
    );
  }

  // İki kişilik sonuç: hedefe ilk ulaşan kazanır; erken bitirilirse hedefine daha yakın olan öndedir
  function ikiKisilikSonuc() {
    const o = [oyun, rakipOyuncu()];
    if (oyun.iki.no) o.reverse();
    const yakin = (p) =>
        Math.min(
          100,
          Math.max(
            ...[
              [p.sahip, 'ulke'],
              [p.muttefik, 'muttefik'],
              [{ length: p.altin }, 'altin'],
            ].map(([l, k]) =>
              Math.floor(
                (l.length /
                  (k == 'ulke' ? Math.min(ulkeKodlari.length, HEDEF_SAYILARI.ulke) : HEDEF_SAYILARI[k])) *
                  100,
              ),
            ),
          ),
        ),
      y = o.map(yakin),
      en = oyun.kazanan ?? (y[0] == y[1] ? null : y[0] > y[1] ? 0 : 1),
      dogru = (p) => {
        const n = p.defter.length,
          d = p.defter.filter((x) => x.ok).length;
        return `${d}/${n}`;
      },
      sat = (a, f) => `<tr><th scope="row">${a}</th>${o.map((p, i) => `<td>${f(p, i)}</td>`).join('')}</tr>`;
    pencereAc(
      en == null ? metin('berabere') : oyun.kazanan != null ? metin('kazandi', en) : metin('onde', en),
      `${oyun.kazanan != null ? konfeti() : ''}<table class="kars"><tr><td></td>${o.map((p, i) => `<th scope="col" style="--u:${OYUNCU_RENKLERI[i]}" class="${i == en ? 'en' : ''}">${oyuncuAd(i)}<small>${ulkeAdi(p.ev)}</small></th>`).join('')}</tr>
 ${sat(metin('ulke'), (p) => p.sahip.length)}${sat(metin('muttefik'), (p) => p.muttefik.length)}${sat(suankiDonem().para[0].toLocaleUpperCase(dil) + suankiDonem().para.slice(1), (p) => p.altin)}${sat(metin('dogruY'), dogru)}${sat(metin('yakinlik'), (p, i) => y[i] + '%')}</table>
 <h3>${metin('gercekte')}</h3><p>${suankiDonem().tarihte}</p><div class="sat"><button class="ana" data-menu>${metin('yeniOyun')}</button><button data-kapat>${metin('kapat')}</button></div>`,
    );
  }

  // --- Kurulum ve olaylar
  function bilgiKutusu(h) {
    const e = oge('bilgi');
    e.hidden = !h;
    if (!h) return;
    const bos = h == 'bos';
    e.innerHTML = `<b>${bos ? metin('bosYer') : h.ad()}</b><p>${bos ? metin((oyun?.donem || donem) == 'bugun' ? 'bosMB' : 'bosM') : h.m()}</p>`;
    e.style.animation = 'none';
    e.offsetWidth;
    e.style.animation = '';
  }
  const kureVar = Kure.kur(oge('harita'), (c, h) => {
    if (menuAcik) return;
    bilgiKutusu(h);
    if (c) ulkeSec(c);
  });
  oge('yok').hidden = kureVar;
  const donemCiz = () =>
    (oge('donemler').innerHTML = ['13', '16', '18', '20', 'bugun']
      .map(
        (d) =>
          `<button role="radio" data-d="${d}" aria-checked="${d == donem}" tabindex="${d == donem ? 0 : -1}">${DONEM_RESIMLERI[d]}<b>${donemMetni(d).ad}</b><i>${donemMetni(d).yil}</i><small>${donemMetni(d).alt}</small></button>`,
      )
      .join(''));
  function kisiSec(n) {
    oyuncuSayisi = n;
    document.querySelectorAll('[data-kisi]').forEach((b) => {
      const s = b.dataset.kisi == n;
      b.setAttribute('aria-checked', s);
      b.tabIndex = s ? 0 : -1;
    });
  }
  function dilSec(d) {
    dil = d;
    kayitYaz('historycraft-dil', d);
    document.documentElement.lang = d;
    document.querySelectorAll('[data-m]').forEach((e) => (e.textContent = metin(e.dataset.m)));
    document.querySelectorAll('[data-ma]').forEach((e) => e.setAttribute('aria-label', metin(e.dataset.ma)));
    oge('donemler').setAttribute('aria-label', metin('donem'));
    oge('kisiler').setAttribute('aria-label', metin('kacKisi'));
    document.querySelectorAll('[data-dil]').forEach((b) => {
      b.setAttribute('aria-checked', b.dataset.dil == d);
      b.tabIndex = b.dataset.dil == d ? 0 : -1;
    });
    ulkeleriSirala();
    donemCiz();
    Kure.adlar(ulkeAdi);
    sayaclariCiz();
    paneliCiz();
  }
  document.addEventListener('keydown', (e) => {
    const r = e.target.closest?.('[role=radio]');
    if (r && /^Arrow/.test(e.key)) {
      const l = [...r.parentNode.children],
        y = l[(l.indexOf(r) + (/Down|Right/.test(e.key) ? 1 : l.length - 1)) % l.length],
        k = y.dataset.d
          ? `[data-d="${y.dataset.d}"]`
          : y.dataset.kisi
            ? `[data-kisi="${y.dataset.kisi}"]`
            : `[data-dil="${y.dataset.dil}"]`;
      e.preventDefault();
      y.click();
      document.querySelector(k)?.focus();
      return;
    }
    if (!oge('soru').open || e.ctrlKey || e.metaKey || e.key.length > 1) return;
    const n = Math.max('1234'.indexOf(e.key), 'abcd'.indexOf(kucukHarf(e.key)));
    if (n < 0) return;
    oge('soru').querySelectorAll('.sik button')[n]?.click();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.d) donemSec(d.d);
    else if (d.dil) dilSec(d.dil);
    else if (d.kisi) kisiSec(+d.kisi);
    else if (d.basla) {
      const k = kayitOku(KAYIT_ADI);
      if (ilkSecilenUlke) oyunaBasla(d.basla);
      else if (k && !k.bitti && HARITA[k.donem])
        eminMi(
          metin('eminYeni', HARITA[k.donem].ulke[k.ev][dil == 'en' ? 'en' : 'ad']),
          metin('evetYeni'),
          `data-evet="yeni" data-c2="${d.basla}"`,
        );
      else if (k && !k.bitti)
        haritaYukle(k.donem).then(
          () => b.click(),
          () => oyunaBasla(d.basla),
        );
      else oyunaBasla(d.basla);
    } else if (d.evet) {
      oge('pencere').close();
      if (d.evet == 'tur') turBitir();
      else if (d.evet == 'bitir') oyunuBitir();
      else oyunaBasla(d.c2);
    } else if ('bitir' in d) eminMi(metin('eminBitir'), metin('evetBitir'), 'data-evet="bitir"');
    else if (d.e) hamleYap(d.e, secilenUlke);
    else if (d.c) cevapla(+d.c);
    else if (b.id == 'devam') devamEt();
    else if (d.git) {
      oge('pencere').close();
      ulkeSec(d.git, true);
    } else if ('bul' in d) ulkeBul();
    else if ('tur' in d) turSor();
    else if ('kapat' in d) oge('pencere').close();
    else if ('defter' in d) defteriAc();
    else if ('son' in d) sonEkran();
    else if ('menu' in d) {
      oge('pencere').close();
      menuyuAc(true);
    } else if ('ders' in d) seslendir(b, 'ders');
    else if ('oku' in d) seslendir(b, 'soru');
  });
  document.addEventListener('input', (e) => {
    if (e.target.id == 'ara') bulunanlariCiz(e.target.value);
  });
  oge('basla').onclick = () => {
    if (!ulkeKodlari.length) return;
    menuyuAc(false);
  };
  oge('surdur').onclick = kayittanDevam;
  oge('yardim2').onclick = yardimAc;
  oge('bulAc').onclick = ulkeBul;
  oge('defterAc').onclick = defteriAc;
  oge('yardimAc').onclick = yardimAc;
  oge('menuAc').onclick = oyunMenu;
  oge('sesAc').onclick = () => {
    sesAcik = !sesAcik;
    kayitYaz('historycraft-ses', sesAcik);
    sesSimge();
  };
  oge('art').onclick = () => Kure.yakin(1.5);
  oge('eks').onclick = () => Kure.yakin(1 / 1.5);
  oge('ev').onclick = () => (oyun ? Kure.git(oyun.ev, true) : Kure.uzak());
  oge('soru').addEventListener('cancel', (e) => e.preventDefault());
  oge('soru').addEventListener('close', () => {
    if (!menuAcik && oyun?.q) soruCiz();
  });
  sesAcik = kayitOku('historycraft-ses') ?? true;
  sesSimge();
  kisiSec(1);
  dilSec(dil);
  document.fonts?.ready.then(Kure.iste);
  const ilkAcilis = (d) => {
    donemSec(donem);
    menuyuAc(true);
    if (d?.devam) kayittanDevam();
  };
  window.claude?.hot?.snapshot?.(() => ({ devam: !!oyun && !menuAcik }));
  window.claude?.hot?.ready ? window.claude.hot.ready(ilkAcilis) : ilkAcilis(window.claude?.hot?.data);
}
