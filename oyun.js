{
const $=id=>document.getElementById(id);
// --- Kurallar: dengeyi değiştirmek için yalnız burayı düzenleyin
const HAMLE=3,BEKLE=8,HEDEFLER={ulke:12,muttefik:8,altin:5000},FETIH=[0,100,200,350],ELCI=20,ACILIS=250;
const GELIR=g=>10*g,YOL=g=>5*g,TICARET=g=>30*g,MUTTEFIK=g=>8*g;
const kis=(v,a=-100,b=100)=>Math.max(a,Math.min(b,v));

// --- Durum. S düz JSON'dur; her değişiklikte tarayıcıya kaydedilir.
let S=null,sec=null,ULKE={},K=[],donem='16',menude=true,sesli=true;
const KAYIT='historycraft-1',al=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},koy=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
const yeni=ev=>({surum:3,donem,ev,tohum:Math.random()*1e9|0,tur:1,hamle:HAMLE,altin:ACILIS,sahip:[ev],muttefik:[],yol:{},fark:{},defter:[],olay:[],olayNo:0,q:null,sev:{ulke:1,muttefik:1,altin:1},bitti:false});
// İki kişilik oyun: S hep sıradaki oyuncuyu gösterir, öteki S.iki.diger içinde bekler. no: 0 ya da 1
let kisi=1,ilk=null;
const OYUNCU=['ev','altin','sahip','muttefik','yol','fark','defter','olay','sev','hamle'],OY_RENK=['#25d9c4','#ff5c8a'];
const rakip=()=>S?.iki?.diger,rakibin=c=>!!rakip()?.sahip.includes(c),oyuncuAd=n=>t('oyuncu',n+1);
function degistir(){const d=S.iki.diger;S.iki.diger=Object.fromEntries(OYUNCU.map(k=>[k,S[k]]));Object.assign(S,d);S.iki.no^=1;eskiSayac=null}
const engel=(k,c)=>rakip()?.ev==c?t('rakipEv'):rakibin(c)&&k!='fetih'?t('rakipT'):E[k].engel(c);
// --- Dil
let dil=al('historycraft-dil')=='en'?'en':'tr';
const t=(k,...a)=>{const v=METIN[dil][k];return typeof v=='function'?v(...a):v};
const donemB=d=>dil=='en'?{...DONEM[d],...DONEM_EN[d],olaylar:DONEM[d].olaylar.map((o,i)=>[o[0],...DONEM_EN[d].olaylar[i]])}:DONEM[d],DN=()=>donemB(S?S.donem:donem),soruB=i=>dil=='en'?SORULAR_EN[i]:SORULAR[i];
// Ulaşılan her hedef bir kat büyür; ülke hedefi haritadaki ülke sayısını geçemez
const HEDEF=()=>{const v=S?.sev||{ulke:1,muttefik:1,altin:1};return{ulke:Math.min(K.length,HEDEFLER.ulke*v.ulke),muttefik:HEDEFLER.muttefik*v.muttefik,altin:HEDEFLER.altin*v.altin}};

// Her ülke çifti için oyuna özel, rastgele ama sabit başlangıç ilişkisi (-50..50)
function karma(s,t=S.tohum){let h=t^0x9e3779b9;for(const c of s)h=Math.imul(h^c.charCodeAt(0),0x01000193);h^=h>>>15;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);return((h^h>>>16)>>>0)/2**32}
const taban=(a,b)=>{const p=a<b?a+'-'+b:b+'-'+a;return Math.round((karma(p)+karma(p+'x'))*50-50)};
const durum=c=>kis(taban(S.ev,c)+(S.fark[c]||0)),degis=(c,n)=>{if(!benim(c))S.fark[c]=kis(durum(c)+n)-taban(S.ev,c)};
const benim=c=>S.sahip.includes(c),dost=c=>S.muttefik.includes(c),ad=c=>dil=='en'?ULKE[c].en:ULKE[c].ad,tanit=c=>dil=='en'?ULKE[c].men:ULKE[c].m;
window.ad=ad; // dil.js'teki metinler ülke adını buradan yazar
const komsuMu=c=>ULKE[c].k.some(benim),bedelF=c=>Math.round(FETIH[ULKE[c].g]*(komsuMu(c)?1:1.5));
const gelir=()=>S.sahip.reduce((t,c)=>t+GELIR(ULKE[c].g),0)+S.muttefik.reduce((t,c)=>t+MUTTEFIK(ULKE[c].g),0)+Object.entries(S.yol).reduce((t,[c,n])=>t+(benim(c)?0:n*YOL(ULKE[c].g)),0);
const unvan=v=>t('unvan')[v<=-60?0:v<=-20?1:v<20?2:v<60?3:4];
const RENK=[[222,60,54],[240,140,80],[235,212,130],[128,200,110],[46,184,104]];
const renk=v=>{const t=(kis(v)+100)/50,i=Math.min(3,t|0),f=t-i;return`rgb(${RENK[i].map((a,j)=>Math.round(a+(RENK[i+1][j]-a)*f))})`};
// İletiler dilden bağımsız saklanır: {n:tur, c:ülke, b:[başarılı mı, eylem], m:[metin anahtarı, ...değerler]}
const olay=o=>{S.olay.unshift({n:S.tur,...o});S.olay.length=Math.min(S.olay.length,12)};
const ileti=o=>typeof o=='string'?o:(o.b&&DN()[o.b[0]?'iyi':'kotu'][o.b[1]]?DN()[o.b[0]?'iyi':'kotu'][o.b[1]]+'. ':'')+t(...o.m.map(x=>x=='@para'?DN().para:x));
const olayYaz=o=>typeof o=='string'?o:`${t('turNo',o.n)}: ${o.c&&ULKE[o.c]?ad(o.c)+': ':''}${ileti(o)}`;
const kucuk=s=>s.toLocaleLowerCase(dil),sayi=(x,n=2)=>Number.isFinite(x)?x.toFixed(n).replace('.',dil=='tr'?',':'.'):'-';

