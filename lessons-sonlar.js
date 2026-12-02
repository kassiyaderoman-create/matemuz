/* MatemUz — Sonlar bo'limi darslari */
{
const colOp=(a,b,op)=>{const r=op==="+"?a+b:a-b,w=Math.max(String(a).length,String(b).length,String(r).length),pad=s=>String(s).padStart(w," ");const A=String(a).split("").reverse(),B=String(b).split("").reverse(),mark=Array(w+1).fill(" ");let c=0;
 for(let i=0;i<A.length;i++){const x=+A[i],y=+(B[i]||0);if(op==="+"){c=x+y+c>9?1:0;if(c)mark[i+1]="1"}else{const t=x-y-c;c=t<0?1:0;if(c)mark[i+1]="•"}}
 const top=mark.slice(0,w).reverse().join("");return`<pre class="col"><span class="c">  ${top}</span>\n  ${pad(a)}\n${op} ${pad(b)}\n${"─".repeat(w+2)}\n  ${pad(r)}</pre>`};

Object.assign(L,{
sanash:{html:`<p>Biz o'nlik sanoq sistemasida yashaymiz: bor-yo'g'i <b>10 ta raqam</b> (0, 1, 2, … 9) bilan istalgan sonni yoza olamiz. Sir — raqamning <b>o'rnida</b>. Bitta raqam turgan joyiga qarab har xil qiymat oladi.</p>
<h2>O'rin qiymati</h2><p>3 582 sonida 2 — ikkita <b>birlik</b>, 8 — sakkizta <b>o'nlik</b> (80), 5 — beshta <b>yuzlik</b> (500), 3 — uchta <b>minglik</b> (3 000). Har bir o'ringa chapga siljiganda qiymat 10 baravar ortadi.</p>
${E("3 582 = 3 000 + 500 + 80 + 2. Bunday yozuv sonning <b>xona birliklari yig'indisi</b> deyiladi.")}
<h2>Sonni yozing — biz uni bo'laklaymiz va so'z bilan o'qiymiz</h2>${TOOL}
<h2>Katta sonlarni o'qish</h2><p>Katta sonlarni o'ngdan chapga uch xonadan guruhlab yozamiz: 12 450 000. Har bir guruh o'z nomiga ega: birlar, minglar, millionlar, milliardlar.</p>
${N("Nol ham muhim raqam: 305 va 35 — butunlay boshqa sonlar. 305 da nol «o'nliklar yo'q» degan ma'noni bildiradi.")}`,
tool:{in:[["n","Son",3582]],out:v=>{const n=Math.floor(Math.abs(v.n));if(n>999999999999)return"12 xonadan kichik son kiriting.";const d=String(n).split(""),names=["birlar","o'nlar","yuzlar","minglar","o'n minglar","yuz minglar","millionlar","o'n millionlar","yuz millionlar","milliardlar","o'n milliardlar","yuz milliardlar"];
 const parts=d.map((x,i)=>+x*10**(d.length-1-i)).filter(x=>x);return`<div class="big" style="font-size:38px">${fmt(n,0)}</div><p><b>O'qilishi:</b> ${uzWords(n)}</p><p><b>Yoyilmasi:</b> ${parts.map(x=>fmt(x,0)).join(" + ")||"0"}</p><div class="scroll"><table class="mt"><tr>${d.map((_,i)=>`<th>${names[d.length-1-i]}</th>`).join("")}</tr><tr>${d.map(x=>`<td>${x}</td>`).join("")}</tr></table></div>`}},
quiz:[["4 706 sonida 7 qaysi xonada turibdi?",["O'nlar","Yuzlar","Minglar"],1,"O'ngdan: 6 — birlar, 0 — o'nlar, 7 — yuzlar."],["5 000 + 40 + 3 qaysi son?",["5 403","5 043","543"],1,"Yuzlar yo'q, shuning uchun u yerda 0 turadi: 5 043."],["Eng katta uch xonali son:",["999","1 000","900"],0,"1 000 allaqachon to'rt xonali."]]},

"juft-toq":{html:`<p><b>Juft son</b> — 2 ga qoldiqsiz bo'linadigan son: 0, 2, 4, 6, 8, 10… <b>Toq son</b> — 2 ga bo'linganda 1 qoldiq qoladigan son: 1, 3, 5, 7, 9…</p>
<p>Narsalarni juft-juft qilib terib chiqing: hammasi juftga tushsa — son juft, bittasi yolg'iz qolsa — toq.</p>
<h2>Oxirgi raqam qoidasi</h2><p>Son qanchalik katta bo'lmasin, faqat <b>oxirgi raqamiga</b> qarang: 0, 2, 4, 6, 8 bo'lsa — juft, 1, 3, 5, 7, 9 bo'lsa — toq.</p>${E("7 538 — oxirgi raqami 8, demak juft. 1 000 001 — oxirgi raqami 1, demak toq.")}
${TOOL}
<h2>Qo'shish va ko'paytirish qoidalari</h2><table class="mt"><tr><th>Amal</th><th>Natija</th></tr><tr><td>juft + juft</td><td>juft</td></tr><tr><td>toq + toq</td><td>juft</td></tr><tr><td>juft + toq</td><td>toq</td></tr><tr><td>juft × istalgan son</td><td>juft</td></tr><tr><td>toq × toq</td><td>toq</td></tr></table>
${N("0 — juft son! U 2 ga qoldiqsiz bo'linadi: 0 ÷ 2 = 0.")}`,
tool:{in:[["n","Son",7538]],out:v=>{const n=Math.floor(Math.abs(v.n)),j=n%2===0;return`<div class="big">${j?"Juft":"Toq"}</div><p>Oxirgi raqam: <b>${n%10}</b>. ${fmt(n,0)} ÷ 2 = ${fmt(Math.floor(n/2),0)}${j?"":" (qoldiq 1)"}.</p>`}},
quiz:[["Qaysi son toq?",["3 450","7 219","8 006"],1,"Oxirgi raqami 9 — toq."],["toq + toq = ?",["Juft","Toq","Har xil"],0,"Masalan 3 + 5 = 8 — juft."],["0 qanday son?",["Juft","Toq","Hech qaysi"],0,"0 ni 2 ga qoldiqsiz bo'lish mumkin."]]},

qoshish:{html:`<p><b>Qo'shish</b> — ikki yoki undan ko'p sonni birlashtirish. Qo'shilayotgan sonlar <b>qo'shiluvchilar</b>, natija esa <b>yig'indi</b> deyiladi: 5 + 3 = 8.</p>
<h2>Qo'shish xossalari</h2><ul><li><b>O'rin almashtirish:</b> 4 + 7 = 7 + 4.</li><li><b>Guruhlash:</b> (2 + 8) + 5 = 2 + (8 + 5). Qulay juftlarni avval qo'shing: 17 + 26 + 3 = (17 + 3) + 26 = 46.</li><li><b>Nol:</b> 9 + 0 = 9.</li></ul>
<h2>Ustun usulida qo'shish</h2><p>Sonlarni xonasi bo'yicha bir-birining ostiga yozamiz va o'ngdan boshlaymiz. Yig'indi 9 dan oshsa, o'nlikni keyingi xonaga <b>o'tkazamiz</b> (tepaga kichik 1 yoziladi).</p>${TOOL}
${E("458 + 376: birlar 8 + 6 = 14, 4 yozamiz, 1 o'tadi. O'nlar 5 + 7 + 1 = 13, 3 yozamiz, 1 o'tadi. Yuzlar 4 + 3 + 1 = 8. Javob: 834.")}
${N("Og'zaki hisob siri: 38 + 47 ni 38 + 2 + 45 = 40 + 45 = 85 deb hisoblash oson.")}`,
tool:{in:[["a","Birinchi son",458],["b","Ikkinchi son",376]],out:v=>{const a=Math.floor(Math.abs(v.a)),b=Math.floor(Math.abs(v.b));return colOp(a,b,"+")+`<p>Pushti raqamlar — keyingi xonaga o'tgan o'nliklar.</p>`}},
quiz:[["Qo'shishda natija nima deyiladi?",["Ayirma","Yig'indi","Ko'paytma"],1,"Qo'shish natijasi — yig'indi."],["67 + 25 = ?",["82","92","812"],1,"7 + 5 = 12 (2 yoz, 1 o'tadi), 6 + 2 + 1 = 9."],["Qaysi tenglik o'rin almashtirish xossasini ko'rsatadi?",["5 + 9 = 9 + 5","5 + 0 = 5","5 + 9 = 14"],0,"Qo'shiluvchilar o'rni almashsa, yig'indi o'zgarmaydi."]]},

ayirish:{html:`<p><b>Ayirish</b> — bir sondan ikkinchisini olib tashlash. 12 − 5 = 7 da 12 — <b>kamayuvchi</b>, 5 — <b>ayriluvchi</b>, 7 — <b>ayirma</b>.</p>
<h2>Ustun usulida ayirish</h2><p>O'ngdan boshlaymiz. Yuqoridagi raqam pastdagidan kichik bo'lsa, chapdagi xonadan bitta o'nlik <b>qarz olamiz</b>.</p>${TOOL}
${E("523 − 187: birlarda 3 dan 7 ayrilmaydi — o'nlardan qarz olamiz: 13 − 7 = 6. O'nlarda endi 1 qoldi, 8 ayrilmaydi — yuzlardan qarz: 11 − 8 = 3. Yuzlar: 4 − 1 = 3. Javob: 336.")}
<h2>Tekshirish</h2><p>Ayirmaga ayriluvchini qo'shsak, kamayuvchi chiqishi kerak: 336 + 187 = 523. To'g'ri!</p>
${N("Ayirishda o'rin almashtirib bo'lmaydi: 9 − 4 = 5, lekin 4 − 9 = −5 (manfiy son).")}`,
tool:{in:[["a","Kamayuvchi",523],["b","Ayriluvchi",187]],out:v=>{let a=Math.floor(Math.abs(v.a)),b=Math.floor(Math.abs(v.b));if(b>a)return`<p>Ayriluvchi kamayuvchidan katta, natija manfiy: ${fmt(a-b,0)}. <a href="#manfiy">Manfiy sonlar darsi →</a></p>`;return colOp(a,b,"−")+`<p>Nuqta (•) — qarz berilgan xona. Tekshiruv: ${fmt(a-b,0)} + ${fmt(b,0)} = ${fmt(a,0)} ✓</p>`}},
quiz:[["15 − 8 = 7 da 15 nima deyiladi?",["Ayriluvchi","Kamayuvchi","Ayirma"],1,"Kamaytirilayotgan son — kamayuvchi."],["402 − 168 = ?",["234","334","244"],0,"Qarz olib hisoblaymiz: 234. Tekshiruv: 234 + 168 = 402."],["Ayirishni qanday tekshiramiz?",["Ayirma + ayriluvchi","Ayirma − ayriluvchi","Kamayuvchi × 2"],0,"Ayirma + ayriluvchi = kamayuvchi."]]},

bolish:{html:`<p><b>Bo'lish</b> — narsalarni teng guruhlarga taqsimlash. 12 ÷ 3 = 4 da 12 — <b>bo'linuvchi</b>, 3 — <b>bo'luvchi</b>, 4 — <b>bo'linma</b>.</p>
<p>Bo'lish ko'paytirishga teskari amal: 4 × 3 = 12 bo'lgani uchun 12 ÷ 3 = 4. Karra jadvalini bilsangiz, bo'lish oson.</p>
<h2>Qoldiqli bo'lish</h2><p>Har doim ham teng taqsimlab bo'lmaydi. 14 ta konfetni 4 bolaga bo'lsak, har biriga 3 tadan tegadi va 2 ta ortadi: 14 ÷ 4 = 3 (qoldiq 2).</p><p class="formula">bo'linuvchi = bo'luvchi × bo'linma + qoldiq</p>${TOOL}
${N("<b>Nolga bo'lish mumkin emas!</b> 5 ni 0 ta guruhga taqsimlashning ma'nosi yo'q. Lekin 0 ÷ 5 = 0.")}
${E("Avtobusda 45 o'rin bor. 200 o'quvchini tashish uchun nechta avtobus kerak? 200 ÷ 45 = 4 (qoldiq 20). Qolgan 20 kishi ham ketishi kerak, demak 5 ta avtobus.")}`,
tool:{in:[["a","Bo'linuvchi",14],["b","Bo'luvchi",4]],out:v=>{const a=Math.floor(Math.abs(v.a)),b=Math.floor(Math.abs(v.b));if(!b)return"<div class='big'>Nolga bo'lib bo'lmaydi</div>";const q=Math.floor(a/b),r=a%b;return`<div class="big">${fmt(a,0)} ÷ ${fmt(b,0)} = ${fmt(q,0)}${r?` <span style="font-size:.6em">(qoldiq ${r})</span>`:""}</div><p>Tekshiruv: ${fmt(b,0)} × ${fmt(q,0)} + ${r} = ${fmt(a,0)} ✓<br>O'nli kasr ko'rinishida: ${fmt(a/b,4)}</p>`}},
quiz:[["56 ÷ 7 = ?",["6","8","9"],1,"7 × 8 = 56."],["23 ÷ 5 = ?",["4 (qoldiq 3)","5 (qoldiq 2)","4 (qoldiq 2)"],0,"5 × 4 = 20, 23 − 20 = 3."],["Qoldiq bo'luvchidan qanday bo'lishi kerak?",["Katta","Kichik","Teng"],1,"Qoldiq doim bo'luvchidan kichik."]]},

yaxlitlash:{html:`<p><b>Yaxlitlash</b> — sonni unga yaqin «qulay» son bilan almashtirish. Do'konda 49 800 so'mni «taxminan 50 ming» deymiz — bu yaxlitlash.</p>
<h2>Qoida</h2><ol><li>Qaysi xonagacha yaxlitlashni aniqlang.</li><li>Undan keyingi (o'ngdagi) raqamga qarang.</li><li>U <b>0, 1, 2, 3, 4</b> bo'lsa — xona o'zgarmaydi. <b>5, 6, 7, 8, 9</b> bo'lsa — xona bittaga oshadi.</li><li>O'ngdagi raqamlar nolga aylanadi (kasrda tashlab yuboriladi).</li></ol>${TOOL}
${E("3 748 ni yuzlargacha: yuzlar xonasida 7, o'ngida 4 — o'zgarmaydi → 3 700. O'nlargacha: o'nlarda 4, o'ngida 8 — oshadi → 3 750.")}
${E("3,1416 ni yuzdan birlargacha: 3,14 (keyingi raqam 1).")}
${N("Yaxlitlash hisobni tez tekshirishga yordam beradi: 398 × 21 ≈ 400 × 20 = 8 000. Haqiqiy javob 8 358 — taxminga yaqin.")}`,
tool:{in:[["n","Son",3748.56],["p","Qaysi xonagacha",100,[[1000,"Minglar"],[100,"Yuzlar"],[10,"O'nlar"],[1,"Birlar (butun)"],[0.1,"O'ndan birlar"],[0.01,"Yuzdan birlar"]]]],out:v=>{const p=v.p,r=Math.round(v.n/p)*p,d=p<1?String(p).split(".")[1].length:0;return`<div class="big">${fmt(v.n,6)} ≈ ${fmt(r,d)}</div><p>Farqi: ${fmt(Math.abs(v.n-r),6)}</p>`}},
quiz:[["2 650 ni minglargacha yaxlitlang",["2 000","3 000","2 700"],1,"Yuzlar raqami 6 ≥ 5, demak 3 000."],["45 ni o'nlargacha yaxlitlang",["40","50","45"],1,"Birlar 5, demak yuqoriga: 50."],["7,849 ni o'ndan birlargacha",["7,8","7,9","7,85"],0,"Yuzdan birlar raqami 4 < 5: 7,8."]]},

rim:{html:`<p>Qadimgi Rimliklar sonlarni harflar bilan yozishgan. Bugun ham rim raqamlarini soat siferblatlarida, kitob boblarida va asr nomlarida (XXI asr) uchratamiz.</p>
<table class="mt"><tr><th>I</th><th>V</th><th>X</th><th>L</th><th>C</th><th>D</th><th>M</th></tr><tr><td>1</td><td>5</td><td>10</td><td>50</td><td>100</td><td>500</td><td>1000</td></tr></table>
<h2>Qoidalar</h2><ul><li>Katta belgidan keyin kichigi kelsa — <b>qo'shiladi</b>: VI = 5 + 1 = 6, LX = 60.</li><li>Kichik belgi kattasidan oldin kelsa — <b>ayriladi</b>: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.</li><li>Bir belgi ketma-ket 3 martadan ko'p yozilmaydi: 4 = IV, IIII emas.</li></ul>${TOOL}
${E("2026 = MM + XX + VI = MMXXVI.")}
${N("Rim raqamlarida nol yo'q va katta sonlarni yozish noqulay. Shuning uchun hisob-kitobda arab raqamlari g'olib chiqdi.")}`,
tool:{in:[["s","Son yoki rim raqami",2026,"text"]],out:v=>{const s=String(v.s).trim().toUpperCase(),V=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
 if(/^\d+$/.test(s)){let n=+s;if(n<1||n>3999)return"1 dan 3999 gacha son kiriting.";const o=n;let r="",ex=[];for(const[k,c]of V)while(n>=k){r+=c;n-=k;ex.push(c)}return`<div class="big">${o} = ${r}</div><p>${ex.join(" + ")}</p>`}
 if(/^[IVXLCDM]+$/.test(s)){const m={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};let t=0;for(let i=0;i<s.length;i++){const a=m[s[i]],b=m[s[i+1]]||0;t+=a<b?-a:a}let n=t,back="";for(const[k,c]of V)while(n>=k){back+=c;n-=k}return`<div class="big">${s} = ${t}</div>${back!==s?`<p>Diqqat: bu son odatda <b>${back}</b> deb yoziladi.</p>`:""}`}
 return"Arab raqami (masalan 1994) yoki rim raqami (masalan MCMXCIV) kiriting."}},
quiz:[["XIV qaysi son?",["16","14","114"],1,"X = 10, IV = 4."],["90 rim raqamida:",["LXXXX","XC","IC"],1,"10 ni 100 dan ayiramiz: XC."],["MMXXVI qaysi yil?",["2016","2026","2106"],1,"MM = 2000, XX = 20, VI = 6."]]},

kasrlar:{html:`<p>Kasr — bu butun narsaning <b>teng bo'laklari</b>dan bir nechtasi. Non, olma yoki pitsani teng bo'laklarga bo'lsak, har bir bo'lak butunning kasri bo'ladi.</p>
<h2>Surat va maxraj</h2><p>Kasr ikki sondan iborat: chiziq ostidagi <b>maxraj</b> butun nechta teng bo'lakka bo'linganini, chiziq ustidagi <b>surat</b> esa shulardan nechtasini olganimizni bildiradi. ${F(3,4)} — «to'rtdan uch»: 4 bo'lakdan 3 tasi.</p>
<div class="tool two"><div class="fig" style="min-height:300px"><svg id="pz" viewBox="0 0 220 220" role="img" aria-label="Kasr doirasi"></svg></div>
<div class="ctrl"><label for="fd">Maxraj (bo'laklar soni) <output id="fdo">4</output></label><input type="range" id="fd" min="1" max="12" value="4">
<label for="fn">Surat (olingan bo'laklar) <output id="fno">3</output></label><input type="range" id="fn" min="0" max="4" value="3">
<div class="big" id="fbig"></div><div id="ftxt" style="font-weight:700"></div></div></div>
<h2>Teng kasrlar</h2><p>Surat va maxrajni bir xil songa ko'paytirsak yoki bo'lsak, kasrning qiymati o'zgarmaydi: ${F(1,2)} = ${F(2,4)} = ${F(3,6)} = ${F(4,8)}. Pitsani ko'proq bo'lakka kesdik, lekin yeyilgan qism o'sha-o'sha.</p>
<p><b>Qisqartirish</b> — surat va maxrajni ularning eng katta umumiy bo'luvchisiga bo'lish: ${F(6,8)} → ikkalasini 2 ga bo'lamiz → ${F(3,4)}.</p>
<h2>Kasrlarni qo'shish</h2><p>Maxrajlar bir xil bo'lsa, suratlarni qo'shamiz, maxraj o'zgarmaydi:</p>${E(`${F(1,5)} + ${F(2,5)} = ${F(3,5)}. Beshta bo'lakdan avval bittasini, keyin yana ikkitasini oldik — jami uchta.`)}
${N(`<b>Diqqat!</b> Maxrajlar qo'shilmaydi. ${F(1,5)} + ${F(2,5)} hech qachon ${F(3,10)} emas: bo'laklar soni o'zgarmadi, faqat olinganlar ko'paydi.`)}
<p>Maxrajlar har xil bo'lsa, avval kasrlarni <b>umumiy maxraj</b>ga keltiramiz (<a href="#ekub-ekuk">EKUK</a> yordam beradi):</p>${E(`${F(1,2)} + ${F(1,3)}. Umumiy maxraj 6: ${F(1,2)} = ${F(3,6)}, ${F(1,3)} = ${F(2,6)}. Demak ${F(3,6)} + ${F(2,6)} = ${F(5,6)}.`)}
<h2>Ko'paytirish va bo'lish</h2><p>Ko'paytirishda surat suratga, maxraj maxrajga ko'paytiriladi: ${F(2,3)} × ${F(3,5)} = ${F(6,15)} = ${F(2,5)}. Bo'lishda ikkinchi kasr ag'dariladi: ${F(1,2)} ÷ ${F(1,4)} = ${F(1,2)} × ${F(4,1)} = 2.</p>
<h2>Hayotda</h2><p>Retseptda «yarim stakan guruch», soatda «chorak soat» (${F(1,4)} soat = 15 daqiqa), do'konda «yarim kilo» — bularning hammasi kasrlar.</p>`,
quiz:[["Kasrning maxraji nimani bildiradi?",["Olingan bo'laklar soni","Butun nechta teng bo'lakka bo'linganini","Kasrning qiymatini"],1,"Maxraj — chiziq ostidagi son, butun necha bo'lakka bo'linganini ko'rsatadi."],["2/3 ga teng kasrni toping",["4/6","3/4","2/6"],0,"Surat va maxrajni 2 ga ko'paytirdik: 4/6."],["1/4 + 2/4 = ?",["3/8","3/4","2/4"],1,"Maxraj bir xil, suratlarni qo'shamiz: 3/4."]],
init(){const n=$("#fn"),d=$("#fd");const up=()=>{const D=+d.value;n.max=D;if(+n.value>D)n.value=D;const Nn=+n.value;$("#fdo").textContent=D;$("#fno").textContent=Nn;
 let g="";const r=95,c=110;if(D===1)g=`<circle cx="${c}" cy="${c}" r="${r}" fill="${Nn?"var(--o)":"var(--board)"}" stroke="var(--ink)" stroke-width="2"/>`;else for(let i=0;i<D;i++){const a1=i/D*2*Math.PI-Math.PI/2,a2=(i+1)/D*2*Math.PI-Math.PI/2;g+=`<path d="M${c},${c} L${c+r*Math.cos(a1)},${c+r*Math.sin(a1)} A${r},${r} 0 0 1 ${c+r*Math.cos(a2)},${c+r*Math.sin(a2)} Z" fill="${i<Nn?"var(--o)":"var(--board)"}" stroke="var(--ink)" stroke-width="2"/>`}
 $("#pz").innerHTML=g+`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--y)" stroke-width="5"/>`;
 const k=gcd(Nn,D)||1;$("#fbig").innerHTML=F(Nn,D)+(k>1&&Nn?` = ${F(Nn/k,D/k)}`:"");$("#ftxt").textContent=`O'qilishi: «${W[D]}dan ${W[Nn]}» · o'nli kasr: ${fmt(Nn/D,3)} · foiz: ${fmt(Nn/D*100,1)}%`};n.oninput=d.oninput=up;up()}},

"onli-kasrlar":{html:`<p><b>O'nli kasr</b> — maxraji 10, 100, 1000… bo'lgan kasrning qisqa yozuvi. Butun qism va kasr qism <b>vergul</b> bilan ajratiladi: ${F(7,10)} = 0,7; ${F(25,100)} = 0,25.</p>
<h2>Verguldan keyingi xonalar</h2><table class="mt"><tr><th>Son</th><th>Butunlar</th><th>O'ndan birlar</th><th>Yuzdan birlar</th><th>Mingdan birlar</th></tr><tr><td>3,456</td><td>3</td><td>4</td><td>5</td><td>6</td></tr></table>
<p>3,456 «uch butun mingdan to'rt yuz ellik olti» deb o'qiladi.</p>
<h2>Oddiy kasr ↔ o'nli kasr</h2><p>Oddiy kasrni o'nli kasrga aylantirish uchun suratni maxrajga bo'lamiz: ${F(3,8)} = 3 ÷ 8 = 0,375. Ba'zi kasrlar cheksiz davom etadi: ${F(1,3)} = 0,333… — bu <b>davriy kasr</b>, 0,(3) deb yoziladi.</p>${TOOL}
<h2>Amallar</h2><ul><li><b>Qo'shish va ayirishda</b> vergullarni bir-birining ostiga tekislab yozamiz: 12,5 + 3,75 = 16,25.</li><li><b>Ko'paytirishda</b> vergulga qaramay ko'paytiramiz, keyin ikkala sondagi kasr xonalar sonicha vergul qo'yamiz: 1,2 × 0,3 = 0,36.</li><li><b>10, 100 ga ko'paytirish</b> — vergul o'ngga 1, 2 xona suriladi: 3,45 × 100 = 345.</li></ul>
${N("Qaysi katta: 0,5 yoki 0,45? Xonalarni tenglashtiring: 0,50 va 0,45 — demak 0,5 katta. Raqamlar ko'pligi son kattaligini bildirmaydi!")}`,
tool:{in:[["a","Surat",3],["b","Maxraj",8]],out:v=>{const a=Math.round(v.a),b=Math.round(v.b);if(!b)return"Maxraj 0 bo'lmasin.";const s=a<0!==b<0?"−":"",A=Math.abs(a),B=Math.abs(b);let r=A%B,int=Math.floor(A/B),dig="",seen={},rep=-1;while(r&&dig.length<30){if(seen[r]!==undefined){rep=seen[r];break}seen[r]=dig.length;r*=10;dig+=Math.floor(r/B);r%=B}
 const txt=rep>=0?`${int},${dig.slice(0,rep)}(${dig.slice(rep)})`:dig?`${int},${dig}`:`${int}`;const k=gcd(A,B);return`<div class="big">${F(a,b)} = ${s}${txt}</div><p>${rep>=0?"Davriy kasr: qavs ichidagi raqamlar cheksiz takrorlanadi.":"Chekli o'nli kasr."} ${k>1?`Qisqartirilgan holi: ${F(A/k,B/k)}`:""}</p>`}},
quiz:[["0,07 qanday o'qiladi?",["Nol butun o'ndan yetti","Nol butun yuzdan yetti","Yetti butun"],1,"7 yuzdan birlar xonasida turibdi."],["2,5 × 10 = ?",["25","0,25","250"],0,"Vergul bitta xona o'ngga suriladi."],["Qaysi son katta?",["0,8","0,75","0,79"],0,"0,80 > 0,79 > 0,75."]]},

foizlar:{html:`<p><b>Foiz</b> so'zi «yuzdan» degani. 1% — butunning yuzdan bir qismi. 100% — butunning o'zi, 50% — yarmi, 25% — choragi.</p>
<div class="tool two"><div><div class="pgrid" id="pg"></div><p id="pgt" style="font-weight:700;margin:10px 0 0"></p></div>
<div class="ctrl"><label for="pm">Nimani hisoblaymiz?</label><select id="pm"><option value="1">Sonning a foizini topish</option><option value="2">a son b ning necha foizi?</option><option value="3">a dan b gacha necha foiz o'zgardi?</option></select>
<label for="pa">a</label><input type="number" id="pa" value="15"><label for="pb">b</label><input type="number" id="pb" value="200000">
<div class="big" id="pres"></div><div id="pwork" style="color:var(--mute);font-weight:700"></div></div></div>
<h2>Sonning foizini topish</h2><p>Sonning p foizini topish uchun sonni p ga ko'paytirib, 100 ga bo'lamiz.</p>
${E("200 000 so'mlik ko'ylakka 15% chegirma berildi. Chegirma: 200 000 × 15 ÷ 100 = 30 000 so'm. Ko'ylak endi 170 000 so'm turadi.")}
<h2>Bir son ikkinchisining necha foizi?</h2><p>Qismni butunga bo'lamiz va 100 ga ko'paytiramiz.</p>${E("Sinfdagi 30 o'quvchidan 12 nafari qiz. 12 ÷ 30 × 100 = 40%.")}
<h2>Foizli o'zgarish</h2><p>O'zgarishni boshlang'ich qiymatga bo'lamiz: (yangi − eski) ÷ eski × 100.</p>${E("Non 4 000 so'mdan 5 000 so'mga qimmatladi: (5 000 − 4 000) ÷ 4 000 × 100 = 25% oshdi.")}
${N("<b>Qiziq tuzoq:</b> narx 10% oshib, keyin 10% tushsa, avvalgi narxga qaytmaydi! 100 → 110 → 99.")}`,
quiz:[["80 ning 25% i nechaga teng?",["20","25","40"],0,"80 × 25 ÷ 100 = 20 (yoki 80 ning choragi)."],["50% kasr ko'rinishida qanday yoziladi?",["1/5","1/2","5/100"],1,"50% = 50/100 = 1/2."],["Narx 10 000 dan 12 000 so'mga oshdi. Necha foiz?",["2%","12%","20%"],2,"2 000 ÷ 10 000 × 100 = 20%."]],
init(){$("#pg").innerHTML="<i></i>".repeat(100);const up=()=>{const m=$("#pm").value,a=+$("#pa").value,b=+$("#pb").value;let r="",w="",p=0;
 if(m==="1"){const v=b*a/100;r=fmt(v);w=`${fmt(b)} × ${fmt(a)} ÷ 100 = ${fmt(v)}`;p=a}else if(m==="2"){const v=b?a/b*100:0;r=fmt(v)+"%";w=`${fmt(a)} ÷ ${fmt(b)} × 100 = ${fmt(v)}%`;p=v}else{const v=a?(b-a)/a*100:0;r=(v>0?"+":"")+fmt(v)+"%";w=`(${fmt(b)} − ${fmt(a)}) ÷ ${fmt(a)} × 100 = ${fmt(v)}%`;p=Math.abs(v)}
 $("#pres").textContent=r;$("#pwork").textContent=w;const on=Math.max(0,Math.min(100,Math.round(p)));[...$("#pg").children].forEach((e,i)=>e.classList.toggle("on",i<on));$("#pgt").textContent=`100 ta katakdan ${on} tasi bo'yalgan${p>100?" (100% dan oshdi)":""}`};
 ["#pm","#pa","#pb"].forEach(s=>$(s).oninput=up);up()}},

nisbat:{html:`<p><b>Nisbat</b> ikki miqdorni bir-biri bilan solishtiradi. Palov uchun 2 stakan guruchga 3 stakan suv kerak bo'lsa, guruch va suv nisbati <b>2 : 3</b>.</p>
<p>Nisbatni kasr kabi qisqartirish mumkin: 10 : 15 = 2 : 3 (ikkalasini 5 ga bo'ldik).</p>
<h2>Proporsiya</h2><p>Ikki nisbat tengligi <b>proporsiya</b> deyiladi: 2 : 3 = 4 : 6. Proporsiyaning asosiy xossasi — chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng:</p><p class="formula">a : b = c : d  ⇒  a × d = b × c</p>${TOOL}
${E("3 kg olma 36 000 so'm. 5 kg olma qancha? 3 : 36 000 = 5 : x, x = 36 000 × 5 ÷ 3 = 60 000 so'm.")}
<h2>Xarita masshtabi</h2><p>Xaritada 1 : 100 000 masshtab 1 sm xarita = 100 000 sm = 1 km joy degani. Xaritada 7 sm bo'lgan masofa aslida 7 km.</p>
${N("Teskari proporsiya ham bor: ishchilar ko'paysa, ish vaqti kamayadi. 4 usta uyni 6 kunda bo'yasa, 8 usta 3 kunda bo'yaydi.")}`,
tool:{in:[["a","a",3],["b","b",36000],["c","c",5]],out:v=>v.a?`<p>${fmt(v.a)} : ${fmt(v.b)} = ${fmt(v.c)} : x</p><div class="big">x = ${fmt(v.b*v.c/v.a)}</div><p>x = ${fmt(v.b)} × ${fmt(v.c)} ÷ ${fmt(v.a)}</p>`:"a nol bo'lmasin."},
quiz:[["12 : 18 nisbatni qisqartiring",["2 : 3","3 : 4","6 : 8"],0,"Ikkalasini 6 ga bo'lamiz."],["2 : 5 = 6 : x. x = ?",["15","12","10"],0,"2x = 30, x = 15."],["Masshtab 1 : 50 000. Xaritada 4 sm — aslida necha km?",["2 km","20 km","200 km"],0,"4 × 50 000 = 200 000 sm = 2 km."]]},

"karra-jadvali":{html:`<p>Karra jadvali — ko'paytirishning «alifbosi». Uni bilsangiz, bo'lish, kasrlar va yuzalar ancha oson bo'ladi. Jadvaldagi istalgan katakni bosing: ko'paytma to'rtburchak shaklida ko'rinadi.</p>
<div class="tool two"><div class="scroll"><table class="mt click" id="mt"></table></div><div><div class="big" id="mres">7 × 8 = 56</div><svg id="mdots" viewBox="0 0 220 220" style="width:min(260px,100%);margin-top:12px" role="img" aria-label="Nuqtalar to'rtburchagi"></svg></div></div>
<h2>Eslab qolish sirlari</h2><ul><li><b>O'rin almashtirish:</b> 3 × 7 va 7 × 3 bir xil. Demak jadvalning yarmini o'rgansangiz kifoya.</li><li><b>5 ga:</b> javob doim 0 yoki 5 bilan tugaydi.</li><li><b>9 ga:</b> javob raqamlarining yig'indisi 9 ga teng: 9 × 6 = 54 → 5 + 4 = 9.</li><li><b>4 ga:</b> ikki marta ikkilang: 4 × 7 → 7 × 2 = 14 → 14 × 2 = 28.</li><li><b>10 ga:</b> sonning oxiriga 0 qo'shing.</li></ul>
<h2>Karra poygasi</h2><div class="tool">${raceHTML}</div>`,
quiz:[["6 × 7 = ?",["42","36","48"],0,"6 × 7 = 42."],["Qaysi ko'paytma 9 × 4 ga teng?",["4 × 9","9 + 4","9 × 5"],0,"O'rin almashtirish qonuni: ko'paytuvchilar o'rni almashsa natija o'zgarmaydi."],["8 × 8 = ?",["56","64","72"],1,"8 × 8 = 64."]],
init(){let h="<tr><th>×</th>"+[...Array(10)].map((_,i)=>`<th>${i+1}</th>`).join("")+"</tr>";for(let r=1;r<=10;r++){h+=`<tr><th>${r}</th>`;for(let c=1;c<=10;c++)h+=`<td data-r="${r}" data-c="${c}">${r*c}</td>`;h+="</tr>"}$("#mt").innerHTML=h;
 const pick=(r,c)=>{document.querySelectorAll("#mt td").forEach(t=>{const R=+t.dataset.r,C=+t.dataset.c;t.className=R===r&&C===c?"sel":R<=r&&C<=c?"hl":""});$("#mres").textContent=`${r} × ${c} = ${r*c}`;const s=20;let d="";for(let i=0;i<r;i++)for(let j=0;j<c;j++)d+=`<circle cx="${10+j*s+s/2}" cy="${10+i*s+s/2}" r="${s*.36}" fill="var(--g)"/>`;$("#mdots").innerHTML=d};
 $("#mt").onclick=e=>{const t=e.target.closest("td");if(t)pick(+t.dataset.r,+t.dataset.c)};pick(7,8);raceInit()}},

"tub-sonlar":{html:`<p><b>Tub son</b> — faqat ikkita bo'luvchisi bor son: 1 va o'zi. Masalan, 7 ni faqat 1 ga va 7 ga qoldiqsiz bo'lish mumkin. <b>Murakkab son</b>ning esa bo'luvchilari ko'proq: 12 ning bo'luvchilari 1, 2, 3, 4, 6, 12.</p>
${N("1 tub son ham, murakkab son ham emas — uning bo'luvchisi bitta. 2 esa yagona juft tub son.")}
<h2>Eratosfen g'alviri</h2><p>Qadimgi yunon olimi Eratosfen tub sonlarni topishning oddiy usulini o'ylab topgan: har bir tub sonning karralilarini o'chirib chiqamiz, o'chmay qolganlari — tub sonlar. Tugmalarni ketma-ket bosib ko'ring.</p>
<div class="tool two"><div class="sieve" id="sv"></div><div class="ctrl"><div class="row" id="svb"></div><div><button class="ghost" id="svr">Qaytadan</button></div><p id="svt" style="margin:0;font-weight:700"></p></div></div>
<h2>Sonni tub ko'paytuvchilarga ajratish</h2><p>Har bir murakkab sonni tub sonlar ko'paytmasi shaklida yagona usulda yozish mumkin. Masalan, 360 = 2³ × 3² × 5.</p>
<div class="tool"><label for="fi" style="font-weight:800">Son:</label><input type="number" id="fi" value="360" min="2" style="max-width:14em"><div class="big" id="fo" style="font-size:40px"></div></div>`,
quiz:[["Qaysi son tub?",["21","29","27"],1,"29 faqat 1 ga va 29 ga bo'linadi. 21 = 3 × 7, 27 = 3 × 9."],["1 tub sonmi?",["Ha","Yo'q"],1,"Tub sonning aynan ikkita bo'luvchisi bo'ladi, 1 ning esa bittasi."],["84 ning tub ko'paytuvchilari:",["2² × 3 × 7","2 × 42","4 × 21"],0,"84 = 2 × 2 × 3 × 7."]],
init(){const x=new Set(),steps=[2,3,5,7];let st=0;const draw=()=>{$("#sv").innerHTML=[...Array(100)].map((_,i)=>{const n=i+1;return`<span class="${n===1||x.has(n)?"x":st>=4?"p":""}">${n}</span>`}).join("")};
 const btns=()=>{$("#svb").innerHTML=steps.map((p,i)=>`<button ${i!==st?"disabled":""} data-p="${p}">${p} ning karralilari</button>`).join("");$("#svt").textContent=st>=4?"Tayyor! 1 dan 100 gacha 25 ta tub son bor.":`Keyingi qadam: ${steps[st]} ni qoldirib, uning karralilarini o'chiramiz.`};
 $("#svb").onclick=e=>{const p=+e.target.dataset.p;if(!p||steps[st]!==p)return;for(let k=p*2;k<=100;k+=p)x.add(k);st++;btns();draw()};
 $("#svr").onclick=()=>{x.clear();st=0;btns();draw()};btns();draw();
 const fac=()=>{let n=Math.floor(+$("#fi").value);if(!(n>=2&&n<=1e12)){$("#fo").textContent="2 dan katta son kiriting";return}const o=n,f=[];for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k++}if(k)f.push(p+(k>1?sup(k):""))}if(n>1)f.push(n);$("#fo").textContent=f.length===1&&String(f[0])===String(o)?`${o} — tub son!`:`${o} = ${f.join(" × ")}`};$("#fi").oninput=fac;fac()}},

"ekub-ekuk":{html:`<p><b>EKUB</b> (eng katta umumiy bo'luvchi) — ikki sonning har birini qoldiqsiz bo'ladigan eng katta son. <b>EKUK</b> (eng kichik umumiy karrali) — ikki sonning har biriga qoldiqsiz bo'linadigan eng kichik son.</p>
${E("12 va 18. 12 ning bo'luvchilari: 1, 2, 3, 4, 6, 12. 18 ning bo'luvchilari: 1, 2, 3, 6, 9, 18. Umumiylarining eng kattasi — 6. Demak EKUB(12; 18) = 6.")}
${E("4 va 6. 4 ning karralilari: 4, 8, 12, 16… 6 ning karralilari: 6, 12, 18… Birinchi umumiysi — 12. Demak EKUK(4; 6) = 12.")}
<h2>Tub ko'paytuvchilar usuli</h2><p>Sonlarni tub ko'paytuvchilarga ajratamiz. <b>EKUB</b> uchun umumiy ko'paytuvchilarni eng kichik darajada, <b>EKUK</b> uchun hammasini eng katta darajada olamiz.</p>${TOOL}
<p class="formula">EKUB × EKUK = a × b</p>
<h2>Qayerda kerak?</h2><ul><li><b>EKUB</b> — kasrni qisqartirishda: ${F(12,18)} = ${F(2,3)} (6 ga bo'ldik). Yoki 24 olma va 36 nokdan bir xil sovg'a to'plamlari yasashda: ko'pi bilan 12 ta to'plam.</li><li><b>EKUK</b> — kasrlarni umumiy maxrajga keltirishda. Yoki ikki avtobus bekatdan har 12 va 18 daqiqada jo'nasa, ular yana 36 daqiqadan keyin birga jo'naydi.</li></ul>`,
tool:{in:[["a","Birinchi son",12],["b","Ikkinchi son",18]],out:v=>{const a=Math.floor(Math.abs(v.a)),b=Math.floor(Math.abs(v.b));if(!a||!b||a>1e9||b>1e9)return"Musbat son kiriting.";const fz=n=>{const f=[];for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k++}if(k)f.push(p+(k>1?sup(k):""))}if(n>1)f.push(n);return f.join(" × ")||"1"};const g=gcd(a,b);return`<p>${a} = ${fz(a)}<br>${b} = ${fz(b)}</p><div class="big" style="font-size:36px">EKUB = ${fmt(g,0)} · EKUK = ${fmt(a/g*b,0)}</div><p>Tekshiruv: ${fmt(g,0)} × ${fmt(a/g*b,0)} = ${fmt(a*b,0)} = ${a} × ${b} ✓</p>`}},
quiz:[["EKUB(8; 20) = ?",["2","4","40"],1,"8 = 2³, 20 = 2² × 5, umumiy: 2² = 4."],["EKUK(3; 5) = ?",["15","8","1"],0,"3 va 5 o'zaro tub, EKUK = 3 × 5."],["Kasrni qisqartirishda qaysi biri kerak?",["EKUB","EKUK"],0,"Surat va maxrajni EKUBga bo'lamiz."]]},

