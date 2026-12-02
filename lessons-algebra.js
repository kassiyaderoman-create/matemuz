/* MatemUz — Algebra va Analiz darslari */
{
const poly=t=>{let s="";t.forEach(([c,v])=>{if(!c)return;const a=Math.abs(c),body=(a===1&&v?"":fmt(a))+v;s+=s?(c<0?" − ":" + ")+body:(c<0?"−":"")+body});return s||"0"};
const pt=(X,Y,x,y,c,lab)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${c}" stroke="var(--board)" stroke-width="2"/>${lab?`<text class="lbl" x="${X(x)+10}" y="${Y(y)-10}">${lab}</text>`:""}`;

Object.assign(L,{
"algebra-nima":{html:`<p><b>Algebra</b> — noma'lum sonlarni topish san'ati. Unda noma'lum son harf bilan belgilanadi, ko'pincha <b>x</b>. «Algebra» so'zi buyuk vatandoshimiz <b>Muhammad al-Xorazmiy</b>ning IX asrda yozgan «Al-jabr val-muqobala» kitobi nomidan kelib chiqqan.</p>
<h2>Qutidagi olmalar</h2><p>Qutida nechtadir olma bor. Unga yana 4 ta qo'shsak, 9 ta bo'ladi. Qutida nechta olma bor edi? Buni algebra tilida yozamiz:</p><p class="formula">x + 4 = 9</p><p>Javob: x = 5, chunki 5 + 4 = 9.</p>
<h2>Tarozi qoidasi</h2><p>Tenglama — muvozanatdagi tarozi. Ikki pallaga <b>bir xil</b> amal qilsak, muvozanat buzilmaydi. x + 4 = 9 da ikki tomondan 4 ni olib tashlaymiz: x = 9 − 4 = 5.</p>${TOOL}
${N("Algebra sizni har kuni o'rab turibdi: «nechta daftar olsam, puli yetadi?» — bu ham tenglama.")}`,
tool:{in:[["a","Qo'shilgan son",4],["b","Natija",9]],out:v=>`<p class="formula" style="margin:0">x + ${fmt(v.a)} = ${fmt(v.b)}</p><p>Ikki tomondan ${fmt(v.a)} ni ayiramiz:<br>x + ${fmt(v.a)} − ${fmt(v.a)} = ${fmt(v.b)} − ${fmt(v.a)}</p><div class="big">x = ${fmt(v.b-v.a)}</div><p>Tekshiruv: ${fmt(v.b-v.a)} + ${fmt(v.a)} = ${fmt(v.b)} ✓</p>`},
quiz:[["x + 7 = 12. x = ?",["5","19","7"],0,"12 − 7 = 5."],["«Algebra» so'zi kimning kitobidan kelib chiqqan?",["Pifagor","Al-Xorazmiy","Evklid"],1,"Al-Xorazmiyning «Al-jabr» kitobidan."],["x − 3 = 10. x = ?",["7","13","30"],1,"Ikki tomonga 3 qo'shamiz: x = 13."]]},

ozgaruvchi:{html:`<p><b>O'zgaruvchi</b> — har xil qiymat olishi mumkin bo'lgan harf. <b>Ifoda</b> esa sonlar, harflar va amallardan tuzilgan yozuv: 3x + 2, a² − b, 5(y − 1).</p>
<h2>Ifoda qismlari</h2><p>4x² − 3x + 7 ifodasida:</p><ul><li><b>Hadlar:</b> 4x², −3x va 7 — qo'shish va ayirish belgilari bilan ajratilgan qismlar.</li><li><b>Koeffitsiyent:</b> harf oldidagi son. 4x² da 4, −3x da −3.</li><li><b>Ozod had:</b> harfsiz son — 7.</li></ul>
${N("Ko'paytirish belgisi odatda yozilmaydi: 3x = 3 × x, ab = a × b.")}
<h2>Ifoda qiymatini hisoblash</h2><p>Harf o'rniga sonni qo'yamiz va amallarni tartib bilan bajaramiz: avval qavslar, keyin daraja, keyin ko'paytirish va bo'lish, oxirida qo'shish va ayirish.</p>${TOOL}
${E("Taksi narxi 6 000 + 2 500k so'm, bu yerda k — kilometr. k = 8 bo'lsa: 6 000 + 2 500 × 8 = 26 000 so'm.")}`,
tool:{in:[["e","Ifoda","a",[["a","2x + 3"],["b","x² − 4"],["c","3(x − 1)"],["d","x² + 2x + 1"]]],["x","x qiymati",3,-10,10,1]],out:v=>{const x=v.x,X=x<0?`(${fmt(x)})`:fmt(x),m={a:[`2 × ${X} + 3`,2*x+3],b:[`${X}² − 4`,x*x-4],c:[`3 × (${X} − 1)`,3*(x-1)],d:[`${X}² + 2 × ${X} + 1`,x*x+2*x+1]}[v.e];return`<p>${m[0]}</p><div class="big">= ${fmt(m[1])}</div>`}},
quiz:[["5x² − 2x + 9 da x oldidagi koeffitsiyent:",["5","−2","9"],1,"−2x hadining koeffitsiyenti −2."],["x = 4 bo'lsa, 3x − 5 = ?",["7","17","12"],0,"3 × 4 − 5 = 7."],["2ab nimani bildiradi?",["2 + a + b","2 × a × b","2a + b"],1,"Belgisiz yozuv ko'paytirishni bildiradi."]]},

soddalashtirish:{html:`<p>Ifodani soddalashtirish — uni qisqaroq, lekin teng ko'rinishga keltirish. Asosiy qurollar: <b>o'xshash hadlarni birlashtirish</b> va <b>qavslarni ochish</b>.</p>
<h2>O'xshash hadlar</h2><p>Harf qismi bir xil hadlar o'xshash: 3x va 5x, 2a² va −a². Ularning koeffitsiyentlari qo'shiladi: 3x + 5x = 8x. Olma va nokni qo'shib bo'lmaganidek, 3x va 2y ni birlashtirib bo'lmaydi.</p>
${E("7a + 3b − 2a + b = (7a − 2a) + (3b + b) = 5a + 4b.")}
<h2>Qavslarni ochish</h2><p>Qavs oldidagi son ichidagi har bir hadga ko'paytiriladi (<b>taqsimot qonuni</b>):</p><p class="formula">a(b + c) = ab + ac</p>
${E("3(2x − 4) = 6x − 12. Minus oldidagi qavsda ishoralar almashadi: −(x − 5) = −x + 5.")}
<h2>Sinab ko'ring: (ax + b) + (cx + d)</h2>${TOOL}
${N("Soddalashtirgandan keyin tekshiring: x o'rniga istalgan son qo'yib, ikki ifoda qiymati tengligini ko'ring.")}`,
tool:{in:[["a","a",3],["b","b",5],["c","c",-1],["d","d",2]],out:v=>`<p>(${poly([[v.a,"x"],[v.b,""]])}) + (${poly([[v.c,"x"],[v.d,""]])})</p><p>= (${fmt(v.a)}x ${v.c<0?"−":"+"} ${fmt(Math.abs(v.c))}x) + (${fmt(v.b)} ${v.d<0?"−":"+"} ${fmt(Math.abs(v.d))})</p><div class="big">= ${poly([[v.a+v.c,"x"],[v.b+v.d,""]])}</div>`},
quiz:[["4x + 2y − x = ?",["3x + 2y","5xy","4x + y"],0,"4x − x = 3x, 2y o'zgarmaydi."],["2(x + 7) = ?",["2x + 7","2x + 14","x + 14"],1,"Har bir hadga 2 ni ko'paytiramiz."],["−(3 − a) = ?",["−3 − a","−3 + a","3 + a"],1,"Minus qavs ichidagi ishoralarni almashtiradi."]]},

"chiziqli-tenglama":{html:`<p><b>Chiziqli tenglama</b> — noma'lum faqat birinchi darajada qatnashgan tenglama: 3x + 5 = 20. Uni yechish — x ni yolg'iz qoldirish.</p>
<h2>Yechish tartibi</h2><ol><li>Qavslarni oching.</li><li>Noma'lumli hadlarni bir tomonga, sonlarni ikkinchi tomonga o'tkazing. Had tomon almashtirganda <b>ishorasi o'zgaradi</b>.</li><li>O'xshash hadlarni birlashtiring.</li><li>Ikki tomonni x oldidagi koeffitsiyentga bo'ling.</li><li>Tekshiring!</li></ol>${TOOL}
${E("5x − 7 = 2x + 8. 2x ni chapga, −7 ni o'ngga o'tkazamiz: 5x − 2x = 8 + 7, 3x = 15, x = 5.")}
<h2>Matnli masala</h2>${E("Ali Validan 3 yosh katta. Ikkalasi birga 27 yoshda. Vali necha yoshda? Valining yoshi x, Aliniki x + 3. x + x + 3 = 27, 2x = 24, x = 12. Vali 12, Ali 15 yoshda.")}
${N("0 · x = 5 kabi tenglamaning yechimi yo'q, 0 · x = 0 ning esa yechimi istalgan son.")}`,
tool:{in:[["a","a (x oldidagi son)",3],["b","b",5],["c","c (o'ng tomon)",20]],out:v=>{const{a,b,c}=v;if(!a)return b===c?"Istalgan x yechim bo'ladi.":"Yechim yo'q.";return`<p class="formula" style="margin:0">${poly([[a,"x"],[b,""]])} = ${fmt(c)}</p><p>1) ${fmt(b)} ni o'ngga o'tkazamiz: ${fmt(a)}x = ${fmt(c)} ${b<0?"+":"−"} ${fmt(Math.abs(b))} = ${fmt(c-b)}<br>2) ${fmt(a)} ga bo'lamiz: x = ${fmt(c-b)} ÷ ${fmt(a)}</p><div class="big">x = ${fmt((c-b)/a,4)}</div><p>Tekshiruv: ${fmt(a)} × ${fmt((c-b)/a,4)} ${b<0?"−":"+"} ${fmt(Math.abs(b))} = ${fmt(a*(c-b)/a+b,4)} ✓</p>`}},
quiz:[["2x + 6 = 14. x = ?",["4","10","3"],0,"2x = 8, x = 4."],["Had tenglikning boshqa tomoniga o'tganda nima bo'ladi?",["Ishorasi o'zgaradi","Ikki baravar oshadi","Yo'qoladi"],0,"+5 o'ng tomonga −5 bo'lib o'tadi."],["4x − 1 = 3x + 6. x = ?",["5","7","−7"],1,"4x − 3x = 6 + 1, x = 7."]]},

"togri-chiziq":{html:`<p>Ko'p hayotiy bog'lanishlar to'g'ri chiziq bilan ifodalanadi: taksi narxi, telefon tarifi, yonayotgan sham uzunligi. Uning tenglamasi:</p><p class="formula">y = kx + b</p>
<ul><li><b>k</b> — <b>burchak koeffitsiyenti</b>: x bittaga oshganda y qanchaga o'zgarishi. k musbat bo'lsa chiziq ko'tariladi, manfiy bo'lsa tushadi.</li><li><b>b</b> — chiziq <b>y o'qini kesib o'tadigan</b> nuqta.</li></ul>${TOOL}
<h2>Hayotiy misol</h2>${E("Taksi: o'tirish 6 000 so'm, har kilometr 2 500 so'm. Narx = 2 500 × km + 6 000. Bu yerda k = 2 500, b = 6 000. 8 km yo'l: 2 500 × 8 + 6 000 = 26 000 so'm.")}
<h2>Ikki nuqtadan tenglama tuzish</h2><p>Chiziq (1; 3) va (3; 7) nuqtalardan o'tsin. Qiyalik k = (7 − 3) ÷ (3 − 1) = 2. Endi 3 = 2 × 1 + b, demak b = 1. Tenglama: y = 2x + 1.</p>
${N("k = 0 bo'lsa chiziq gorizontal bo'ladi: y = b. Parallel chiziqlarning k lari teng.")}`,
tool:{in:[["k","k (qiyalik)",2,-5,5,0.5],["b","b (kesish nuqtasi)",-3,-8,8,1]],plot:{xr:[-10,10],yr:[-10,10],fns:v=>[[x=>v.k*x+v.b,"var(--p)"]],extra:(v,X,Y)=>pt(X,Y,0,v.b,"var(--b)")+(v.k&&Math.abs(-v.b/v.k)<=10?pt(X,Y,-v.b/v.k,0,"var(--y)"):"")},
 out:v=>`<div class="big">y = ${poly([[v.k,"x"],[v.b,""]])}</div><table class="mt"><tr><th>x</th>${[-2,-1,0,1,2].map(x=>`<td>${fmt(x)}</td>`).join("")}</tr><tr><th>y</th>${[-2,-1,0,1,2].map(x=>`<td>${fmt(v.k*x+v.b)}</td>`).join("")}</tr></table><p style="font-size:15px;color:var(--mute)">Ko'k nuqta — y o'qi bilan, sariq nuqta — x o'qi bilan kesishish.</p>`},
quiz:[["y = 3x − 2 chizig'i y o'qini qayerda kesadi?",["3","−2","2"],1,"x = 0 bo'lganda y = −2."],["Qaysi chiziq pastga tushadi?",["y = 2x + 5","y = −x + 1","y = 4"],1,"k manfiy (−1) — chiziq tushadi."],["(0; 1) va (2; 5) nuqtalardan o'tuvchi chiziqning qiyaligi:",["2","4","3"],0,"(5 − 1) ÷ (2 − 0) = 2."]]},

sistema:{html:`<p><b>Tenglamalar sistemasi</b> — bir vaqtda bajarilishi kerak bo'lgan bir nechta tenglama. Ikki noma'lumni topish uchun odatda ikkita tenglama kerak.</p>
${E("2 ta daftar va 1 ta ruchka 9 000 so'm, 1 ta daftar va 1 ta ruchka 6 000 so'm. Daftar x, ruchka y: 2x + y = 9 000 va x + y = 6 000.")}
<h2>O'rniga qo'yish usuli</h2><p>Bir tenglamadan noma'lumni ifodalab, ikkinchisiga qo'yamiz. x + y = 6 000 dan y = 6 000 − x. Birinchisiga: 2x + 6 000 − x = 9 000, x = 3 000, y = 3 000.</p>
<h2>Qo'shish usuli</h2><p>Tenglamalarni qo'shib yoki ayirib, bitta noma'lumni yo'qotamiz. Birinchidan ikkinchisini ayirsak: x = 3 000.</p>
<h2>Grafik usul</h2><p>Har bir tenglama — to'g'ri chiziq. Ularning <b>kesishish nuqtasi</b> sistemaning yechimi.</p>${TOOL}
${N("Chiziqlar parallel bo'lsa — yechim yo'q. Ustma-ust tushsa — yechim cheksiz ko'p.")}`,
tool:{in:[["a1","a₁",2],["b1","b₁",1],["c1","c₁",5],["a2","a₂",1],["b2","b₂",-1],["c2","c₂",1]],plot:{xr:[-10,10],yr:[-10,10],
 fns:v=>[[v.b1?x=>(v.c1-v.a1*x)/v.b1:()=>NaN,"var(--p)"],[v.b2?x=>(v.c2-v.a2*x)/v.b2:()=>NaN,"var(--b)"]],
 extra:(v,X,Y,Wd,H)=>{let g="";if(!v.b1&&v.a1)g+=`<line x1="${X(v.c1/v.a1)}" y1="26" x2="${X(v.c1/v.a1)}" y2="${H-26}" stroke="var(--p)" stroke-width="3.5"/>`;if(!v.b2&&v.a2)g+=`<line x1="${X(v.c2/v.a2)}" y1="26" x2="${X(v.c2/v.a2)}" y2="${H-26}" stroke="var(--b)" stroke-width="3.5"/>`;const d=v.a1*v.b2-v.a2*v.b1;if(d){const x=(v.c1*v.b2-v.c2*v.b1)/d,y=(v.a1*v.c2-v.a2*v.c1)/d;if(Math.abs(x)<=10&&Math.abs(y)<=10)g+=pt(X,Y,x,y,"var(--y)")}return g}},
 out:v=>{const d=v.a1*v.b2-v.a2*v.b1;const eq=`<p><span style="color:var(--p)">${poly([[v.a1,"x"],[v.b1,"y"]])} = ${fmt(v.c1)}</span><br><span style="color:var(--b)">${poly([[v.a2,"x"],[v.b2,"y"]])} = ${fmt(v.c2)}</span></p>`;if(!d)return eq+"<div class='big' style='font-size:30px'>Chiziqlar parallel yoki ustma-ust</div>";const x=(v.c1*v.b2-v.c2*v.b1)/d,y=(v.a1*v.c2-v.a2*v.c1)/d;return eq+`<div class="big" style="font-size:38px">x = ${fmt(x,3)}, y = ${fmt(y,3)}</div><p>Sariq nuqta — kesishish nuqtasi.</p>`}},
quiz:[["x + y = 10, x − y = 2. x = ?",["6","4","8"],0,"Qo'shsak: 2x = 12, x = 6."],["Grafik usulda yechim nima?",["Chiziqlar kesishish nuqtasi","Chiziqlar uzunligi","Koordinata boshi"],0,"Ikkala tenglamani qanoatlantiradigan nuqta."],["Parallel chiziqlar sistemasi nechta yechimga ega?",["Bitta","Yo'q","Cheksiz"],1,"Parallel chiziqlar kesishmaydi."]]},

tengsizlik:{html:`<p><b>Tengsizlik</b> ikki ifodani taqqoslaydi: &lt; (kichik), &gt; (katta), ≤ (kichik yoki teng), ≥ (katta yoki teng). Tengsizlikning yechimi odatda bitta son emas, balki sonlar <b>oralig'i</b>.</p>
${E("«Liftga 8 kishidan ko'p kirmasin»: odamlar soni n ≤ 8.")}
<h2>Yechish</h2><p>Chiziqli tenglama kabi yechiladi, faqat bitta muhim qoida bor:</p>${N("<b>Manfiy songa ko'paytirsak yoki bo'lsak, tengsizlik belgisi teskarisiga o'zgaradi!</b> −2x &lt; 6 ⇒ x &gt; −3.")}${TOOL}
<h2>Son o'qida tasvirlash</h2><p>Bo'yalgan doira (●) chegara yechimga kirishini (≤, ≥), bo'sh doira (○) kirmasligini (&lt;, &gt;) bildiradi.</p>`,
tool:{in:[["a","a",-2],["b","b",4],["s","Belgi","<",[["<","<"],[">",">"],["≤","≤"],["≥","≥"]]],["c","c",10]],out:v=>{if(!v.a)return"a nol bo'lmasin.";const flip={"<":">",">":"<","≤":"≥","≥":"≤"},s=v.a<0?flip[v.s]:v.s,r=(v.c-v.b)/v.a,closed=s==="≤"||s==="≥",right=s===">"||s==="≥";
 const x0=320,line=`<svg class="ill" viewBox="0 0 640 70" role="img" aria-label="Son o'qi"><line x1="20" y1="35" x2="620" y2="35" stroke="var(--ink)" stroke-width="2"/><line x1="${right?x0:20}" y1="35" x2="${right?620:x0}" y2="35" stroke="var(--y)" stroke-width="8" stroke-linecap="round"/><circle cx="${x0}" cy="35" r="10" fill="${closed?"var(--y)":"var(--board)"}" stroke="var(--y)" stroke-width="3"/><text x="${x0}" y="66" text-anchor="middle" class="lbl">${fmt(r,3)}</text></svg>`;
 return`<p class="formula" style="margin:0">${poly([[v.a,"x"],[v.b,""]])} ${v.s} ${fmt(v.c)}</p><p>${fmt(v.a)}x ${v.s} ${fmt(v.c-v.b)}${v.a<0?` — manfiy ${fmt(v.a)} ga bo'lamiz, belgi teskari bo'ladi`:""}</p><div class="big">x ${s} ${fmt(r,3)}</div>${line}`}},
quiz:[["3x > 12 yechimi:",["x > 4","x < 4","x > 9"],0,"3 ga bo'lamiz, belgi o'zgarmaydi."],["−x ≤ 5 yechimi:",["x ≤ −5","x ≥ −5","x ≥ 5"],1,"−1 ga bo'lamiz, belgi teskari."],["Bo'sh doira (○) nimani bildiradi?",["Chegara yechimga kiradi","Chegara kirmaydi"],1,"Qat'iy tengsizlik: < yoki >."]]},

"kvadrat-tenglama":{html:`<p><b>Kvadrat tenglama</b> — ax² + bx + c = 0 ko'rinishidagi tenglama (a ≠ 0). Uning grafigi <b>parabola</b>, ildizlari esa parabolaning x o'qini kesib o'tgan nuqtalari.</p>
<h2>Diskriminant</h2><p class="formula">D = b² − 4ac</p><ul><li>D &gt; 0 — ikkita ildiz;</li><li>D = 0 — bitta ildiz (parabola o'qqa tegib o'tadi);</li><li>D &lt; 0 — haqiqiy ildiz yo'q.</li></ul>
<p class="formula">x = (−b ± √D) ÷ 2a</p>${TOOL}
${E("x² − 5x + 6 = 0. D = 25 − 24 = 1. x₁ = (5 + 1) ÷ 2 = 3, x₂ = (5 − 1) ÷ 2 = 2.")}
<h2>Viyet teoremasi</h2><p>x² + px + q = 0 tenglamada: x₁ + x₂ = −p, x₁ · x₂ = q. Yuqoridagi misolda 3 + 2 = 5, 3 · 2 = 6 — og'zaki topsa ham bo'ladi!</p>
${N("a &gt; 0 bo'lsa parabola shoxlari yuqoriga, a &lt; 0 bo'lsa pastga qaraydi.")}`,
tool:{in:[["a","a",1,-3,3,0.5],["b","b",-5,-10,10,1],["c","c",6,-10,10,1]],plot:{xr:[-10,10],yr:[-12,12],fns:v=>[[x=>v.a*x*x+v.b*x+v.c,"var(--p)"]],extra:(v,X,Y)=>{if(!v.a)return"";const D=v.b*v.b-4*v.a*v.c;let g="";if(D>=0)[(-v.b+Math.sqrt(D))/(2*v.a),(-v.b-Math.sqrt(D))/(2*v.a)].forEach(r=>{if(Math.abs(r)<=10)g+=pt(X,Y,r,0,"var(--y)")});const xv=-v.b/(2*v.a),yv=v.a*xv*xv+v.b*xv+v.c;if(Math.abs(xv)<=10&&Math.abs(yv)<=12)g+=pt(X,Y,xv,yv,"var(--b)");return g}},
 out:v=>{const{a,b,c}=v;if(!a)return"a = 0 bo'lsa tenglama chiziqli bo'ladi.";const D=b*b-4*a*c;let r=D>0?`x₁ = ${fmt((-b+Math.sqrt(D))/(2*a),3)}, x₂ = ${fmt((-b-Math.sqrt(D))/(2*a),3)}`:D===0?`x = ${fmt(-b/(2*a),3)}`:"Haqiqiy ildiz yo'q";return`<p class="formula" style="margin:0;font-size:30px">${poly([[a,"x²"],[b,"x"],[c,""]])} = 0</p><p>D = ${fmt(b)}² − 4 × ${fmt(a)} × ${fmt(c)} = <b>${fmt(D)}</b></p><div class="big" style="font-size:34px">${r}</div><p>Parabola uchi (ko'k): (${fmt(-b/(2*a),2)}; ${fmt(c-b*b/(4*a),2)})</p>`}},
quiz:[["x² − 9 = 0 ildizlari:",["3 va −3","9","3"],0,"x² = 9, x = ±3."],["D < 0 bo'lsa nechta ildiz bor?",["Ikkita","Bitta","Yo'q"],2,"Manfiy sondan kvadrat ildiz chiqmaydi."],["x² − 7x + 10 = 0 ildizlari yig'indisi:",["7","10","−7"],0,"Viyet: x₁ + x₂ = −p = 7."]]},

kophad:{html:`<p><b>Ko'phad</b> — bir nechta birhadning yig'indisi: 3x² − 5x + 2. Uning <b>darajasi</b> eng katta daraja ko'rsatkichi — bu yerda 2.</p>
<h2>Amallar</h2><ul><li><b>Qo'shish:</b> o'xshash hadlarni birlashtiramiz: (2x² + 3x) + (x² − x) = 3x² + 2x.</li><li><b>Ko'paytirish:</b> har bir hadni har biriga: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.</li></ul>
<h2>Qisqa ko'paytirish formulalari</h2><p class="formula">(a + b)² = a² + 2ab + b²</p><p class="formula">(a − b)² = a² − 2ab + b²</p><p class="formula">a² − b² = (a − b)(a + b)</p>
<p>Bu formulalar og'zaki hisobni tezlashtiradi: 51² = (50 + 1)² = 2 500 + 100 + 1 = 2 601. 49 × 51 = 50² − 1 = 2 499.</p>${TOOL}
${N("Formulani rasmda ko'rish mumkin: tomoni (a + b) bo'lgan kvadrat a², b² va ikkita ab to'rtburchakdan iborat.")}`,
tool:{in:[["a","a",50,-20,60,1],["b","b",1,-20,20,1]],out:v=>{const{a,b}=v;return`<table class="mt"><tr><th>Formula</th><th>Qiymat</th></tr><tr><td>(a + b)² = ${a}² + 2·${a}·${b} + ${b}²</td><td>${fmt((a+b)**2,0)}</td></tr><tr><td>(a − b)² = ${a}² − 2·${a}·${b} + ${b}²</td><td>${fmt((a-b)**2,0)}</td></tr><tr><td>a² − b² = (${a} − ${b})(${a} + ${b})</td><td>${fmt(a*a-b*b,0)}</td></tr></table>`}},
quiz:[["(x + 4)² = ?",["x² + 16","x² + 8x + 16","x² + 4x + 16"],1,"a² + 2ab + b²: x² + 8x + 16."],["99 × 101 = ?",["9 999","10 001","9 899"],0,"100² − 1² = 9 999."],["5x³ − 2x + 1 ko'phadning darajasi:",["1","3","5"],1,"Eng katta daraja — 3."]]},

funksiya:{html:`<p><b>Funksiya</b> — har bir kirish qiymati x ga aniq bitta chiqish qiymati y ni mos qo'yuvchi qoida. Uni «sehrli mashina» deb tasavvur qiling: x ni tashlaysiz, mashina qoida bo'yicha y ni chiqaradi. Yozilishi: y = f(x).</p>
${E("f(x) = 2x + 1. f(3) = 2 × 3 + 1 = 7. Mashinaga 3 tashladik, 7 chiqdi.")}
<h2>Asosiy tushunchalar</h2><ul><li><b>Aniqlanish sohasi</b> — x qabul qilishi mumkin bo'lgan qiymatlar. y = 1/x da x ≠ 0.</li><li><b>Qiymatlar sohasi</b> — y qabul qiladigan qiymatlar. y = x² da y ≥ 0.</li><li><b>O'suvchi / kamayuvchi</b> — x oshganda y oshadimi yoki kamayadimi.</li></ul>
<h2>Funksiyalar oilasi</h2>${TOOL}
${N("Grafikni tekshirish: har qanday vertikal chiziq grafikni ko'pi bilan bir marta kesishi kerak. Aks holda bu funksiya emas.")}`,
tool:{in:[["f","Funksiya","sq",[["lin","y = ax (chiziqli)"],["sq","y = ax² (parabola)"],["cub","y = ax³ (kubik)"],["abs","y = a|x| (modul)"],["inv","y = a/x (giperbola)"],["sqrt","y = a√x (ildiz)"]]],["a","a",1,-3,3,0.5]],plot:{xr:[-6,6],yr:[-8,8],fns:v=>{const a=v.a,m={lin:x=>a*x,sq:x=>a*x*x,cub:x=>a*x**3,abs:x=>a*Math.abs(x),inv:x=>Math.abs(x)<1e-3?NaN:a/x,sqrt:x=>x<0?NaN:a*Math.sqrt(x)};return[[m[v.f],"var(--g)"]]}},
 out:v=>{const t={lin:["Barcha sonlar","Barcha sonlar"],sq:["Barcha sonlar",v.a>=0?"y ≥ 0":"y ≤ 0"],cub:["Barcha sonlar","Barcha sonlar"],abs:["Barcha sonlar",v.a>=0?"y ≥ 0":"y ≤ 0"],inv:["x ≠ 0","y ≠ 0"],sqrt:["x ≥ 0",v.a>=0?"y ≥ 0":"y ≤ 0"]}[v.f];return`<p><b>Aniqlanish sohasi:</b> ${t[0]}<br><b>Qiymatlar sohasi:</b> ${v.a?t[1]:"y = 0"}</p><p>a ni o'zgartirib, grafik qanday cho'zilishi va ag'darilishini kuzating.</p>`}},
quiz:[["f(x) = x² − 1. f(3) = ?",["8","5","9"],0,"9 − 1 = 8."],["y = 1/x da qaysi x mumkin emas?",["1","0","−1"],1,"Nolga bo'lib bo'lmaydi."],["y = −2x qanday funksiya?",["O'suvchi","Kamayuvchi","O'zgarmas"],1,"k < 0 — kamayuvchi."]]},

progressiya:{html:`<p><b>Progressiya</b> — ma'lum qoida bo'yicha davom etadigan sonlar ketma-ketligi.</p>
<h2>Arifmetik progressiya</h2><p>Har bir had oldingisiga bir xil <b>ayirma d</b> qo'shilib hosil bo'ladi: 3, 7, 11, 15… (d = 4).</p><p class="formula">aₙ = a₁ + (n − 1)d</p><p class="formula">Sₙ = (a₁ + aₙ) × n ÷ 2</p>
${E("Yosh Gauss 1 dan 100 gacha sonlar yig'indisini bir zumda topgan: (1 + 100) × 100 ÷ 2 = 5 050.")}
<h2>Geometrik progressiya</h2><p>Har bir had oldingisini bir xil <b>maxraj q</b> ga ko'paytirib hosil bo'ladi: 2, 6, 18, 54… (q = 3).</p><p class="formula">bₙ = b₁ × qⁿ⁻¹</p><p class="formula">Sₙ = b₁(qⁿ − 1) ÷ (q − 1)</p>${TOOL}
${N("Bank omonati murakkab foizda geometrik progressiya bo'yicha o'sadi. <a href='#bank-foizi'>Bank foizi darsi →</a>")}`,
tool:{in:[["t","Turi","a",[["a","Arifmetik"],["g","Geometrik"]]],["a1","Birinchi had",3],["d","Ayirma d yoki maxraj q",4],["n","n (hadlar soni)",10,1,30,1]],out:v=>{const{a1,d,n}=v,ar=v.t==="a",term=k=>ar?a1+(k-1)*d:a1*d**(k-1),an=term(n),S=ar?(a1+an)*n/2:d===1?a1*n:a1*(d**n-1)/(d-1);return`<p>${[...Array(Math.min(n,10))].map((_,i)=>fmt(term(i+1))).join(", ")}${n>10?", …":""}</p><div class="stats"><div>${n}-had<b>${fmt(an)}</b></div><div>Yig'indi Sₙ<b>${fmt(S)}</b></div></div>`}},
quiz:[["2, 5, 8, 11… ayirmasi:",["2","3","5"],1,"5 − 2 = 3."],["1, 2, 4, 8… 6-hadi:",["32","16","64"],0,"1 × 2⁵ = 32."],["1 + 2 + … + 10 = ?",["50","55","100"],1,"(1 + 10) × 10 ÷ 2 = 55."]]},

logarifm:{html:`<p><b>Logarifm</b> darajaga teskari savolga javob beradi: «a sonini qanday darajaga ko'tarsak, b hosil bo'ladi?»</p><p class="formula">logₐ b = c  ⇔  aᶜ = b</p>
${E("log₂ 8 = 3, chunki 2³ = 8. log₁₀ 1000 = 3, chunki 10³ = 1000.")}
<p>Asos 10 bo'lsa — <b>o'nli logarifm</b> (lg), asos e ≈ 2,718 bo'lsa — <b>natural logarifm</b> (ln).</p>
<h2>Xossalari</h2><table class="mt" style="width:100%;max-width:560px"><tr><th>Qoida</th><th>Misol</th></tr><tr><td>logₐ(xy) = logₐx + logₐy</td><td>lg 200 = lg 2 + lg 100</td></tr><tr><td>logₐ(x/y) = logₐx − logₐy</td><td>log₂ 4 = log₂ 32 − log₂ 8</td></tr><tr><td>logₐ(xⁿ) = n · logₐx</td><td>log₃ 81 = 4 · log₃ 3 = 4</td></tr><tr><td>logₐ1 = 0, logₐa = 1</td><td>lg 1 = 0</td></tr></table>${TOOL}
${N("Logarifmlar zilzila kuchini (Rixter shkalasi), tovush balandligini (detsibel) o'lchashda ishlatiladi: 1 ball farq — 10 baravar farq.")}`,
tool:{in:[["a","Asos a","2",[["2","2"],["10","10"],["e","e ≈ 2,718"]]],["b","Son b",8]],plot:{xr:[-1,10],yr:[-4,8],fns:v=>{const a=v.a==="e"?Math.E:+v.a;return[[x=>x>0?Math.log(x)/Math.log(a):NaN,"var(--g)"],[x=>a**x,"var(--o)",1]]},extra:(v,X,Y)=>{const a=v.a==="e"?Math.E:+v.a,r=Math.log(v.b)/Math.log(a);return v.b>0&&v.b<=10&&Math.abs(r)<8?pt(X,Y,v.b,r,"var(--y)"):""}},
 out:v=>{const a=v.a==="e"?Math.E:+v.a,an=v.a==="e"?"e":v.a;if(v.b<=0)return"b musbat bo'lishi kerak.";const r=Math.log(v.b)/Math.log(a);return`<div class="big" style="font-size:38px">log${v.a==="e"?"ₑ":v.a==="2"?"₂":"₁₀"} ${fmt(v.b)} = ${fmt(r,4)}</div><p>Tekshiruv: ${an}^${fmt(r,4)} ≈ ${fmt(a**r,3)}</p><p style="color:var(--mute);font-size:15px">Yashil — logarifm, to'q sariq punktir — ko'rsatkichli funksiya. Ular y = x chizig'iga nisbatan simmetrik.</p>`}},
quiz:[["log₃ 9 = ?",["2","3","27"],0,"3² = 9."],["lg 0,01 = ?",["−2","2","0,01"],0,"10⁻² = 0,01."],["log₅ 1 = ?",["5","1","0"],2,"Istalgan asosda log 1 = 0."]]},

limit:{html:`<p><b>Limit</b> — funksiya qiymati x biror songa yaqinlashganda nimaga «intilishi». Muhimi: x o'sha songa <b>yetib bormaydi</b>, faqat cheksiz yaqinlashadi.</p>
${E("f(x) = (x² − 1) ÷ (x − 1). x = 1 da ifoda ma'nosiz (0 ÷ 0). Lekin x = 0,9; 0,99; 0,999 da f(x) = 1,9; 1,99; 1,999 — qiymat 2 ga intiladi. Yoziladi: lim(x→1) f(x) = 2.")}
<p>Bu yerda kasrni qisqartirsak ham bo'ladi: (x − 1)(x + 1) ÷ (x − 1) = x + 1 → 2. Grafikda x = 1 nuqtada «teshik» bor.</p>${TOOL}
<h2>Cheksizlikdagi limit</h2><p>x cheksiz kattalashganda 1/x nolga intiladi: lim(x→∞) 1/x = 0. Grafik o'qqa tobora yaqinlashadi, lekin hech qachon tegmaydi.</p>
${N("Limit — hosila va integralning poydevori. Ularni tushunish uchun avval limitni his qilish kerak.")}`,
tool:{in:[["f","Misol","a",[["a","(x² − 1)/(x − 1), x → 1"],["b","sin x / x, x → 0"],["c","1/x, x → ∞"]]]],plot:{xr:v=>v.f==="c"?[0,20]:[-4,4],yr:v=>v.f==="c"?[-0.5,1.5]:v.f==="b"?[-0.5,1.5]:[-1,5],fns:v=>[[{a:x=>Math.abs(x-1)<1e-9?NaN:(x*x-1)/(x-1),b:x=>Math.abs(x)<1e-9?NaN:Math.sin(x)/x,c:x=>x<=0?NaN:1/x}[v.f],"var(--b)"]],extra:(v,X,Y)=>v.f==="a"?`<circle cx="${X(1)}" cy="${Y(2)}" r="7" fill="var(--board)" stroke="var(--y)" stroke-width="3"/>`:v.f==="b"?`<circle cx="${X(0)}" cy="${Y(1)}" r="7" fill="var(--board)" stroke="var(--y)" stroke-width="3"/>`:""},
 out:v=>{const f={a:x=>(x*x-1)/(x-1),b:x=>Math.sin(x)/x,c:x=>1/x}[v.f],xs=v.f==="a"?[0.9,0.99,0.999,1.001,1.01,1.1]:v.f==="b"?[0.5,0.1,0.01,-0.01,-0.1]:[10,100,1000,10000,1e6],L={a:"2",b:"1",c:"0"}[v.f];return`<table class="mt"><tr><th>x</th><th>f(x)</th></tr>${xs.map(x=>`<tr><td>${fmt(x,6)}</td><td>${fmt(f(x),6)}</td></tr>`).join("")}</table><div class="big" style="font-size:36px">Limit = ${L}</div>`}},
quiz:[["lim(x→2) (3x + 1) = ?",["7","6","5"],0,"Uzluksiz funksiyada shunchaki qo'yamiz: 3 × 2 + 1."],["lim(x→∞) 5/x = ?",["5","∞","0"],2,"Maxraj cheksiz o'sadi."],["Limitda x chegaraviy songa…",["Albatta teng bo'ladi","Faqat yaqinlashadi"],1,"Limit — intilish, yetib borish shart emas."]]},

hosila:{html:`<p><b>Hosila</b> — funksiyaning o'zgarish tezligi. Mashina spidometri ko'rsatgan tezlik — bosib o'tilgan yo'lning vaqt bo'yicha hosilasi.</p>
<p>Geometrik ma'nosi: hosila grafikka shu nuqtada o'tkazilgan <b>urinma chiziqning qiyaligi</b>.</p>${TOOL}
<h2>Asosiy qoidalar</h2><table class="mt" style="width:100%;max-width:560px"><tr><th>Funksiya</th><th>Hosila</th></tr><tr><td>c (o'zgarmas)</td><td>0</td></tr><tr><td>xⁿ</td><td>n · xⁿ⁻¹</td></tr><tr><td>sin x</td><td>cos x</td></tr><tr><td>cos x</td><td>−sin x</td></tr><tr><td>f + g</td><td>f′ + g′</td></tr></table>
${E("(x³ + 5x)′ = 3x² + 5. x = 1 nuqtada qiyalik 3 + 5 = 8.")}
${N("Hosila nolga teng nuqtalarda funksiya ko'pincha eng katta yoki eng kichik qiymatga erishadi. Shu usul bilan, masalan, eng tejamkor quti o'lchamlari topiladi.")}`,
tool:{in:[["f","Funksiya","sq",[["sq","f(x) = x²"],["cub","f(x) = x³ − 3x"],["sin","f(x) = sin x"]]],["x0","x₀ nuqta",1,-3,3,0.1]],plot:{xr:[-4,4],yr:[-5,5],fns:v=>{const F={sq:[x=>x*x,x=>2*x],cub:[x=>x**3-3*x,x=>3*x*x-3],sin:[Math.sin,Math.cos]}[v.f],y0=F[0](v.x0),k=F[1](v.x0);return[[F[0],"var(--b)"],[x=>y0+k*(x-v.x0),"var(--p)",1]]},extra:(v,X,Y)=>{const f={sq:x=>x*x,cub:x=>x**3-3*x,sin:Math.sin}[v.f];return pt(X,Y,v.x0,f(v.x0),"var(--y)")}},
 out:v=>{const F={sq:[x=>x*x,x=>2*x,"2x"],cub:[x=>x**3-3*x,x=>3*x*x-3,"3x² − 3"],sin:[Math.sin,Math.cos,"cos x"]}[v.f],y0=F[0](v.x0),k=F[1](v.x0);return`<p>f′(x) = <b>${F[2]}</b></p><div class="big" style="font-size:38px">f′(${fmt(v.x0,1)}) = ${fmt(k,3)}</div><p>Urinma (pushti punktir): y = ${poly([[+k.toFixed(3),"x"],[+(y0-k*v.x0).toFixed(3),""]])}</p><p>${Math.abs(k)<0.05?"Qiyalik nolga yaqin — bu cho'qqi yoki chuqurlik!":k>0?"Funksiya shu nuqtada o'smoqda.":"Funksiya shu nuqtada kamaymoqda."}</p>`}},
quiz:[["(x⁴)′ = ?",["4x³","x³","4x"],0,"n · xⁿ⁻¹ = 4x³."],["(7)′ = ?",["7","1","0"],2,"O'zgarmasning hosilasi 0."],["Hosilaning geometrik ma'nosi:",["Grafik ostidagi yuza","Urinma qiyaligi","Funksiya qiymati"],1,"Urinma chiziqning qiyaligi."]]},

integral:{html:`<p><b>Integral</b> — grafik ostidagi yuza. Uni topish uchun yuzani ko'plab ingichka to'rtburchaklarga bo'lib, ularning yuzalarini qo'shamiz. To'rtburchaklar qancha ingichka bo'lsa, natija shuncha aniq.</p>${TOOL}
<h2>Boshlang'ich funksiya</h2><p>Integral hosilaga teskari amal. Agar F′(x) = f(x) bo'lsa, F — f ning boshlang'ich funksiyasi.</p><p class="formula">∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C</p>
<h2>Nyuton–Leybnits formulasi</h2><p class="formula">∫ₐᵇ f(x) dx = F(b) − F(a)</p>
${E("∫₀³ x² dx = 3³/3 − 0 = 9.")}
${N("Integral yordamida yo'l (tezlik grafigi ostidagi yuza), suv hajmi, bajarilgan ish hisoblanadi.")}`,
tool:{in:[["f","Funksiya","sq",[["sq","f(x) = x²"],["lin","f(x) = x/2 + 1"],["sqrt","f(x) = √x"]]],["a","a (boshlanish)",0,0,4,0.5],["b","b (tugash)",3,0.5,5,0.5],["n","To'rtburchaklar soni",8,1,60,1]],plot:{xr:[-0.5,5.5],yr:[-1,10],fns:v=>[[{sq:x=>x*x,lin:x=>x/2+1,sqrt:x=>x<0?NaN:Math.sqrt(x)}[v.f],"var(--b)"]],
 under:(v,X,Y)=>{const f={sq:x=>x*x,lin:x=>x/2+1,sqrt:x=>Math.sqrt(Math.max(0,x))}[v.f],a=Math.min(v.a,v.b),b=Math.max(v.a,v.b),h=(b-a)/v.n;let g="";for(let i=0;i<v.n;i++){const x=a+i*h,y=f(x+h/2);g+=`<rect x="${X(x)}" y="${Y(Math.max(y,0))}" width="${Math.max(0,X(x+h)-X(x))}" height="${Math.abs(Y(0)-Y(y))}" fill="var(--y)" fill-opacity=".28" stroke="var(--y)" stroke-width="1"/>`}return g}},
 out:v=>{const f={sq:x=>x*x,lin:x=>x/2+1,sqrt:x=>Math.sqrt(Math.max(0,x))}[v.f],F={sq:x=>x**3/3,lin:x=>x*x/4+x,sqrt:x=>2/3*x**1.5}[v.f],a=Math.min(v.a,v.b),b=Math.max(v.a,v.b),h=(b-a)/v.n;let s=0;for(let i=0;i<v.n;i++)s+=f(a+i*h+h/2)*h;const ex=F(b)-F(a);return`<div class="stats"><div>To'rtburchaklar yig'indisi<b>${fmt(s,4)}</b></div><div>Aniq integral<b>${fmt(ex,4)}</b></div><div>Xato<b>${fmt(Math.abs(s-ex),4)}</b></div></div><p>To'rtburchaklar sonini oshiring — xato kamayadi.</p>`}},
quiz:[["∫ 2x dx = ?",["x² + C","2x² + C","2 + C"],0,"(x²)′ = 2x."],["∫₀² x dx = ?",["2","4","1"],0,"x²/2 dan: 4/2 − 0 = 2."],["Integralning geometrik ma'nosi:",["Urinma qiyaligi","Grafik ostidagi yuza","Grafik uzunligi"],1,"Egri chiziq ostidagi yuza."]]}
});
}