// --- Eylemler. PARA iletide para biriminin yerini tutar, dile göre yazılırken konur
const PARA={toString:()=>DN().para,toJSON:()=>'@para'};
const svg=i=>`<svg viewBox="0 0 44 44" aria-hidden="true">${i}</svg>`;
const E={
ticaret:{z:1,simge:svg('<path d="M4 29h36l-6 9H11z" fill="#b5673a"/><path d="M4 29h36l-1.5 2.5H6z" fill="#e0925c"/><path d="M21 4h2v25h-2z" fill="#e8d6b0"/><path d="M23 6c11 3 13 12 13 19H23z" fill="#eef3fc"/><path d="M21 9C12 12 9 18 9 25h12z" fill="#ff8166"/>'),
 bedel:()=>0,bilgi:c=>t('ticaretB',TICARET(ULKE[c].g),DN().para,(S.yol[c]||0)<3?YOL(ULKE[c].g):0,10),engel:c=>durum(c)<=-60?t('ticaretE'):'',
 iyi:c=>{const n=TICARET(ULKE[c].g);S.altin+=n;S.yol[c]=Math.min(3,(S.yol[c]||0)+1);degis(c,10);return['ticaretI',n,PARA]},kotu:c=>{degis(c,-5);return['dustu',5]}},
elci:{z:1,simge:svg('<path d="M10 8h23v27H14z" fill="#f3e4c0"/><path d="M8 7a3.5 3.5 0 0 1 7 0v4H8zM12 34h23a3.5 3.5 0 0 1 0 5H15a3.5 3.5 0 0 1-3-5z" fill="#d8b877"/><path d="M18 15h11M18 20h11M18 25h7" stroke="#5a4526" stroke-width="1.8"/><circle cx="29" cy="30" r="5.5" fill="#ff8166"/>'),
 bedel:()=>ELCI,bilgi:()=>t('elciB'),engel:c=>durum(c)>=100?t('elciE'):'',iyi:c=>{degis(c,25);return['elciI']},kotu:c=>{degis(c,-5);return['dustu',5]}},
ittifak:{z:2,simge:svg('<path d="M8 4v37M36 4v37" stroke="#e8d6b0" stroke-width="2.6"/><path d="M9 6h15l-4 6 4 6H9z" fill="#25d9c4"/><path d="M35 17H20l4 6-4 6h15z" fill="#ffd98a"/>'),
 bedel:()=>0,bilgi:c=>t('ittifakB',MUTTEFIK(ULKE[c].g),DN().para),engel:c=>dost(c)?t('zatenM'):durum(c)<50?t('durum50',durum(c)):'',
 iyi:c=>{S.muttefik.push(c);degis(c,Math.max(0,80-durum(c)));return['ittifakI']},kotu:c=>{degis(c,-10);return['dustu',10]}},
fetih:{z:3,simge:svg('<path d="m6 4 24 24-3 3L4 8zM38 4 14 28l3 3L40 8z" fill="#d8e4f7"/><path d="m23 34 10-10 2.4 2.4-4 4 8 8-3 3-8-8-3 3zM21 34 11 24l-2.4 2.4 4 4-8 8 3 3 8-8 3 3z" fill="#ff8166"/>'),
 bedel:bedelF,bilgi:c=>t('fetihB',komsuMu(c)),engel:c=>dost(c)?t('seninM'):S.donem=='bugun'&&durum(c)<0?t('oylama'):'',
 iyi:c=>{const yakin=x=>taban(c,x)>=30;K.filter(x=>x!=c&&!benim(x)&&(yakin(x)||ULKE[c].k.includes(x))).forEach(x=>degis(x,yakin(x)?-15:-8));S.sahip.push(c);const r=rakip();if(r){r.sahip=r.sahip.filter(x=>x!=c);r.muttefik=r.muttefik.filter(x=>x!=c);delete r.yol[c]}
  const g=S.muttefik.filter(x=>x!=c&&durum(x)<50);S.muttefik=S.muttefik.filter(x=>x!=c&&durum(x)>=50);return['fetihI',c,g]},
 kotu:c=>{degis(c,-30);return['dustu',30]}},
savunma:{z:2,simge:svg('<path d="M22 3 6 9v12c0 10 8 16 16 20 8-4 16-10 16-20V9z" fill="#d8e4f7"/><path d="M22 7v29c-6-3-12-8-12-15v-9z" fill="#ff8166"/>'),
 iyi:(c,h)=>['gecti',h],
 kotu:(c,h)=>{if(h==S.ev){const n=Math.round(S.altin*.25);S.altin-=n;return['yitirdin',n,PARA]}S.sahip=S.sahip.filter(x=>x!=h);S.fark[h]=0;delete S.yol[h];return['cikti',h]}},
donem:{z:2,simge:svg('<path d="M10 4h24M10 40h24" stroke="#e8d6b0" stroke-width="3.4" stroke-linecap="round"/><path d="M13 6h18c0 9-7 11-7 16s7 7 7 16H13c0-9 7-11 7-16s-7-7-7-16z" fill="#d8e4f7"/><path d="M16 11h12c-1 5-5 6-6 10-1-4-5-5-6-10zM15 36c1-5 5-6 7-9 2 3 6 4 7 9z" fill="#ff8166"/>'),
 iyi:()=>{const n=40+S.tur*6;S.altin+=n;return['olayI',n,PARA]},kotu:()=>{const n=Math.round(S.altin*.15);S.altin-=n;return['olayK',n,PARA]}}};

