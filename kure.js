// 3B dünya: ülkeler kürenin üstünde yükseltilmiş gerçek yüzeylerdir. Yalnız gerektiğinde çizilir.
const Kure=(()=>{
const RD=Math.PI/180,T=window.THREE,UST=1.009,RENKLER=['#c2694f','#cf9a45','#8f9a4f','#5f9b7d','#a0688f','#c98591','#8f78cf','#6f86bd'];
let el,yazi,g2,R,sahne,kam,isik,grup,D={},yer={},secili=null,tik=()=>{},lon=33,lat=30,d=4,G=1,Y=1,oran=1,kirli=true,don=false,ucus=null,hiz=[0,0],yollar=[],ozel={},sonA=0,yolT=0,hazir=false,halk=[],pasif=[],anim=[],efekt=[],bulut=null,ustte=null,bakT=0,ozTus=0;
const hareketsiz=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V=(lo,la,r=1)=>[r*Math.cos(la*RD)*Math.cos(lo*RD),r*Math.sin(la*RD),-r*Math.cos(la*RD)*Math.sin(lo*RD)];
// Tek seferlik hareketler: canlan(süre, s=>..., gecikme); s 0'dan 1'e yumuşayarak gider
const canlan=(ms,f,bek=0)=>hareketsiz?f(1):(anim.push({t:performance.now()+bek,ms,f}),iste());
const kis=(v,a,b)=>Math.max(a,Math.min(b,v)),iste=()=>{kirli=true};
const odak=()=>Y/2/Math.tan(kam.fov/2*RD),pxRad=()=>odak()/(d-1);
const uzakD=()=>{const r=Math.min(G,Y)*.44;return Math.hypot(1,odak()/r)};

// Uzun kenarları 3 dereceye böl: hem eğriliğe otursun hem komşu ülkelerle aynı noktalar oluşsun
const sik=h=>{const o=[];h.forEach((a,i)=>{const b=h[(i+1)%h.length],n=Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))/3)||1;for(let j=0;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return o};
function geometri(polys,UST=1.009){const p=[],u=[],n=[],ix=[],kenar=[];
 const ekle=(x,y)=>{const v=V(x,y);p.push(v[0]*UST,v[1]*UST,v[2]*UST);n.push(...v);u.push((x+180)/360,(y+90)/180);return p.length/3-1};
 for(const poly of polys){const H=poly.map(sik),nok=H.flat(),vec=H.map(h=>h.map(q=>new T.Vector2(...q)));
  let uc;try{uc=T.ShapeUtils.triangulateShape(vec[0],vec.slice(1))}catch{continue}
  const L=nok.slice(),orta=new Map(),kes=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(!orta.has(k)){orta.set(k,L.length);L.push([(L[a][0]+L[b][0])/2,(L[a][1]+L[b][1])/2])}return orta.get(k)};
  const uzun=(a,b)=>Math.hypot((L[a][0]-L[b][0])*Math.cos(L[a][1]*RD/1.2),L[a][1]-L[b][1])>6;
  // Kenar kararı yalnız kenara bağlıdır, bu yüzden komşu üçgenlerde çatlak oluşmaz
  const son=[];const yig=uc.map(t=>[...t,0]);while(yig.length){const[a,b,c,s]=yig.pop(),A=s<7&&uzunS(a,b),B=s<7&&uzunS(b,c),C=s<7&&uzunS(c,a);
   if(!A&&!B&&!C){son.push([a,b,c]);continue}
   if(A&&B&&C){const x=kes(a,b),y=kes(b,c),z=kes(c,a);yig.push([a,x,z,s+1],[x,b,y,s+1],[z,y,c,s+1],[x,y,z,s+1])}
   else if(A+B+C==1){const[q,r,t]=A?[a,b,c]:B?[b,c,a]:[c,a,b],m=kes(q,r);yig.push([q,m,t,s+1],[m,r,t,s+1])}
   else{const[q,r,t]=!C?[a,b,c]:!A?[b,c,a]:[c,a,b],m=kes(q,r),k=kes(r,t);yig.push([q,m,t,s+1],[m,k,t,s+1],[m,r,k,s+1])}}
  function uzunS(a,b){return a<b?uzun(a,b):uzun(b,a)}
  const id=L.map(q=>ekle(...q));for(const[a,b,c]of son){const s=(L[b][0]-L[a][0])*(L[c][1]-L[a][1])-(L[b][1]-L[a][1])*(L[c][0]-L[a][0]);if(Math.abs(s)>1e-9)ix.push(...(s>0?[id[a],id[b],id[c]]:[id[a],id[c],id[b]]))}
  for(const h of H)h.forEach((a,i)=>{const b=h[(i+1)%h.length];if(Math.abs(a[0])>179.5&&Math.abs(b[0])>179.5||a[1]<-89)return;kenar.push([a,b])})}
 const yuz=new T.BufferGeometry();yuz.setAttribute('position',new T.Float32BufferAttribute(p,3));yuz.setAttribute('normal',new T.Float32BufferAttribute(n,3));yuz.setAttribute('uv',new T.Float32BufferAttribute(u,2));yuz.setIndex(ix);
 return{yuz,kenar,...kenarGeo(kenar,UST)}}
function kenarGeo(l,UST=1.009){const dv=[],cz=[],F=a=>new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3));for(const[a,b]of l){const A=V(...a,UST+.0006),B=V(...b,UST+.0006),a0=V(...a,.975),b0=V(...b,.975);cz.push(...A,...B);dv.push(...a0,...b0,...B,...a0,...B,...A)}return{duvar:F(dv),cizgi:F(cz)}}
const alan=h=>Math.abs(h.reduce((s,a,i)=>{const b=h[(i+1)%h.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2);

let kabartma,dogal,duvarM,cizM,secM;
function kur(kap,onTik){el=kap;tik=onTik;yazi=document.createElement('canvas');const c=document.createElement('canvas');el.prepend(c,yazi);g2=yazi.getContext('2d');
 try{if(!T)throw 0;R=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true})}catch{return false}
 const doku=(y)=>{const t=new T.TextureLoader().load(y,iste);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
 sahne=new T.Scene();kam=new T.PerspectiveCamera(35,1,.05,60);isik=new T.DirectionalLight('#fff4e0',2.6);sahne.add(isik,new T.HemisphereLight('#cfe2ff','#33415f',1.5));
 kabartma=doku('kabartma.jpg');dogal=doku('dogal.jpg');duvarM=new T.MeshBasicMaterial({color:'#0a1322',side:T.DoubleSide});cizM=new T.LineBasicMaterial({color:'#101a2c',transparent:true,opacity:.85});secM=new T.LineBasicMaterial({color:'#ffffff'});
 sahne.add(new T.Mesh(new T.SphereGeometry(1,128,80),new T.MeshPhongMaterial({map:doku('deniz.jpg'),specular:'#31506b',shininess:22})));
 const iz=[];for(let m=-180;m<180;m+=20)for(let p=-80;p<80;p+=4)iz.push(...V(m,p,1.001),...V(m,p+4,1.001));for(let p=-60;p<=60;p+=20)for(let m=-180;m<180;m+=4)iz.push(...V(m,p,1.001),...V(m+4,p,1.001));
 sahne.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(iz,3)),new T.LineBasicMaterial({color:'#9fd8e6',transparent:true,opacity:.13})));
 sahne.add(new T.Mesh(new T.SphereGeometry(1.14,64,48),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){float a=pow(clamp(dot(n,v)*1.9,0.,1.),3.2);gl_FragColor=vec4(.25,.72,.86,1.)*a*.75;}'})));
 const y=[];for(let i=0;i<1400;i++){const z=Math.random()*2-1,a=Math.random()*6.283,s=Math.sqrt(1-z*z);y.push(30*s*Math.cos(a),30*z,30*s*Math.sin(a))}
 sahne.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(y,3)),new T.PointsMaterial({color:'#cfe0ff',size:1.6,sizeAttenuation:false,transparent:true,opacity:.65})));
 bulut=new T.Mesh(new T.SphereGeometry(1.03,96,64),new T.MeshLambertMaterial({color:'#ffffff',alphaMap:new T.TextureLoader().load('bulut.jpg',iste),transparent:true,depthWrite:false}));bulut.material.emissive.set('#26344f');sahne.add(bulut);
 grup=new T.Group();sahne.add(grup);
 const ro=new ResizeObserver(()=>{const ilk=G==1,es=uzakD0();G=el.clientWidth;Y=el.clientHeight;if(!G||!Y)return;oran=Math.min(devicePixelRatio||1,2);R.setPixelRatio(oran);R.setSize(G,Y,false);yazi.width=G*oran;yazi.height=Y*oran;kam.aspect=G/Y;kam.updateProjectionMatrix();d=ilk?uzakD():kis(d*uzakD()/es,1.18,uzakD()*1.35);iste()});ro.observe(el);
 function uzakD0(){return G>1?uzakD():1}
 dinle();requestAnimationFrame(kare);hazir=true;return true}

