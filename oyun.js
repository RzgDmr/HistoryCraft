{
  const oge = (id) => document.getElementById(id);
  // --- Kurallar: dengeyi değiştirmek için yalnız burayı düzenleyin
  const TUR_BASINA_HAMLE = 3;
  const BEKLEME_SURESI = 5;
  const HEDEF_SAYILARI = { ulke: 12, muttefik: 8, altin: 5000 };
  const FETIH_BEDELI = [0, 100, 200, 350];
  const ELCI_BEDELI = 20;
  const BASLANGIC_PARASI = 250;
  const ulkeGeliri = (guc) => 10 * guc;
  const ticaretYoluGeliri = (guc) => 5 * guc;
  const ticaretKazanci = (guc) => 30 * guc;
  const muttefikGeliri = (guc) => 8 * guc;
  const sinirla = (deger, enAz = -100, enCok = 100) => Math.max(enAz, Math.min(enCok, deger));

  // --- Durum. oyun düz JSON'dur; her değişiklikte tarayıcıya kaydedilir.
  let oyun = null;
  let secilenUlke = null;
  let ulkeler = {};
  let ulkeKodlari = [];
  let donem = '16';
  let menuAcik = true;
  let sesAcik = true;
  const KAYIT_ADI = 'historycraft-1';
  const kayitOku = (anahtar) => {
    try {
      return JSON.parse(localStorage.getItem(anahtar));
    } catch {
      return null;
    }
  };
  const kayitYaz = (anahtar, deger) => {
    try {
      deger == null ? localStorage.removeItem(anahtar) : localStorage.setItem(anahtar, JSON.stringify(deger));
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
  let oyuncuSayisi = 1;
  let ilkSecilenUlke = null;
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
  ];
  const OYUNCU_RENKLERI = ['#25d9c4', '#ff5c8a'];
  const rakipOyuncu = () => oyun?.iki?.diger;
  const rakibinMi = (ulke) => !!rakipOyuncu()?.sahip.includes(ulke);
  const oyuncuAd = (n) => metin('oyuncu', n + 1);
  function sirayiDegistir() {
    const bekleyen = oyun.iki.diger;
    oyun.iki.diger = Object.fromEntries(OYUNCU_ALANLARI.map((alan) => [alan, oyun[alan]]));
    Object.assign(oyun, bekleyen);
    oyun.iki.no ^= 1;
    eskiSayac = null;
  }
  // Osmanlı Devleti'ne ve Osmanlı'yı yöneten oyuncunun topraklarına kimse saldıramaz
  const OSMANLI = 'OSM';
  const osmanliTopragiMi = (ulke) =>
    ulke == OSMANLI ||
    (oyun.ev == OSMANLI && benimMi(ulke)) ||
    (rakipOyuncu()?.ev == OSMANLI && rakibinMi(ulke));
  const fethedilebilirUlkeSayisi = () =>
    ulkeKodlari.length - (ulkeler[OSMANLI] && oyun && !benimMi(OSMANLI) ? 1 : 0);
  function hamleEngeli(hamle, ulke) {
    if (hamle == 'fetih' && osmanliTopragiMi(ulke)) return metin('osmanliyaSaldirilmaz');
    if (rakipOyuncu()?.ev == ulke) return metin('rakipEv');
    if (rakibinMi(ulke) && hamle != 'fetih') return metin('rakipT');
    return HAMLELER[hamle].engel(ulke);
  }
  // --- Dil
  let dil = kayitOku('historycraft-dil') == 'en' ? 'en' : 'tr';
  const metin = (anahtar, ...degerler) => {
    const deger = METIN[dil][anahtar];
    return typeof deger == 'function' ? deger(...degerler) : deger;
  };
  const donemMetni = (donemKodu) =>
    dil == 'en'
      ? {
          ...DONEM[donemKodu],
          ...DONEM_EN[donemKodu],
          olaylar: DONEM[donemKodu].olaylar.map((olay, olayNo) => [
            olay[0],
            ...DONEM_EN[donemKodu].olaylar[olayNo],
          ]),
        }
      : DONEM[donemKodu];
  const suankiDonem = () => donemMetni(oyun ? oyun.donem : donem);
  const soruMetni = (soruNo) => (dil == 'en' ? SORULAR_EN[soruNo] : SORULAR[soruNo]);
  // Ulaşılan her hedef bir kat büyür; ülke hedefi haritadaki ülke sayısını geçemez
  const hedefSinirlari = () => {
    const seviye = oyun?.sev || { ulke: 1, muttefik: 1, altin: 1 };
    return {
      ulke: Math.min(fethedilebilirUlkeSayisi(), HEDEF_SAYILARI.ulke * seviye.ulke),
      muttefik: HEDEF_SAYILARI.muttefik * seviye.muttefik,
      altin: HEDEF_SAYILARI.altin * seviye.altin,
    };
  };

  // Her ülke çifti için oyuna özel, rastgele ama sabit başlangıç ilişkisi (-50..50)
  function sabitRastgele(yazi, tohum = oyun.tohum) {
    let karma = tohum ^ 0x9e3779b9;
    for (const harf of yazi) karma = Math.imul(karma ^ harf.charCodeAt(0), 0x01000193);
    karma ^= karma >>> 15;
    karma = Math.imul(karma, 0x85ebca6b);
    karma ^= karma >>> 13;
    karma = Math.imul(karma, 0xc2b2ae35);
    return ((karma ^ (karma >>> 16)) >>> 0) / 2 ** 32;
  }
  const baslangicIliskisi = (a, b) => {
    const cift = a < b ? a + '-' + b : b + '-' + a;
    return Math.round((sabitRastgele(cift) + sabitRastgele(cift + 'x')) * 50 - 50);
  };
  const iliski = (ulke) => sinirla(baslangicIliskisi(oyun.ev, ulke) + (oyun.fark[ulke] || 0));
  const iliskiDegistir = (ulke, puan) => {
    if (!benimMi(ulke)) oyun.fark[ulke] = sinirla(iliski(ulke) + puan) - baslangicIliskisi(oyun.ev, ulke);
  };
  const benimMi = (ulke) => oyun.sahip.includes(ulke);
  const muttefikMi = (ulke) => oyun.muttefik.includes(ulke);
  const ulkeAdi = (ulke) => (dil == 'en' ? ulkeler[ulke].en : ulkeler[ulke].ad);
  const ulkeTanitimi = (ulke) => (dil == 'en' ? ulkeler[ulke].men : ulkeler[ulke].m);
  window.ad = ulkeAdi; // dil.js'teki metinler ülke adını buradan yazar
  const komsuMu = (ulke) => ulkeler[ulke].k.some(benimMi);
  const fetihBedeli = (ulke) => Math.round(FETIH_BEDELI[ulkeler[ulke].g] * (komsuMu(ulke) ? 1 : 1.5));
  const turGeliri = () =>
    oyun.sahip.reduce((toplam, ulke) => toplam + ulkeGeliri(ulkeler[ulke].g), 0) +
    oyun.muttefik.reduce((toplam, ulke) => toplam + muttefikGeliri(ulkeler[ulke].g), 0) +
    Object.entries(oyun.yol).reduce(
      (toplam, [ulke, yolSayisi]) =>
        toplam + (benimMi(ulke) ? 0 : yolSayisi * ticaretYoluGeliri(ulkeler[ulke].g)),
      0,
    );
  const unvan = (puan) =>
    metin('unvan')[puan <= -60 ? 0 : puan <= -20 ? 1 : puan < 20 ? 2 : puan < 60 ? 3 : 4];
  const DURUM_RENKLERI = [
    [222, 60, 54],
    [240, 140, 80],
    [235, 212, 130],
    [128, 200, 110],
    [46, 184, 104],
  ];
  const durumRengi = (puan) => {
    const konum = (sinirla(puan) + 100) / 50;
    const sira = Math.min(3, konum | 0);
    const kesir = konum - sira;
    return `rgb(${DURUM_RENKLERI[sira].map((kanal, kanalNo) => Math.round(kanal + (DURUM_RENKLERI[sira + 1][kanalNo] - kanal) * kesir))})`;
  };
  // İletiler dilden bağımsız saklanır: {n:tur, c:ülke, b:[başarılı mı, eylem], m:[metin anahtarı, ...değerler]}
  const olayEkle = (yeniOlay) => {
    oyun.olay.unshift({ n: oyun.tur, ...yeniOlay });
    oyun.olay.length = Math.min(oyun.olay.length, 12);
  };
  const iletiMetni = (ileti) =>
    typeof ileti == 'string'
      ? ileti
      : (ileti.b && suankiDonem()[ileti.b[0] ? 'iyi' : 'kotu'][ileti.b[1]]
          ? suankiDonem()[ileti.b[0] ? 'iyi' : 'kotu'][ileti.b[1]] + '. '
          : '') + metin(...ileti.m.map((x) => (x == '@para' ? suankiDonem().para : x)));
  const olayYaz = (kayit) =>
    typeof kayit == 'string'
      ? kayit
      : `${metin('turNo', kayit.n)}: ${kayit.c && ulkeler[kayit.c] ? ulkeAdi(kayit.c) + ': ' : ''}${iletiMetni(kayit)}`;
  const kucukHarf = (s) => s.toLocaleLowerCase(dil);
  const sayi = (x, n = 2) => (Number.isFinite(x) ? x.toFixed(n).replace('.', dil == 'tr' ? ',' : '.') : '-');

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
      bilgi: (ulke) =>
        metin(
          'ticaretB',
          ticaretKazanci(ulkeler[ulke].g),
          suankiDonem().para,
          (oyun.yol[ulke] || 0) < 3 ? ticaretYoluGeliri(ulkeler[ulke].g) : 0,
          10,
        ),
      engel: (ulke) => (iliski(ulke) <= -60 ? metin('ticaretE') : ''),
      iyi: (ulke) => {
        const miktar = ticaretKazanci(ulkeler[ulke].g);
        oyun.altin += miktar;
        oyun.yol[ulke] = Math.min(3, (oyun.yol[ulke] || 0) + 1);
        iliskiDegistir(ulke, 10);
        return ['ticaretI', miktar, PARA_BIRIMI];
      },
      kotu: (ulke) => {
        iliskiDegistir(ulke, -5);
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
      engel: (ulke) => (iliski(ulke) >= 100 ? metin('elciE') : ''),
      iyi: (ulke) => {
        iliskiDegistir(ulke, 25);
        return ['elciI'];
      },
      kotu: (ulke) => {
        iliskiDegistir(ulke, -5);
        return ['dustu', 5];
      },
    },
    ittifak: {
      z: 2,
      simge: simgeCiz(
        '<path d="M8 4v37M36 4v37" stroke="#e8d6b0" stroke-width="2.6"/><path d="M9 6h15l-4 6 4 6H9z" fill="#25d9c4"/><path d="M35 17H20l4 6-4 6h15z" fill="#ffd98a"/>',
      ),
      bedel: () => 0,
      bilgi: (ulke) => metin('ittifakB', muttefikGeliri(ulkeler[ulke].g), suankiDonem().para),
      engel: (ulke) =>
        muttefikMi(ulke) ? metin('zatenM') : iliski(ulke) < 50 ? metin('durum50', iliski(ulke)) : '',
      iyi: (ulke) => {
        oyun.muttefik.push(ulke);
        iliskiDegistir(ulke, Math.max(0, 80 - iliski(ulke)));
        return ['ittifakI'];
      },
      kotu: (ulke) => {
        iliskiDegistir(ulke, -10);
        return ['dustu', 10];
      },
    },
    fetih: {
      z: 3,
      simge: simgeCiz(
        '<path d="m6 4 24 24-3 3L4 8zM38 4 14 28l3 3L40 8z" fill="#d8e4f7"/><path d="m23 34 10-10 2.4 2.4-4 4 8 8-3 3-8-8-3 3zM21 34 11 24l-2.4 2.4 4 4-8 8 3 3 8-8 3 3z" fill="#ff8166"/>',
      ),
      bedel: fetihBedeli,
      bilgi: (ulke) => metin('fetihB', komsuMu(ulke)),
      engel: (ulke) =>
        muttefikMi(ulke) ? metin('seninM') : oyun.donem == 'bugun' && iliski(ulke) < 0 ? metin('oylama') : '',
      iyi: (ulke) => {
        const yakin = (digerUlke) => baslangicIliskisi(ulke, digerUlke) >= 30;
        ulkeKodlari
          .filter(
            (digerUlke) =>
              digerUlke != ulke &&
              !benimMi(digerUlke) &&
              (yakin(digerUlke) || ulkeler[ulke].k.includes(digerUlke)),
          )
          .forEach((digerUlke) => iliskiDegistir(digerUlke, yakin(digerUlke) ? -15 : -8));
        oyun.sahip.push(ulke);
        const rakip = rakipOyuncu();
        if (rakip) {
          rakip.sahip = rakip.sahip.filter((digerUlke) => digerUlke != ulke);
          rakip.muttefik = rakip.muttefik.filter((digerUlke) => digerUlke != ulke);
          delete rakip.yol[ulke];
        }
        const ayrilanlar = oyun.muttefik.filter((digerUlke) => digerUlke != ulke && iliski(digerUlke) < 50);
        oyun.muttefik = oyun.muttefik.filter((digerUlke) => digerUlke != ulke && iliski(digerUlke) >= 50);
        return ['fetihI', ulke, ayrilanlar];
      },
      kotu: (ulke) => {
        iliskiDegistir(ulke, -30);
        return ['dustu', 30];
      },
    },
    savunma: {
      z: 2,
      simge: simgeCiz(
        '<path d="M22 3 6 9v12c0 10 8 16 16 20 8-4 16-10 16-20V9z" fill="#d8e4f7"/><path d="M22 7v29c-6-3-12-8-12-15v-9z" fill="#ff8166"/>',
      ),
      iyi: (ulke, savunulan) => ['gecti', savunulan],
      kotu: (ulke, savunulan) => {
        if (savunulan == oyun.ev) {
          const miktar = Math.round(oyun.altin * 0.25);
          oyun.altin -= miktar;
          return ['yitirdin', miktar, PARA_BIRIMI];
        }
        oyun.sahip = oyun.sahip.filter((digerUlke) => digerUlke != savunulan);
        oyun.fark[savunulan] = 0;
        delete oyun.yol[savunulan];
        return ['cikti', savunulan];
      },
    },
    donem: {
      z: 2,
      simge: simgeCiz(
        '<path d="M10 4h24M10 40h24" stroke="#e8d6b0" stroke-width="3.4" stroke-linecap="round"/><path d="M13 6h18c0 9-7 11-7 16s7 7 7 16H13c0-9 7-11 7-16s-7-7-7-16z" fill="#d8e4f7"/><path d="M16 11h12c-1 5-5 6-6 10-1-4-5-5-6-10zM15 36c1-5 5-6 7-9 2 3 6 4 7 9z" fill="#ff8166"/>',
      ),
      iyi: () => {
        const miktar = 40 + oyun.tur * 6;
        oyun.altin += miktar;
        return ['olayI', miktar, PARA_BIRIMI];
      },
      kotu: () => {
        const miktar = Math.round(oyun.altin * 0.15);
        oyun.altin -= miktar;
        return ['olayK', miktar, PARA_BIRIMI];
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
  const ulkeEtiketleri = (ulke) => ulkeler[ulke].u || [ulke];
  const donemeUygunMu = (soru) => {
    const [ilkYil, sonYil] = suankiDonem().pencere;
    return soru.t != null && soru.t >= ilkYil && soru.t <= sonYil;
  };
  // Önce dönem, sonra hedef ülke gelir. Dönemden sonraki yıllar hiç sorulmaz.
  // Sorulan soru, o döneme uygun bütün sorular bitmeden yeniden gelmez (oyunlar arasında da). Bitince en eski sorulanlara dönülür.
  const SORULANLAR_KAYDI = 'historycraft-soruldu';
  let sorulanlar = kayitOku(SORULANLAR_KAYDI);
  if (!Array.isArray(sorulanlar)) sorulanlar = [];
  const sorulduIsaretle = (soruNo) => {
    sorulanlar = sorulanlar.filter((no) => no != soruNo);
    sorulanlar.push(soruNo);
  };
  function soruSec(ulke, zorluk) {
    const sonYil = suankiDonem().pencere[1];
    const uygun = (soruNo) => !(SORULAR[soruNo]?.t > sonYil);
    const gorulenler = new Set(sorulanlar);
    let adaylar = SORULAR.map((soru, soruNo) => soruNo).filter(
      (soruNo) => uygun(soruNo) && !gorulenler.has(soruNo),
    );
    if (!adaylar.length)
      adaylar = sorulanlar.filter((soruNo) => SORULAR[soruNo] && uygun(soruNo)).slice(0, 20);
    const ulkeKodlariBugun = ulkeEtiketleri(ulke);
    const bolgeler = new Set(ulkeKodlariBugun.map((kod) => HARITA.bugun?.ulke[kod]?.b).filter(Boolean));
    let enYuksekPuan = -1e9;
    let secilen = adaylar[0];
    adaylar.forEach((soruNo) => {
      const soru = SORULAR[soruNo];
      let puan = donemeUygunMu(soru) ? 90 : 0;
      puan += soru.u.some((soruUlkesi) => ulkeKodlariBugun.includes(soruUlkesi))
        ? 70
        : soru.u.some((soruUlkesi) => bolgeler.has(HARITA.bugun?.ulke[soruUlkesi]?.b))
          ? 24
          : 0;
      puan -= 14 * Math.abs(soru.z - zorluk);
      puan += sabitRastgele(soruNo + 's' + sorulanlar.length) * 14;
      if (puan > enYuksekPuan) {
        enYuksekPuan = puan;
        secilen = soruNo;
      }
    });
    sorulduIsaretle(secilen);
    kayitYaz(SORULANLAR_KAYDI, sorulanlar);
    return secilen;
  }
  const siklariKaristir = () => {
    const sira = [0, 1, 2, 3];
    for (let son = 3; son; son--) {
      const rastgele = (Math.random() * (son + 1)) | 0;
      [sira[son], sira[rastgele]] = [sira[rastgele], sira[son]];
    }
    return sira;
  };
  function soruSor(tip, ulke, savunulan) {
    oyun.q = {
      tip,
      c: ulke,
      h: savunulan,
      i: soruSec(ulke, HAMLELER[tip].z),
      sira: siklariKaristir(),
      cevap: null,
      metin: '',
    };
    ekraniCiz();
  }
  function hamleYap(tip, ulke) {
    const hamle = HAMLELER[tip];
    const bedel = hamle.bedel(ulke);
    if (
      oyun.q ||
      oyun.bitti ||
      oyun.hamle < 1 ||
      oyun.altin < bedel ||
      hamleEngeli(tip, ulke) ||
      benimMi(ulke)
    )
      return;
    oyun.altin -= bedel;
    oyun.hamle--;
    soruSor(tip, ulke);
  }
  function cevapla(secilenSik) {
    const soru = oyun.q;
    if (!soru || soru.cevap != null) return;
    soru.cevap = secilenSik;
    const dogruMu = secilenSik == 0;
    if (!dogruMu) soru.son = Date.now() + BEKLEME_SURESI * 1000;
    oyun.defter.push({ i: soru.i, ok: dogruMu });
    sesCal(dogruMu);
    soru.metin = { b: [dogruMu, soru.tip], m: HAMLELER[soru.tip][dogruMu ? 'iyi' : 'kotu'](soru.c, soru.h) };
    if (dogruMu && soru.tip == 'fetih') secilenUlke = oyun.ev;
    olayEkle({ ...soru.metin, ...(soru.tip == 'savunma' || soru.tip == 'donem' ? {} : { c: soru.c }) });
    ekraniCiz();
  }
  const kalanSaniye = (soru) =>
    Math.max(0, Math.min(BEKLEME_SURESI, Math.ceil(((soru?.son || 0) - Date.now()) / 1000)));
  function devamEt() {
    if (!oyun?.q || kalanSaniye(oyun.q)) return;
    const { tip: hamleTuru, c: ulke, h: savunulan, cevap } = oyun.q;
    const dogruMu = cevap == 0;
    const sonucuGoster = () =>
      Kure.parla(
        hamleTuru == 'savunma' ? savunulan : ulke,
        dogruMu ? (hamleTuru == 'fetih' ? 'fetih' : 'iyi') : 'kotu',
      );
    oyun.q = null;
    if (hamleTuru == 'savunma' || hamleTuru == 'donem') {
      sonrakiTur();
      if (hamleTuru == 'savunma' && oyun) sonucuGoster();
    } else {
      const oyunBitti = hedefKontrol();
      ekraniCiz();
      if (!oyunBitti)
        dogruMu && hamleTuru != 'fetih' ? Kure.gonder(oyun.ev, ulke, sonucuGoster) : sonucuGoster();
    }
  }
  function turBitir() {
    if (oyun.q || oyun.bitti) return;
    const gelir = turGeliri();
    oyun.altin += gelir;
    olayEkle({ m: ['gelir', gelir, PARA_BIRIMI] });
    if (oyun.tur % 3 == 0 && oyun.tur / 3 <= suankiDonem().olaylar.length) {
      oyun.olayNo = oyun.tur / 3;
      return soruSor('donem', oyun.ev);
    }
    const tehditler = ulkeKodlari
      .filter((ulke) => !benimMi(ulke) && !rakibinMi(ulke) && iliski(ulke) <= -50)
      .map((ulke) => [ulke, ulkeler[ulke].k.filter((toprak) => benimMi(toprak) && !osmanliTopragiMi(toprak))])
      .filter(([, topraklar]) => topraklar.length);
    if (tehditler.length && Math.random() < 0.3 + Math.min(0.3, tehditler.length * 0.05)) {
      const [ulke, hedefTopraklar] = tehditler[(Math.random() * tehditler.length) | 0];
      return soruSor('savunma', ulke, hedefTopraklar.find((toprak) => toprak != oyun.ev) || hedefTopraklar[0]);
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
  const hedefAd = (hedef) =>
    hedef == 'ulke'
      ? oyun.donem == 'bugun'
        ? metin('birlikci')
        : metin('fatih')
      : hedef == 'muttefik'
        ? metin('elciU')
        : metin('tuccar');
  const hedefYazi = (hedef) =>
    `${hedefSinirlari()[hedef]} ${hedef == 'ulke' ? metin('hU') : hedef == 'muttefik' ? metin('hM') : metin('hA', suankiDonem().para)}`;
  function hedefKontrol() {
    oyun.sev ??= { ulke: 1, muttefik: 1, altin: 1 };
    if (oyun.sahip.length >= fethedilebilirUlkeSayisi()) return setTimeout(oyunuBitir);
    const sinirlar = hedefSinirlari();
    const durum = { ulke: oyun.sahip.length, muttefik: oyun.muttefik.length, altin: oyun.altin };
    const ulasilan = Object.keys(durum).find((hedef) => durum[hedef] >= sinirlar[hedef]);
    if (!ulasilan) return;
    if (oyun.iki) {
      oyun.kazanan = oyun.iki.no;
      oyun.bitti = true;
      setTimeout(sonEkran, azHareket ? 0 : 600);
      return true;
    }
    oyun.sev[ulasilan]++;
    setTimeout(() =>
      pencereAc(
        metin('basari')[ulasilan == 'ulke' && oyun.donem == 'bugun' ? 'birlik' : ulasilan],
        `${konfeti()}<p>${metin('basariM', oyun.ev, oyun.tur)}</p><p><b>${metin('yeniHedef', hedefYazi(ulasilan))}</b></p><div class="sat"><button class="ana" data-kapat>${metin('oynaDevam')}</button></div>`,
      ),
    );
  }

  // --- Ses
  let sesBaglami;
  function sesCal(dogruMu) {
    if (!sesAcik) return;
    try {
      sesBaglami ??= new AudioContext();
      (dogruMu ? [523, 659, 784] : [311, 247]).forEach((frekans, sira) => {
        const osilator = sesBaglami.createOscillator();
        const sesDuzeyi = sesBaglami.createGain();
        const zaman = sesBaglami.currentTime + sira * 0.11;
        osilator.type = 'triangle';
        osilator.frequency.value = frekans;
        sesDuzeyi.gain.setValueAtTime(0.12, zaman);
        sesDuzeyi.gain.exponentialRampToValueAtTime(0.001, zaman + 0.28);
        osilator.connect(sesDuzeyi).connect(sesBaglami.destination);
        osilator.start(zaman);
        osilator.stop(zaman + 0.3);
      });
    } catch {}
  }
  const sesSimge = () => {
    oge('sesAc').innerHTML =
      `<svg viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/>${sesAcik ? '<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>' : '<path d="m17 9.5 5 5m0-5-5 5"/>'}</svg>`;
    oge('sesAc').setAttribute('aria-pressed', sesAcik);
  };
  // Sesli okuma: hazır ses kayıtları (ses/). Kayıt yüklenemezse tarayıcının kendi sesi okur.
  const okuyucu = typeof speechSynthesis != 'undefined';
  const oynatici = new Audio();
  const sesPaketleri = new Map();
  let calanDugme = null;
  const sesPaketiGetir = (ad) => {
    if (!sesPaketleri.has(ad)) {
      const istek = fetch(`ses/${ad}.mp3`).then((yanit) => {
        if (!yanit.ok) throw 0;
        return yanit.arrayBuffer();
      });
      istek.catch(() => sesPaketleri.delete(ad));
      sesPaketleri.set(ad, istek);
    }
    return sesPaketleri.get(ad);
  };
  const sesAdi = (soruNo) => `${dil}-${(soruNo / 10) | 0}`;
  function sesiDurdur() {
    oynatici.pause();
    if (okuyucu) speechSynthesis.cancel();
    if (calanDugme) {
      calanDugme.textContent = calanDugme.dataset.ad;
      calanDugme = null;
    }
  }
  function tarayiciOku(okunacak) {
    if (!okuyucu) return sesiDurdur();
    const konusma = new SpeechSynthesisUtterance(okunacak);
    const sesler = speechSynthesis.getVoices().filter((sesler) => sesler.lang.startsWith(dil));
    konusma.lang = dil == 'en' ? 'en-GB' : 'tr-TR';
    konusma.voice =
      sesler.find((sesler) => /natural|online|google|enhanced|premium/i.test(sesler.name)) ||
      sesler[0] ||
      null;
    konusma.rate = 0.96;
    konusma.onend = sesiDurdur;
    speechSynthesis.speak(konusma);
  }
  // ne: 'soru' (soru ve ekrandaki sırayla şıklar) ya da 'ders' (doğru yanıt ve konu anlatımı)
  async function seslendir(dugme, ne) {
    if (calanDugme == dugme) return sesiDurdur();
    sesiDurdur();
    const { i: soruNo, sira } = oyun.q;
    const seciliDil = dil;
    const soru = soruMetni(soruNo);
    calanDugme = dugme;
    dugme.dataset.ad = dugme.textContent;
    dugme.textContent = metin('durdur');
    try {
      const [ana, harf] = await Promise.all([
        sesPaketiGetir(sesAdi(soruNo)),
        sesPaketiGetir(seciliDil + '-harf'),
      ]);
      if (calanDugme != dugme) return;
      const uzunluklar = SES[seciliDil][soruNo];
      const harfUzunluklari = SES[seciliDil].harf;
      const kes = (kaynak, toplam, sikSirasi) => kaynak.slice(toplam, toplam + sikSirasi);
      const yer = (no) =>
        uzunluklar.slice(1, 1 + no).reduce((toplam, uzunluk) => toplam + uzunluk, uzunluklar[0]);
      const parcaAl = (no) => kes(ana, yer(no), uzunluklar[1 + no]);
      const parcalar =
        ne == 'ders'
          ? [parcaAl(5)]
          : [
              parcaAl(0),
              ...sira.flatMap((no, sikSirasi) => [
                kes(
                  harf,
                  harfUzunluklari.slice(0, sikSirasi).reduce((toplam, uzunluk) => toplam + uzunluk, 0),
                  harfUzunluklari[sikSirasi],
                ),
                parcaAl(1 + no),
              ]),
            ];
      if (oynatici.src) URL.revokeObjectURL(oynatici.src);
      oynatici.src = URL.createObjectURL(new Blob(parcalar, { type: 'audio/mpeg' }));
      oynatici.onended = sesiDurdur;
      await oynatici.play();
    } catch (hata) {
      if (calanDugme == dugme && hata?.name != 'AbortError')
        tarayiciOku(
          ne == 'ders'
            ? `${metin('dogrusu')} ${soru.y[0]}. ${ANLATIM[soruNo][seciliDil]} ${soru.a}`
            : `${soru.s} ${sira.map((no, sikSirasi) => `${'ABCD'[sikSirasi]}. ${soru.y[no]}`).join('. ')}`,
        );
    }
  }

  // --- Çizim
  const durumCubugu = (puan) =>
    `<div class="cubuk" role="meter" aria-label="${metin('durum')}" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="${puan}"><i style="width:${Math.max(5, (puan + 100) / 2)}%;background:${durumRengi(puan)}"></i></div>`;
  const gucAdi = (ulke) => metin('guc')[ulkeler[ulke].g];
  const ulkeKunyesi = (ulke) =>
    `${ulkeler[ulke].b ? (dil == 'en' ? BOLGE_EN[ulkeler[ulke].b] : ulkeler[ulke].b) + ', ' + kucukHarf(gucAdi(ulke)) : gucAdi(ulke)}, ${ulkeler[ulke].d ? metin('ada') : metin('komsu', ulkeler[ulke].k.length)}`;
  function hedefler() {
    const sinirlar = hedefSinirlari();
    return [
      ['ulke', oyun.sahip.length],
      ['muttefik', oyun.muttefik.length],
      ['altin', oyun.altin],
    ]
      .map(
        ([hedef, miktar]) =>
          `<div class="hedef"><span><b>${hedefAd(hedef)}:</b> ${hedefYazi(hedef)}</span><b>${miktar}</b><div class="cubuk"><i style="width:${Math.min(100, (miktar / sinirlar[hedef]) * 100)}%"></i></div></div>`,
      )
      .join('');
  }
  const ulkeArmasi = (ulke) =>
    `<svg class="arma" viewBox="0 0 48 56" aria-hidden="true"><path d="M3 4c14 3 28 3 42 0v24c0 13-9 21-21 26C12 49 3 41 3 28z" fill="${Kure.renk(ulke)}" stroke="#fff" stroke-width="2.5"/><path d="M24 5.5V53C13 48 4.500 40 4.500 28V5.300c7 1 13 1 19.500.2z" fill="#000" opacity=".16"/><text x="24" y="37" text-anchor="middle">${ulkeAdi(ulke)[0]}</text></svg>`;
  const panelBasligi = (ulke, alt) =>
    `<div class="bas" style="--u:${Kure.renk(ulke)}">${ulkeArmasi(ulke)}<div><h2>${ulkeAdi(ulke)}</h2><p class="alt">${alt}</p></div></div>`;
  // Çubuklar eski değerinden yenisine kayar; içerik yalnız başka ülkeye geçince canlanır
  const eskiCubuk = {};
  let eskiPanel = '';
  function paneliCiz() {
    if (menuAcik) return;
    panelIcerigi();
    const kutu = oge('panel');
    const anahtar = [oyun?.ev, secilenUlke, dil].join();
    if (anahtar != eskiPanel) {
      eskiPanel = anahtar;
      kutu.scrollTop = 0;
      kutu.classList.remove('gir');
      kutu.offsetWidth;
      kutu.classList.add('gir');
    }
    kutu.querySelectorAll('.cubuk i').forEach((cubuk, sira) => {
      const cubukAdi = anahtar + sira;
      const yeniGenislik = cubuk.style.width;
      const eskiGenislik = eskiCubuk[cubukAdi];
      if (eskiGenislik && eskiGenislik != yeniGenislik) {
        cubuk.style.width = eskiGenislik;
        cubuk.offsetWidth;
        cubuk.style.width = yeniGenislik;
      }
      eskiCubuk[cubukAdi] = yeniGenislik;
    });
  }
  function panelIcerigi() {
    const kutu = oge('panel');
    const tanitim = (ulke) => (ulkeTanitimi(ulke) ? `<p>${ulkeTanitimi(ulke)}</p>` : '');
    if (!oyun) {
      const h = hedefSinirlari();
      kutu.innerHTML = secilenUlke
        ? `${panelBasligi(secilenUlke, `${suankiDonem().ad}. ${ulkeKunyesi(secilenUlke)}`)}${tanitim(secilenUlke)}${secilenUlke == ilkSecilenUlke ? `<p><b>${metin('secildi')}</b></p>` : `<button class="ana buyuk" data-basla="${secilenUlke}">${oyuncuSayisi == 2 ? oyuncuAd(ilkSecilenUlke ? 1 : 0) + ': ' : ''}${metin('basla', secilenUlke)}</button>`}<button data-menu>${metin('donemeDon')}</button>`
        : `<div><h2>${oyuncuSayisi == 2 ? oyuncuAd(ilkSecilenUlke ? 1 : 0) + ': ' : ''}${metin('ulkeniSec')}</h2><p class="alt">${suankiDonem().ad}, ${suankiDonem().yil}</p></div>${ilkSecilenUlke ? `<p><b>${oyuncuAd(0)}:</b> ${ulkeAdi(ilkSecilenUlke)}</p>` : ''}<p>${metin('cevir')}</p><button class="ana" data-bul>${metin('adiyla')}</button><button data-menu>${metin('donemeDon')}</button><p class="alt">${metin('hedefUc', h.ulke, h.muttefik, h.altin, suankiDonem().para)}</p>`;
      return;
    }
    let h = '';
    const kendi = !secilenUlke || benimMi(secilenUlke);
    if (!kendi) {
      const puan = iliski(secilenUlke);
      h +=
        `${panelBasligi(secilenUlke, ulkeKunyesi(secilenUlke) + (muttefikMi(secilenUlke) ? ', ' + metin('muttefikin') : '') + (rakibinMi(secilenUlke) ? ', ' + metin('rakipYer', 1 - oyun.iki.no) : ''))}${tanitim(secilenUlke)}
  <div class="durum"><b>${metin('durum')}</b>${durumCubugu(puan)}<b>${puan > 0 ? '+' : ''}${puan}</b><span></span><span>${muttefikMi(secilenUlke) ? metin('muttefikin').replace(/^./, (toprak) => toprak.toLocaleUpperCase(dil)) : unvan(puan)}</span></div><div>` +
        Object.keys(suankiDonem().e)
          .map((hamleTuru) => {
            const hamle = HAMLELER[hamleTuru];
            const bedel = hamle.bedel(secilenUlke);
            const engel = oyun.bitti
              ? metin('bitti')
              : oyun.hamle < 1
                ? metin('hamleYok')
                : hamleEngeli(hamleTuru, secilenUlke) ||
                  (oyun.altin < bedel ? metin('gerek', bedel, suankiDonem().para) : '');
            return `<button class="eylem" data-e="${hamleTuru}" ${engel ? 'disabled' : ''}>${hamleSimgesi(hamleTuru)}<strong>${suankiDonem().e[hamleTuru]}</strong><em>${bedel ? bedel + ' ' + suankiDonem().para : ''}</em><small>${engel || hamle.bilgi(secilenUlke)}</small></button>`;
          })
          .join('') +
        '</div>';
    } else {
      const ulke = secilenUlke || oyun.ev;
      const topraklar = oyun.sahip.filter((toprak) => toprak != oyun.ev);
      h += `${panelBasligi(oyun.ev, `${metin('seninUlken')}. ${metin('gelirin', turGeliri(), suankiDonem().para)}`)}${ulke == oyun.ev ? tanitim(ulke) : `<p><b>${metin('eskiden', ulke)}</b> ${ulkeTanitimi(ulke) || ''}</p>`}<p>${oyun.bitti ? metin('bitti') + '.' : `<b>${metin('baskaSec')}</b>`}</p>`;
      if (topraklar.length)
        h += `<div><h3>${metin('topraklar')}: ${topraklar.length}</h3><div class="toprak">${topraklar.map((toprak) => `<button data-git="${toprak}">${ulkeAdi(toprak)}</button>`).join('')}</div></div>`;
    }
    const ulke = secilenUlke || oyun.ev;
    const ogrenilenler = [...new Set(oyun.defter.map((kayit) => kayit.i))]
      .filter((no) => SORULAR[no].u.some((soruUlkesi) => ulkeEtiketleri(ulke).includes(soruUlkesi)))
      .slice(-3);
    if (ogrenilenler.length)
      h += `<div><h3>${metin('ogrendin')}</h3><ul class="liste">${ogrenilenler.map((no) => `<li><b>${soruMetni(no).y[0]}.</b> ${soruMetni(no).a}</li>`).join('')}</ul></div>`;
    if (kendi) {
      h += `<div><h3>${metin('hedefler')}</h3>${hedefler()}</div>`;
      if (oyun.olay.length)
        h += `<div><h3>${metin('olaylar')}</h3><ul class="liste">${oyun.olay
          .slice(0, 5)
          .map((olay) => `<li>${olayYaz(olay)}</li>`)
          .join('')}</ul></div>`;
    }
    h += `<div id="turbitir">${oyun.bitti ? `<button data-son>${metin('sonuclar')}</button><button class="ana" data-menu>${metin('yeniOyun')}</button>` : `<span class="can" aria-label="${metin('hamleKaldi', oyun.hamle)}"><span>${metin('hamle')}</span>${[1, 2, 3].map((no) => `<i class="${no <= oyun.hamle ? 'd' : ''}"></i>`).join('')}</span><button class="${oyun.hamle ? '' : 'ana'}" data-tur>${metin('turuBitir')}</button>`}</div>`;
    kutu.innerHTML = h;
  }
  function haritayiBoya() {
    if (oyun && !menuAcik) {
      Kure.boya(
        {
          ...Object.fromEntries((rakipOyuncu()?.sahip || []).map((ulke) => [ulke, 'rakip'])),
          ...Object.fromEntries(oyun.muttefik.map((ulke) => [ulke, 'dost'])),
          ...Object.fromEntries(oyun.sahip.map((ulke) => [ulke, 'benim'])),
        },
        oyun.ev,
        oyun.iki && { benim: OYUNCU_RENKLERI[oyun.iki.no], rakip: OYUNCU_RENKLERI[1 - oyun.iki.no] },
      );
      Kure.yolCiz(
        oyun.ev,
        [...new Set([...Object.keys(oyun.yol), ...oyun.muttefik])]
          .filter((ulke) => !benimMi(ulke))
          .map((ulke) => [ulke, muttefikMi(ulke) ? 'dost' : 'yol']),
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
    const kim = oge('kim');
    const iki = !menuAcik && oyun?.iki;
    document.body.classList.toggle('iki', !!iki);
    kim.hidden = !iki;
    if (iki) {
      kim.style.setProperty('--u', OYUNCU_RENKLERI[oyun.iki.no]);
      kim.innerHTML = `<b>${oyuncuAd(oyun.iki.no)}</b><span>${window.ad(oyun.ev)}</span>`;
    }
    for (const dugme of ['defterAc']) oge(dugme).hidden = !oyun;
    if (!oyun || menuAcik) {
      oge('sayac').innerHTML = '';
      eskiSayac = null;
      return;
    }
    const degerler = {
      tur: oyun.tur,
      altin: oyun.altin,
      ulke: oyun.sahip.length,
      muttefik: oyun.muttefik.length,
    };
    const adlar = {
      tur: metin('tur'),
      altin: suankiDonem().para[0].toLocaleUpperCase(dil) + suankiDonem().para.slice(1),
      ulke: metin('ulke'),
      muttefik: metin('muttefik'),
    };
    if (!eskiSayac || !oge('sayac').children.length)
      oge('sayac').innerHTML = Object.keys(degerler)
        .map(
          (alan) =>
            `<div data-k="${alan}"><svg viewBox="0 0 24 24" aria-hidden="true">${SAYAC_SIMGELERI[alan]}</svg><dt></dt><dd>${degerler[alan]}</dd></div>`,
        )
        .join('');
    for (const sayac of oge('sayac').children) {
      const alan = sayac.dataset.k;
      const eski = eskiSayac?.[alan] ?? degerler[alan];
      const yeni = degerler[alan];
      const rakam = sayac.querySelector('dd');
      sayac.querySelector('dt').textContent = adlar[alan];
      if (eski == yeni) {
        rakam.textContent = yeni;
        continue;
      }
      if (alan != 'tur') {
        const fark = document.createElement('span');
        fark.className = 'fark ' + (yeni > eski ? 'arti' : 'eksi');
        fark.textContent = (yeni > eski ? '+' : '') + (yeni - eski);
        sayac.append(fark);
        setTimeout(() => fark.remove(), 1500);
      }
      if (azHareket) {
        rakam.textContent = yeni;
        continue;
      }
      const baslangic = performance.now();
      const canlandirmaNo = (sayac._n = (sayac._n || 0) + 1);
      const ilerlet = (simdi) => {
        if (sayac._n != canlandirmaNo) return;
        const oran = Math.min(1, (simdi - baslangic) / 700);
        rakam.textContent = Math.round(eski + (yeni - eski) * (1 - (1 - oran) ** 3));
        if (oran < 1) requestAnimationFrame(ilerlet);
      };
      requestAnimationFrame(ilerlet);
    }
    eskiSayac = degerler;
  }
  const azHareket = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function turYazisi(baslik, altYazi) {
    const kutu = oge('afis');
    kutu.innerHTML = `<b>${baslik}</b><span>${altYazi}</span>`;
    kutu.classList.remove('gec');
    kutu.offsetWidth;
    kutu.classList.add('gec');
  }
  const konfeti = () =>
    `<div class="konfeti" aria-hidden="true">${[...Array(34)].map((_, sira) => `<i style="--x:${(Math.random() * 100) | 0}%;--d:${(Math.random() * 0.7).toFixed(2)}s;--r:${(Math.random() * 900 - 450) | 0}deg;--c:${['#25d9c4', '#ff8166', '#ffd98a', '#eef3fc'][sira % 4]}"></i>`).join('')}</div>`;
  let beklemeSayaci;
  const okuDugmesi = () => `<button data-oku>${metin('sesli')}</button>`;
  function soruCiz() {
    const pencere = oge('soru');
    const soru = !menuAcik && oyun?.q;
    sesiDurdur();
    if (!soru) {
      if (pencere.open) pencere.close();
      return;
    }
    sesPaketiGetir(sesAdi(soru.i)).catch(() => {});
    sesPaketiGetir(dil + '-harf').catch(() => {});
    const icerik = soruMetni(soru.i);
    const yanitlandi = soru.cevap != null;
    const olay = suankiDonem().olaylar[oyun.olayNo - 1];
    const [baslik, altYazi] =
      soru.tip == 'savunma'
        ? [
            ulkeAdi(soru.c),
            `${soru.h == oyun.ev ? `${ulkeAdi(soru.c)} ${suankiDonem().tehdit}` : metin('icinH', soru.c, soru.h)}. ${metin('savustur')}`,
          ]
        : soru.tip == 'donem'
          ? [`${olay[0]}: ${olay[1]}`, olay[2]]
          : [ulkeAdi(soru.c), metin('icin', suankiDonem().e[soru.tip])];
    pencere.innerHTML = `<div class="ust">${hamleSimgesi(soru.tip)}<div><h2>${baslik}</h2><p>${altYazi}</p></div><span class="zor z${SORULAR[soru.i].z}">${metin('zor')[SORULAR[soru.i].z - 1]}</span></div>
 <div class="ic"><p class="soru">${icerik.s}</p><div class="sik ${yanitlandi ? '' : 'yeni'}">${soru.sira.map((sik, sikSirasi) => `<button data-c="${sik}" style="--n:${sikSirasi}" ${yanitlandi ? 'disabled' : ''} class="${yanitlandi ? (sik == 0 ? 'dogru' : sik == soru.cevap ? 'yanlis' : '') : ''}"><kbd>${'ABCD'[sikSirasi]}</kbd>${icerik.y[sik]}</button>`).join('')}</div>
 ${yanitlandi ? `<div class="sonuc" role="status"><h3 class="${soru.cevap == 0 ? 'ok' : 'yok'}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15"/><path d="${soru.cevap == 0 ? 'm9 17 5 5 10-11' : 'm10.500 10.500 11 11m0-11-11 11'}"/></svg><span>${soru.cevap == 0 ? metin('dogru') : metin('yanlis')} ${iletiMetni(soru.metin)}</span></h3>${soru.cevap == 0 ? `<p>${icerik.a}</p><details><summary>${metin('dahaCok')}</summary><p>${ANLATIM[soru.i][dil]}</p></details>` : `<p class="dogrusu">${metin('dogrusu')} <b>${icerik.y[0]}</b></p><div class="ders"><h3>${metin('konu')}</h3><p>${ANLATIM[soru.i][dil]}</p><p>${icerik.a}</p></div>`}<div class="sat"><button data-ders>${metin('anlatOku')}</button>${googleBaglantisi(soru.i)}</div><button class="ana" id="devam" ${kalanSaniye(soru) ? `disabled style="--s:${BEKLEME_SURESI}s"` : ''}>${kalanSaniye(soru) ? metin('bekle', kalanSaniye(soru)) : metin('devam')}</button></div>` : `<div class="sat">${okuDugmesi()}</div>`}</div>`;
    if (!pencere.open) pencere.showModal();
    clearInterval(beklemeSayaci);
    if (yanitlandi) {
      if (kalanSaniye(soru))
        beklemeSayaci = setInterval(() => {
          const baslik = oge('devam');
          const sikSirasi = kalanSaniye(soru);
          if (!baslik || oyun?.q != soru) return clearInterval(beklemeSayaci);
          if (sikSirasi) return (baslik.textContent = metin('bekle', sikSirasi));
          clearInterval(beklemeSayaci);
          baslik.disabled = false;
          baslik.textContent = metin('devam');
          if (document.activeElement == document.body || document.activeElement == pencere)
            baslik.focus({ preventScroll: true });
        }, 250);
      oge('devam').focus({ preventScroll: true });
      soru.cevap == 0
        ? oge('devam').scrollIntoView({ block: 'nearest' })
        : pencere.querySelector('.sonuc').scrollIntoView({ block: 'start' });
    } else pencere.scrollTop = 0;
  }
  const googleBaglantisi = (soruNo) => {
    const icerik = soruMetni(soruNo);
    const bugunkuUlke = HARITA.bugun?.ulke[SORULAR[soruNo].u[0]];
    const aranacak = /^[\d\s.-]+$|^MÖ|BC$/.test(icerik.y[0])
      ? icerik.s.slice(0, 70)
      : icerik.y[0] + ' ' + (bugunkuUlke ? (dil == 'en' ? bugunkuUlke.en : bugunkuUlke.ad) : metin('tarih'));
    return `<a href="${'https://www.google.com/search?q=' + encodeURIComponent(aranacak.replace(/[()"?]/g, ''))}" target="_blank" rel="noopener">${metin('google')}</a>`;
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
  function haritaYukle(donemKodu) {
    return new Promise((tamam, hata) => {
      if (window.HARITA?.[donemKodu]) return tamam();
      const betik = document.createElement('script');
      betik.src = `harita-${donemKodu}.js`;
      betik.onload = tamam;
      betik.onerror = hata;
      document.body.append(betik);
    });
  }
  const ulkeleriSirala = () =>
    (ulkeKodlari = Object.keys(ulkeler).sort((a, b) => ulkeAdi(a).localeCompare(ulkeAdi(b), dil)));
  let istekNo = 0;
  async function donemSec(donemKodu) {
    const buIstek = ++istekNo;
    donem = donemKodu;
    document.querySelectorAll('#donemler button').forEach((b) => {
      b.setAttribute('aria-checked', b.dataset.d == donemKodu);
      b.tabIndex = b.dataset.d == donemKodu ? 0 : -1;
    });
    try {
      await haritaYukle(donemKodu);
      await haritaYukle('bugun');
    } catch {
      return pencereAc(metin('haritaYok'), `<p>${metin('tekrarDene')}</p>${kapatDugmesi()}`);
    }
    if (buIstek != istekNo) return;
    ulkeler = HARITA[donemKodu].ulke;
    ulkeleriSirala();
    bilgiKutusu();
    HARITA[donemKodu].halk ??= HALK.filter((h) => h[0].split(' ').includes(donemKodu)).map(
      ([, x, y, a, b, m, buIstek]) => ({
        x,
        y,
        ad: () => (dil == 'en' ? b : a),
        m: () => (dil == 'en' ? buIstek : m),
      }),
    );
    Kure.yukle(HARITA[donemKodu]);
    haritayiBoya();
  }
  function menuyuAc(acilsin) {
    menuAcik = acilsin;
    document.body.classList.toggle('menude', acilsin);
    oge('surdur').hidden = !kayitOku(KAYIT_ADI);
    Kure.don(acilsin);
    ilkSecilenUlke = null;
    if (acilsin) {
      oyun = null;
      secilenUlke = null;
      donemSec(donem);
    } else ekraniCiz();
    setTimeout(Kure.uzak, 60);
  }
  async function kayittanDevam() {
    const kayit = kayitOku(KAYIT_ADI);
    if (!kayit) return;
    await donemSec(kayit.donem);
    oyun = kayit;
    [...oyun.defter, ...(rakipOyuncu()?.defter || [])].forEach(
      (yanit) => sorulanlar.includes(yanit.i) || sorulanlar.push(yanit.i),
    );
    secilenUlke = oyun.q?.c || null;
    // Kural gelmeden önce kaydedilmiş bir saldırı sorusu varsa düşer
    if (['fetih', 'savunma'].includes(oyun.q?.tip) && osmanliTopragiMi(oyun.q.h || oyun.q.c)) oyun.q = null;
    delete oyun.sinav;
    delete oyun.test;
    menuyuAc(false);
    setTimeout(() => Kure.git(secilenUlke || oyun.ev, true), 120);
    if (oyun.bitti) sonEkran();
  }

  // --- Pencereler
  function pencereAc(baslik, icerik) {
    const pencere = oge('pencere');
    pencere.innerHTML = `<div class="ust"><h2>${baslik}</h2></div><div class="ic">${icerik}</div>`;
    if (!pencere.open) pencere.showModal();
    pencere.scrollTop = 0;
  }
  const kapatDugmesi = () => `<button data-kapat>${metin('kapat')}</button>`;
  const yuzdeHesapla = (dogru, toplam) => (toplam ? Math.round((dogru / toplam) * 100) : 0);
  const dogruluk = () => {
    const toplam = oyun.defter.length;
    const dogru = oyun.defter.filter((yanit) => yanit.ok).length;
    return metin('dogruluk', toplam, dogru, yuzdeHesapla(dogru, toplam));
  };
  function defteriAc() {
    const son = {};
    oyun?.defter.forEach((yanit) => (son[yanit.i] = yanit.ok));
    const kayitlar = Object.entries(son).sort((a, b) => a[1] - b[1]);
    pencereAc(
      metin('defterBas'),
      (kayitlar.length
        ? `<p>${dogruluk()}. ${metin('defterUst')}</p>` +
          kayitlar
            .map(
              ([soruNo, dogruMu]) =>
                `<div class="kayit ${dogruMu ? '' : 'x'}"><b>${soruMetni(soruNo).s}</b><span class="y">${soruMetni(soruNo).y[0]}</span>${dogruMu ? '' : `<span class="yn">${metin('yanlisin')}</span>`}${dogruMu ? '' : `<p>${ANLATIM[soruNo][dil]}</p>`}<p>${soruMetni(soruNo).a} ${googleBaglantisi(soruNo)}</p></div>`,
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
        !!ulkeler[OSMANLI],
      )
        .map((satir) => `<li>${satir}</li>`)
        .join('')}</ul><p class="alt">${metin('yardimN')}</p><div class="sat">${kapatDugmesi()}</div>`,
    );
  }
  // Geri alınamayan her adımdan önce sorulur
  const eminMi = (aciklama, evet, veri) =>
    pencereAc(
      metin('emin'),
      `<p>${aciklama}</p><div class="sat"><button class="ana" data-kapat>${metin('vazgec')}</button><button ${veri}>${evet}</button></div>`,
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
  function oyunaBasla(ulke) {
    if (oyuncuSayisi == 2 && !ilkSecilenUlke) {
      ilkSecilenUlke = ulke;
      secilenUlke = null;
      bilgiKutusu();
      haritayiBoya();
      return paneliCiz();
    }
    oyun = yeniOyun(ilkSecilenUlke || ulke);
    if (ilkSecilenUlke)
      oyun.iki = {
        no: 0,
        diger: Object.fromEntries(
          Object.entries(yeniOyun(ulke)).filter(([k]) => OYUNCU_ALANLARI.includes(k)),
        ),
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
  const bulunanlariCiz = (aranan) => {
    const bulunanlar = ulkeKodlari.filter((ulke) =>
      kucukHarf(ulkeAdi(ulke)).includes(kucukHarf(aranan.trim())),
    );
    oge('bulunan').innerHTML =
      bulunanlar.map((ulke) => `<button data-git="${ulke}">${ulkeAdi(ulke)}</button>`).join('') ||
      `<p>${metin('bulunamadi')}</p>`;
  };
  const ulkeSec = (ulke, yaklas) => {
    bilgiKutusu();
    secilenUlke = ulke;
    Kure.sec(ulke);
    if (yaklas) Kure.git(ulke, true);
    paneliCiz();
    oge('panel').scrollTop = 0;
  };

  // --- Sonuç ve araştırma
  const oranSatiri = (baslik, dogru, toplam) =>
    `<span>${baslik}</span><div class="cubuk"><i style="width:${yuzdeHesapla(dogru, toplam)}%"></i></div><b>${toplam ? `${dogru}/${toplam}` : '-'}</b>`;
  function sonEkran() {
    if (!oyun) return;
    if (oyun.iki) return ikiKisilikSonuc();
    const yanlislar = [...new Set(oyun.defter.filter((yanit) => !yanit.ok).map((yanit) => yanit.i))];
    const zorlukYanitlari = (zorluk) => oyun.defter.filter((yanit) => SORULAR[yanit.i].z == zorluk);
    const seviye = oyun.sev || {};
    const ulasilanlar = Object.keys(HEDEF_SAYILARI)
      .filter((hedef) => seviye[hedef] > 1)
      .map(hedefAd);
    pencereAc(
      metin('sonBas', oyun.ev),
      `<p>${metin('sonOzet', oyun.tur, oyun.sahip.length, oyun.muttefik.length, oyun.altin, suankiDonem().para)} ${oyun.sahip.length >= ulkeKodlari.length ? metin('dunyaSenin') : ''}${ulasilanlar.length ? ' <b>' + metin('ulasilan', ulasilanlar.join(', ')) + '</b>' : ''}</p>
 <h3>${metin('yanitlarin')}</h3><div class="oran">${metin('zor')
   .map((zorlukAdi, sira) =>
     oranSatiri(
       zorlukAdi,
       zorlukYanitlari(sira + 1).filter((yanit) => yanit.ok).length,
       zorlukYanitlari(sira + 1).length,
     ),
   )
   .join('')}</div>${yanlislar.length ? `<p>${metin('duzelen', yanlislar.length)}</p>` : ''}
 <h3>${metin('gercekte')}</h3><p>${suankiDonem().tarihte}</p>
 <div class="sat"><button data-defter>${metin('defteriAc')}</button><button data-menu>${metin('yeniOyun')}</button></div>`,
    );
  }

  // İki kişilik sonuç: hedefe ilk ulaşan kazanır; erken bitirilirse hedefine daha yakın olan öndedir
  function ikiKisilikSonuc() {
    const oyuncular = [oyun, rakipOyuncu()];
    if (oyun.iki.no) oyuncular.reverse();
    const hedefeYakinlik = (oyuncu) =>
      Math.min(
        100,
        Math.max(
          ...[
            [oyuncu.sahip, 'ulke'],
            [oyuncu.muttefik, 'muttefik'],
            [{ length: oyuncu.altin }, 'altin'],
          ].map(([liste, hedef]) =>
            Math.floor(
              (liste.length /
                (hedef == 'ulke'
                  ? Math.min(ulkeKodlari.length, HEDEF_SAYILARI.ulke)
                  : HEDEF_SAYILARI[hedef])) *
                100,
            ),
          ),
        ),
      );
    const yakinliklar = oyuncular.map(hedefeYakinlik);
    const ondeOlan =
      oyun.kazanan ?? (yakinliklar[0] == yakinliklar[1] ? null : yakinliklar[0] > yakinliklar[1] ? 0 : 1);
    const dogru = (oyuncu) => {
      const toplam = oyuncu.defter.length;
      const dogruSayisi = oyuncu.defter.filter((yanit) => yanit.ok).length;
      return `${dogruSayisi}/${toplam}`;
    };
    const satir = (baslik, degerAl) =>
      `<tr><th scope="row">${baslik}</th>${oyuncular.map((oyuncu, sira) => `<td>${degerAl(oyuncu, sira)}</td>`).join('')}</tr>`;
    pencereAc(
      ondeOlan == null
        ? metin('berabere')
        : oyun.kazanan != null
          ? metin('kazandi', ondeOlan)
          : metin('onde', ondeOlan),
      `${oyun.kazanan != null ? konfeti() : ''}<table class="kars"><tr><td></td>${oyuncular.map((oyuncu, sira) => `<th scope="col" style="--u:${OYUNCU_RENKLERI[sira]}" class="${sira == ondeOlan ? 'en' : ''}">${oyuncuAd(sira)}<small>${ulkeAdi(oyuncu.ev)}</small></th>`).join('')}</tr>
 ${satir(metin('ulke'), (oyuncu) => oyuncu.sahip.length)}${satir(metin('muttefik'), (oyuncu) => oyuncu.muttefik.length)}${satir(suankiDonem().para[0].toLocaleUpperCase(dil) + suankiDonem().para.slice(1), (oyuncu) => oyuncu.altin)}${satir(metin('dogruY'), dogru)}${satir(metin('yakinlik'), (oyuncu, sira) => yakinliklar[sira] + '%')}</table>
 <h3>${metin('gercekte')}</h3><p>${suankiDonem().tarihte}</p><div class="sat"><button class="ana" data-menu>${metin('yeniOyun')}</button><button data-kapat>${metin('kapat')}</button></div>`,
    );
  }

  // --- Kurulum ve olaylar
  function bilgiKutusu(yer) {
    const kutu = oge('bilgi');
    kutu.hidden = !yer;
    if (!yer) return;
    const bos = yer == 'bos';
    kutu.innerHTML = `<b>${bos ? metin('bosYer') : yer.ad()}</b><p>${bos ? metin((oyun?.donem || donem) == 'bugun' ? 'bosMB' : 'bosM') : yer.m()}</p>`;
    kutu.style.animation = 'none';
    kutu.offsetWidth;
    kutu.style.animation = '';
  }
  const kureVar = Kure.kur(oge('harita'), (ulke, h) => {
    if (menuAcik) return;
    bilgiKutusu(h);
    if (ulke) ulkeSec(ulke);
  });
  oge('yok').hidden = kureVar;
  const donemCiz = () =>
    (oge('donemler').innerHTML = ['13', '16', '18', '20', 'bugun']
      .map(
        (donemKodu) =>
          `<button role="radio" data-d="${donemKodu}" aria-checked="${donemKodu == donem}" tabindex="${donemKodu == donem ? 0 : -1}">${DONEM_RESIMLERI[donemKodu]}<b>${donemMetni(donemKodu).ad}</b><i>${donemMetni(donemKodu).yil}</i><small>${donemMetni(donemKodu).alt}</small></button>`,
      )
      .join(''));
  function kisiSec(adet) {
    oyuncuSayisi = adet;
    document.querySelectorAll('[data-kisi]').forEach((dugme) => {
      const secili = dugme.dataset.kisi == adet;
      dugme.setAttribute('aria-checked', secili);
      dugme.tabIndex = secili ? 0 : -1;
    });
  }
  function dilSec(yeniDil) {
    dil = yeniDil;
    kayitYaz('historycraft-dil', yeniDil);
    document.documentElement.lang = yeniDil;
    document.querySelectorAll('[data-m]').forEach((eleman) => (eleman.textContent = metin(eleman.dataset.m)));
    document
      .querySelectorAll('[data-ma]')
      .forEach((eleman) => eleman.setAttribute('aria-label', metin(eleman.dataset.ma)));
    oge('donemler').setAttribute('aria-label', metin('donem'));
    oge('kisiler').setAttribute('aria-label', metin('kacKisi'));
    document.querySelectorAll('[data-dil]').forEach((dugme) => {
      dugme.setAttribute('aria-checked', dugme.dataset.dil == yeniDil);
      dugme.tabIndex = dugme.dataset.dil == yeniDil ? 0 : -1;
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
      const l = [...r.parentNode.children];
      const y = l[(l.indexOf(r) + (/Down|Right/.test(e.key) ? 1 : l.length - 1)) % l.length];
      const k = y.dataset.d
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