// Döneme uymayan simgelerin yerine geçenler: heybe, lokomotif, oy sandığı
const SIMGE={13:{ticaret:svg('<path d="M14 12c-7 6-10 12-10 18 0 7 6 10 18 10s18-3 18-10c0-6-3-12-10-18z" fill="#c98a4b"/><path d="M13 5h18l-4 7H17z" fill="#e8b878"/><path d="M14 12h16" stroke="#ff8166" stroke-width="3.4" stroke-linecap="round"/><circle cx="22" cy="26" r="6.5" fill="#ffd98a"/><path d="M22 22v8" stroke="#8a5a24" stroke-width="2.4"/>')},
20:{ticaret:svg('<path d="M6 16h20v15H6z" fill="#ff8166"/><path d="M26 9h12v22H26z" fill="#d8e4f7"/><path d="M29 13h6v7h-6z" fill="#1c2842"/><path d="M10 7h6v9h-6z" fill="#e8d6b0"/><path d="M2 31h38v3H2z" fill="#e8d6b0"/><circle cx="12" cy="35" r="5" fill="#25d9c4"/><circle cx="23" cy="35" r="5" fill="#25d9c4"/><circle cx="34" cy="35" r="5" fill="#25d9c4"/>')},
bugun:{fetih:svg('<path d="M12 4h20v18H12z" fill="#eef3fc"/><path d="m16 12 4 4 8-8" fill="none" stroke="#1a8f56" stroke-width="3.2"/><path d="M5 20h34v19H5z" fill="#ff8166"/><path d="M11 24h22" stroke="#0a1020" stroke-width="3" stroke-linecap="round"/>')}};
const MADALYON={13:svg('<path d="M4 34 22 10l18 24z" fill="#e8b878"/><path d="m22 10 5 24h-10z" fill="#8a4b2a"/><path d="M22 4v7l8-3.5z" fill="#ff8166"/><path d="M2 34h40v3H2z" fill="#c98a4b"/>'),
16:svg('<path d="M5 29h34l-6 8H12z" fill="#b5673a"/><path d="M12 8h2v21h-2zM22 4h2v25h-2zM32 10h2v19h-2z" fill="#e8d6b0"/><path d="M7 11c8 1 9 9 1 13zM16 7c11 2 12 13 1 18zM27 12c9 1 10 9 1 12z" fill="#fff"/><path d="M24 4h7l-2 2 2 2h-7z" fill="#ff8166"/>'),
18:svg('<circle cx="22" cy="17" r="13" fill="#ffd98a"/><path d="M22 4c-6 5-6 21 0 26 6-5 6-21 0-26z" fill="#ff8166"/><path d="m13 27 5 8M31 27l-5 8" stroke="#e8d6b0" stroke-width="1.6"/><path d="M17 35h10v6H17z" fill="#b5673a"/>'),
20:svg('<path d="M4 15h36v4H4zM7 27h30v4H7z" fill="#ff8166"/><path d="M11 19v8M33 19v8" stroke="#e8d6b0" stroke-width="2"/><path d="M19 11h6l2 20-5 9-5-9z" fill="#d8e4f7"/><path d="M12 9h20" stroke="#ffd98a" stroke-width="3" stroke-linecap="round"/><path d="M15 37h14v3H15z" fill="#ff8166"/>'),
bugun:svg('<circle cx="22" cy="22" r="13" fill="#3b8fd8"/><path d="M14 14c5-3 8 0 7 4s-6 3-6 7-5-2-4-6zM25 24c4-2 8 0 7 4s-6 5-7 2z" fill="#6fd08a"/><ellipse cx="22" cy="22" rx="20" ry="7" fill="none" stroke="#ffd98a" stroke-width="2" transform="rotate(-24 22 22)"/><circle cx="39" cy="14" r="3" fill="#fff"/>')};
const simge=t=>SIMGE[S.donem]?.[t]||E[t].simge;

// --- Soru seçimi
const etiket=c=>ULKE[c].u||[c];
const pencerede=q=>{const[a,b]=DN().pencere;return q.t!=null&&q.t>=a&&q.t<=b};
// Önce dönem, sonra hedef ülke gelir. Dönemden sonraki yıllar hiç sorulmaz.
// Sorulan soru, o döneme uygun bütün sorular bitmeden yeniden gelmez (oyunlar arasında da). Bitince en eski sorulanlara dönülür.
const SORULDU='historycraft-soruldu';let soruldu=al(SORULDU);if(!Array.isArray(soruldu))soruldu=[];
const isaretle=i=>{soruldu=soruldu.filter(x=>x!=i);soruldu.push(i)};
function soruSec(c,z){const son=DN().pencere[1],uygun=i=>!(SORULAR[i]?.t>son),gor=new Set(soruldu);let l=SORULAR.map((q,i)=>i).filter(i=>uygun(i)&&!gor.has(i));if(!l.length)l=soruldu.filter(i=>SORULAR[i]&&uygun(i)).slice(0,20);
 const E1=etiket(c),B=new Set(E1.map(m=>HARITA.bugun?.ulke[m]?.b).filter(Boolean));let en=-1e9,sc=l[0];
 l.forEach(i=>{const q=SORULAR[i];let p=pencerede(q)?90:0;p+=q.u.some(u=>E1.includes(u))?70:q.u.some(u=>B.has(HARITA.bugun?.ulke[u]?.b))?24:0;
  p-=14*Math.abs(q.z-z);p+=karma(i+'s'+soruldu.length)*14;if(p>en){en=p;sc=i}});isaretle(sc);koy(SORULDU,soruldu);return sc}
const karistir=()=>{const a=[0,1,2,3];for(let k=3;k;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}return a};
function sor(tip,c,h){S.q={tip,c,h,i:soruSec(c,E[tip].z),sira:karistir(),cevap:null,metin:''};ciz()}
function eylem(tip,c){const e=E[tip],b=e.bedel(c);if(S.q||S.bitti||S.hamle<1||S.altin<b||engel(tip,c)||benim(c))return;S.altin-=b;S.hamle--;sor(tip,c)}
function cevapla(k){const q=S.q;if(!q||q.cevap!=null)return;q.cevap=k;const ok=k==0;if(!ok)q.son=Date.now()+BEKLE*1000;S.defter.push({i:q.i,ok});ses(ok);
 q.metin={b:[ok,q.tip],m:E[q.tip][ok?'iyi':'kotu'](q.c,q.h)};if(ok&&q.tip=='fetih')sec=S.ev;olay({...q.metin,...(q.tip=='savunma'||q.tip=='donem'?{}:{c:q.c})});ciz()}
const kalan=q=>Math.max(0,Math.min(BEKLE,Math.ceil(((q?.son||0)-Date.now())/1000)));
function devam(){if(!S?.q||kalan(S.q))return;const{tip:x,c,h,cevap}=S.q,ok=cevap==0,son=()=>Kure.parla(x=='savunma'?h:c,ok?x=='fetih'?'fetih':'iyi':'kotu');S.q=null;if(x=='savunma'||x=='donem'){sonrakiTur();if(x=='savunma'&&S)son()}else{const son1=zafer();ciz();if(!son1)ok&&x!='fetih'?Kure.gonder(S.ev,c,son):son()}}
function turBitir(){if(S.q||S.bitti)return;const g=gelir();S.altin+=g;olay({m:['gelir',g,PARA]});
 if(S.tur%3==0&&S.tur/3<=DN().olaylar.length){S.olayNo=S.tur/3;return sor('donem',S.ev)}
 const T=K.filter(c=>!benim(c)&&!rakibin(c)&&durum(c)<=-50).map(c=>[c,ULKE[c].k.filter(benim)]).filter(x=>x[1].length);
 if(T.length&&Math.random()<.3+Math.min(.3,T.length*.05)){const[c,h]=T[Math.random()*T.length|0];return sor('savunma',c,h.find(x=>x!=S.ev)||h[0])}
 sonrakiTur()}
function sonrakiTur(){if(S.iki){if(zafer())return ciz();degistir();if(!S.iki.no)S.tur++;S.hamle=HAMLE;sec=null;ciz();Kure.git(S.ev,true);return siraSende()}
 S.tur++;S.hamle=HAMLE;zafer();ciz();afis(t('turNo',S.tur),t('hamleKaldi',S.hamle))}
