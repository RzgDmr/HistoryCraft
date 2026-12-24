// 3B dünya: ülkeler kürenin üstünde yükseltilmiş gerçek yüzeylerdir. Yalnız gerektiğinde çizilir.
const Kure = (() => {
  const RADYAN = Math.PI / 180;
  const THREE = window.THREE;
  const YUZEY = 1.009;
  const RENKLER = ['#c2694f', '#cf9a45', '#8f9a4f', '#5f9b7d', '#a0688f', '#c98591', '#8f78cf', '#6f86bd'];
  let haritaKutusu;
  let yaziTuvali;
  let cizim;
  let cizici;
  let sahne;
  let kamera;
  let isik;
  let grup;
  let ulkeler = {};
  let ulkeModelleri = {};
  let secili = null;
  let tiklaninca = () => {};
  let boylam = 33;
  let enlem = 30;
  let uzaklik = 4;
  let genislik = 1;
  let yukseklik = 1;
  let oran = 1;
  let kirli = true;
  let donuyor = false;
  let ucusBilgisi = null;
  let hiz = [0, 0];
  let yollar = [];
  let ozelRenkler = {};
  let sonA = 0;
  let yolT = 0;
  let hazir = false;
  let halklar = [];
  let devletsizAlanlar = [];
  let hareketler = [];
  let efektler = [];
  let bulut = null;
  let ustte = null;
  let bakT = 0;
  let ozTus = 0;
  const hareketsiz = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const kureNoktasi = (lo, la, r = 1) => [
    r * Math.cos(la * RADYAN) * Math.cos(lo * RADYAN),
    r * Math.sin(la * RADYAN),
    -r * Math.cos(la * RADYAN) * Math.sin(lo * RADYAN),
  ];
  // Tek seferlik hareketler: canlan(süre, s=>..., gecikme); s 0'dan 1'e yumuşayarak gider
  const hareketEkle = (ms, f, bek = 0) =>
    hareketsiz ? f(1) : (hareketler.push({ t: performance.now() + bek, ms, f }), yenidenCiz());
  const sinirla = (v, a, b) => Math.max(a, Math.min(b, v));
  const yenidenCiz = () => {
    kirli = true;
  };
  const odakUzakligi = () => yukseklik / 2 / Math.tan((kamera.fov / 2) * RADYAN);
  const pxRad = () => odakUzakligi() / (uzaklik - 1);
  const enUzak = () => {
    const r = Math.min(genislik, yukseklik) * 0.44;
    return Math.hypot(1, odakUzakligi() / r);
  };

  // Uzun kenarları 3 dereceye böl: hem eğriliğe otursun hem komşu ülkelerle aynı noktalar oluşsun
  const kenarlariBol = (h) => {
    const o = [];
    h.forEach((a, i) => {
      const b = h[(i + 1) % h.length];
      const n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) / 3) || 1;
      for (let j = 0; j < n; j++) o.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
    });
    return o;
  };
  function geometri(polys, UST = 1.009) {
    const p = [];
    const u = [];
    const n = [];
    const ix = [];
    const kenar = [];
    const ekle = (x, y) => {
      const v = kureNoktasi(x, y);
      p.push(v[0] * UST, v[1] * UST, v[2] * UST);
      n.push(...v);
      u.push((x + 180) / 360, (y + 90) / 180);
      return p.length / 3 - 1;
    };
    for (const poly of polys) {
      const H = poly.map(kenarlariBol);
      const nok = H.flat();
      const vec = H.map((h) => h.map((q) => new THREE.Vector2(...q)));
      let uc;
      try {
        uc = THREE.ShapeUtils.triangulateShape(vec[0], vec.slice(1));
      } catch {
        continue;
      }
      const L = nok.slice();
      const orta = new Map();
      const kes = (a, b) => {
        const k = a < b ? a + '_' + b : b + '_' + a;
        if (!orta.has(k)) {
          orta.set(k, L.length);
          L.push([(L[a][0] + L[b][0]) / 2, (L[a][1] + L[b][1]) / 2]);
        }
        return orta.get(k);
      };
      const uzun = (a, b) =>
        Math.hypot((L[a][0] - L[b][0]) * Math.cos((L[a][1] * RADYAN) / 1.2), L[a][1] - L[b][1]) > 6;
      // Kenar kararı yalnız kenara bağlıdır, bu yüzden komşu üçgenlerde çatlak oluşmaz
      const son = [];
      const yig = uc.map((t) => [...t, 0]);
      while (yig.length) {
        const [a, b, c, s] = yig.pop();
        const A = s < 7 && uzunS(a, b);
        const B = s < 7 && uzunS(b, c);
        const C = s < 7 && uzunS(c, a);
        if (!A && !B && !C) {
          son.push([a, b, c]);
          continue;
        }
        if (A && B && C) {
          const x = kes(a, b);
          const y = kes(b, c);
          const z = kes(c, a);
          yig.push([a, x, z, s + 1], [x, b, y, s + 1], [z, y, c, s + 1], [x, y, z, s + 1]);
        } else if (A + B + C == 1) {
          const [q, r, t] = A ? [a, b, c] : B ? [b, c, a] : [c, a, b];
          const m = kes(q, r);
          yig.push([q, m, t, s + 1], [m, r, t, s + 1]);
        } else {
          const [q, r, t] = !C ? [a, b, c] : !A ? [b, c, a] : [c, a, b];
          const m = kes(q, r);
          const k = kes(r, t);
          yig.push([q, m, t, s + 1], [m, k, t, s + 1], [m, r, k, s + 1]);
        }
      }
      function uzunS(a, b) {
        return a < b ? uzun(a, b) : uzun(b, a);
      }
      const id = L.map((q) => ekle(...q));
      for (const [a, b, c] of son) {
        const s = (L[b][0] - L[a][0]) * (L[c][1] - L[a][1]) - (L[b][1] - L[a][1]) * (L[c][0] - L[a][0]);
        if (Math.abs(s) > 1e-9) ix.push(...(s > 0 ? [id[a], id[b], id[c]] : [id[a], id[c], id[b]]));
      }
      for (const h of H)
        h.forEach((a, i) => {
          const b = h[(i + 1) % h.length];
          if ((Math.abs(a[0]) > 179.5 && Math.abs(b[0]) > 179.5) || a[1] < -89) return;
          kenar.push([a, b]);
        });
    }
    const yuz = new THREE.BufferGeometry();
    yuz.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    yuz.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    yuz.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
    yuz.setIndex(ix);
    return { yuz, kenar, ...kenarGeo(kenar, UST) };
  }
  function kenarGeo(l, UST = 1.009) {
    const dv = [];
    const cz = [];
    const F = (a) =>
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
    for (const [a, b] of l) {
      const A = kureNoktasi(...a, UST + 0.0006);
      const B = kureNoktasi(...b, UST + 0.0006);
      const a0 = kureNoktasi(...a, 0.975);
      const b0 = kureNoktasi(...b, 0.975);
      cz.push(...A, ...B);
      dv.push(...a0, ...b0, ...B, ...a0, ...B, ...A);
    }
    return { duvar: F(dv), cizgi: F(cz) };
  }
  const alan = (h) =>
    Math.abs(
      h.reduce((s, a, i) => {
        const b = h[(i + 1) % h.length];
        return s + a[0] * b[1] - b[0] * a[1];
      }, 0) / 2,
    );

  let kabartma;
  let dogal;
  let duvarMalzemesi;
  let cizgiMalzemesi;
  let seciliMalzemesi;
  function kur(kap, onTik) {
    haritaKutusu = kap;
    tiklaninca = onTik;
    yaziTuvali = document.createElement('canvas');
    const c = document.createElement('canvas');
    haritaKutusu.prepend(c, yaziTuvali);
    cizim = yaziTuvali.getContext('2d');
    try {
      if (!THREE) throw 0;
      cizici = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true });
    } catch {
      return false;
    }
    const doku = (y) => {
      const t = new THREE.TextureLoader().load(y, yenidenCiz);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    };
    sahne = new THREE.Scene();
    kamera = new THREE.PerspectiveCamera(35, 1, 0.05, 60);
    isik = new THREE.DirectionalLight('#fff4e0', 2.6);
    sahne.add(isik, new THREE.HemisphereLight('#cfe2ff', '#33415f', 1.5));
    kabartma = doku('kabartma.jpg');
    dogal = doku('dogal.jpg');
    duvarMalzemesi = new THREE.MeshBasicMaterial({ color: '#0a1322', side: THREE.DoubleSide });
    cizgiMalzemesi = new THREE.LineBasicMaterial({ color: '#101a2c', transparent: true, opacity: 0.85 });
    seciliMalzemesi = new THREE.LineBasicMaterial({ color: '#ffffff' });
    sahne.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(1, 128, 80),
        new THREE.MeshPhongMaterial({ map: doku('deniz.jpg'), specular: '#31506b', shininess: 22 }),
      ),
    );
    const iz = [];
    for (let m = -180; m < 180; m += 20)
      for (let p = -80; p < 80; p += 4) iz.push(...kureNoktasi(m, p, 1.001), ...kureNoktasi(m, p + 4, 1.001));
    for (let p = -60; p <= 60; p += 20)
      for (let m = -180; m < 180; m += 4)
        iz.push(...kureNoktasi(m, p, 1.001), ...kureNoktasi(m + 4, p, 1.001));
    sahne.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(iz, 3)),
        new THREE.LineBasicMaterial({ color: '#9fd8e6', transparent: true, opacity: 0.13 }),
      ),
    );
    sahne.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(1.14, 64, 48),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          vertexShader:
            'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',
          fragmentShader:
            'varying vec3 n;varying vec3 v;void main(){float a=pow(clamp(dot(n,v)*1.9,0.,1.),3.2);gl_FragColor=vec4(.25,.72,.86,1.)*a*.75;}',
        }),
      ),
    );
    const y = [];
    for (let i = 0; i < 1400; i++) {
      const z = Math.random() * 2 - 1;
      const a = Math.random() * 6.283;
      const s = Math.sqrt(1 - z * z);
      y.push(30 * s * Math.cos(a), 30 * z, 30 * s * Math.sin(a));
    }
    sahne.add(
      new THREE.Points(
        new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(y, 3)),
        new THREE.PointsMaterial({
          color: '#cfe0ff',
          size: 1.6,
          sizeAttenuation: false,
          transparent: true,
          opacity: 0.65,
        }),
      ),
    );
    bulut = new THREE.Mesh(
      new THREE.SphereGeometry(1.03, 96, 64),
      new THREE.MeshLambertMaterial({
        color: '#ffffff',
        alphaMap: new THREE.TextureLoader().load('bulut.jpg', yenidenCiz),
        transparent: true,
        depthWrite: false,
      }),
    );
    bulut.material.emissive.set('#26344f');
    sahne.add(bulut);
    grup = new THREE.Group();
    sahne.add(grup);
    const ro = new ResizeObserver(() => {
      const ilk = genislik == 1;
      const es = uzakD0();
      genislik = haritaKutusu.clientWidth;
      yukseklik = haritaKutusu.clientHeight;
      if (!genislik || !yukseklik) return;
      oran = Math.min(devicePixelRatio || 1, 2);
      cizici.setPixelRatio(oran);
      cizici.setSize(genislik, yukseklik, false);
      yaziTuvali.width = genislik * oran;
      yaziTuvali.height = yukseklik * oran;
      kamera.aspect = genislik / yukseklik;
      kamera.updateProjectionMatrix();
      uzaklik = ilk ? enUzak() : sinirla((uzaklik * enUzak()) / es, 1.18, enUzak() * 1.35);
      yenidenCiz();
    });
    ro.observe(haritaKutusu);
    function uzakD0() {
      return genislik > 1 ? enUzak() : 1;
    }
    dinle();
    requestAnimationFrame(kareCiz);
    hazir = true;
    return true;
  }

  function yukle(h) {
    ulkeler = h.ulke;
    secili = null;
    ulkeModelleri = {};
    yollar = [];
    ozelRenkler = {};
    imparatorlukModeli = null;
    imparatorlukKodu = '';
    if (!hazir) return;
    grup.traverse((o) => {
      o.geometry?.dispose();
      if (o.isMesh && o.material != duvarMalzemesi) o.material.dispose();
    });
    grup.clear();
    devletsizAlanlar = h.pasif;
    const pg = geometri(h.pasif, 1.004);
    grup.add(
      new THREE.Mesh(pg.yuz, new THREE.MeshLambertMaterial({ map: dogal })),
      new THREE.Mesh(pg.duvar, duvarMalzemesi),
    );
    halklar = h.halk || [];
    hareketler = [];
    efektler = [];
    ustte = null;
    const giris = (i) => (((ulkeler[i].c[0] - boylam + 540) % 360) - 180 + 100) * 4;
    const renk = {};
    for (const [i, u] of Object.entries(ulkeler).sort((a, b) => b[1].k.length - a[1].k.length)) {
      const dolu = u.k.map((k) => renk[k]);
      const bas = (i.charCodeAt(0) * 7 + i.charCodeAt(1) * 3) % 8;
      let r = bas;
      for (let j = 0; j < 8; j++)
        if (!dolu.includes((bas + j) % 8)) {
          r = (bas + j) % 8;
          break;
        }
      renk[i] = r;
      const g = geometri(u.p);
      const o = new THREE.Group();
      const m = new THREE.Mesh(g.yuz, new THREE.MeshLambertMaterial({ map: kabartma, color: RENKLER[r] }));
      o.add(m, new THREE.Mesh(g.duvar, duvarMalzemesi), new THREE.LineSegments(g.cizgi, cizgiMalzemesi));
      grup.add(o);
      let en = 0;
      let kutu;
      for (const p of u.p) {
        const a = alan(p[0]);
        if (a > en) {
          en = a;
          const x = p[0].map((q) => q[0]);
          const y = p[0].map((q) => q[1]);
          kutu = (Math.max(...x) - Math.min(...x)) * Math.cos(u.c[1] * RADYAN) * RADYAN;
        }
      }
      ulkeModelleri[i] = {
        o,
        m,
        r,
        kenar: g.kenar,
        v: kureNoktasi(...u.c, YUZEY),
        w: Math.min(kutu, Math.sqrt(en * Math.cos(u.c[1] * RADYAN)) * RADYAN * 1.5),
        a: en,
        kutu: u.p.map((p) => {
          const x = p[0].map((q) => q[0]);
          const y = p[0].map((q) => q[1]);
          return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
        }),
      };
      // Dönem değişince ülkeler batıdan doğuya sırayla yükselir
      if (!hareketsiz) {
        o.scale.setScalar(0.992);
        hareketEkle(
          520,
          (s) => {
            if (i != secili) o.scale.setScalar(0.992 + 0.008 * s);
          },
          sinirla(giris(i), 0, 900),
        );
      }
    }
    yenidenCiz();
  }
  // Yönetilen topraklar tek ülke gibi çizilir: iki toprağın ortak kenarı iki kez geçer, silinir; yalnız dış sınır kalır
  let imparatorlukModeli = null;
  let imparatorlukKodu = '';
  let evKodu = null;
  let imparatorlukGenisligi = 0;
  let adBul = (i) => ulkeler[i].ad;
  function imparatorluk() {
    const l = Object.keys(ulkeModelleri).filter((i) => ozelRenkler[i] == 'benim');
    const kod = l.join();
    if (kod == imparatorlukKodu) return;
    imparatorlukKodu = kod;
    if (imparatorlukModeli) {
      grup.remove(imparatorlukModeli);
      imparatorlukModeli.children.forEach((c) => c.geometry.dispose());
      imparatorlukModeli = null;
    }
    for (const i in ulkeModelleri)
      for (const k of [1, 2]) ulkeModelleri[i].o.children[k].visible = ozelRenkler[i] != 'benim';
    if (!l.length) return;
    const nk = (p) => p[0].toFixed(3) + ' ' + p[1].toFixed(3);
    const M = new Map();
    for (const i of l)
      for (const k of ulkeModelleri[i].kenar) {
        const a = nk(k[0]);
        const b = nk(k[1]);
        const x = a < b ? a + b : b + a;
        M.has(x) ? M.set(x, null) : M.set(x, k);
      }
    const g = kenarGeo([...M.values()].filter(Boolean));
    imparatorlukModeli = new THREE.Group();
    imparatorlukModeli.add(
      new THREE.Mesh(g.duvar, duvarMalzemesi),
      new THREE.LineSegments(g.cizgi, cizgiMalzemesi),
    );
    grup.add(imparatorlukModeli);
    imparatorlukGenisligi =
      Math.sqrt(l.reduce((t, i) => t + ulkeModelleri[i].a * Math.cos(ulkeler[i].c[1] * RADYAN), 0)) *
      RADYAN *
      1.3;
  }
  // o: {kod:'benim'|'dost'|'rakip'}, ev: sıradaki oyuncunun ülkesi, r: iki kişilik oyunda oyuncuların sabit renkleri
  let oyuncuRenkleri = { benim: '#25d9c4' };
  function boya(o, ev, r) {
    const eski = ozelRenkler;
    ozelRenkler = o;
    evKodu = ev;
    oyuncuRenkleri = r || { benim: '#25d9c4' };
    if (!hazir) return;
    imparatorluk();
    for (const i in ulkeModelleri) {
      const c = ulkeModelleri[i].m.material.color;
      const h = oyuncuRenkleri[ozelRenkler[i]] || RENKLER[ulkeModelleri[i].r];
      const once = ulkeModelleri[i].h || RENKLER[ulkeModelleri[i].r];
      ulkeModelleri[i].h = h;
      if (ozelRenkler[i] == 'benim' && h != once && Object.keys(eski).length) {
        const a = new THREE.Color(once);
        const b = new THREE.Color(h);
        ulkeModelleri[i].dol = 1;
        hareketEkle(1500, (s) => {
          c.copy(a).lerp(b, s);
          if (s == 1) ulkeModelleri[i].dol = 0;
        });
      } else if (!ulkeModelleri[i].dol) c.set(h);
    }
    secCiz();
    yenidenCiz();
  }
  function secCiz() {
    for (const i in ulkeModelleri) {
      const s = i == secili && ozelRenkler[i] != 'benim';
      const o = ulkeModelleri[i].o;
      if (s != !!ulkeModelleri[i].kalk) {
        ulkeModelleri[i].kalk = s;
        const a = o.scale.x;
        const b = s ? 1.018 : 1;
        hareketEkle(260, (q) => o.scale.setScalar(a + (b - a) * q));
      }
      ulkeModelleri[i].o.children[2].material = s ? seciliMalzemesi : cizgiMalzemesi;
    }
    if (imparatorlukModeli)
      imparatorlukModeli.children[1].material =
        ozelRenkler[secili] == 'benim' ? seciliMalzemesi : cizgiMalzemesi;
  }
  function sec(i) {
    secili = i;
    if (hazir) secCiz();
    yenidenCiz();
  }
  function git(i, yakin) {
    if (!hazir || !ulkeler[i]) return;
    const [x, y] = ulkeler[i].c;
    const w = ulkeModelleri[i].w;
    const h = yakin ? sinirla(1 + Math.max(0.75, w * 2.1), 1.6, enUzak()) : uzaklik;
    const bas = [boylam, enlem, uzaklik];
    const dx = ((x - boylam + 540) % 360) - 180;
    const la = sinirla(y - (yakin ? 0 : 0), -75, 75);
    donuyor = false;
    hiz = [0, 0];
    if (hareketsiz) {
      boylam = x;
      enlem = la;
      uzaklik = h;
      return yenidenCiz();
    }
    ucusBilgisi = {
      t: performance.now(),
      f: (s) => {
        boylam = bas[0] + dx * s;
        enlem = bas[1] + (la - bas[1]) * s;
        uzaklik = bas[2] + (h - bas[2]) * s + Math.sin(s * Math.PI) * Math.min(0.35, Math.abs(dx) / 200);
      },
    };
  }
  const yolCiz = (ev, l) => {
    yollar = l.map(([c, tip]) => ({ P: yay(ulkeler[ev].c, ulkeler[c].c), tip }));
    yenidenCiz();
  };
  function yay(x, y) {
    const a = kureNoktasi(...x);
    const b = kureNoktasi(...y);
    const k = Math.acos(sinirla(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
    const n = Math.max(24, Math.round(k * 40));
    const P = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const s = Math.sin(k) || 1;
      const x = Math.sin((1 - t) * k) / s;
      const y = Math.sin(t * k) / s;
      const h = YUZEY + 0.004 + Math.sin(t * Math.PI) * Math.min(0.22, k * 0.13);
      P.push([0, 1, 2].map((j) => (a[j] * x + b[j] * y) * h));
    }
    return P;
  }

  // Ülke üstünde halka ve kıvılcım. tip: iyi, kotu, fetih
  function parla(c, tip) {
    if (!hazir || hareketsiz || !ulkeModelleri[c]) return;
    const n = tip == 'fetih' ? 26 : tip == 'iyi' ? 12 : 0;
    efektler.push({
      c,
      tip,
      t: performance.now(),
      k: [...Array(n)].map(() => [Math.random() * 6.283, 0.5 + Math.random() * 0.9, Math.random()]),
    });
    yenidenCiz();
  }
  // Kendi ülkemizden hedefe giden haberci; varınca biter() çağrılır
  function gonder(a, b, biter) {
    if (!hazir || hareketsiz) return biter();
    const P = yay(ulkeler[a].c, ulkeler[b].c);
    const e = { P, t: performance.now(), tip: 'haberci' };
    efektler.push(e);
    yenidenCiz();
    setTimeout(biter, 900);
  }
  function efektCiz(simdi) {
    efektler = efektler.filter((e) => simdi - e.t < (e.tip == 'haberci' ? 950 : 1500));
    for (const e of efektler) {
      if (e.tip == 'haberci') {
        const s = Math.min(1, (simdi - e.t) / 900);
        const n = e.P.length - 1;
        for (let k = 0; k < 9; k++) {
          const p = e.P[Math.max(0, Math.round((s - k * 0.018) * n))];
          if (gizli(p)) continue;
          const [x, y] = izdusum(p);
          cizim.globalAlpha = 1 - k / 9;
          cizim.fillStyle = k ? '#ffd98a' : '#fff';
          cizim.beginPath();
          cizim.arc(x, y, 7 - k * 0.6, 0, 7);
          cizim.fill();
        }
        cizim.globalAlpha = 1;
        continue;
      }
      const y = ulkeModelleri[e.c];
      if (!y || gizli(y.v)) continue;
      const [x, z] = izdusum(y.v);
      const s = (simdi - e.t) / 1500;
      const R0 = e.tip == 'fetih' ? 120 : 70;
      const renk = e.tip == 'kotu' ? '#ff8166' : e.tip == 'fetih' ? '#ffd98a' : '#25d9c4';
      for (const g of [0, 0.18]) {
        const q = sinirla((s - g) / 0.7, 0, 1);
        if (!q || q == 1) continue;
        cizim.globalAlpha = (1 - q) * 0.9;
        cizim.strokeStyle = renk;
        cizim.lineWidth = 5 * (1 - q) + 1;
        cizim.beginPath();
        cizim.arc(x, z, R0 * (1 - (1 - q) ** 3), 0, 7);
        cizim.stroke();
      }
      for (const [a, h, f] of e.k) {
        const q = 1 - (1 - s) ** 2;
        const u = R0 * 1.15 * h * q;
        cizim.globalAlpha = 1 - s;
        cizim.fillStyle = f < 0.4 ? '#fff' : renk;
        cizim.beginPath();
        cizim.arc(x + Math.cos(a) * u, z + Math.sin(a) * u + 40 * s * s, 1.5 + 2.5 * f * (1 - s), 0, 7);
        cizim.fill();
      }
      cizim.globalAlpha = 1;
    }
  }

  let yv;
  function izdusum(p) {
    yv.set(...p).project(kamera);
    return [((yv.x + 1) / 2) * genislik, ((1 - yv.y) / 2) * yukseklik];
  }
  function gizli(p) {
    const C = kamera.position;
    const v = [p[0] - C.x, p[1] - C.y, p[2] - C.z];
    const b = C.x * v[0] + C.y * v[1] + C.z * v[2];
    const a = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
    const q = b * b - a * (uzaklik * uzaklik - 1);
    return q > 0 && (-b - Math.sqrt(q)) / a < 0.998;
  }
  function etiketler() {
    cizim.setTransform(oran, 0, 0, oran, 0, 0);
    cizim.clearRect(0, 0, genislik, yukseklik);
    cizim.lineCap = 'round';
    cizim.lineJoin = 'round';
    for (const { P, tip } of yollar) {
      cizim.beginPath();
      let acik = false;
      for (const p of P) {
        if (gizli(p)) {
          acik = false;
          continue;
        }
        const q = izdusum(p);
        acik ? cizim.lineTo(...q) : cizim.moveTo(...q);
        acik = true;
      }
      cizim.strokeStyle = '#0a1322aa';
      cizim.lineWidth = tip == 'dost' ? 4.5 : 3.5;
      cizim.setLineDash([]);
      cizim.stroke();
      cizim.strokeStyle = tip == 'dost' ? '#ffd98a' : '#eaf6ff';
      cizim.lineWidth = tip == 'dost' ? 2.6 : 1.7;
      cizim.setLineDash(tip == 'dost' ? [] : [2, 6]);
      cizim.lineDashOffset = -yolT / 60;
      cizim.stroke();
      // Yolda gidip gelen yük
      if (!hareketsiz) {
        const n = P.length - 1;
        const q = (yolT / (n * 75) + n * 0.37) % 2;
        const p = P[Math.round((q < 1 ? q : 2 - q) * n)];
        if (!gizli(p)) {
          const [x, y] = izdusum(p);
          cizim.setLineDash([]);
          cizim.fillStyle = '#0a1322';
          cizim.beginPath();
          cizim.arc(x, y, 5.5, 0, 7);
          cizim.fill();
          cizim.fillStyle = tip == 'dost' ? '#ffd98a' : '#25d9c4';
          cizim.beginPath();
          cizim.arc(x, y, 3.6, 0, 7);
          cizim.fill();
        }
      }
    }
    cizim.setLineDash([]);
    cizim.textAlign = 'center';
    cizim.textBaseline = 'middle';
    const pr = pxRad();
    const C = kamera.position;
    const dolu = [];
    const l = Object.keys(ulkeModelleri).sort(
      (a, b) =>
        (b == evKodu) - (a == evKodu) ||
        (b == secili) - (a == secili) ||
        ulkeModelleri[b].a - ulkeModelleri[a].a,
    );
    for (const i of l) {
      if (ozelRenkler[i] == 'benim' && i != evKodu) continue;
      const y = ulkeModelleri[i];
      const W = i == evKodu ? Math.max(y.w, imparatorlukGenisligi) : y.w;
      const c = (y.v[0] * C.x + y.v[1] * C.y + y.v[2] * C.z) / uzaklik;
      if (c < YUZEY / uzaklik + 0.1) continue;
      const ad = adBul(i);
      const on = i == secili || ozelRenkler[i];
      let px = sinirla(((W * pr) / ad.length) * 1.7, 13, i == evKodu ? 30 : 23);
      if (i == secili) px = Math.max(px, 17);
      const gen = ad.length * px * 0.46;
      if (!on && y.w * pr < gen * 0.62) continue;
      const [x, z] = izdusum(y.v);
      if (x < -40 || x > genislik + 40 || z < -20 || z > yukseklik + 20) continue;
      if (
        i != secili &&
        dolu.some((k) => Math.abs(k[0] - x) < (k[2] + gen) / 2 + 3 && Math.abs(k[1] - z) < (k[3] + px) / 2)
      )
        continue;
      dolu.push([x, z, gen, px]);
      cizim.font = `800 ${px}px "Alegreya Sans",system-ui,sans-serif`;
      cizim.globalAlpha = sinirla((c - YUZEY / uzaklik - 0.1) * 9, 0, 1);
      cizim.lineWidth = px / 4.2;
      cizim.strokeStyle = '#0a1322d9';
      cizim.strokeText(ad, x, z);
      cizim.fillStyle = ozelRenkler[i] == 'dost' ? '#ffe09a' : '#fff';
      cizim.fillText(ad, x, z);
      cizim.globalAlpha = 1;
    }
    for (const h of halklar) {
      h.e = null;
      const v = kureNoktasi(h.x, h.y, 1.004);
      const c = (v[0] * C.x + v[1] * C.y + v[2] * C.z) / uzaklik;
      if (c < YUZEY / uzaklik + 0.16) continue;
      const [x, z] = izdusum(v);
      const px = sinirla(pr * 0.05, 13, 18);
      const gen = h.ad().length * px * 0.42;
      if (
        x < -40 ||
        x > genislik + 40 ||
        z < -20 ||
        z > yukseklik + 20 ||
        dolu.some((k) => Math.abs(k[0] - x) < (k[2] + gen) / 2 + 3 && Math.abs(k[1] - z) < (k[3] + px) / 2)
      )
        continue;
      dolu.push([x, z, gen, px]);
      h.e = [x, z, gen / 2 + 10, px];
      cizim.font = `italic 700 ${px}px "Alegreya Sans",system-ui,sans-serif`;
      cizim.globalAlpha = sinirla((c - YUZEY / uzaklik - 0.16) * 9, 0, 0.92);
      cizim.lineWidth = px / 5;
      cizim.strokeStyle = '#0a1322b0';
      cizim.strokeText(h.ad(), x, z);
      cizim.fillStyle = '#f3e6c4';
      cizim.fillText(h.ad(), x, z);
      cizim.globalAlpha = 1;
    }
    efektCiz(performance.now());
  }
  function kareCiz(t) {
    requestAnimationFrame(kareCiz);
    const dt = Math.min(50, t - sonA);
    sonA = t;
    if (ucusBilgisi) {
      const s = Math.min(1, (performance.now() - ucusBilgisi.t) / 1000);
      ucusBilgisi.f(s < 0.5 ? 4 * s ** 3 : 1 - (-2 * s + 2) ** 3 / 2);
      if (s == 1) ucusBilgisi = null;
      kirli = true;
    } else if (donuyor && !hareketsiz && !parmaklar.size) {
      boylam += dt * 0.004;
      kirli = true;
    } else if (!parmaklar.size && Math.hypot(...hiz) > 0.004) {
      boylam += (hiz[0] * dt) / 16;
      enlem = sinirla(enlem + (hiz[1] * dt) / 16, -80, 80);
      hiz = hiz.map((h) => h * 0.93 ** (dt / 16));
      kirli = true;
    }
    if (hareketler.length) {
      const n = performance.now();
      hareketler = hareketler.filter((q) => {
        if (n < q.t) return true;
        const s = Math.min(1, (n - q.t) / q.ms);
        q.f(1 - (1 - s) ** 3);
        return s < 1;
      });
      kirli = true;
    }
    if (efektler.length) kirli = true;
    // Bulutlar yalnız uzaktan görünür; yakında hiç çizilmez
    if (bulut) {
      const o = sinirla((uzaklik - enUzak() * 0.62) / (enUzak() * 0.3), 0, 1) * 0.5;
      bulut.visible = o > 0.01;
      bulut.material.opacity = o;
      if (bulut.visible && !hareketsiz && t - bakT > 33) {
        bakT = t;
        bulut.rotation.y += 0.0009;
        kirli = true;
      }
    }
    if (yollar.length && !hareketsiz && t - yolT > 50) {
      yolT = t;
      kirli = true;
    }
    if (!kirli || !genislik || document.hidden) return;
    kirli = false;
    yv ??= new THREE.Vector3();
    kamera.position.set(...kureNoktasi(boylam, enlem, uzaklik));
    kamera.up.set(0, 1, 0);
    kamera.lookAt(0, 0, 0);
    kamera.updateMatrixWorld();
    isik.position.set(...kureNoktasi(boylam - 38, sinirla(enlem + 34, -85, 85), 4));
    cizici.render(sahne, kamera);
    etiketler();
  }

  const parmaklar = new Map();
  let tas = 0;
  let ara = 0;
  const nerede = (e) => {
    const r = haritaKutusu.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const yakin = (f) => {
    ucusBilgisi = null;
    uzaklik = sinirla(1 + (uzaklik - 1) / f, 1.18, enUzak() * 1.35);
    yenidenCiz();
  };
  let sonLL = null;
  const icte = (lo, la, pl) => {
    let s = false;
    for (const h of pl)
      for (let a = 0, c = h.length - 1; a < h.length; c = a++)
        if (
          h[a][1] > la != h[c][1] > la &&
          lo < ((h[c][0] - h[a][0]) * (la - h[a][1])) / (h[c][1] - h[a][1]) + h[a][0]
        )
          s = !s;
    return s;
  };
  function vur(x, y, pay) {
    sonLL = null;
    const n = new THREE.Vector3((x / genislik) * 2 - 1, 1 - (y / yukseklik) * 2, 0.5)
      .unproject(kamera)
      .sub(kamera.position)
      .normalize();
    const C = kamera.position;
    const b = C.dot(n);
    const q = b * b - (uzaklik * uzaklik - YUZEY * YUZEY);
    if (q < 0) return null;
    const p = C.clone().addScaledVector(n, -b - Math.sqrt(q));
    const la = Math.asin(sinirla(p.y / YUZEY, -1, 1)) / RADYAN;
    const lo = Math.atan2(-p.z, p.x) / RADYAN;
    sonLL = [lo, la];
    for (const i in ulkeModelleri)
      if (
        ulkeler[i].p.some((pl, j) => {
          const k = ulkeModelleri[i].kutu[j];
          if (lo < k[0] || lo > k[2] || la < k[1] || la > k[3]) return false;
          return icte(lo, la, pl);
        })
      )
        return i;
    let en = pay;
    let s = null;
    for (const i in ulkeModelleri) {
      if (gizli(ulkeModelleri[i].v)) continue;
      const [a, c] = izdusum(ulkeModelleri[i].v);
      const m = Math.hypot(a - x, c - y);
      if (m < en) {
        en = m;
        s = i;
      }
    }
    return s;
  }
  function dinle() {
    const c = yaziTuvali;
    c.addEventListener('pointerdown', (e) => {
      parmaklar.set(e.pointerId, nerede(e));
      tas = parmaklar.size == 1 ? 0 : 99;
      ara = 0;
      hiz = [0, 0];
      ucusBilgisi = null;
      c.setPointerCapture?.(e.pointerId);
    });
    c.addEventListener('pointermove', (e) => {
      const o = parmaklar.get(e.pointerId);
      if (!o) {
        if (e.pointerType != 'mouse' || performance.now() - ozTus < 40 || ucusBilgisi) return;
        ozTus = performance.now();
        const u = vur(...nerede(e), 0);
        if (u != ustte) {
          for (const i of [ustte, u])
            if (ulkeModelleri[i]) ulkeModelleri[i].m.material.emissive.set(i == u ? '#33291c' : '#000000');
          ustte = u;
          c.style.cursor = u ? 'pointer' : '';
          yenidenCiz();
        }
        return;
      }
      const n = nerede(e);
      parmaklar.set(e.pointerId, n);
      if (parmaklar.size == 1) {
        const dx = n[0] - o[0];
        const dy = n[1] - o[1];
        tas += Math.hypot(dx, dy);
        if (tas > 6) {
          donuyor = false;
          const k = 1 / pxRad() / RADYAN;
          hiz = [(-dx * k) / Math.max(0.25, Math.cos(enlem * RADYAN)), dy * k];
          boylam += hiz[0];
          enlem = sinirla(enlem + hiz[1], -80, 80);
          yenidenCiz();
        }
      } else {
        const [a, b] = [...parmaklar.values()];
        const m = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (ara) yakin(m / ara);
        ara = m;
      }
    });
    c.addEventListener('pointerup', (e) => {
      const n = nerede(e);
      if (parmaklar.size == 1 && tas <= 6) {
        hiz = [0, 0];
        const h = halklar.find(
          (h) => h.e && Math.abs(h.e[0] - n[0]) < h.e[2] && Math.abs(h.e[1] - n[1]) < h.e[3],
        );
        const i = h ? null : vur(...n, e.pointerType == 'touch' ? 24 : 10);
        if (i) tiklaninca(i);
        else if (h) tiklaninca(null, h);
        else if (sonLL && devletsizAlanlar.some((p) => icte(...sonLL, p))) tiklaninca(null, 'bos');
        else tiklaninca(null);
      }
      parmaklar.delete(e.pointerId);
      ara = 0;
    });
    c.addEventListener('pointercancel', (e) => parmaklar.delete(e.pointerId));
    c.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        donuyor = false;
        yakin(Math.exp(-sinirla(e.deltaY, -120, 120) * 0.003));
      },
      { passive: false },
    );
  }
  return {
    bak: (x, y) => {
      boylam = x;
      enlem = y;
      yenidenCiz();
    },
    parla,
    gonder,
    renk: (i) =>
      oyuncuRenkleri[ozelRenkler[i]] || (ulkeModelleri[i] ? RENKLER[ulkeModelleri[i].r] : '#6f86bd'),
    adlar: (f) => {
      adBul = f;
      yenidenCiz();
    },
    kur,
    yukle,
    boya,
    sec,
    git,
    yolCiz,
    yakin,
    iste: yenidenCiz,
    don: (v) => {
      donuyor = v;
      yenidenCiz();
    },
    uzak: () => {
      const a = uzaklik;
      const b = enUzak();
      ucusBilgisi = null;
      if (hareketsiz) uzaklik = b;
      else
        ucusBilgisi = {
          t: performance.now(),
          f: (s) => {
            uzaklik = a + (b - a) * s;
          },
        };
      yenidenCiz();
    },
    ekranda: (i) => izdusum(ulkeModelleri[i].v),
  };
})();