function yukle(h){D=h.ulke;secili=null;yer={};yollar=[];ozel={};imp=null;impKod='';if(!hazir)return;
 grup.traverse(o=>{o.geometry?.dispose();if(o.isMesh&&o.material!=duvarM)o.material.dispose()});grup.clear();
 pasif=h.pasif;const pg=geometri(h.pasif,1.004);grup.add(new T.Mesh(pg.yuz,new T.MeshLambertMaterial({map:dogal})),new T.Mesh(pg.duvar,duvarM));halk=h.halk||[];anim=[];efekt=[];ustte=null;const giris=i=>(((D[i].c[0]-lon+540)%360)-180+100)*4;
 const renk={};for(const[i,u]of Object.entries(D).sort((a,b)=>b[1].k.length-a[1].k.length)){const dolu=u.k.map(k=>renk[k]),bas=(i.charCodeAt(0)*7+i.charCodeAt(1)*3)%8;let r=bas;for(let j=0;j<8;j++)if(!dolu.includes((bas+j)%8)){r=(bas+j)%8;break}renk[i]=r;
  const g=geometri(u.p),o=new T.Group(),m=new T.Mesh(g.yuz,new T.MeshLambertMaterial({map:kabartma,color:RENKLER[r]}));o.add(m,new T.Mesh(g.duvar,duvarM),new T.LineSegments(g.cizgi,cizM));grup.add(o);
  let en=0,kutu;for(const p of u.p){const a=alan(p[0]);if(a>en){en=a;const x=p[0].map(q=>q[0]),y=p[0].map(q=>q[1]);kutu=(Math.max(...x)-Math.min(...x))*Math.cos(u.c[1]*RD)*RD}}
  yer[i]={o,m,r,kenar:g.kenar,v:V(...u.c,UST),w:Math.min(kutu,Math.sqrt(en*Math.cos(u.c[1]*RD))*RD*1.5),a:en,kutu:u.p.map(p=>{const x=p[0].map(q=>q[0]),y=p[0].map(q=>q[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]})};
  // Dönem değişince ülkeler batıdan doğuya sırayla yükselir
  if(!hareketsiz){o.scale.setScalar(.992);canlan(520,s=>{if(i!=secili)o.scale.setScalar(.992+.008*s)},kis(giris(i),0,900))}}
 iste()}
// Yönetilen topraklar tek ülke gibi çizilir: iki toprağın ortak kenarı iki kez geçer, silinir; yalnız dış sınır kalır
let imp=null,impKod='',evK=null,impW=0,adi=i=>D[i].ad;
function imparatorluk(){const l=Object.keys(yer).filter(i=>ozel[i]=='benim'),kod=l.join();if(kod==impKod)return;impKod=kod;if(imp){grup.remove(imp);imp.children.forEach(c=>c.geometry.dispose());imp=null}
 for(const i in yer)for(const k of[1,2])yer[i].o.children[k].visible=ozel[i]!='benim';if(!l.length)return;
 const nk=p=>p[0].toFixed(3)+' '+p[1].toFixed(3),M=new Map;for(const i of l)for(const k of yer[i].kenar){const a=nk(k[0]),b=nk(k[1]),x=a<b?a+b:b+a;M.has(x)?M.set(x,null):M.set(x,k)}
 const g=kenarGeo([...M.values()].filter(Boolean));imp=new T.Group;imp.add(new T.Mesh(g.duvar,duvarM),new T.LineSegments(g.cizgi,cizM));grup.add(imp);
 impW=Math.sqrt(l.reduce((t,i)=>t+yer[i].a*Math.cos(D[i].c[1]*RD),0))*RD*1.3}
// o: {kod:'benim'|'dost'|'rakip'}, ev: sıradaki oyuncunun ülkesi, r: iki kişilik oyunda oyuncuların sabit renkleri
let oyR={benim:'#25d9c4'};
function boya(o,ev,r){const eski=ozel;ozel=o;evK=ev;oyR=r||{benim:'#25d9c4'};if(!hazir)return;imparatorluk();for(const i in yer){const c=yer[i].m.material.color,h=oyR[ozel[i]]||RENKLER[yer[i].r],once=yer[i].h||RENKLER[yer[i].r];yer[i].h=h;
  if(ozel[i]=='benim'&&h!=once&&Object.keys(eski).length){const a=new T.Color(once),b=new T.Color(h);yer[i].dol=1;canlan(1500,s=>{c.copy(a).lerp(b,s);if(s==1)yer[i].dol=0})}else if(!yer[i].dol)c.set(h)}secCiz();iste()}
function secCiz(){for(const i in yer){const s=i==secili&&ozel[i]!='benim',o=yer[i].o;if(s!=!!yer[i].kalk){yer[i].kalk=s;const a=o.scale.x,b=s?1.018:1;canlan(260,q=>o.scale.setScalar(a+(b-a)*q))}yer[i].o.children[2].material=s?secM:cizM}if(imp)imp.children[1].material=ozel[secili]=='benim'?secM:cizM}
function sec(i){secili=i;if(hazir)secCiz();iste()}
function git(i,yakin){if(!hazir||!D[i])return;const[x,y]=D[i].c,w=yer[i].w,h=yakin?kis(1+Math.max(.75,w*2.1),1.6,uzakD()):d;const bas=[lon,lat,d],dx=((x-lon+540)%360)-180,la=kis(y-(yakin?0:0),-75,75);don=false;hiz=[0,0];
 if(hareketsiz){lon=x;lat=la;d=h;return iste()}ucus={t:performance.now(),f:s=>{lon=bas[0]+dx*s;lat=bas[1]+(la-bas[1])*s;d=bas[2]+(h-bas[2])*s+Math.sin(s*Math.PI)*Math.min(.35,Math.abs(dx)/200)}}}
const yolCiz=(ev,l)=>{yollar=l.map(([c,tip])=>({P:yay(D[ev].c,D[c].c),tip}));iste()};
function yay(x,y){const a=V(...x),b=V(...y),k=Math.acos(kis(a[0]*b[0]+a[1]*b[1]+a[2]*b[2],-1,1)),n=Math.max(24,Math.round(k*40)),P=[];for(let i=0;i<=n;i++){const t=i/n,s=Math.sin(k)||1,x=Math.sin((1-t)*k)/s,y=Math.sin(t*k)/s,h=UST+.004+Math.sin(t*Math.PI)*Math.min(.22,k*.13);P.push([0,1,2].map(j=>(a[j]*x+b[j]*y)*h))}return P}

// Ülke üstünde halka ve kıvılcım. tip: iyi, kotu, fetih
function parla(c,tip){if(!hazir||hareketsiz||!yer[c])return;const n=tip=='fetih'?26:tip=='iyi'?12:0;efekt.push({c,tip,t:performance.now(),k:[...Array(n)].map(()=>[Math.random()*6.283,.5+Math.random()*.9,Math.random()])});iste()}
// Kendi ülkemizden hedefe giden haberci; varınca biter() çağrılır
function gonder(a,b,biter){if(!hazir||hareketsiz)return biter();const P=yay(D[a].c,D[b].c),e={P,t:performance.now(),tip:'haberci'};efekt.push(e);iste();setTimeout(biter,900)}
function efektCiz(simdi){efekt=efekt.filter(e=>simdi-e.t<(e.tip=='haberci'?950:1500));for(const e of efekt){
  if(e.tip=='haberci'){const s=Math.min(1,(simdi-e.t)/900),n=e.P.length-1;for(let k=0;k<9;k++){const p=e.P[Math.max(0,Math.round((s-k*.018)*n))];if(gizli(p))continue;const[x,y]=izdusum(p);g2.globalAlpha=1-k/9;g2.fillStyle=k?'#ffd98a':'#fff';g2.beginPath();g2.arc(x,y,7-k*.6,0,7);g2.fill()}g2.globalAlpha=1;continue}
  const y=yer[e.c];if(!y||gizli(y.v))continue;const[x,z]=izdusum(y.v),s=(simdi-e.t)/1500,R0=e.tip=='fetih'?120:70,renk=e.tip=='kotu'?'#ff8166':e.tip=='fetih'?'#ffd98a':'#25d9c4';
  for(const g of[0,.18]){const q=kis((s-g)/.7,0,1);if(!q||q==1)continue;g2.globalAlpha=(1-q)*.9;g2.strokeStyle=renk;g2.lineWidth=5*(1-q)+1;g2.beginPath();g2.arc(x,z,R0*(1-(1-q)**3),0,7);g2.stroke()}
  for(const[a,h,f]of e.k){const q=1-(1-s)**2,u=R0*1.15*h*q;g2.globalAlpha=1-s;g2.fillStyle=f<.4?'#fff':renk;g2.beginPath();g2.arc(x+Math.cos(a)*u,z+Math.sin(a)*u+40*s*s,1.5+2.5*f*(1-s),0,7);g2.fill()}g2.globalAlpha=1}}

let yv;function izdusum(p){yv.set(...p).project(kam);return[(yv.x+1)/2*G,(1-yv.y)/2*Y]}
function gizli(p){const C=kam.position,v=[p[0]-C.x,p[1]-C.y,p[2]-C.z],b=C.x*v[0]+C.y*v[1]+C.z*v[2],a=v[0]**2+v[1]**2+v[2]**2,q=b*b-a*(d*d-1);return q>0&&(-b-Math.sqrt(q))/a<.998}
function etiketler(){g2.setTransform(oran,0,0,oran,0,0);g2.clearRect(0,0,G,Y);g2.lineCap='round';g2.lineJoin='round';
 for(const{P,tip}of yollar){g2.beginPath();let acik=false;for(const p of P){if(gizli(p)){acik=false;continue}const q=izdusum(p);acik?g2.lineTo(...q):g2.moveTo(...q);acik=true}
  g2.strokeStyle='#0a1322aa';g2.lineWidth=tip=='dost'?4.5:3.5;g2.setLineDash([]);g2.stroke();g2.strokeStyle=tip=='dost'?'#ffd98a':'#eaf6ff';g2.lineWidth=tip=='dost'?2.6:1.7;g2.setLineDash(tip=='dost'?[]:[2,6]);g2.lineDashOffset=-yolT/60;g2.stroke();
  // Yolda gidip gelen yük
  if(!hareketsiz){const n=P.length-1,q=(yolT/(n*75)+n*.37)%2,p=P[Math.round((q<1?q:2-q)*n)];if(!gizli(p)){const[x,y]=izdusum(p);g2.setLineDash([]);g2.fillStyle='#0a1322';g2.beginPath();g2.arc(x,y,5.5,0,7);g2.fill();g2.fillStyle=tip=='dost'?'#ffd98a':'#25d9c4';g2.beginPath();g2.arc(x,y,3.6,0,7);g2.fill()}}}
 g2.setLineDash([]);g2.textAlign='center';g2.textBaseline='middle';const pr=pxRad(),C=kam.position,dolu=[];
 const l=Object.keys(yer).sort((a,b)=>(b==evK)-(a==evK)||(b==secili)-(a==secili)||yer[b].a-yer[a].a);
 for(const i of l){if(ozel[i]=='benim'&&i!=evK)continue;const y=yer[i],W=i==evK?Math.max(y.w,impW):y.w,c=(y.v[0]*C.x+y.v[1]*C.y+y.v[2]*C.z)/d;if(c<UST/d+.1)continue;const ad=adi(i),on=i==secili||ozel[i];let px=kis(W*pr/ad.length*1.7,13,i==evK?30:23);if(i==secili)px=Math.max(px,17);
  const gen=ad.length*px*.46;if(!on&&y.w*pr<gen*.62)continue;const[x,z]=izdusum(y.v);if(x<-40||x>G+40||z<-20||z>Y+20)continue;if(i!=secili&&dolu.some(k=>Math.abs(k[0]-x)<(k[2]+gen)/2+3&&Math.abs(k[1]-z)<(k[3]+px)/2))continue;dolu.push([x,z,gen,px]);
  g2.font=`800 ${px}px "Alegreya Sans",system-ui,sans-serif`;g2.globalAlpha=kis((c-UST/d-.1)*9,0,1);g2.lineWidth=px/4.2;g2.strokeStyle='#0a1322d9';g2.strokeText(ad,x,z);g2.fillStyle=ozel[i]=='dost'?'#ffe09a':'#fff';g2.fillText(ad,x,z);g2.globalAlpha=1}
 for(const h of halk){h.e=null;const v=V(h.x,h.y,1.004),c=(v[0]*C.x+v[1]*C.y+v[2]*C.z)/d;if(c<UST/d+.16)continue;const[x,z]=izdusum(v),px=kis(pr*.05,13,18),gen=h.ad().length*px*.42;if(x<-40||x>G+40||z<-20||z>Y+20||dolu.some(k=>Math.abs(k[0]-x)<(k[2]+gen)/2+3&&Math.abs(k[1]-z)<(k[3]+px)/2))continue;dolu.push([x,z,gen,px]);h.e=[x,z,gen/2+10,px];
  g2.font=`italic 700 ${px}px "Alegreya Sans",system-ui,sans-serif`;g2.globalAlpha=kis((c-UST/d-.16)*9,0,.92);g2.lineWidth=px/5;g2.strokeStyle='#0a1322b0';g2.strokeText(h.ad(),x,z);g2.fillStyle='#f3e6c4';g2.fillText(h.ad(),x,z);g2.globalAlpha=1}
 efektCiz(performance.now())}
function kare(t){requestAnimationFrame(kare);const dt=Math.min(50,t-sonA);sonA=t;
 if(ucus){const s=Math.min(1,(performance.now()-ucus.t)/1000);ucus.f(s<.5?4*s**3:1-(-2*s+2)**3/2);if(s==1)ucus=null;kirli=true}
 else if(don&&!hareketsiz&&!par.size){lon+=dt*.004;kirli=true}
 else if(!par.size&&Math.hypot(...hiz)>.004){lon+=hiz[0]*dt/16;lat=kis(lat+hiz[1]*dt/16,-80,80);hiz=hiz.map(h=>h*.93**(dt/16));kirli=true}
 if(anim.length){const n=performance.now();anim=anim.filter(q=>{if(n<q.t)return true;const s=Math.min(1,(n-q.t)/q.ms);q.f(1-(1-s)**3);return s<1});kirli=true}
 if(efekt.length)kirli=true;
 // Bulutlar yalnız uzaktan görünür; yakında hiç çizilmez
 if(bulut){const o=kis((d-uzakD()*.62)/(uzakD()*.3),0,1)*.5;bulut.visible=o>.01;bulut.material.opacity=o;if(bulut.visible&&!hareketsiz&&t-bakT>33){bakT=t;bulut.rotation.y+=.0009;kirli=true}}
 if(yollar.length&&!hareketsiz&&t-yolT>50){yolT=t;kirli=true}
 if(!kirli||!G||document.hidden)return;kirli=false;yv??=new T.Vector3;
 kam.position.set(...V(lon,lat,d));kam.up.set(0,1,0);kam.lookAt(0,0,0);kam.updateMatrixWorld();isik.position.set(...V(lon-38,kis(lat+34,-85,85),4));R.render(sahne,kam);etiketler()}

const par=new Map;let tas=0,ara=0;
const nerede=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const yakin=f=>{ucus=null;d=kis(1+(d-1)/f,1.18,uzakD()*1.35);iste()};
let sonLL=null;const icte=(lo,la,pl)=>{let s=false;for(const h of pl)for(let a=0,c=h.length-1;a<h.length;c=a++)if(h[a][1]>la!=h[c][1]>la&&lo<(h[c][0]-h[a][0])*(la-h[a][1])/(h[c][1]-h[a][1])+h[a][0])s=!s;return s};
function vur(x,y,pay){sonLL=null;const n=new T.Vector3(x/G*2-1,1-y/Y*2,.5).unproject(kam).sub(kam.position).normalize(),C=kam.position,b=C.dot(n),q=b*b-(d*d-UST*UST);if(q<0)return null;const p=C.clone().addScaledVector(n,-b-Math.sqrt(q)),la=Math.asin(kis(p.y/UST,-1,1))/RD,lo=Math.atan2(-p.z,p.x)/RD;sonLL=[lo,la];
 for(const i in yer)if(D[i].p.some((pl,j)=>{const k=yer[i].kutu[j];if(lo<k[0]||lo>k[2]||la<k[1]||la>k[3])return false;return icte(lo,la,pl)}))return i;
 let en=pay,s=null;for(const i in yer){if(gizli(yer[i].v))continue;const[a,c]=izdusum(yer[i].v),m=Math.hypot(a-x,c-y);if(m<en){en=m;s=i}}return s}
function dinle(){const c=yazi;
 c.addEventListener('pointerdown',e=>{par.set(e.pointerId,nerede(e));tas=par.size==1?0:99;ara=0;hiz=[0,0];ucus=null;c.setPointerCapture?.(e.pointerId)});
 c.addEventListener('pointermove',e=>{const o=par.get(e.pointerId);if(!o){if(e.pointerType!='mouse'||performance.now()-ozTus<40||ucus)return;ozTus=performance.now();const u=vur(...nerede(e),0);if(u!=ustte){for(const i of[ustte,u])if(yer[i])yer[i].m.material.emissive.set(i==u?'#33291c':'#000000');ustte=u;c.style.cursor=u?'pointer':'';iste()}return}const n=nerede(e);par.set(e.pointerId,n);
  if(par.size==1){const dx=n[0]-o[0],dy=n[1]-o[1];tas+=Math.hypot(dx,dy);if(tas>6){don=false;const k=1/pxRad()/RD;hiz=[-dx*k/Math.max(.25,Math.cos(lat*RD)),dy*k];lon+=hiz[0];lat=kis(lat+hiz[1],-80,80);iste()}}
  else{const[a,b]=[...par.values()],m=Math.hypot(a[0]-b[0],a[1]-b[1]);if(ara)yakin(m/ara);ara=m}});
 c.addEventListener('pointerup',e=>{const n=nerede(e);if(par.size==1&&tas<=6){hiz=[0,0];const h=halk.find(h=>h.e&&Math.abs(h.e[0]-n[0])<h.e[2]&&Math.abs(h.e[1]-n[1])<h.e[3]),i=h?null:vur(...n,e.pointerType=='touch'?24:10);if(i)tik(i);else if(h)tik(null,h);else if(sonLL&&pasif.some(p=>icte(...sonLL,p)))tik(null,'bos');else tik(null)}par.delete(e.pointerId);ara=0});
 c.addEventListener('pointercancel',e=>par.delete(e.pointerId));
 c.addEventListener('wheel',e=>{e.preventDefault();don=false;yakin(Math.exp(-kis(e.deltaY,-120,120)*.003))},{passive:false})}
return{bak:(x,y)=>{lon=x;lat=y;iste()},parla,gonder,renk:i=>oyR[ozel[i]]||(yer[i]?RENKLER[yer[i].r]:'#6f86bd'),adlar:f=>{adi=f;iste()},kur,yukle,boya,sec,git,yolCiz,yakin,iste,don:v=>{don=v;iste()},uzak:()=>{const a=d,b=uzakD();ucus=null;if(hareketsiz)d=b;else ucus={t:performance.now(),f:s=>{d=a+(b-a)*s}};iste()},ekranda:i=>izdusum(yer[i].v)}
})();