const siraSende=()=>pencere(t('sira',S.iki.no),`<div class="devret" style="--u:${OY_RENK[S.iki.no]}">${arma(S.ev)}<p><b>${ad(S.ev)}</b><br>${t('turNo',S.tur)}, ${t('hamleKaldi',S.hamle)}</p></div><p>${t('devret',S.iki.no)}</p><button class="ana buyuk" data-kapat autofocus>${t('hazirim')}</button>`);
function bitir(){S.bitti=true;ciz();sonEkran()}
const hedefAd=k=>k=='ulke'?S.donem=='bugun'?t('birlikci'):t('fatih'):k=='muttefik'?t('elciU'):t('tuccar');
const hedefYazi=k=>`${HEDEF()[k]} ${k=='ulke'?t('hU'):k=='muttefik'?t('hM'):t('hA',DN().para)}`;
function zafer(){S.sev??={ulke:1,muttefik:1,altin:1};if(S.sahip.length>=K.length)return setTimeout(bitir);const h=HEDEF(),v={ulke:S.sahip.length,muttefik:S.muttefik.length,altin:S.altin},k=Object.keys(v).find(x=>v[x]>=h[x]);if(!k)return;
 if(S.iki){S.kazanan=S.iki.no;S.bitti=true;setTimeout(sonEkran,sakin?0:600);return true}
 S.sev[k]++;setTimeout(()=>pencere(t('basari')[k=='ulke'&&S.donem=='bugun'?'birlik':k],`${konfeti()}<p>${t('basariM',S.ev,S.tur)}</p><p><b>${t('yeniHedef',hedefYazi(k))}</b></p><div class="sat"><button class="ana" data-kapat>${t('oynaDevam')}</button></div>`))}

// --- Ses
let ctx;function ses(ok){if(!sesli)return;try{ctx??=new AudioContext;(ok?[523,659,784]:[311,247]).forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.11;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.3)})}catch{}}
const sesSimge=()=>{$('sesAc').innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/>${sesli?'<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>':'<path d="m17 9.5 5 5m0-5-5 5"/>'}</svg>`;$('sesAc').setAttribute('aria-pressed',sesli)};
// Sesli okuma: hazır ses kayıtları (ses/). Kayıt yüklenemezse tarayıcının kendi sesi okur.
const okuyucu=typeof speechSynthesis!='undefined',calar=new Audio(),paket=new Map;let calan=null;
const paketAl=ad=>{if(!paket.has(ad)){const s=fetch(`ses/${ad}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});s.catch(()=>paket.delete(ad));paket.set(ad,s)}return paket.get(ad)};
const sesAdi=i=>`${dil}-${i/10|0}`;
function sus(){calar.pause();if(okuyucu)speechSynthesis.cancel();if(calan){calan.textContent=calan.dataset.ad;calan=null}}
function tarayiciOku(m){if(!okuyucu)return sus();const u=new SpeechSynthesisUtterance(m),v=speechSynthesis.getVoices().filter(v=>v.lang.startsWith(dil));u.lang=dil=='en'?'en-GB':'tr-TR';u.voice=v.find(v=>/natural|online|google|enhanced|premium/i.test(v.name))||v[0]||null;u.rate=.96;u.onend=sus;speechSynthesis.speak(u)}
// ne: 'soru' (soru ve ekrandaki sırayla şıklar) ya da 'ders' (doğru yanıt ve konu anlatımı)
async function seslendir(b,ne){if(calan==b)return sus();sus();const{i,sira}=S.q,d=dil,x=soruB(i);calan=b;b.dataset.ad=b.textContent;b.textContent=t('durdur');
 try{const[ana,harf]=await Promise.all([paketAl(sesAdi(i)),paketAl(d+'-harf')]);if(calan!=b)return;const u=SES[d][i],H=SES[d].harf,kes=(p,a,n)=>p.slice(a,a+n),yer=k=>u.slice(1,1+k).reduce((a,c)=>a+c,u[0]),al1=k=>kes(ana,yer(k),u[1+k]);
  const l=ne=='ders'?[al1(5)]:[al1(0),...sira.flatMap((k,n)=>[kes(harf,H.slice(0,n).reduce((a,c)=>a+c,0),H[n]),al1(1+k)])];
  if(calar.src)URL.revokeObjectURL(calar.src);calar.src=URL.createObjectURL(new Blob(l,{type:'audio/mpeg'}));calar.onended=sus;await calar.play()}
 catch(e){if(calan==b&&e?.name!='AbortError')tarayiciOku(ne=='ders'?`${t('dogrusu')} ${x.y[0]}. ${ANLATIM[i][d]} ${x.a}`:`${x.s} ${sira.map((k,n)=>`${'ABCD'[n]}. ${x.y[k]}`).join('. ')}`)}}

// --- Çizim
const cubuk=v=>`<div class="cubuk" role="meter" aria-label="${t('durum')}" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${Math.max(5,(v+100)/2)}%;background:${renk(v)}"></i></div>`;
const guc=c=>t('guc')[ULKE[c].g];
const kunye=c=>`${ULKE[c].b?(dil=='en'?BOLGE_EN[ULKE[c].b]:ULKE[c].b)+', '+kucuk(guc(c)):guc(c)}, ${ULKE[c].d?t('ada'):t('komsu',ULKE[c].k.length)}`;
function hedefler(){const h=HEDEF();return[['ulke',S.sahip.length],['muttefik',S.muttefik.length],['altin',S.altin]].map(([k,n])=>`<div class="hedef"><span><b>${hedefAd(k)}:</b> ${hedefYazi(k)}</span><b>${n}</b><div class="cubuk"><i style="width:${Math.min(100,n/h[k]*100)}%"></i></div></div>`).join('')}
const arma=c=>`<svg class="arma" viewBox="0 0 48 56" aria-hidden="true"><path d="M3 4c14 3 28 3 42 0v24c0 13-9 21-21 26C12 49 3 41 3 28z" fill="${Kure.renk(c)}" stroke="#fff" stroke-width="2.5"/><path d="M24 5.5V53C13 48 4.500 40 4.500 28V5.300c7 1 13 1 19.500.2z" fill="#000" opacity=".16"/><text x="24" y="37" text-anchor="middle">${ad(c)[0]}</text></svg>`;
const bas=(c,alt)=>`<div class="bas" style="--u:${Kure.renk(c)}">${arma(c)}<div><h2>${ad(c)}</h2><p class="alt">${alt}</p></div></div>`;
// Çubuklar eski değerinden yenisine kayar; içerik yalnız başka ülkeye geçince canlanır
const eskiCubuk={};let eskiPanel='';
function panel(){if(menude)return;panelYaz();const p=$('panel'),a=[S?.ev,sec,dil].join();if(a!=eskiPanel){eskiPanel=a;p.scrollTop=0;p.classList.remove('gir');p.offsetWidth;p.classList.add('gir')}
 p.querySelectorAll('.cubuk i').forEach((e,i)=>{const k=a+i,y=e.style.width,o=eskiCubuk[k];if(o&&o!=y){e.style.width=o;e.offsetWidth;e.style.width=y}eskiCubuk[k]=y})}
