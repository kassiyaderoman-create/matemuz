/* MatemUz — Geometriya va O'lchovlar darslari */
{
const pt=(X,Y,x,y,c,lab)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${c}" stroke="var(--board)" stroke-width="2"/>${lab?`<text class="lbl" x="${X(x)+10}" y="${Y(y)-10}">${lab}</text>`:""}`;
const conv=(U,val,from,to)=>({in:[["v","Qiymat",val],["f","Qaysi birlikdan",from,U.map(u=>[u[0],u[2]])],["t","Qaysi birlikka",to,U.map(u=>[u[0],u[2]])]],
 out:v=>{const m=Object.fromEntries(U.map(u=>[u[0],u[1]])),base=v.v*m[v.f];return`<div class="big" style="font-size:40px">${fmt(v.v,4)} ${v.f} = ${fmt(base/m[v.t],6)} ${v.t}</div><table class="mt">${U.map(u=>`<tr><td style="text-align:right">${fmt(base/u[1],6)}</td><td style="text-align:left">${u[2]}</td></tr>`).join("")}</table>`}});

Object.assign(L,{
"nuqta-chiziq":{html:`<p>Geometriya eng oddiy tushunchalardan boshlanadi. Ularni ta'riflab bo'lmaydi, faqat tasavvur qilamiz.</p>
<svg class="ill" viewBox="0 0 640 250" role="img" aria-label="Nuqta, kesma, nur, to'g'ri chiziq"><g stroke-width="3" stroke-linecap="round">
<circle cx="50" cy="50" r="6" fill="var(--y)"/><text x="70" y="56" class="lbl">A nuqta</text>
<line x1="200" y1="50" x2="360" y2="50" stroke="var(--b)"/><circle cx="200" cy="50" r="6" fill="var(--b)"/><circle cx="360" cy="50" r="6" fill="var(--b)"/><text x="230" y="85" class="lbl">AB kesma</text>
<line x1="430" y1="50" x2="620" y2="50" stroke="var(--g)"/><circle cx="430" cy="50" r="6" fill="var(--g)"/><path d="M608 42 L622 50 L608 58" fill="none" stroke="var(--g)"/><text x="470" y="85" class="lbl">nur</text>
<line x1="20" y1="160" x2="300" y2="160" stroke="var(--p)"/><path d="M34 152 L20 160 L34 168 M286 152 L300 160 L286 168" fill="none" stroke="var(--p)"/><text x="90" y="195" class="lbl">to'g'ri chiziq</text>
<line x1="360" y1="140" x2="620" y2="140" stroke="var(--o)"/><line x1="360" y1="175" x2="620" y2="175" stroke="var(--o)"/><text x="430" y="205" class="lbl">parallel</text>
<line x1="520" y1="215" x2="620" y2="215" stroke="var(--l)"/><line x1="570" y1="215" x2="570" y2="245" stroke="var(--l)"/><text x="360" y="240" class="lbl">perpendikulyar</text></g></svg>
<ul><li><b>Nuqta</b> — o'lchamsiz joy. Katta lotin harfi bilan belgilanadi: A, B.</li><li><b>Kesma</b> — ikki nuqta orasidagi to'g'ri yo'l. Uzunligi bor.</li><li><b>Nur</b> — bir nuqtadan boshlanib, bir tomonga cheksiz davom etadi (quyosh nuri kabi).</li><li><b>To'g'ri chiziq</b> — ikki tomonga cheksiz davom etadi. Ikki nuqtadan faqat bitta to'g'ri chiziq o'tadi.</li><li><b>Tekislik</b> — cheksiz tekis sirt (stol usti kabi, lekin chegarasiz).</li></ul>
<h2>Chiziqlarning o'zaro joylashuvi</h2><ul><li><b>Parallel</b> — hech qachon kesishmaydi (temir yo'l relslari). Belgisi: a ∥ b.</li><li><b>Kesishuvchi</b> — bitta umumiy nuqtaga ega.</li><li><b>Perpendikulyar</b> — 90° ostida kesishadi (daftar katagining chiziqlari). Belgisi: a ⊥ b.</li></ul>
${N("Uch nuqta orqali har doim ham to'g'ri chiziq o'tkazib bo'lmaydi. Agar o'tsa, ular bir to'g'ri chiziqda yotadi deyiladi.")}`,
quiz:[["Ikki tomonga cheksiz davom etadigan shakl:",["Kesma","Nur","To'g'ri chiziq"],2,"Kesmaning ikki uchi, nurning bitta boshi bor."],["Relslar qanday joylashgan?",["Parallel","Perpendikulyar","Kesishuvchi"],0,"Ular hech qachon kesishmaydi."],["Ikki nuqta orqali nechta to'g'ri chiziq o'tadi?",["Bitta","Ikkita","Cheksiz"],0,"Faqat bitta."]]},

burchaklar:{html:`<p><b>Burchak</b> — bitta nuqtadan chiqqan ikki nur hosil qilgan shakl. Nuqta burchak <b>uchi</b>, nurlar uning <b>tomonlari</b> deyiladi. Burchak <b>gradus</b>larda (°) o'lchanadi; to'liq aylanish — 360°.</p>
<div class="tool two"><div class="fig" style="min-height:300px"><svg id="ang" viewBox="0 0 280 280" role="img" aria-label="Burchak"></svg></div>
<div class="ctrl"><label for="av">Burchak kattaligi <output id="avo"></output></label><input type="range" id="av" min="0" max="360" value="60"><div class="row">${[30,90,135,180,270,360].map(x=>`<button class="ghost" data-a="${x}">${x}°</button>`).join("")}</div><div class="big" id="aname" style="font-size:38px"></div><p id="adesc" style="margin:0"></p></div></div>
<h2>Burchak turlari</h2><table class="mt" style="width:100%;max-width:640px"><tr><th>Turi</th><th>Kattaligi</th></tr><tr><td>O'tkir</td><td>0° dan 90° gacha</td></tr><tr><td>To'g'ri</td><td>aynan 90°</td></tr><tr><td>O'tmas</td><td>90° dan 180° gacha</td></tr><tr><td>Yoyiq</td><td>aynan 180°</td></tr><tr><td>Refleks</td><td>180° dan 360° gacha</td></tr><tr><td>To'liq</td><td>360°</td></tr></table>
<h2>Muhim qoidalar</h2><ul><li>Uchburchak burchaklari yig'indisi doim <b>180°</b>.</li><li>To'rtburchak burchaklari yig'indisi <b>360°</b>.</li><li>Qo'shni burchaklar yig'indisi 180°, vertikal burchaklar o'zaro teng.</li></ul>
${E("Uchburchakning ikki burchagi 50° va 70°. Uchinchisi: 180° − 50° − 70° = 60°.")}`,
quiz:[["120° qanday burchak?",["O'tkir","O'tmas","Yoyiq"],1,"90° dan katta, 180° dan kichik — o'tmas."],["Uchburchak burchaklari yig'indisi:",["90°","180°","360°"],1,"Har qanday uchburchakda 180°."],["Soat 3:00 da strelkalar orasidagi burchak:",["90°","45°","180°"],0,"Soat yuzi 12 bo'lakka bo'lingan, har biri 30°. 3 × 30° = 90°."]],
init(){const up=()=>{const a=+$("#av").value,c=140,R=118,r=42,rad=a*Math.PI/180,ex=c+R*Math.cos(rad),ey=c-R*Math.sin(rad);let arc="";
 if(a>=360)arc=`<circle cx="${c}" cy="${c}" r="${r}" fill="var(--y)" fill-opacity=".3" stroke="var(--y)" stroke-width="3"/>`;else if(a>0)arc=a===90?`<path d="M${c+24},${c} L${c+24},${c-24} L${c},${c-24}" fill="var(--y)" fill-opacity=".3" stroke="var(--y)" stroke-width="3"/>`:`<path d="M${c},${c} L${c+r},${c} A${r},${r} 0 ${a>180?1:0} 0 ${c+r*Math.cos(rad)},${c-r*Math.sin(rad)} Z" fill="var(--y)" fill-opacity=".3" stroke="var(--y)" stroke-width="3"/>`;
 $("#ang").innerHTML=arc+`<line x1="${c}" y1="${c}" x2="${c+R}" y2="${c}" stroke="var(--b)" stroke-width="5" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${ex}" y2="${ey}" stroke="var(--p)" stroke-width="5" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="6" fill="var(--ink)"/>`;
 const T=a===0?["Nol burchak","Ikki nur ustma-ust tushgan."]:a<90?["O'tkir burchak","To'g'ri burchakdan kichik — qaychining ochilgan tig'lari kabi."]:a===90?["To'g'ri burchak","Daftar varag'ining burchagi kabi. Kichik kvadrat bilan belgilanadi."]:a<180?["O'tmas burchak","To'g'ri burchakdan katta, yoyiqdan kichik."]:a===180?["Yoyiq burchak","Ikki nur bitta to'g'ri chiziq hosil qiladi."]:a<360?["Refleks burchak","Yoyiq burchakdan katta."]:["To'liq burchak","Nur to'liq bir marta aylandi."];
 $("#avo").textContent=a+"°";$("#aname").textContent=T[0];$("#adesc").textContent=T[1]};$("#av").oninput=up;document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{$("#av").value=b.dataset.a;up()});up()}},

simmetriya:{html:`<p>Shakl <b>simmetrik</b> bo'lsa, uning bir yarmi ikkinchisining ko'zgudagi aksi bo'ladi. Simmetriyani tabiatda (kapalak, barg), me'morchilikda (Registon maydoni, Samarqanddagi koshinlar) va harflarda ko'ramiz.</p>
<h2>Simmetriya turlari</h2><ul><li><b>O'q simmetriyasi</b> — shaklni chiziq bo'ylab buklasak, yarmlari ustma-ust tushadi. Kvadratda 4 ta, doirada cheksiz ko'p simmetriya o'qi bor.</li><li><b>Markaziy simmetriya</b> — shaklni markaz atrofida 180° aylantirsak, o'ziga o'tadi (S, Z, N harflari).</li><li><b>Aylanma simmetriya</b> — 360° dan kichik burchakka aylantirganda ham o'ziga o'tadi. Muntazam oltiburchak 60° burilishda o'ziga o'tadi.</li></ul>
<svg class="ill" viewBox="0 0 640 170" role="img" aria-label="Simmetriya misollari"><g fill="none" stroke-width="3"><path d="M110 20 L60 150 L160 150 Z" stroke="var(--g)"/><line x1="110" y1="10" x2="110" y2="160" stroke="var(--y)" stroke-dasharray="6 6"/><rect x="250" y="35" width="110" height="110" stroke="var(--b)"/><line x1="305" y1="25" x2="305" y2="155" stroke="var(--y)" stroke-dasharray="6 6"/><line x1="240" y1="90" x2="370" y2="90" stroke="var(--y)" stroke-dasharray="6 6"/><line x1="245" y1="30" x2="365" y2="150" stroke="var(--y)" stroke-dasharray="6 6"/><line x1="365" y1="30" x2="245" y2="150" stroke="var(--y)" stroke-dasharray="6 6"/><path d="M520 25 L577 58 L577 122 L520 155 L463 122 L463 58 Z" stroke="var(--p)"/><circle cx="520" cy="90" r="5" fill="var(--y)" stroke="none"/></g></svg>
<h2>Harflar simmetriyasi</h2><p>So'z yozing: qaysi harflarda vertikal (|) yoki gorizontal (—) simmetriya o'qi borligini ko'ring.</p>${TOOL}`,
tool:{in:[["s","So'z (lotin harflari)","MATEMATIKA","text"]],out:v=>{const V="AHIMOTUVWXY",H="BCDEHIKOX",s=String(v.s).toUpperCase().replace(/[^A-Z]/g,"").slice(0,20);if(!s)return"Lotin harflarida so'z yozing.";return`<div class="row">${s.split("").map(c=>`<span style="display:inline-grid;place-items:center;width:62px;border:2px solid ${V.includes(c)||H.includes(c)?"var(--g)":"var(--line)"};border-radius:10px;padding:4px"><span style="font:34px 'Patrick Hand',cursive">${c}</span><small>${V.includes(c)?"|":""}${H.includes(c)?" —":""}${!V.includes(c)&&!H.includes(c)?"yo'q":""}</small></span>`).join("")}</div><p>${s.split("").every(c=>V.includes(c))?"Butun so'z vertikal o'qqa nisbatan simmetrik harflardan iborat!":""}</p>`}},
quiz:[["Kvadratning nechta simmetriya o'qi bor?",["2","4","1"],1,"2 ta o'rta chiziq va 2 ta diagonal."],["Qaysi harfda vertikal simmetriya o'qi bor?",["F","A","R"],1,"A ni vertikal buklasak, yarmlari ustma-ust tushadi."],["Doirada nechta simmetriya o'qi bor?",["4","8","Cheksiz"],2,"Markazdan o'tgan har qanday chiziq — simmetriya o'qi."]]},

uchburchak:{html:`<p><b>Uchburchak</b> — uchta tomon va uchta burchakka ega eng oddiy ko'pburchak. U juda mustahkam shakl, shuning uchun ko'priklar va minoralar uchburchaklardan quriladi.</p>
<h2>Tomonlari bo'yicha turlari</h2><ul><li><b>Teng tomonli</b> — uchala tomon teng, har bir burchak 60°.</li><li><b>Teng yonli</b> — ikki tomoni teng, asosidagi burchaklar ham teng.</li><li><b>Turli tomonli</b> — hamma tomonlari har xil.</li></ul>
<h2>Burchaklari bo'yicha turlari</h2><p><b>O'tkir burchakli</b> (hamma burchak &lt; 90°), <b>to'g'ri burchakli</b> (bitta burchak 90°), <b>o'tmas burchakli</b> (bitta burchak &gt; 90°).</p>
<h2>Asosiy qoidalar</h2><ul><li>Burchaklar yig'indisi <b>180°</b>.</li><li><b>Uchburchak tengsizligi:</b> istalgan ikki tomon yig'indisi uchinchisidan katta. 2, 3 va 10 sm tayoqchalardan uchburchak yasab bo'lmaydi!</li><li>Yuza: <b>S = a × h ÷ 2</b> (asos × balandlik ÷ 2).</li><li>Uch tomon ma'lum bo'lsa — <b>Geron formulasi</b>: S = √(p(p − a)(p − b)(p − c)), p — yarim perimetr.</li></ul>
<h2>Uch tomonni kiriting</h2>${TOOL}`,
tool:{in:[["a","a tomon",5],["b","b tomon",6],["c","c tomon",7]],out:v=>{const{a,b,c}=v;if(a<=0||b<=0||c<=0)return"Tomonlar musbat bo'lsin.";if(a+b<=c||a+c<=b||b+c<=a)return`<div class="big" style="font-size:32px">Bunday uchburchak yo'q</div><p>Uchburchak tengsizligi buzilgan: eng uzun tomon qolgan ikkitasi yig'indisidan kichik bo'lishi kerak.</p>`;
 const p=(a+b+c)/2,S=Math.sqrt(p*(p-a)*(p-b)*(p-c)),A=Math.acos((b*b+c*c-a*a)/(2*b*c))*180/Math.PI,B=Math.acos((a*a+c*c-b*b)/(2*a*c))*180/Math.PI,C=180-A-B,mx=Math.max(A,B,C),side=a===b&&b===c?"teng tomonli":a===b||b===c||a===c?"teng yonli":"turli tomonli",ang=Math.abs(mx-90)<0.01?"to'g'ri burchakli":mx>90?"o'tmas burchakli":"o'tkir burchakli";
 return`<div class="big" style="font-size:34px">${side}, ${ang}</div><div class="stats"><div>Perimetr<b>${fmt(a+b+c)}</b></div><div>Yuza<b>${fmt(S,3)}</b></div><div>Burchaklar<b style="font-size:22px">${fmt(A,1)}°, ${fmt(B,1)}°, ${fmt(C,1)}°</b></div></div>`}},
quiz:[["Uchburchak burchaklari 90° va 30°. Uchinchisi?",["60°","90°","120°"],0,"180 − 90 − 30 = 60."],["Qaysi tomonlardan uchburchak yasab bo'lmaydi?",["3, 4, 5","2, 2, 3","1, 2, 4"],2,"1 + 2 = 3 < 4."],["Asosi 10, balandligi 6 bo'lgan uchburchak yuzasi:",["60","30","16"],1,"10 × 6 ÷ 2 = 30."]]},

pifagor:{html:`<p>To'g'ri burchakli uchburchakda to'g'ri burchak qarshisidagi eng uzun tomon — <b>gipotenuza</b> (c), qolgan ikki tomon — <b>katetlar</b> (a va b). Pifagor teoremasi ular orasidagi ajoyib bog'lanishni aytadi:</p><p class="formula">a² + b² = c²</p>
<p>Ya'ni katetlarga qurilgan ikki kvadratning yuzalari yig'indisi gipotenuzaga qurilgan kvadrat yuzasiga teng. Katetlarni o'zgartirib ko'ring:</p>
<div class="tool two"><div class="fig" style="min-height:380px"><svg id="pf" role="img" aria-label="Pifagor kvadratlari"></svg></div>
<div class="ctrl"><label for="pa2">a (katet) <output id="pao"></output></label><input type="range" id="pa2" min="1" max="12" value="3"><label for="pb2">b (katet) <output id="pbo"></output></label><input type="range" id="pb2" min="1" max="12" value="4"><div class="big" id="pres2" style="font-size:36px"></div><p id="ptr" style="margin:0;font-weight:800"></p></div></div>
<h2>Gipotenuzani topish</h2>${E("a = 6, b = 8. c² = 36 + 64 = 100, demak c = 10.")}
<h2>Katetni topish</h2>${E("5 metrli narvon devorga suyalgan, pastki uchi devordan 3 m uzoqda. Narvon qancha balandlikka yetadi? b² = 25 − 9 = 16, b = 4 m.")}
<h2>Pifagor uchliklari</h2><p>Teoremani butun sonlarda qanoatlantiradigan uchliklar: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 6-8-10. Qadimda quruvchilar 3, 4 va 5 bo'lakli arqon bilan to'g'ri burchak yasashgan.</p>
${N("Teorema faqat <b>to'g'ri burchakli</b> uchburchak uchun ishlaydi.")}`,
quiz:[["Katetlar 5 va 12. Gipotenuza?",["13","17","15"],0,"25 + 144 = 169, √169 = 13."],["Gipotenuza qayerda yotadi?",["To'g'ri burchakka yopishgan","To'g'ri burchak qarshisida","Istalgan joyda"],1,"Gipotenuza to'g'ri burchak qarshisidagi eng uzun tomon."],["Qaysi uchlik Pifagor uchligi?",["4-5-6","8-15-17","2-3-4"],1,"64 + 225 = 289 = 17²."]],
init(){const draw=s=>{const Wd=s.clientWidth,H=s.clientHeight;if(!Wd)return;const a=+$("#pa2").value,b=+$("#pb2").value,p=14,minX=-b,maxY=a+b,sx=a+2*b,sy=2*a+b,sc=Math.min((Wd-2*p)/sx,(H-2*p)/sy),ox=(Wd-sx*sc)/2,oy=(H-sy*sc)/2,X=x=>ox+(x-minX)*sc,Y=y=>oy+(maxY-y)*sc;
  const poly=(pts,f)=>`<polygon points="${pts.map(([x,y])=>X(x)+","+Y(y)).join(" ")}" fill="${f}" fill-opacity=".22" stroke="${f}" stroke-width="3"/>`;
  const lab=(x,y,t)=>`<text x="${X(x)}" y="${Y(y)}" text-anchor="middle" dominant-baseline="middle" class="lbl" style="font-size:${Math.max(15,Math.min(22,sc*.9))}px">${t}</text>`;
  const c2=a*a+b*b;let g=poly([[0,0],[a,0],[a,-a],[0,-a]],"var(--b)")+poly([[0,0],[0,b],[-b,b],[-b,0]],"var(--g)")+poly([[a,0],[0,b],[b,a+b],[a+b,a]],"var(--p)");
  g+=`<polygon points="${X(0)},${Y(0)} ${X(a)},${Y(0)} ${X(0)},${Y(b)}" fill="var(--o)" stroke="var(--ink)" stroke-width="2"/>`;
  g+=lab(a/2,-a/2,`a² = ${a*a}`)+lab(-b/2,b/2,`b² = ${b*b}`)+lab((a+b)/2,(a+b)/2,`c² = ${c2}`);s.innerHTML=g};const rd=fig("#pf",draw);
 const up=()=>{const a=+$("#pa2").value,b=+$("#pb2").value,c=Math.sqrt(a*a+b*b);$("#pao").textContent=a;$("#pbo").textContent=b;$("#pres2").textContent=`${a*a} + ${b*b} = ${a*a+b*b}`;$("#ptr").textContent=Number.isInteger(c)?`c = ${c} — bu Pifagor uchligi!`:`c = √${a*a+b*b} ≈ ${fmt(c)}`;rd()};$("#pa2").oninput=$("#pb2").oninput=up;up()}},

tortburchak:{html:`<p><b>To'rtburchak</b> — to'rtta tomon va to'rtta burchakka ega shakl. Burchaklari yig'indisi doim <b>360°</b>.</p>
<table class="mt" style="width:100%;max-width:760px"><tr><th>Shakl</th><th style="text-align:left">Xossalari</th><th>Yuza</th></tr>
<tr><td>Kvadrat</td><td style="text-align:left">4 tomoni teng, 4 burchagi 90°</td><td>a²</td></tr>
<tr><td>To'g'ri to'rtburchak</td><td style="text-align:left">Qarama-qarshi tomonlar teng, burchaklar 90°</td><td>a × b</td></tr>
<tr><td>Parallelogramm</td><td style="text-align:left">Qarama-qarshi tomonlar parallel va teng</td><td>a × h</td></tr>
<tr><td>Romb</td><td style="text-align:left">4 tomoni teng, diagonallari perpendikulyar</td><td>d₁ × d₂ ÷ 2</td></tr>
<tr><td>Trapetsiya</td><td style="text-align:left">Faqat bir juft tomoni parallel</td><td>(a + b) × h ÷ 2</td></tr></table>
${N("Kvadrat — ham romb, ham to'g'ri to'rtburchak! Barcha kvadratlar rombdir, lekin hamma romb kvadrat emas.")}
<h2>Hisoblagich</h2>${TOOL}
${E("Xona 5 m × 4 m. Polga necha kvadrat metr linoleum kerak? 5 × 4 = 20 m². Devor bo'ylab plintus uchun perimetr: 2 × (5 + 4) = 18 m.")}`,
tool:{in:[["s","Shakl","rect",[["sq","Kvadrat (a)"],["rect","To'g'ri to'rtburchak (a, b)"],["par","Parallelogramm (a, b, h)"],["rh","Romb (a, d₁, d₂)"],["tr","Trapetsiya (a, b, h)"]]],["a","a",5],["b","b yoki d₁",4],["h","h yoki d₂",3]],out:v=>{const{a,b,h}=v,r={sq:[4*a,a*a],rect:[2*(a+b),a*b],par:[2*(a+b),a*h],rh:[4*a,b*h/2],tr:[NaN,(a+b)*h/2]}[v.s];return`<div class="stats"><div>Perimetr<b>${v.s==="tr"?"yon tomonlar kerak":fmt(r[0])}</b></div><div>Yuza<b>${fmt(r[1])}</b></div></div>`}},
quiz:[["Qaysi shaklning faqat bir juft tomoni parallel?",["Romb","Trapetsiya","Kvadrat"],1,"Trapetsiyaning asoslari parallel."],["6 × 4 to'g'ri to'rtburchak yuzasi:",["20","24","10"],1,"6 × 4 = 24."],["To'rtburchak burchaklari yig'indisi:",["180°","270°","360°"],2,"Diagonal uni ikki uchburchakka bo'ladi: 2 × 180°."]]},

aylana:{html:`<p><b>Aylana</b> — markazdan bir xil uzoqlikdagi nuqtalar chizig'i. <b>Doira</b> esa aylana bilan chegaralangan tekislik qismi (non yuzasi kabi).</p>
<ul><li><b>Radius (r)</b> — markazdan aylanagacha masofa.</li><li><b>Diametr (d)</b> — markazdan o'tgan eng uzun vatar: d = 2r.</li><li><b>Vatar</b> — aylananing ikki nuqtasini tutashtiruvchi kesma.</li></ul>
<h2>π soni</h2><p>Har qanday aylana uzunligini diametriga bo'lsak, bir xil son chiqadi: <b>π ≈ 3,14159…</b> Uning raqamlari cheksiz va takrorlanmaydi.</p><p class="formula">C = 2πr = πd</p><p class="formula">S = πr²</p>${TOOL}
${E("Velosiped g'ildiragining diametri 70 sm. Bir aylanishda u π × 70 ≈ 220 sm yo'l bosadi. 1 km uchun g'ildirak taxminan 455 marta aylanadi.")}
${N("Uyda tekshiring: likopchani ip bilan o'rab uzunligini o'lchang va diametriga bo'ling — 3 dan sal ortiq chiqadi.")}`,
tool:{in:[["r","Radius r",5,0.5,20,0.5]],plot:{xr:[-22,22],yr:[-22,22],extra:(v,X,Y)=>{const r=Math.abs(X(v.r)-X(0));return`<circle cx="${X(0)}" cy="${Y(0)}" r="${r}" fill="var(--b)" fill-opacity=".18" stroke="var(--b)" stroke-width="3.5"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(v.r)}" y2="${Y(0)}" stroke="var(--y)" stroke-width="3"/><text class="lbl" x="${(X(0)+X(v.r))/2}" y="${Y(0)-8}" text-anchor="middle">r</text>`}},h:360,
 out:v=>`<div class="stats"><div>Diametr<b>${fmt(2*v.r)}</b></div><div>Aylana uzunligi<b>${fmt(2*Math.PI*v.r)}</b></div><div>Doira yuzasi<b>${fmt(Math.PI*v.r*v.r)}</b></div></div>`},
quiz:[["Radius 3 sm. Diametr?",["6 sm","9 sm","1,5 sm"],0,"d = 2r."],["Radiusi 10 bo'lgan doira yuzasi taxminan:",["31,4","62,8","314"],2,"3,14 × 100."],["π qaysi nisbatga teng?",["Uzunlik ÷ radius","Uzunlik ÷ diametr","Yuza ÷ diametr"],1,"C ÷ d = π."]]},

perimetr:{html:`<p><b>Perimetr</b> — shakl atrofining umumiy uzunligi. Bog' atrofiga to'siq qurmoqchi bo'lsangiz, sizga perimetr kerak.</p>
<p>Ko'pburchak perimetri — barcha tomonlari uzunliklari yig'indisi: P = a + b + c + …</p>
<h2>Formulalar</h2><ul><li>Kvadrat: P = 4a</li><li>To'g'ri to'rtburchak: P = 2(a + b)</li><li>Teng tomonli uchburchak: P = 3a</li><li>Aylana (uzunligi): C = 2πr</li></ul>${TOOL}
${E("Hovli 25 m × 18 m. To'siq uchun 2 × (25 + 18) = 86 m sim kerak. Darvoza 3 m bo'lsa, 83 m.")}
${N("Bir xil perimetrli shakllarning yuzasi har xil bo'lishi mumkin! 20 m perimetrda 9 × 1 to'rtburchak yuzasi 9 m², 5 × 5 kvadratniki esa 25 m².")}`,
tool:{in:[["s","Tomonlar uzunliklari (vergul bilan)","3, 4, 5, 6","text"]],out:v=>{const a=(String(v.s).match(/\d+(?:[.,]\d+)?/g)||[]).map(x=>+x.replace(",","."));if(a.length<3)return"Kamida 3 ta tomon kiriting.";return`<p>${a.map(x=>fmt(x)).join(" + ")}</p><div class="big">P = ${fmt(a.reduce((x,y)=>x+y,0))}</div><p>${a.length}-burchak.</p>`}},
quiz:[["Tomoni 7 sm kvadrat perimetri:",["14 sm","28 sm","49 sm"],1,"4 × 7 = 28."],["5 × 3 to'g'ri to'rtburchak perimetri:",["15","16","8"],1,"2 × (5 + 3) = 16."],["Perimetr qaysi birliklarda o'lchanadi?",["sm","sm²","sm³"],0,"Perimetr — uzunlik."]]},

yuza:{html:`<p><b>Yuza</b> — shakl tekislikda qancha joy egallashi. U <b>kvadrat birliklarda</b> o'lchanadi: 1 sm² — tomoni 1 sm bo'lgan kvadratcha.</p>
<p>To'g'ri to'rtburchak ichiga nechta birlik kvadratcha sig'ishini sanaymiz: qatorlar × ustunlar.</p>${TOOL}
<h2>Asosiy formulalar</h2><table class="mt" style="width:100%;max-width:520px"><tr><th>Shakl</th><th>Yuza</th></tr><tr><td>Kvadrat</td><td>a²</td></tr><tr><td>To'g'ri to'rtburchak</td><td>a × b</td></tr><tr><td>Uchburchak</td><td>a × h ÷ 2</td></tr><tr><td>Parallelogramm</td><td>a × h</td></tr><tr><td>Trapetsiya</td><td>(a + b) × h ÷ 2</td></tr><tr><td>Doira</td><td>πr²</td></tr></table>
<h2>Murakkab shakllar</h2><p>Murakkab shaklni oddiy bo'laklarga ajratib, yuzalarini qo'shamiz yoki kattasidan kichigini ayiramiz.</p>
${E("L shaklidagi xona: 6 × 4 to'rtburchakdan 2 × 2 burchak kesilgan. Yuza = 24 − 4 = 20 m².")}`,
tool:{in:[["a","Uzunlik a",6,1,12,1],["b","Eni b",4,1,10,1]],plot:{xr:[0,12.5],yr:[0,10.5],under:(v,X,Y)=>{let g="";for(let i=0;i<v.a;i++)for(let j=0;j<v.b;j++)g+=`<rect x="${X(i)+2}" y="${Y(j+1)+2}" width="${X(1)-X(0)-4}" height="${Y(0)-Y(1)-4}" rx="3" fill="${(i+j)%2?"var(--g)":"var(--y)"}" fill-opacity=".45"/>`;return g+`<rect x="${X(0)}" y="${Y(v.b)}" width="${X(v.a)-X(0)}" height="${Y(0)-Y(v.b)}" fill="none" stroke="var(--ink)" stroke-width="3"/>`}},
 out:v=>`<div class="big">${v.a} × ${v.b} = ${v.a*v.b} kv. birlik</div><p>${v.b} qator, har birida ${v.a} ta kvadratcha.</p>`},
quiz:[["8 × 5 to'g'ri to'rtburchak yuzasi:",["13","26","40"],2,"8 × 5 = 40."],["Yuza qaysi birlikda o'lchanadi?",["m","m²","m³"],1,"Kvadrat birliklarda."],["Asosi 8, balandligi 5 uchburchak yuzasi:",["40","20","13"],1,"8 × 5 ÷ 2 = 20."]]},

hajm:{html:`<p><b>Hajm</b> — jism fazoda qancha joy egallashi. U <b>kub birliklarda</b> o'lchanadi: 1 sm³ — qirrasi 1 sm bo'lgan kubik.</p>
<p>To'g'ri burchakli parallelepiped (quti) ichiga nechta birlik kub sig'ishini topish uchun: uzunlik × en × balandlik.</p>
<table class="mt" style="width:100%;max-width:560px"><tr><th>Jism</th><th>Hajm</th></tr><tr><td>Kub</td><td>a³</td></tr><tr><td>Parallelepiped</td><td>a × b × c</td></tr><tr><td>Silindr</td><td>πr²h</td></tr><tr><td>Konus</td><td>πr²h ÷ 3</td></tr><tr><td>Shar</td><td>4πr³ ÷ 3</td></tr></table>${TOOL}
${E("Akvarium 50 × 30 × 40 sm. Hajmi 60 000 sm³ = 60 litr (1 litr = 1 000 sm³).")}
${N("Konus hajmi xuddi shunday asos va balandlikdagi silindr hajmining roppa-rosa uchdan biri.")}`,
tool:{in:[["s","Jism","box",[["cube","Kub (a)"],["box","Parallelepiped (a, b, c)"],["cyl","Silindr (r, h)"],["cone","Konus (r, h)"],["sph","Shar (r)"]]],["a","a yoki r",50],["b","b yoki h",30],["c","c",40]],out:v=>{const{a,b,c}=v,V={cube:a**3,box:a*b*c,cyl:Math.PI*a*a*b,cone:Math.PI*a*a*b/3,sph:4/3*Math.PI*a**3}[v.s];return`<div class="big">V = ${fmt(V)}</div><p>Agar o'lchamlar sm da bo'lsa: ${fmt(V/1000,3)} litr.</p>`}},
quiz:[["Qirrasi 3 sm kub hajmi:",["9 sm³","27 sm³","12 sm³"],1,"3 × 3 × 3 = 27."],["1 litr necha sm³?",["100","1 000","10"],1,"1 l = 1 dm³ = 1 000 sm³."],["2 × 3 × 4 quti hajmi:",["24","9","20"],0,"2 × 3 × 4 = 24."]]},

koordinata:{html:`<p><b>Koordinatalar tekisligi</b> ikki perpendikulyar son o'qidan iborat: gorizontal <b>x o'qi</b> (abssissa) va vertikal <b>y o'qi</b> (ordinata). Ular kesishgan nuqta — <b>koordinata boshi</b> O(0; 0).</p>
<p>Har bir nuqta ikki son bilan aniqlanadi: A(3; 2) — x bo'yicha 3 qadam o'ngga, y bo'yicha 2 qadam yuqoriga. Avval x, keyin y!</p>
<h2>Choraklar</h2><p>O'qlar tekislikni 4 ta chorakka bo'ladi: I (+; +), II (−; +), III (−; −), IV (+; −).</p>${TOOL}
<p class="formula">AB = √((x₂ − x₁)² + (y₂ − y₁)²)</p><p>Bu formula — <a href="#pifagor">Pifagor teoremasi</a>ning o'zi!</p>
${N("Koordinatalar xaritada (kenglik va uzunlik), shaxmatda (e4) va kompyuter o'yinlarida ishlatiladi.")}`,
tool:{in:[["x1","A: x₁",-3,-8,8,1],["y1","A: y₁",2,-8,8,1],["x2","B: x₂",4,-8,8,1],["y2","B: y₂",-1,-8,8,1]],plot:{xr:[-9,9],yr:[-9,9],extra:(v,X,Y)=>`<line x1="${X(v.x1)}" y1="${Y(v.y1)}" x2="${X(v.x2)}" y2="${Y(v.y2)}" stroke="var(--y)" stroke-width="3" stroke-dasharray="8 6"/>`+pt(X,Y,v.x1,v.y1,"var(--p)",`A(${v.x1}; ${v.y1})`)+pt(X,Y,v.x2,v.y2,"var(--b)",`B(${v.x2}; ${v.y2})`)},
 out:v=>{const q=(x,y)=>!x||!y?"o'q ustida":x>0?(y>0?"I chorak":"IV chorak"):(y>0?"II chorak":"III chorak");return`<p>A — ${q(v.x1,v.y1)}, B — ${q(v.x2,v.y2)}</p><div class="stats"><div>Masofa AB<b>${fmt(Math.hypot(v.x2-v.x1,v.y2-v.y1),3)}</b></div><div>O'rta nuqta<b style="font-size:24px">(${fmt((v.x1+v.x2)/2)}; ${fmt((v.y1+v.y2)/2)})</b></div></div>`}},
quiz:[["(−2; 5) nuqta qaysi chorakda?",["I","II","III"],1,"x manfiy, y musbat — II chorak."],["(0; 0) nuqta nima deyiladi?",["Koordinata boshi","Markaz","Chorak"],0,"O nuqta — koordinata boshi."],["(0; 0) va (3; 4) orasidagi masofa:",["7","5","12"],1,"√(9 + 16) = 5."]]},

trigonometriya:{html:`<p><b>Trigonometriya</b> — uchburchak tomonlari va burchaklari orasidagi bog'lanishlar haqidagi fan. Uning yordamida daraxt yoki minora balandligini tepasiga chiqmasdan o'lchash mumkin.</p>
<h2>To'g'ri burchakli uchburchakda</h2><ul><li><b>sin α</b> = qarshi katet ÷ gipotenuza</li><li><b>cos α</b> = yopishgan katet ÷ gipotenuza</li><li><b>tg α</b> = qarshi katet ÷ yopishgan katet</li></ul>
<table class="mt"><tr><th>α</th><th>30°</th><th>45°</th><th>60°</th></tr><tr><th>sin</th><td>½</td><td>√2/2</td><td>√3/2</td></tr><tr><th>cos</th><td>√3/2</td><td>√2/2</td><td>½</td></tr><tr><th>tg</th><td>√3/3</td><td>1</td><td>√3</td></tr></table>
<h2>Birlik aylana</h2><p>Radiusi 1 bo'lgan aylanada burchak nuri aylanani kesgan nuqtaning koordinatalari: x = cos α, y = sin α.</p>${TOOL}
${E("Daraxtdan 20 m uzoqda turib, uchiga 35° burchak ostida qaraysiz. Balandlik ≈ 20 × tg 35° ≈ 20 × 0,7 = 14 m.")}
${N("Asosiy ayniyat: sin²α + cos²α = 1. Bu birlik aylanadagi Pifagor teoremasi.")}`,
tool:{in:[["a","Burchak α (°)",35,0,360,1]],plot:{xr:[-1.5,1.5],yr:[-1.5,1.5],extra:(v,X,Y)=>{const r=v.a*Math.PI/180,c=Math.cos(r),s=Math.sin(r),R=Math.abs(X(1)-X(0));return`<circle cx="${X(0)}" cy="${Y(0)}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-opacity=".6"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(c)}" y2="${Y(s)}" stroke="var(--y)" stroke-width="3.5"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(c)}" y2="${Y(0)}" stroke="var(--b)" stroke-width="5"/><line x1="${X(c)}" y1="${Y(0)}" x2="${X(c)}" y2="${Y(s)}" stroke="var(--p)" stroke-width="5"/>`+pt(X,Y,c,s,"var(--y)")}},h:360,
 out:v=>{const r=v.a*Math.PI/180;return`<div class="stats"><div><span style="color:var(--p)">sin α</span><b>${fmt(Math.sin(r),4)}</b></div><div><span style="color:var(--b)">cos α</span><b>${fmt(Math.cos(r),4)}</b></div><div>tg α<b>${Math.abs(Math.cos(r))<1e-9?"mavjud emas":fmt(Math.tan(r),4)}</b></div></div>`}},
quiz:[["sin 30° = ?",["½","√3/2","1"],0,"Jadvaldan: ½."],["tg 45° = ?",["0","1","√2"],1,"Katetlar teng, nisbat 1."],["sin²α + cos²α = ?",["0","2","1"],2,"Asosiy trigonometrik ayniyat."]]},

uzunlik:{html:`<p>Uzunlik — ikki nuqta orasidagi masofa. Uni metr va undan hosil bo'lgan birliklarda o'lchaymiz.</p>
<table class="mt" style="width:100%;max-width:520px"><tr><th>Birlik</th><th>Bog'lanish</th><th>Misol</th></tr><tr><td>1 sm</td><td>10 mm</td><td>Barmoq eni</td></tr><tr><td>1 dm</td><td>10 sm</td><td>Kaft eni</td></tr><tr><td>1 m</td><td>100 sm</td><td>Katta qadam</td></tr><tr><td>1 km</td><td>1 000 m</td><td>12–15 daqiqalik yo'l</td></tr></table>
<h2>Aylantirish qoidasi</h2><p>Katta birlikdan kichigiga — <b>ko'paytiramiz</b> (3 m = 300 sm). Kichigidan kattasiga — <b>bo'lamiz</b> (2 500 m = 2,5 km).</p>${TOOL}
${N("Inglizcha birliklar ham uchraydi: 1 dyuym = 2,54 sm (televizor diagonali), 1 fut ≈ 30,5 sm, 1 mil ≈ 1,6 km.")}`,
tool:conv([["mm",0.001,"millimetr"],["sm",0.01,"santimetr"],["dm",0.1,"detsimetr"],["m",1,"metr"],["km",1000,"kilometr"],["dyuym",0.0254,"dyuym"],["mil",1609.344,"mil"]],2.5,"km","m"),
quiz:[["4 m necha sm?",["40","400","4 000"],1,"4 × 100."],["3 500 m necha km?",["35","3,5","0,35"],1,"3 500 ÷ 1 000."],["1 sm necha mm?",["10","100","1"],0,"1 sm = 10 mm."]]},

massa:{html:`<p><b>Massa</b> — jismdagi modda miqdori. Kundalik hayotda uni «og'irlik» deymiz va tarozida o'lchaymiz.</p>
<table class="mt" style="width:100%;max-width:520px"><tr><th>Birlik</th><th>Bog'lanish</th><th>Misol</th></tr><tr><td>1 g</td><td>1 000 mg</td><td>Qog'oz qisqich</td></tr><tr><td>1 kg</td><td>1 000 g</td><td>Bir litr suv</td></tr><tr><td>1 s (sentner)</td><td>100 kg</td><td>Ikki qop un</td></tr><tr><td>1 t (tonna)</td><td>1 000 kg</td><td>Kichik avtomobil</td></tr></table>${TOOL}
${E("Bozordan 1,5 kg pomidor, 800 g bodring va 2 kg kartoshka oldingiz. Jami: 1 500 + 800 + 2 000 = 4 300 g = 4,3 kg.")}
${N("Bir xil hajmdagi narsalar massasi har xil: bir chelak paxta bir chelak qumdan ancha yengil.")}`,
tool:conv([["mg",0.000001,"milligramm"],["g",0.001,"gramm"],["kg",1,"kilogramm"],["s",100,"sentner"],["t",1000,"tonna"]],4300,"g","kg"),
quiz:[["2 kg necha gramm?",["200","2 000","20"],1,"2 × 1 000."],["1 tonna necha kg?",["100","1 000","10 000"],1,"1 t = 1 000 kg."],["750 g + 1,25 kg = ?",["2 kg","1,325 kg","2,5 kg"],0,"750 + 1 250 = 2 000 g."]]},

sigim:{html:`<p><b>Sig'im</b> — idishga qancha suyuqlik sig'ishi. Asosiy birliklar: <b>litr</b> (l) va <b>millilitr</b> (ml).</p>
<ul><li>1 l = 1 000 ml</li><li>1 l = 1 dm³ (qirrasi 10 sm bo'lgan kub)</li><li>1 ml = 1 sm³</li><li>1 m³ = 1 000 l</li></ul>
${E("Choy qoshig'i ≈ 5 ml, osh qoshig'i ≈ 15 ml, stakan ≈ 200–250 ml, chelak ≈ 10 l.")}${TOOL}
${E("Qozonga 3 l suv kerak. Qo'lingizda 250 ml lik stakan bor. 3 000 ÷ 250 = 12 stakan.")}
${N("Toza suvning 1 litri taxminan 1 kg tortadi. Shuning uchun 1 m³ suv ≈ 1 tonna.")}`,
tool:conv([["ml",0.001,"millilitr"],["l",1,"litr"],["dm³",1,"kub detsimetr"],["m³",1000,"kub metr"],["stakan",0.25,"stakan (250 ml)"]],3,"l","stakan"),
quiz:[["2,5 l necha ml?",["250","2 500","25"],1,"2,5 × 1 000."],["1 m³ necha litr?",["100","1 000","10"],1,"1 m³ = 1 000 dm³ = 1 000 l."],["500 ml + 750 ml = ?",["1,25 l","12,5 l","1,5 l"],0,"1 250 ml = 1,25 l."]]},

vaqt:{html:`<p>Vaqt o'nlik sanoq bilan emas, balki 60 lik va 24 lik bilan o'lchanadi. Bu qadimgi Bobil astronomlaridan qolgan.</p>
<table class="mt" style="width:100%;max-width:460px"><tr><td>1 daqiqa</td><td>60 soniya</td></tr><tr><td>1 soat</td><td>60 daqiqa</td></tr><tr><td>1 sutka</td><td>24 soat</td></tr><tr><td>1 hafta</td><td>7 sutka</td></tr><tr><td>1 yil</td><td>365 (kabisada 366) sutka</td></tr></table>
<h2>Soatni o'qish</h2><p>Kichik strelka soatni, katta strelka daqiqani ko'rsatadi. Katta strelka bir to'liq aylanganda (60 daqiqa) kichigi bitta raqamga siljiydi.</p>
<h2>Vaqt oralig'ini hisoblash</h2>${TOOL}
${E("Dars 8:30 da boshlanib, 45 daqiqa davom etdi. Tanaffus 10 daqiqa. Ikkinchi dars 8:30 + 0:45 + 0:10 = 9:25 da boshlanadi.")}
${N("Ehtiyot bo'ling: 1,5 soat — bu 1 soat 50 daqiqa emas, 1 soat 30 daqiqa!")}`,
tool:{in:[["h","Boshlanish: soat",8,0,23,1],["m","Boshlanish: daqiqa",30,0,59,5],["d","Davomiylik (daqiqa)",95]],out:v=>{const t=((v.h*60+v.m+Math.round(v.d))%1440+1440)%1440,H=Math.floor(t/60),M=t%60,p=n=>String(n).padStart(2,"0"),ang=(M*6-90)*Math.PI/180,ah=((H%12)*30+M/2-90)*Math.PI/180;
 return`<div class="row" style="gap:20px"><svg viewBox="0 0 120 120" style="width:120px" role="img" aria-label="Soat"><circle cx="60" cy="60" r="54" fill="none" stroke="var(--ink)" stroke-width="3"/>${[...Array(12)].map((_,i)=>{const a=(i*30-90)*Math.PI/180;return`<text x="${60+43*Math.cos(a)}" y="${64+43*Math.sin(a)}" text-anchor="middle" font-size="12" fill="var(--mute)">${i||12}</text>`}).join("")}<line x1="60" y1="60" x2="${60+28*Math.cos(ah)}" y2="${60+28*Math.sin(ah)}" stroke="var(--y)" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="${60+40*Math.cos(ang)}" y2="${60+40*Math.sin(ang)}" stroke="var(--b)" stroke-width="3" stroke-linecap="round"/></svg>
 <div><p style="margin:0">${p(v.h)}:${p(v.m)} + ${Math.floor(v.d/60)} soat ${Math.round(v.d)%60} daqiqa</p><div class="big">= ${p(H)}:${p(M)}</div></div></div>`}},
quiz:[["2 soat necha daqiqa?",["120","200","60"],0,"2 × 60."],["9:40 + 35 daqiqa = ?",["10:15","9:75","10:05"],0,"40 + 35 = 75 daqiqa = 1 soat 15 daqiqa."],["1 sutkada necha soat?",["12","24","60"],1,"Kun va tun birga — 24 soat."]]},

harorat:{html:`<p><b>Harorat</b> — narsa qanchalik issiq yoki sovuqligi. U termometr bilan o'lchanadi.</p>
<ul><li><b>Selsiy (°C)</b> — bizda ishlatiladi. Suv 0 °C da muzlaydi, 100 °C da qaynaydi.</li><li><b>Farengeyt (°F)</b> — AQShda ishlatiladi. Suv 32 °F da muzlaydi, 212 °F da qaynaydi.</li><li><b>Kelvin (K)</b> — fizikada. 0 K — eng past mumkin bo'lgan harorat (−273,15 °C).</li></ul>
<p class="formula">°F = °C × 9/5 + 32</p><p class="formula">K = °C + 273,15</p>${TOOL}
${E("Toshkentda yozda +40 °C bo'ladi. Farengeytda: 40 × 9 ÷ 5 + 32 = 104 °F.")}
${N("Inson tanasining normal harorati ≈ 36,6 °C. 37 °C dan oshsa — isitma.")}`,
tool:{in:[["c","Selsiy (°C)",36.6,-50,120,0.1]],out:v=>`<div class="stats"><div>Selsiy<b>${fmt(v.c,1)} °C</b></div><div>Farengeyt<b>${fmt(v.c*9/5+32,1)} °F</b></div><div>Kelvin<b>${fmt(v.c+273.15,2)} K</b></div></div><p>${v.c<=0?"Suv muzlaydi.":v.c>=100?"Suv qaynaydi.":v.c>=37.1?"Odam uchun isitma.":v.c>=35&&v.c<=37?"Normal tana harorati atrofida.":""}</p>`},
quiz:[["Suv necha °C da qaynaydi?",["0","100","212"],1,"Dengiz sathida 100 °C."],["0 °C necha °F?",["0","32","100"],1,"0 × 9/5 + 32 = 32."],["Kechasi −3 °C, kunduzi +5 °C. Farq?",["2°","8°","5°"],1,"5 − (−3) = 8."]]},

aylantirish:{html:`<p>Ba'zi birliklar ikki yoki uch o'lchamli bo'ladi. Ularni aylantirishda oddiy uzunlik nisbatini kvadratga yoki kubga ko'tarish kerak.</p>
<h2>Yuza birliklari</h2><p>1 m = 100 sm bo'lgani uchun 1 m² = 100 × 100 = <b>10 000 sm²</b>. Yer maydonlari uchun mahalliy birliklar ham bor:</p>
<ul><li><b>1 sotix</b> = 100 m² (10 m × 10 m)</li><li><b>1 gektar (ga)</b> = 10 000 m² = 100 sotix</li><li><b>1 km²</b> = 100 ga</li></ul>
<h2>Tezlik birliklari</h2><p>1 km/soat = 1 000 m ÷ 3 600 s ≈ 0,278 m/s. Teskarisi: 1 m/s = 3,6 km/soat.</p>${E("Yugurish rekordchisi ≈ 10 m/s tezlikda yuguradi. Bu 10 × 3,6 = 36 km/soat.")}${TOOL}
${N("Qisqa yo'l: m/s → km/soat uchun 3,6 ga ko'paytiring, aksincha — 3,6 ga bo'ling.")}`,
tool:{in:[["k","Tur","area",[["area","Yuza"],["speed","Tezlik"]]],["v","Qiymat",6],["f","Qaysi birlikdan","sotix",[["m²","m²"],["sotix","sotix"],["ga","gektar"],["km²","km²"],["km/soat","km/soat"],["m/s","m/s"]]]],out:v=>{const A={"m²":1,sotix:100,ga:10000,"km²":1e6},S={"km/soat":1/3.6,"m/s":1};const T=v.k==="area"?A:S;if(!(v.f in T))return`Bu birlik «${v.k==="area"?"Yuza":"Tezlik"}» turiga mos emas. Boshqa birlikni tanlang.`;const base=v.v*T[v.f];return`<table class="mt">${Object.entries(T).map(([u,f])=>`<tr><td style="text-align:right">${fmt(base/f,4)}</td><td style="text-align:left">${u}</td></tr>`).join("")}</table>`}},
quiz:[["1 m² necha sm²?",["100","1 000","10 000"],2,"100 × 100."],["6 sotix necha m²?",["60","600","6 000"],1,"6 × 100."],["72 km/soat necha m/s?",["20","72","259"],0,"72 ÷ 3,6 = 20."]]}
});
}