bolinish:{html:`<p>Katta sonni bo'lib o'tirmasdan, u biror songa bo'linadimi-yo'qmi bilish mumkin. Buning uchun <b>bo'linish belgilari</b> bor.</p>
<table class="mt" style="width:100%;max-width:700px"><tr><th>Son</th><th style="text-align:left">Qoida</th></tr>
<tr><td>2</td><td style="text-align:left">Oxirgi raqam juft (0, 2, 4, 6, 8)</td></tr><tr><td>3</td><td style="text-align:left">Raqamlar yig'indisi 3 ga bo'linadi</td></tr><tr><td>4</td><td style="text-align:left">Oxirgi ikki raqamdan tuzilgan son 4 ga bo'linadi</td></tr><tr><td>5</td><td style="text-align:left">Oxirgi raqam 0 yoki 5</td></tr><tr><td>6</td><td style="text-align:left">Ham 2 ga, ham 3 ga bo'linadi</td></tr><tr><td>9</td><td style="text-align:left">Raqamlar yig'indisi 9 ga bo'linadi</td></tr><tr><td>10</td><td style="text-align:left">Oxirgi raqam 0</td></tr><tr><td>25</td><td style="text-align:left">Oxirgi ikki raqam 00, 25, 50 yoki 75</td></tr></table>
<h2>Sinab ko'ring</h2>${TOOL}
${E("7 452: raqamlar yig'indisi 7 + 4 + 5 + 2 = 18. 18 ham 3 ga, ham 9 ga bo'linadi — demak 7 452 ham bo'linadi. Juft ham, demak 6 ga ham bo'linadi.")}`,
tool:{in:[["n","Son",7452]],out:v=>{const n=Math.floor(Math.abs(v.n)),s=String(n).split("").reduce((a,b)=>a+ +b,0),l2=n%100,r=[[2,`oxirgi raqam ${n%10}`],[3,`raqamlar yig'indisi ${s}`],[4,`oxirgi ikki raqam ${l2}`],[5,`oxirgi raqam ${n%10}`],[6,"2 va 3 ga birga"],[9,`raqamlar yig'indisi ${s}`],[10,`oxirgi raqam ${n%10}`],[25,`oxirgi ikki raqam ${String(l2).padStart(2,"0")}`]];
 return`<table class="mt"><tr><th>÷</th><th>Bo'linadimi?</th><th>Sabab</th></tr>${r.map(([d,w])=>`<tr><td>${d}</td><td class="${n%d?"no":"yes"}">${n%d?"Yo'q":"Ha"}</td><td style="text-align:left">${w}</td></tr>`).join("")}</table>`}},
quiz:[["531 soni 9 ga bo'linadimi?",["Ha","Yo'q"],0,"5 + 3 + 1 = 9."],["Qaysi son 4 ga bo'linadi?",["1 318","2 716","3 402"],1,"Oxirgi ikki raqam 16 — 4 ga bo'linadi."],["6 ga bo'linish uchun son nimaga bo'linishi kerak?",["2 va 3 ga","3 va 4 ga","2 va 5 ga"],0,"6 = 2 × 3."]]},