function panelYaz(){const p=$('panel');const m=c=>tanit(c)?`<p>${tanit(c)}</p>`:'';
 if(!S){const h=HEDEF();p.innerHTML=sec?`${bas(sec,`${DN().ad}. ${kunye(sec)}`)}${m(sec)}${sec==ilk?`<p><b>${t('secildi')}</b></p>`:`<button class="ana buyuk" data-basla="${sec}">${kisi==2?oyuncuAd(ilk?1:0)+': ':''}${t('basla',sec)}</button>`}<button data-menu>${t('donemeDon')}</button>`
  :`<div><h2>${kisi==2?oyuncuAd(ilk?1:0)+': ':''}${t('ulkeniSec')}</h2><p class="alt">${DN().ad}, ${DN().yil}</p></div>${ilk?`<p><b>${oyuncuAd(0)}:</b> ${ad(ilk)}</p>`:''}<p>${t('cevir')}</p><button class="ana" data-bul>${t('adiyla')}</button><button data-menu>${t('donemeDon')}</button><p class="alt">${t('hedefUc',h.ulke,h.muttefik,h.altin,DN().para)}</p>`;return}
 let h='';const kendi=!sec||benim(sec);
 if(!kendi){const v=durum(sec);
  h+=`${bas(sec,kunye(sec)+(dost(sec)?', '+t('muttefikin'):'')+(rakibin(sec)?', '+t('rakipYer',1-S.iki.no):''))}${m(sec)}
  <div class="durum"><b>${t('durum')}</b>${cubuk(v)}<b>${v>0?'+':''}${v}</b><span></span><span>${dost(sec)?t('muttefikin').replace(/^./,x=>x.toLocaleUpperCase(dil)):unvan(v)}</span></div><div>`+
  Object.keys(DN().e).map(k=>{const e=E[k],b=e.bedel(sec),n=S.bitti?t('bitti'):S.hamle<1?t('hamleYok'):engel(k,sec)||(S.altin<b?t('gerek',b,DN().para):'');return`<button class="eylem" data-e="${k}" ${n?'disabled':''}>${simge(k)}<strong>${DN().e[k]}</strong><em>${b?b+' '+DN().para:''}</em><small>${n||e.bilgi(sec)}</small></button>`}).join('')+'</div>'}
 else{const c=sec||S.ev,top=S.sahip.filter(x=>x!=S.ev);h+=`${bas(S.ev,`${t('seninUlken')}. ${t('gelirin',gelir(),DN().para)}`)}${c==S.ev?m(c):`<p><b>${t('eskiden',c)}</b> ${tanit(c)||''}</p>`}<p>${S.bitti?t('bitti')+'.':`<b>${t('baskaSec')}</b>`}</p>`;
  if(top.length)h+=`<div><h3>${t('topraklar')}: ${top.length}</h3><div class="toprak">${top.map(x=>`<button data-git="${x}">${ad(x)}</button>`).join('')}</div></div>`}
 const c=sec||S.ev,og=[...new Set(S.defter.map(d=>d.i))].filter(i=>SORULAR[i].u.some(u=>etiket(c).includes(u))).slice(-3);
 if(og.length)h+=`<div><h3>${t('ogrendin')}</h3><ul class="liste">${og.map(i=>`<li><b>${soruB(i).y[0]}.</b> ${soruB(i).a}</li>`).join('')}</ul></div>`;
 if(kendi){h+=`<div><h3>${t('hedefler')}</h3>${hedefler()}</div>`;if(S.olay.length)h+=`<div><h3>${t('olaylar')}</h3><ul class="liste">${S.olay.slice(0,5).map(o=>`<li>${olayYaz(o)}</li>`).join('')}</ul></div>`}
 h+=`<div id="turbitir">${S.bitti?`<button data-son>${t('sonuclar')}</button><button class="ana" data-menu>${t('yeniOyun')}</button>`:`<span class="can" aria-label="${t('hamleKaldi',S.hamle)}"><span>${t('hamle')}</span>${[1,2,3].map(i=>`<i class="${i<=S.hamle?'d':''}"></i>`).join('')}</span><button class="${S.hamle?'':'ana'}" data-tur>${t('turuBitir')}</button>`}</div>`;
 p.innerHTML=h}
