{
const {UPDATED,CATS,DIST,CMP,DRAFT,A,AGENDA}=window.__D;
/* DATA-END */
const ST=!!window.SITE_STATIC,PG=window.SITE_PAGE||"";const L=id=>ST?"/haber/"+id+"/":"#"+id,KL=ST?"/kaynaklar/":"#kaynaklar";const nav=id=>{if(ST)location.href=L(id);else location.hash=id;};const home0=()=>{if(ST)location.href="/";else location.hash="";};
A.sort((a,b)=>b.iso.localeCompare(a.iso)||b.imp-a.imp);
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Math.round(n).toLocaleString("tr-TR");
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const PAL={city:["#ffd7a3","#ff8f5e","#2d5f96"],chart:["#2b2f36","#3a4049","#d4261c"],crane:["#f2e6d6","#e0b48a","#4f5d6b"],coast:["#cfe7f7","#93c6ea","#2a6aa8"],key:["#30343b","#454b54","#f2b84b"],tower:["#dfe9f2","#b8cde0","#2f3b49"],metro:["#ececea","#d6d4cf","#d4261c"],doc:["#efe9df","#ddd2c1","#1f2328"]};
const scene=(k,id,big)=>{seed=id.length*97+k.length*13+(big?7:0);const p=PAL[k];const g=`g${id}${big?"b":""}`;
 let s=`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs><rect width="800" height="500" fill="url(#${g})"/>`;
 if(k==="chart"){for(let i=0;i<9;i++){const h=70+i*30+rnd()*30;s+=`<rect x="${60+i*78}" y="${450-h}" width="52" height="${h}" fill="${i===8?p[2]:"#8a919b"}" opacity="${.5+i*.05}"/>`;}s+=`<path d="M40 380 C200 350 300 290 420 260 S640 170 760 110" stroke="#fff" stroke-width="5" fill="none"/><circle cx="760" cy="110" r="12" fill="${p[2]}"/>`;}
 else if(k==="key"){s+=`<circle cx="580" cy="230" r="130" fill="${p[2]}" opacity=".14"/><g transform="translate(160 280) rotate(-18) scale(.72)"><circle r="78" fill="none" stroke="${p[2]}" stroke-width="30"/><rect x="66" y="-15" width="290" height="30" rx="6" fill="${p[2]}"/><rect x="290" y="12" width="26" height="54" fill="${p[2]}"/><rect x="236" y="12" width="26" height="40" fill="${p[2]}"/></g><text x="590" y="270" font-family="Newsreader,serif" font-weight="700" font-size="104" fill="#fff" text-anchor="middle">%2,87</text>`;}
 else if(k==="crane"){for(let i=0;i<6;i++){const x=70+i*112,h=130+rnd()*170;s+=`<rect x="${x}" y="${450-h}" width="88" height="${h}" fill="${p[2]}" opacity=".8"/>`;for(let r=0;r<h/34-1;r++)for(let c=0;c<3;c++)s+=`<rect x="${x+11+c*26}" y="${462-h+r*34}" width="14" height="18" fill="#fff3df" opacity=".75"/>`;}s+=`<g stroke="#d4261c" stroke-width="10" fill="none"><path d="M620 450 V80 M520 100 H770 M620 80 L710 100"/></g><path d="M740 100 V190" stroke="#d4261c" stroke-width="3"/><rect x="722" y="190" width="36" height="26" fill="#d4261c"/><rect y="450" width="800" height="50" fill="${p[2]}"/>`;}
 else if(k==="tower"){for(let i=0;i<5;i++){const x=60+i*150+rnd()*20,w=90+rnd()*30,h=160+rnd()*230;s+=`<rect x="${x}" y="${470-h}" width="${w}" height="${h}" fill="${p[2]}" opacity="${.55+i*.08}"/><rect x="${x}" y="${470-h}" width="${w*.35}" height="${h}" fill="#fff" opacity=".12"/>`;for(let r=0;r<h/26-1;r++)s+=`<rect x="${x+8}" y="${480-h+r*26}" width="${w-16}" height="4" fill="#fff" opacity=".25"/>`;}s+=`<rect y="470" width="800" height="30" fill="${p[2]}"/>`;}
 else if(k==="metro"){s+=`<path d="M0 500 L330 230 H470 L800 500Z" fill="#8f8c86"/><path d="M380 230 L180 500 M420 230 L620 500" stroke="#55524d" stroke-width="8"/><ellipse cx="400" cy="230" rx="200" ry="150" fill="none" stroke="#5f5c57" stroke-width="40"/><g transform="translate(300 250)"><rect width="200" height="150" rx="40" fill="#f4f4f2"/><rect x="24" y="30" width="152" height="54" rx="10" fill="#1f2328"/><rect y="104" width="200" height="14" fill="${p[2]}"/><circle cx="40" cy="132" r="10" fill="#ffe7a8"/><circle cx="160" cy="132" r="10" fill="#ffe7a8"/></g>`;}
 else if(k==="doc"){s+=`<g transform="rotate(-6 400 250)"><rect x="230" y="70" width="340" height="400" fill="#fff"/>${Array.from({length:11},(_,i)=>`<rect x="270" y="${130+i*26}" width="${i%4===3?160:260}" height="8" fill="#c9c3b8"/>`).join("")}<rect x="270" y="96" width="180" height="16" fill="${p[2]}"/></g><g transform="translate(560 330) rotate(-14)"><circle r="78" fill="none" stroke="#d4261c" stroke-width="8"/><circle r="62" fill="none" stroke="#d4261c" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="700" font-size="30" fill="#d4261c">%27,83</text></g>`;}
 else{const coast=k==="coast";s+=`<circle cx="${coast?620:580}" cy="${coast?130:300}" r="${coast?60:72}" fill="#fff4d6" opacity=".9"/>`;
  s+=`<path d="M0 330 C160 280 320 300 480 290 C600 280 720 298 800 292 V360 H0Z" fill="${coast?"#8fb79c":"#d48b8b"}" opacity=".85"/>`;
  if(!coast){let x=0;while(x<800){const w=16+rnd()*30,h=12+rnd()*80;s+=`<rect x="${x.toFixed(0)}" y="${(350-h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#8a5a6e"/>`;x+=w+3;}}
  else{for(let i=0;i<14;i++){const x=40+i*56+rnd()*20,h=30+rnd()*40;s+=`<rect x="${x}" y="${330-h}" width="40" height="${h}" fill="#fff"/><path d="M${x-4} ${330-h} L${x+20} ${316-h} L${x+44} ${330-h}Z" fill="#d9734f"/>`;}}
  s+=`<rect y="348" width="800" height="152" fill="${p[2]}"/>`;for(let i=0;i<18;i++)s+=`<rect x="${(rnd()*800).toFixed(0)}" y="${(360+rnd()*130).toFixed(0)}" width="${(30+rnd()*80).toFixed(0)}" height="3" rx="1.5" fill="#fff" opacity=".35"/>`;}
 return s+`</svg>`;};
const gulf=()=>{seed=5;let city="",x=0;while(x<1600){const w=14+rnd()*28,h=12+rnd()*(x>500&&x<1200?70:34);city+=`<rect x="${x.toFixed(0)}" y="${(556-h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/>`;x+=w+3+rnd()*5;}
 let sh="";for(let i=0;i<40;i++)sh+=`<rect x="${(rnd()*1600).toFixed(0)}" y="${(575+rnd()*300).toFixed(0)}" width="${(30+rnd()*110).toFixed(0)}" height="3" rx="1.5" style="animation-delay:${(rnd()*4).toFixed(2)}s"/>`;
 let palm="";for(let i=0;i<7;i++){const px=1230+i*56+rnd()*16,ph=170+rnd()*60;palm+=`<path d="M${px} 900 C${px+6} ${900-ph/2} ${px-8} ${900-ph*.8} ${px+4} ${900-ph}" stroke="#2a1b2b" stroke-width="9" fill="none"/>`;for(let f=0;f<6;f++){const r=(f*60+rnd()*20)*Math.PI/180;palm+=`<path d="M${px+4} ${900-ph} q${(Math.cos(r)*50).toFixed(0)} ${(-30+Math.sin(r)*20).toFixed(0)} ${(Math.cos(r)*90).toFixed(0)} ${(Math.sin(r)*40+20).toFixed(0)}" stroke="#2a1b2b" stroke-width="7" fill="none" stroke-linecap="round"/>`;}}
 return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf9a"/><stop offset=".45" stop-color="#ff9466"/><stop offset=".62" stop-color="#e86a6a"/></linearGradient><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0796f"/><stop offset=".25" stop-color="#3d5f9e"/><stop offset="1" stop-color="#0a2c55"/></linearGradient><radialGradient id="hsun"><stop offset="0" stop-color="#fff6dc"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient></defs>
 <rect width="1600" height="900" fill="url(#hs)"/><circle cx="560" cy="470" r="240" fill="url(#hsun)"/><circle cx="560" cy="480" r="66" fill="#fff4d2"/>
 <path d="M500 520 C700 430 860 450 1000 480 C1150 420 1320 440 1600 470 V560 H500Z" fill="#c9747f" opacity=".6"/>
 <path d="M300 540 C520 490 720 500 900 512 C1100 480 1350 494 1600 500 V560 H300Z" fill="#a85b72"/>
 <g fill="#7d4462">${city}</g><rect y="556" width="1600" height="344" fill="url(#hw)"/>
 <path d="M520 560 h80 l-20 340 h-40z" fill="#ffe0b0" opacity=".25"/><g class="shim" fill="#ffe7c7">${sh}</g>
 <g class="vap"><g transform="translate(1520 600)"><path d="M0 0 H170 L154 22 H12Z" fill="#f4f6f8"/><rect x="26" y="-22" width="108" height="22" fill="#f4f6f8"/><rect x="34" y="-16" width="92" height="8" fill="#22384f"/><rect x="74" y="-46" width="16" height="24" fill="#e33b2e"/></g></g>
 <path d="M960 800 C1200 770 1400 770 1600 760 V900 H960Z" fill="#2a1b2b"/>
 <g transform="translate(1110 10)" fill="#2a1b2b"><rect x="0" y="600" width="44" height="190"/><rect x="-10" y="590" width="64" height="16"/><rect x="4" y="520" width="36" height="72"/><circle cx="22" cy="556" r="13" fill="#ffd9a0"/><path d="M-2 520 H46 L22 470Z"/><rect x="20" y="452" width="4" height="20"/></g>${palm}</svg>`;};
const meta=a=>`<div class="meta"><span class="c">${esc(a.cat)}</span><span>${esc(a.date)}</span><span>${esc(a.read)} okuma</span></div>`;
const mini=a=>`<a class="mini" href="${L(a.id)}"><span class="thumb">${scene(a.sc,a.id)}</span><div>${meta(a)}<h3>${esc(a.title)}</h3></div></a>`;
const card=a=>`<a class="card" href="${L(a.id)}"><span class="thumb">${scene(a.sc,a.id)}</span>${meta(a)}<h3>${esc(a.title)}</h3><p>${esc(a.spot)}</p></a>`;
const row=a=>`<a class="row" href="${L(a.id)}"><span class="thumb">${scene(a.sc,a.id)}</span><div>${meta(a)}<h3>${esc(a.title)}</h3></div></a>`;
let cat="Manşet";
const drawCats=()=>{$("cats").innerHTML=CATS.map(c=>`<button class="cat" data-c="${esc(c)}" aria-pressed="${c===cat}">${esc(c)}</button>`).join("");};
$("fcats").innerHTML=CATS.slice(1).map(c=>`<button data-c="${esc(c)}">${esc(c)}</button>`).join(" · ");
$("track").innerHTML=[...A,...A].map(a=>`<a href="${L(a.id)}">${esc(a.title)}</a>`).join("");
const rail=()=>`<aside class="rail">
<div class="spon"><div class="lab">Destekçimiz</div><h2>Asisst Gayrimenkul &amp; İnşaat</h2><p>İzmir Emlak Gündemi, Asisst Gayrimenkul &amp; İnşaat katkılarıyla yayınlanır. Haber içerikleri destekçiden bağımsız hazırlanır.</p><div>İzmir'in tüm ilçelerinde gayrimenkul, inşaat ve tadilat<br>Karşıyaka, İzmir · 0553 363 16 57</div></div>
<div class="box"><h2>Öne çıkanlar</h2><ol class="top5">${[...A].sort((a,b)=>b.imp-a.imp||b.iso.localeCompare(a.iso)).slice(0,5).map(a=>`<li data-id="${a.id}">${esc(a.title)}</li>`).join("")}</ol></div>
<div class="box"><h2>Takvim</h2><ul class="agenda">${AGENDA.map(x=>`<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join("")}</ul></div>
<div class="box"><h2>Kredi taksit hesabı</h2><div class="calc">
<label for="amt">Kredi tutarı (TL)</label><input type="number" id="amt" value="1000000" min="100000" step="50000" inputmode="numeric">
<label for="rate">Aylık faiz: <span id="rv">%2,87</span></label><input type="range" id="rate" min="1.5" max="4" step="0.01" value="2.87">
<label for="term">Vade: <span id="tv">120 ay</span></label><input type="range" id="term" min="12" max="120" step="12" value="120">
<div class="res"><div class="lab">Aylık taksit</div><div class="big" id="pay">—</div><small id="tot"></small></div></div></div>
</aside>`;
const desk=()=>`<section class="desk band"><div class="wrap">
<div class="sh"><h2>Veri masası</h2><span class="lab">TÜİK ve TCMB, Ekim 2026</span></div>
<div class="duo"><div class="panel"><div><h3>Ekimde ilçe ilçe konut satışı</h3><div class="lab">Bir ilçeye dokunun; rakam ve ilgili haber açılır.</div></div>
<svg id="map" viewBox="150 14 450 396" role="img" aria-label="İzmir Körfezi çevresinde ilçelere göre konut satışı"></svg><div class="rinfo" id="rinfo" aria-live="polite"></div></div>
<div class="panel"><div><div class="lab">Üç büyükşehir, yıllık değişim</div><h3 id="tt"></h3></div>
<div class="tabs" role="group" aria-label="Gösterge"><button class="tab" data-k="fiyat">Konut fiyatı</button><button class="tab" data-k="kira">Yeni kira</button></div><div id="cmp"></div>
<div class="tf"><div><b>6.803</b><span>Ekim satışı, −%24,3</span></div><div><b>1.964</b><span>İlk el, −%20,1</span></div><div><b>4.839</b><span>İkinci el, −%25,9</span></div><div><b>%18,6</b><span>Kredili satış payı</span></div></div>
<div class="lab">Kaynak: TCMB konut fiyat endeksi ve yeni kiracı kira endeksi; TÜİK konut satış istatistikleri.</div></div></div>
</div></section>`;
const home=()=>{const lead=A.find(a=>a.mans)||A[0],rest=A.filter(a=>a!==lead),side=rest.slice(0,4),latest=rest.slice(4,10),secs=CATS.slice(1).map(c=>[c,A.filter(a=>a.cat===c).slice(0,3)]).filter(x=>x[1].length);
 $("main").innerHTML=`<section class="wrap front"><a class="photo" href="${L(lead.id)}">${gulf()}<div class="cap"><span class="kick">${esc(lead.cat)}</span><h2>${esc(lead.title)}</h2><p>${esc(lead.spot)}</p></div></a><div class="side">${side.map(mini).join("")}</div></section>
 <section class="wrap band" style="padding-top:8px"><div class="main"><div><div class="sh"><h2>Son haberler</h2><span class="lab">${A.length} haber</span></div><div class="grid">${latest.map(card).join("")}</div></div>${rail()}</div></section>
 ${desk()}
 <section class="wrap band"><div class="secs">${secs.map(([c,l])=>`<div><div class="sh"><h2>${esc(c)}</h2><button data-c="${esc(c)}">Tümü →</button></div>${l.map(row).join("")}</div>`).join("")}</div></section>`;
 wire();};
const section=()=>{const L=A.filter(a=>a.cat===cat);
 $("main").innerHTML=`<section class="wrap band"><div class="main"><div><div class="sh"><h2>${esc(cat)}</h2><span class="lab">${L.length} haber</span></div>${L.length?`<div class="grid">${L.map(card).join("")}</div>`:`<p class="empty">Bu bölümde henüz haber yok.</p>`}</div>${rail()}</div></section>`;
 wire();};
const draw=()=>{drawCats();cat==="Manşet"?home():section();};
const mx=Math.max(...DIST.map(d=>d[1]));
const pick=i=>{const d=DIST[i];document.querySelectorAll(".dot").forEach(g=>g.classList.toggle("on",+g.dataset.i===i));const rank=[...DIST].sort((a,b)=>b[1]-a[1]).findIndex(x=>x[0]===d[0])+1;const rel=A.find(a=>a.d.includes(d[0])&&!a.mans)||A.find(a=>a.mans)||A[0];
 $("rinfo").innerHTML=`<div class="n">${fmt(d[1])}</div><b>${esc(d[0])} · ${rank}. sırada</b><span>Ekim 2026'da satılan konut. <a href="${L(rel.id)}">İlgili haber</a></span>`;};
const drawCmp=k=>{const c=CMP[k];$("tt").textContent=c.t;const m=Math.max(...c.r.map(x=>x[1]));$("cmp").innerHTML=c.r.map(x=>`<div class="cmp${x[0]==="İzmir"?" iz":""}"><span>${esc(x[0])}</span><i style="width:${(x[1]/m*100).toFixed(1)}%"></i><span class="v">%${String(x[1]).replace(".",",")}</span></div>`).join("");document.querySelectorAll(".tab").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));};
const calc=()=>{const P=Math.max(0,+$("amt").value||0),r=+$("rate").value/100,n=+$("term").value;$("rv").textContent="%"+(+$("rate").value).toFixed(2).replace(".",",");$("tv").textContent=n+" ay";
 if(!P){$("pay").textContent="—";$("tot").textContent="Kredi tutarı girin.";return;}const m=P*r/(1-(1+r)**-n);$("pay").textContent=fmt(m)+" TL";$("tot").textContent=`Toplam geri ödeme ${fmt(m*n)} TL. Vergi ve masraflar hariç, yaklaşık hesaptır.`;};
const wire=()=>{
 ["amt","rate","term"].forEach(id=>$(id).addEventListener("input",calc));calc();
 const map=$("map");
 if(map){map.innerHTML=`<path d="M0 168 C120 176 220 190 300 202 C360 210 404 212 430 218 C406 232 350 236 300 234 C200 238 100 250 0 270Z" fill="#9cc6e8" opacity=".55"/><text x="168" y="230" font-family="Newsreader,serif" font-size="22" font-style="italic" fill="#2d6aa3">İzmir Körfezi</text>`+
  DIST.map((d,i)=>{const r=+(8+Math.sqrt(d[1]/mx)*26).toFixed(1),k=d[4],tx=k==="r"?d[2]+r+8:k==="l"?d[2]-r-8:d[2],ty=k==="t"?d[3]-r-8:k==="b"?d[3]+r+18:d[3]+5,an=k==="r"?"start":k==="l"?"end":"middle";
  return `<g class="dot" data-i="${i}" tabindex="0" role="button" aria-label="${esc(d[0])}: ${d[1]} konut"><circle cx="${d[2]}" cy="${d[3]}" r="${(r*1.45).toFixed(1)}" fill="#1a1d21" opacity=".05"/><circle class="m" cx="${d[2]}" cy="${d[3]}" r="${r}" fill="#8995a3"/><text x="${d[2]}" y="${d[3]+5}" text-anchor="middle" font-family="Inter Tight,sans-serif" font-size="13" font-weight="700" fill="#fff">${d[1]}</text><text x="${tx}" y="${ty}" text-anchor="${an}" font-family="Inter Tight,sans-serif" font-size="14" font-weight="600" fill="#1a1d21" style="paint-order:stroke;stroke:#fff;stroke-width:4px">${esc(d[0])}</text></g>`}).join("");
  map.addEventListener("click",e=>{const g=e.target.closest(".dot");if(g)pick(+g.dataset.i);});
  map.addEventListener("keydown",e=>{const g=e.target.closest(".dot");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();pick(+g.dataset.i);}});
  pick(0);document.querySelector(".tabs").onclick=e=>{const b=e.target.closest(".tab");if(b)drawCmp(b.dataset.k);};drawCmp("fiyat");}
};
document.addEventListener("click",e=>{const li=e.target.closest(".top5 li");if(li){nav(li.dataset.id);return;}const b=e.target.closest("[data-c]");if(b&&!b.classList.contains("cat")){go(b.dataset.c);}});
const go=c=>{if(ST&&PG){location.href="/#bolum-"+encodeURIComponent(c);return;}cat=c;draw();if(!ST&&location.hash&&location.hash!=="#")location.hash="";window.scrollTo(0,0);};
$("cats").onclick=e=>{const b=e.target.closest(".cat");if(b)go(b.dataset.c);};
$("home").onclick=e=>{e.preventDefault();if(ST&&PG)location.href="/";else go("Manşet");};
const R=$("reader");
const open=a=>{const rel=A.filter(x=>x.id!==a.id&&x.cat===a.cat).concat(A.filter(x=>x.id!==a.id&&x.cat!==a.cat)).slice(0,3);const b=a.body.map(p=>`<p>${esc(p)}</p>`);b.splice(2,0,`<blockquote class="pq">${esc(a.pq)}</blockquote>`);
 $("art").innerHTML=`${meta(a)}<h1>${esc(a.title)}</h1><p class="spot">${esc(a.spot)}</p><figure style="margin:0"><div class="hero-i">${scene(a.sc,a.id,1)}</div><figcaption>İllüstrasyon: İzmir Emlak Gündemi</figcaption></figure><div class="body">${b.join("")}</div>
 ${a.note?`<aside class="note"><b>Uzman görüşü · Ersin Suer, gayrimenkul danışmanı</b><p>${esc(a.note)}</p><small>${DRAFT}</small></aside>`:""}
 <section class="faq"><h2>Sık sorulan sorular</h2>${a.faq.map(q=>`<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</section>
 <p class="srcl">${a.vs?`Veri kaynağı: <b>${esc(a.vs)}</b><br>`:""}Haber kaynağı: <a href="${esc(a.src[1])}">${esc(a.src[0])}</a> · <a href="${KL}">Kaynaklarımız ve yayın ilkelerimiz</a></p>
 <div class="sh" style="margin-top:40px"><h2>İlgili haberler</h2></div>${rel.map(mini).join("")}`;
 document.title=a.title+" | İzmir Emlak Gündemi";R.classList.add("open");R.scrollTop=0;document.body.style.overflow="hidden";$("pbar").style.width="0";};
const ROWS=(t)=>`<div class="scroll"><table><thead><tr><th>Kaynak</th><th>Ne için kullanıyoruz</th></tr></thead><tbody>${t.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div>`;
const POL_RES=[["TÜİK","Aylık konut satışları: İzmir ve ilçeler, ilk el, ikinci el, ipotekli, yabancıya satış"],["TCMB (EVDS)","Konut fiyat endeksi, yeni kiracı kira endeksi, politika faizi, ortalama konut kredisi faizi"],["Resmî Gazete","Tapu harcı, emlak vergisi, kira ve imar düzenlemeleri"],["Çevre, Şehircilik ve İklim Değişikliği Bakanlığı","Kentsel dönüşüm kararları, riskli alanlar, destek programları"],["TOKİ","İzmir'deki sosyal konut projeleri, ihale, kura ve teslim tarihleri"],["Tapu ve Kadastro Genel Müdürlüğü","Tapu işlemleri ve yeni uygulamalar"],["Gelir İdaresi / Hazine","Yeniden değerleme oranı, harç ve vergi tutarları"],["İzmir Büyükşehir Belediyesi","Meclis kararları, imar planları, kentsel dönüşüm, metro ve ulaşım projeleri"],["İZBETON, Egeşehir, İzmir Metro","Proje ilerlemeleri ve teslim tarihleri"],["İlçe belediyeleri","İlçe ölçeğinde imar ve dönüşüm kararları"],["KAP","İzmir'de proje yapan GYO'ların resmî açıklamaları"],["İzmir Ticaret Odası (İZTO)","Sektör raporları ve açıklamaları"]];
const POL_PRI=[["sahibindex (sahibinden.com–BETAM)","İlan bazlı metrekare fiyatı, kira, talep endeksi"],["Endeksa","İlçe ve mahalle bazında fiyat ve kira verisi"],["Bankaların kampanya sayfaları","Güncel konut kredisi oranları"],["Hesapkurdu","Bankalar arası kredi karşılaştırması"],["GYODER","Sektör göstergeleri"]];
const policy=()=>{$("art").innerHTML=`<div class="meta"><span class="c">Künye</span></div><h1>Kaynaklarımız ve yayın ilkelerimiz</h1><p class="spot">İzmir Emlak Gündemi'nde rakamlar yalnızca resmî kurumlardan doğrulanır. Basın, gelişmeleri fark etmek ve bağlam için izlenir. Haberler özgün olarak yazılır ve destekçimiz Asisst Gayrimenkul &amp; İnşaat'tan bağımsız hazırlanır.</p>
<div class="pol"><h2>Resmî kaynaklar</h2><p class="lab">Haberlerdeki rakamlar yalnızca bu kurumlardan alınır.</p>${ROWS(POL_RES)}
<h2>Piyasa verisi sağlayıcıları</h2><p class="lab">İlan verisi gerçekleşen satış ya da kira değil, ilandaki fiyattır; haberlerde bu ayrıca belirtilir.</p>${ROWS(POL_PRI)}
<h2>Basın</h2><p>Farklı yayın çizgilerinden kaynaklar birlikte izlenir: AA, DHA, İHA; Yeni Asır, Ege Telgraf, Ege'de Son Söz, Hürriyet Ege; Ekonomim, Dünya, Sabah, Cumhuriyet, BirGün, Sözcü, NTV, CNN Türk.</p>
<h2>Yayın ilkeleri</h2><ol><li>Resmî kaynakta doğrulanamayan rakam haberde kullanılmaz.</li><li>Tartışmalı konularda farklı çizgilerden en az iki kaynağa bakılır, tarafların görüşü birlikte verilir.</li><li>Sosyal medya yalnızca ipucu olarak kullanılır, kaynak gösterilmez.</li><li>Her haberin altında veri kaynağı ve haber kaynağı bağlantısıyla yer alır.</li><li>Basından metin kopyalanmaz; haberler özgün olarak yeniden yazılır.</li><li>İçerikler bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.</li><li>Site her gün 07:41–22:41 arasında 3 saatte bir güncellenir; son güncelleme saati sayfanın başında yazar.</li></ol></div>`;
 document.title="Kaynaklarımız ve yayın ilkelerimiz | İzmir Emlak Gündemi";R.classList.add("open");R.scrollTop=0;document.body.style.overflow="hidden";$("pbar").style.width="0";};
const shut=()=>{R.classList.remove("open");document.body.style.overflow="";document.title="İzmir Emlak Gündemi";};
R.addEventListener("scroll",()=>{const h=R.scrollHeight-R.clientHeight;$("pbar").style.width=(h>0?R.scrollTop/h*100:0)+"%";});
$("close").onclick=home0;
$("rhome").onclick=e=>{e.preventDefault();home0();};
$("copy").onclick=e=>{const b=e.currentTarget;try{navigator.clipboard.writeText(location.href).then(()=>{b.textContent="Kopyalandı"},()=>{b.textContent="Kopyalanamadı"})}catch(_){b.textContent="Kopyalanamadı"}};
const route=()=>{const id=ST?PG:location.hash.slice(1);if(id==="kaynaklar"){policy();return;}const a=A.find(x=>x.id===id);if(a)open(a);else shut();};
window.addEventListener("hashchange",route);
const S=$("search");
const sOpen=()=>{S.classList.add("open");$("q").value="";$("sr").innerHTML="";$("q").focus();};
const sShut=()=>S.classList.remove("open");
$("sopen").onclick=sOpen;
S.addEventListener("click",e=>{if(e.target===S)sShut();});
$("q").addEventListener("input",()=>{const q=$("q").value.trim().toLocaleLowerCase("tr");if(!q){$("sr").innerHTML="";return;}const hits=A.filter(a=>(a.cat+" "+a.title+" "+a.spot+" "+a.body.join(" ")).toLocaleLowerCase("tr").includes(q));
 $("sr").innerHTML=hits.length?hits.map(a=>`<li data-id="${a.id}">${esc(a.title)}</li>`).join(""):`<li class="none">Sonuç bulunamadı.</li>`;});
$("sr").onclick=e=>{const li=e.target.closest("li[data-id]");if(li){sShut();nav(li.dataset.id);}};
document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();sOpen();}if(e.key==="Escape"){if(S.classList.contains("open"))sShut();else if(R.classList.contains("open"))home0();}});
const tick=()=>{const d=new Date();try{$("clock").textContent=d.toLocaleTimeString("tr-TR",{timeZone:"Europe/Istanbul",hour:"2-digit",minute:"2-digit"});$("date").textContent=d.toLocaleDateString("tr-TR",{timeZone:"Europe/Istanbul",day:"numeric",month:"long",year:"numeric",weekday:"long"});}catch(_){}};
tick();setInterval(tick,30000);$("upd").textContent=UPDATED;
{const lead=A.find(a=>a.mans)||A[0],last=[...A].sort((a,b)=>b.iso.localeCompare(a.iso))[0],nx=AGENDA[0];
 $("brief").innerHTML=`<span><span class="dotr"></span>Manşet: <a href="${L(lead.id)}">${esc(lead.title)}</a></span><span>Son eklenen: <a href="${L(last.id)}">${esc(last.date)}</a></span>${nx?`<span>Sıradaki: ${esc(nx[0])}, ${esc(nx[1])}</span>`:""}`;}
if(ST&&location.hash.startsWith("#bolum-")){const c=decodeURIComponent(location.hash.slice(7));if(CATS.includes(c))cat=c;}
draw();route();
}