manfiy:{html:`<p><b>Manfiy sonlar</b> noldan kichik sonlar: −1, −2, −3… Ular «minus» belgisi bilan yoziladi. Qishda Toshkentda harorat −5° bo'lishi, dengiz sathidan pastdagi joylar, qarzlar — bularning hammasi manfiy sonlar bilan ifodalanadi.</p>
<h2>Son o'qi</h2><svg class="ill" viewBox="0 0 640 80" role="img" aria-label="Son o'qi"><line x1="20" y1="40" x2="620" y2="40" stroke="var(--ink)" stroke-width="2.5"/><path d="M612 33 L624 40 L612 47" fill="none" stroke="var(--ink)" stroke-width="2.5"/>${[...Array(11)].map((_,i)=>{const x=50+i*54,n=i-5;return`<line x1="${x}" y1="32" x2="${x}" y2="48" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="70" text-anchor="middle" class="lbl" fill="${n<0?"var(--p)":n>0?"var(--b)":"var(--y)"}">${n<0?"−"+(-n):n}</text>`}).join("")}</svg>
<p>Noldan chapda manfiy, o'ngda musbat sonlar. O'ngdagi son doim katta: −2 &gt; −7.</p>
<h2>Amallar qoidalari</h2><ul><li><b>Manfiy sonni qo'shish</b> — ayirish bilan bir xil: 5 + (−3) = 5 − 3 = 2.</li><li><b>Manfiy sonni ayirish</b> — qo'shish bilan bir xil: 5 − (−3) = 5 + 3 = 8.</li><li><b>Ko'paytirish va bo'lishda</b> ishoralar: bir xil bo'lsa — musbat, har xil bo'lsa — manfiy. (−4) × (−2) = 8, (−4) × 2 = −8.</li></ul>${TOOL}
${N("<b>Modul</b> — sonning noldan masofasi, doim musbat: |−7| = 7, |7| = 7.")}`,
tool:{in:[["a","a",-4],["op","Amal","×",[["+","+"],["−","−"],["×","×"],["÷","÷"]]],["b","b",-2]],out:v=>{const a=v.a,b=v.b,r=v.op==="+"?a+b:v.op==="−"?a-b:v.op==="×"?a*b:b?a/b:NaN;const sb=b<0?`(${fmt(b)})`:fmt(b);let why="";if(v.op==="×"||v.op==="÷")why=(a<0)===(b<0)?"Ishoralar bir xil — natija musbat.":"Ishoralar har xil — natija manfiy.";else if(v.op==="−"&&b<0)why="Manfiy sonni ayirish — qo'shish bilan bir xil.";else if(v.op==="+"&&b<0)why="Manfiy sonni qo'shish — ayirish bilan bir xil.";return`<div class="big">${fmt(a)} ${v.op} ${sb} = ${fmt(r)}</div><p>${why}</p>`}},
quiz:[["−3 + 8 = ?",["5","−11","−5"],0,"−3 dan 8 qadam o'ngga: 5."],["(−6) × (−3) = ?",["−18","18","−9"],1,"Ishoralar bir xil — musbat."],["Qaysi son katta?",["−10","−2","−5"],1,"Son o'qida −2 eng o'ngda."]]},