function dunya(){if(S&&!menude){Kure.boya({...Object.fromEntries((rakip()?.sahip||[]).map(c=>[c,'rakip'])),...Object.fromEntries(S.muttefik.map(c=>[c,'dost'])),...Object.fromEntries(S.sahip.map(c=>[c,'benim']))},S.ev,S.iki&&{benim:OY_RENK[S.iki.no],rakip:OY_RENK[1-S.iki.no]});Kure.yolCiz(S.ev,[...new Set([...Object.keys(S.yol),...S.muttefik])].filter(c=>!benim(c)).map(c=>[c,dost(c)?'dost':'yol']))}else{Kure.boya(ilk&&!menude?{[ilk]:'benim'}:{},ilk);Kure.yolCiz(null,[])}Kure.sec(menude?null:sec)}
const SAYAC={tur:'<path d="M6 3h12M6 21h12M7 3c0 6 4 6 4 9s-4 3-4 9M17 3c0 6-4 6-4 9s4 3 4 9"/>',altin:'<ellipse cx="12" cy="6.500" rx="7" ry="3"/><path d="M5 6.500v5.500c0 4 14 4 14 0V6.500M5 12v5.500c0 4 14 4 14 0V12"/>',ulke:'<path d="M4 21V9l3 2V8l3 2V6h4v4l3-2v3l3-2v12zM10 21v-5h4v5"/>',muttefik:'<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>'};
let eskiSayac=null;
function sayac(){const kim=$('kim'),iki=!menude&&S?.iki;document.body.classList.toggle('iki',!!iki);kim.hidden=!iki;if(iki){kim.style.setProperty('--u',OY_RENK[S.iki.no]);kim.innerHTML=`<b>${oyuncuAd(S.iki.no)}</b><span>${window.ad(S.ev)}</span>`}
 for(const i of['defterAc'])$(i).hidden=!S;if(!S||menude){$('sayac').innerHTML='';eskiSayac=null;return}
 const v={tur:S.tur,altin:S.altin,ulke:S.sahip.length,muttefik:S.muttefik.length},ad={tur:t('tur'),altin:DN().para[0].toLocaleUpperCase(dil)+DN().para.slice(1),ulke:t('ulke'),muttefik:t('muttefik')};
 if(!eskiSayac||!$('sayac').children.length)$('sayac').innerHTML=Object.keys(v).map(k=>`<div data-k="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${SAYAC[k]}</svg><dt></dt><dd>${v[k]}</dd></div>`).join('');
 for(const e of $('sayac').children){const k=e.dataset.k,a=eskiSayac?.[k]??v[k],b=v[k],dd=e.querySelector('dd');e.querySelector('dt').textContent=ad[k];if(a==b){dd.textContent=b;continue}
  if(k!='tur'){const f=document.createElement('span');f.className='fark '+(b>a?'arti':'eksi');f.textContent=(b>a?'+':'')+(b-a);e.append(f);setTimeout(()=>f.remove(),1500)}
  if(sakin){dd.textContent=b;continue}const t0=performance.now(),no=e._n=(e._n||0)+1,ad1=n=>{if(e._n!=no)return;const q=Math.min(1,(n-t0)/700);dd.textContent=Math.round(a+(b-a)*(1-(1-q)**3));if(q<1)requestAnimationFrame(ad1)};requestAnimationFrame(ad1)}
 eskiSayac=v}
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
function afis(b,a){const e=$('afis');e.innerHTML=`<b>${b}</b><span>${a}</span>`;e.classList.remove('gec');e.offsetWidth;e.classList.add('gec')}
const konfeti=()=>`<div class="konfeti" aria-hidden="true">${[...Array(34)].map((_,i)=>`<i style="--x:${Math.random()*100|0}%;--d:${(Math.random()*.7).toFixed(2)}s;--r:${Math.random()*900-450|0}deg;--c:${['#25d9c4','#ff8166','#ffd98a','#eef3fc'][i%4]}"></i>`).join('')}</div>`;
let sayim;
const okuBtn=()=>`<button data-oku>${t('sesli')}</button>`;
function soruCiz(){const d=$('soru'),q=!menude&&S?.q;sus();
 if(!q){if(d.open)d.close();return}
 paketAl(sesAdi(q.i)).catch(()=>{});paketAl(dil+'-harf').catch(()=>{});
 const s=soruB(q.i),bit=q.cevap!=null,o=DN().olaylar[S.olayNo-1],[b,a]=q.tip=='savunma'?[ad(q.c),`${q.h==S.ev?`${ad(q.c)} ${DN().tehdit}`:t('icinH',q.c,q.h)}. ${t('savustur')}`]:q.tip=='donem'?[`${o[0]}: ${o[1]}`,o[2]]:[ad(q.c),t('icin',DN().e[q.tip])];
 d.innerHTML=`<div class="ust">${simge(q.tip)}<div><h2>${b}</h2><p>${a}</p></div><span class="zor z${SORULAR[q.i].z}">${t('zor')[SORULAR[q.i].z-1]}</span></div>
 <div class="ic"><p class="soru">${s.s}</p><div class="sik ${bit?'':'yeni'}">${q.sira.map((k,n)=>`<button data-c="${k}" style="--n:${n}" ${bit?'disabled':''} class="${bit?k==0?'dogru':k==q.cevap?'yanlis':'':''}"><kbd>${'ABCD'[n]}</kbd>${s.y[k]}</button>`).join('')}</div>
 ${bit?`<div class="sonuc" role="status"><h3 class="${q.cevap==0?'ok':'yok'}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15"/><path d="${q.cevap==0?'m9 17 5 5 10-11':'m10.500 10.500 11 11m0-11-11 11'}"/></svg><span>${q.cevap==0?t('dogru'):t('yanlis')} ${ileti(q.metin)}</span></h3>${q.cevap==0?`<p>${s.a}</p><details><summary>${t('dahaCok')}</summary><p>${ANLATIM[q.i][dil]}</p></details>`:`<p class="dogrusu">${t('dogrusu')} <b>${s.y[0]}</b></p><div class="ders"><h3>${t('konu')}</h3><p>${ANLATIM[q.i][dil]}</p><p>${s.a}</p></div>`}<div class="sat"><button data-ders>${t('anlatOku')}</button>${kaynak(q.i)}</div><button class="ana" id="devam" ${kalan(q)?`disabled style="--s:${BEKLE}s"`:''}>${kalan(q)?t('bekle',kalan(q)):t('devam')}</button></div>`:`<div class="sat">${okuBtn()}</div>`}</div>`;
 if(!d.open)d.showModal();clearInterval(sayim);if(bit){if(kalan(q))sayim=setInterval(()=>{const b=$('devam'),n=kalan(q);if(!b||S?.q!=q)return clearInterval(sayim);if(n)return b.textContent=t('bekle',n);clearInterval(sayim);b.disabled=false;b.textContent=t('devam');if(document.activeElement==document.body||document.activeElement==d)b.focus({preventScroll:true})},250);
 $('devam').focus({preventScroll:true});q.cevap==0?$('devam').scrollIntoView({block:'nearest'}):d.querySelector('.sonuc').scrollIntoView({block:'start'})}else d.scrollTop=0}
const kaynak=i=>{const s=soruB(i),u=HARITA.bugun?.ulke[SORULAR[i].u[0]],q=/^[\d\s.-]+$|^MÖ|BC$/.test(s.y[0])?s.s.slice(0,70):s.y[0]+' '+(u?dil=='en'?u.en:u.ad:t('tarih'));return`<a href="${'https://www.google.com/search?q='+encodeURIComponent(q.replace(/[()"?]/g,''))}" target="_blank" rel="noopener">${t('google')}</a>`};
function ciz(){if(S&&!menude){koy(KAYIT,S)}sayac();dunya();panel();soruCiz()}
// --- Dönem yükleme
function yukle(d){return new Promise((ok,red)=>{if(window.HARITA?.[d])return ok();const s=document.createElement('script');s.src=`harita-${d}.js`;s.onload=ok;s.onerror=red;document.body.append(s)})}
const sirala=()=>K=Object.keys(ULKE).sort((a,b)=>ad(a).localeCompare(ad(b),dil));
let sira=0;async function donemSec(d){const n=++sira;donem=d;document.querySelectorAll('#donemler button').forEach(b=>{b.setAttribute('aria-checked',b.dataset.d==d);b.tabIndex=b.dataset.d==d?0:-1});try{await yukle(d);await yukle('bugun')}catch{return pencere(t('haritaYok'),`<p>${t('tekrarDene')}</p>${kapat()}`)}
 if(n!=sira)return;ULKE=HARITA[d].ulke;sirala();bilgi();HARITA[d].halk??=HALK.filter(h=>h[0].split(' ').includes(d)).map(([,x,y,a,b,m,n])=>({x,y,ad:()=>dil=='en'?b:a,m:()=>dil=='en'?n:m}));Kure.yukle(HARITA[d]);dunya()}
function menu(ac){menude=ac;document.body.classList.toggle('menude',ac);$('surdur').hidden=!al(KAYIT);Kure.don(ac);ilk=null;if(ac){S=null;sec=null;donemSec(donem)}else ciz();setTimeout(Kure.uzak,60)}
async function surdur(){const k=al(KAYIT);if(!k)return;await donemSec(k.donem);S=k;[...S.defter,...(rakip()?.defter||[])].forEach(x=>soruldu.includes(x.i)||soruldu.push(x.i));sec=S.q?.c||null;delete S.sinav;delete S.test;menu(false);setTimeout(()=>Kure.git(sec||S.ev,true),120);if(S.bitti)sonEkran()}

// --- Pencereler
function pencere(b,ic){const d=$('pencere');d.innerHTML=`<div class="ust"><h2>${b}</h2></div><div class="ic">${ic}</div>`;if(!d.open)d.showModal();d.scrollTop=0}
const kapat=()=>`<button data-kapat>${t('kapat')}</button>`,yuzde=(d,n)=>n?Math.round(d/n*100):0;
const dogruluk=()=>{const n=S.defter.length,d=S.defter.filter(x=>x.ok).length;return t('dogruluk',n,d,yuzde(d,n))};
function defter(){const son={};S?.defter.forEach(x=>son[x.i]=x.ok);const l=Object.entries(son).sort((a,b)=>a[1]-b[1]);
 pencere(t('defterBas'),(l.length?`<p>${dogruluk()}. ${t('defterUst')}</p>`+l.map(([i,ok])=>`<div class="kayit ${ok?'':'x'}"><b>${soruB(i).s}</b><span class="y">${soruB(i).y[0]}</span>${ok?'':`<span class="yn">${t('yanlisin')}</span>`}${ok?'':`<p>${ANLATIM[i][dil]}</p>`}<p>${soruB(i).a} ${kaynak(i)}</p></div>`).join(''):`<p>${t('defterBos')}</p>`)+kapat())}
function yardim(){pencere(t('nasil'),`<ul>${t('yardimL',HAMLE,Object.values(DN().e).map(kucuk).join(', '),DN().ad,HEDEF(),DN().para,kisi==2||!!S?.iki).map(x=>`<li>${x}</li>`).join('')}</ul><p class="alt">${t('yardimN')}</p><div class="sat">${kapat()}</div>`)}
// Geri alınamayan her adımdan önce sorulur
const eminMi=(m,evet,veri)=>pencere(t('emin'),`<p>${m}</p><div class="sat"><button class="ana" data-kapat>${t('vazgec')}</button><button ${veri}>${evet}</button></div>`);
const turSor=()=>S.hamle&&!S.bitti?eminMi(t('eminTur',S.hamle),t('evetTur'),'data-evet="tur"'):turBitir();
function oyunMenu(){if(!S||S.bitti)return menu(true);pencere(t('oyunMenu'),`<p>${t('anaNot')}</p><button class="ana" data-kapat>${t('oyunaDon')}</button><button data-menu>${t('anaMenu')}</button><button data-bitir>${t('oyunuBitir')}</button>`)}
function basla2(c){if(kisi==2&&!ilk){ilk=c;sec=null;bilgi();dunya();return panel()}
 S=yeni(ilk||c);if(ilk)S.iki={no:0,diger:Object.fromEntries(Object.entries(yeni(c)).filter(([k])=>OYUNCU.includes(k)))};ilk=null;sec=null;ciz();Kure.git(S.ev,true);yardim()}
function bul(){pencere(t('bul'),`<input id="ara" placeholder="${t('ulkeAdi')}" aria-label="${t('ulkeAdi')}" autocomplete="off"><div id="bulunan"></div>${kapat()}`);bulCiz('');$('ara').focus()}
const bulCiz=v=>{const l=K.filter(c=>kucuk(ad(c)).includes(kucuk(v.trim())));$('bulunan').innerHTML=l.map(c=>`<button data-git="${c}">${ad(c)}</button>`).join('')||`<p>${t('bulunamadi')}</p>`};
const secUlke=(c,uc)=>{bilgi();sec=c;Kure.sec(c);if(uc)Kure.git(c,true);panel();$('panel').scrollTop=0};

// --- Sonuç ve araştırma
const oran=(a,d,n)=>`<span>${a}</span><div class="cubuk"><i style="width:${yuzde(d,n)}%"></i></div><b>${n?`${d}/${n}`:'-'}</b>`;
function sonEkran(){if(!S)return;if(S.iki)return ikiSon();const hata=[...new Set(S.defter.filter(d=>!d.ok).map(d=>d.i))],z=n=>S.defter.filter(d=>SORULAR[d.i].z==n),v=S.sev||{},ul=Object.keys(HEDEFLER).filter(k=>v[k]>1).map(hedefAd);
 pencere(t('sonBas',S.ev),`<p>${t('sonOzet',S.tur,S.sahip.length,S.muttefik.length,S.altin,DN().para)} ${S.sahip.length>=K.length?t('dunyaSenin'):''}${ul.length?' <b>'+t('ulasilan',ul.join(', '))+'</b>':''}</p>
 <h3>${t('yanitlarin')}</h3><div class="oran">${t('zor').map((a,i)=>oran(a,z(i+1).filter(d=>d.ok).length,z(i+1).length)).join('')}</div>${hata.length?`<p>${t('duzelen',hata.length)}</p>`:''}
 <h3>${t('gercekte')}</h3><p>${DN().tarihte}</p>
 <div class="sat"><button data-defter>${t('defteriAc')}</button><button data-menu>${t('yeniOyun')}</button></div>`)}