daraja:{html:`<p><b>Daraja</b> — bir xil sonni bir necha marta ko'paytirishning qisqa yozuvi: 2 × 2 × 2 × 2 × 2 = 2⁵. Bu yerda 2 — <b>asos</b>, 5 — <b>daraja ko'rsatkichi</b>.</p>
<ul><li>Ikkinchi daraja — <b>kvadrat</b>: 5² = 25 (tomoni 5 bo'lgan kvadrat yuzasi).</li><li>Uchinchi daraja — <b>kub</b>: 3³ = 27 (qirrasi 3 bo'lgan kub hajmi).</li></ul>
<h2>Daraja xossalari</h2><table class="mt" style="width:100%;max-width:620px"><tr><th>Qoida</th><th>Misol</th></tr><tr><td>aᵐ × aⁿ = aᵐ⁺ⁿ</td><td>2³ × 2² = 2⁵ = 32</td></tr><tr><td>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</td><td>5⁶ ÷ 5⁴ = 5² = 25</td></tr><tr><td>(aᵐ)ⁿ = aᵐⁿ</td><td>(3²)³ = 3⁶ = 729</td></tr><tr><td>a⁰ = 1</td><td>7⁰ = 1</td></tr><tr><td>a⁻ⁿ = 1 ÷ aⁿ</td><td>2⁻³ = ⅛</td></tr></table>
<h2>Ildiz</h2><p><b>Kvadrat ildiz</b> darajaga teskari amal: √49 = 7, chunki 7² = 49. Kub ildiz: ∛8 = 2, chunki 2³ = 8.</p>${TOOL}
${N("Daraja juda tez o'sadi: shaxmat taxtasining 64-katagiga 2⁶³ ta guruch donasi to'g'ri keladi — bu butun dunyo hosilidan ham ko'p!")}`,
tool:{in:[["a","Asos (a)",2,-10,20,1],["n","Daraja (n)",5,-4,12,1]],out:v=>`<div class="big">${v.a<0?`(${fmt(v.a)})`:v.a}${sup(v.n)} = ${fmt(v.a**v.n,6)}</div><p>${v.n>0&&v.n<9?Array(v.n).fill(v.a<0?`(${fmt(v.a)})`:v.a).join(" × "):""}</p><p>√${v.a} ${v.a>=0?"≈ "+fmt(Math.sqrt(v.a),4):"— manfiy sondan kvadrat ildiz yo'q"} · ∛${fmt(v.a)} ≈ ${fmt(Math.cbrt(v.a),4)}</p>`},
quiz:[["3⁴ = ?",["12","81","64"],1,"3 × 3 × 3 × 3 = 81."],["10⁰ = ?",["0","1","10"],1,"Noldan farqli istalgan sonning 0-darajasi 1."],["√144 = ?",["12","14","72"],0,"12² = 144."]]}
});
}