// İki kişilik sonuç: hedefe ilk ulaşan kazanır; erken bitirilirse hedefine daha yakın olan öndedir
function ikiSon(){const o=[S,rakip()];if(S.iki.no)o.reverse();const yakin=p=>Math.min(100,Math.max(...[[p.sahip,'ulke'],[p.muttefik,'muttefik'],[{length:p.altin},'altin']].map(([l,k])=>Math.floor(l.length/(k=='ulke'?Math.min(K.length,HEDEFLER.ulke):HEDEFLER[k])*100)))),y=o.map(yakin),
 en=S.kazanan??(y[0]==y[1]?null:y[0]>y[1]?0:1),dogru=p=>{const n=p.defter.length,d=p.defter.filter(x=>x.ok).length;return`${d}/${n}`},sat=(a,f)=>`<tr><th scope="row">${a}</th>${o.map((p,i)=>`<td>${f(p,i)}</td>`).join('')}</tr>`;
 pencere(en==null?t('berabere'):S.kazanan!=null?t('kazandi',en):t('onde',en),`${S.kazanan!=null?konfeti():''}<table class="kars"><tr><td></td>${o.map((p,i)=>`<th scope="col" style="--u:${OY_RENK[i]}" class="${i==en?'en':''}">${oyuncuAd(i)}<small>${ad(p.ev)}</small></th>`).join('')}</tr>
 ${sat(t('ulke'),p=>p.sahip.length)}${sat(t('muttefik'),p=>p.muttefik.length)}${sat(DN().para[0].toLocaleUpperCase(dil)+DN().para.slice(1),p=>p.altin)}${sat(t('dogruY'),dogru)}${sat(t('yakinlik'),(p,i)=>y[i]+'%')}</table>
 <h3>${t('gercekte')}</h3><p>${DN().tarihte}</p><div class="sat"><button class="ana" data-menu>${t('yeniOyun')}</button><button data-kapat>${t('kapat')}</button></div>`)}

// --- Kurulum ve olaylar
function bilgi(h){const e=$('bilgi');e.hidden=!h;if(!h)return;const bos=h=='bos';e.innerHTML=`<b>${bos?t('bosYer'):h.ad()}</b><p>${bos?t((S?.donem||donem)=='bugun'?'bosMB':'bosM'):h.m()}</p>`;e.style.animation='none';e.offsetWidth;e.style.animation=''}
const kureVar=Kure.kur($('harita'),(c,h)=>{if(menude)return;bilgi(h);if(c)secUlke(c)});$('yok').hidden=kureVar;
const donemCiz=()=>$('donemler').innerHTML=['13','16','18','20','bugun'].map(d=>`<button role="radio" data-d="${d}" aria-checked="${d==donem}" tabindex="${d==donem?0:-1}">${MADALYON[d]}<b>${donemB(d).ad}</b><i>${donemB(d).yil}</i><small>${donemB(d).alt}</small></button>`).join('');
function kisiSec(n){kisi=n;document.querySelectorAll('[data-kisi]').forEach(b=>{const s=b.dataset.kisi==n;b.setAttribute('aria-checked',s);b.tabIndex=s?0:-1})}
function dilSec(d){dil=d;koy('historycraft-dil',d);document.documentElement.lang=d;document.querySelectorAll('[data-m]').forEach(e=>e.textContent=t(e.dataset.m));document.querySelectorAll('[data-ma]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ma)));$('donemler').setAttribute('aria-label',t('donem'));$('kisiler').setAttribute('aria-label',t('kacKisi'));
 document.querySelectorAll('[data-dil]').forEach(b=>{b.setAttribute('aria-checked',b.dataset.dil==d);b.tabIndex=b.dataset.dil==d?0:-1});sirala();donemCiz();Kure.adlar(ad);sayac();panel()}
document.addEventListener('keydown',e=>{const r=e.target.closest?.('[role=radio]');if(r&&/^Arrow/.test(e.key)){const l=[...r.parentNode.children],y=l[(l.indexOf(r)+(/Down|Right/.test(e.key)?1:l.length-1))%l.length],k=y.dataset.d?`[data-d="${y.dataset.d}"]`:y.dataset.kisi?`[data-kisi="${y.dataset.kisi}"]`:`[data-dil="${y.dataset.dil}"]`;e.preventDefault();y.click();document.querySelector(k)?.focus();return}
 if(!$('soru').open||e.ctrlKey||e.metaKey||e.key.length>1)return;const n=Math.max('1234'.indexOf(e.key),'abcd'.indexOf(kucuk(e.key)));if(n<0)return;$('soru').querySelectorAll('.sik button')[n]?.click()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.d)donemSec(d.d);else if(d.dil)dilSec(d.dil)
 else if(d.kisi)kisiSec(+d.kisi)
 else if(d.basla){const k=al(KAYIT);if(ilk)basla2(d.basla);else if(k&&!k.bitti&&HARITA[k.donem])eminMi(t('eminYeni',HARITA[k.donem].ulke[k.ev][dil=='en'?'en':'ad']),t('evetYeni'),`data-evet="yeni" data-c2="${d.basla}"`);else if(k&&!k.bitti)yukle(k.donem).then(()=>b.click(),()=>basla2(d.basla));else basla2(d.basla)}
 else if(d.evet){$('pencere').close();if(d.evet=='tur')turBitir();else if(d.evet=='bitir')bitir();else basla2(d.c2)}
 else if('bitir'in d)eminMi(t('eminBitir'),t('evetBitir'),'data-evet="bitir"')
 else if(d.e)eylem(d.e,sec);else if(d.c)cevapla(+d.c);else if(b.id=='devam')devam();
 else if(d.git){$('pencere').close();secUlke(d.git,true)}else if('bul'in d)bul();else if('tur'in d)turSor();else if('kapat'in d)$('pencere').close();else if('defter'in d)defter();else if('son'in d)sonEkran();
 else if('menu'in d){$('pencere').close();menu(true)}
 else if('ders'in d)seslendir(b,'ders');else if('oku'in d)seslendir(b,'soru')});
document.addEventListener('input',e=>{if(e.target.id=='ara')bulCiz(e.target.value)});
$('basla').onclick=()=>{if(!K.length)return;menu(false)};$('surdur').onclick=surdur;$('yardim2').onclick=yardim;
$('bulAc').onclick=bul;$('defterAc').onclick=defter;$('yardimAc').onclick=yardim;$('menuAc').onclick=oyunMenu;$('sesAc').onclick=()=>{sesli=!sesli;koy('historycraft-ses',sesli);sesSimge()};
$('art').onclick=()=>Kure.yakin(1.5);$('eks').onclick=()=>Kure.yakin(1/1.5);$('ev').onclick=()=>S?Kure.git(S.ev,true):Kure.uzak();
$('soru').addEventListener('cancel',e=>e.preventDefault());$('soru').addEventListener('close',()=>{if(!menude&&S?.q)soruCiz()});
sesli=al('historycraft-ses')??true;sesSimge();kisiSec(1);dilSec(dil);document.fonts?.ready.then(Kure.iste);
const basla=d=>{donemSec(donem);menu(true);if(d?.devam)surdur()};
window.claude?.hot?.snapshot?.(()=>({devam:!!S&&!menude}));
window.claude?.hot?.ready?window.claude.hot.ready(basla):basla(window.claude?.hot?.data);
}
