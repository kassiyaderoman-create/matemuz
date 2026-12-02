/* MatemUz — 10–11-sinf tenglamalari */
{
const pt=(X,Y,x,y,c)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${c}" stroke="var(--board)" stroke-width="2"/>`;
const hline=(X,Y,y,c,xr)=>`<line x1="${X(xr[0])}" y1="${Y(y)}" x2="${X(xr[1])}" y2="${Y(y)}" stroke="${c}" stroke-width="3" stroke-dasharray="8 6"/>`;

Object.assign(L,{
"modulli-tenglama":{prac:"l",html:`<p><b>Modul</b> (absolyut qiymat) — sonning noldan masofasi: |5| = 5, |−5| = 5. Masofa manfiy bo'lmaydi, shuning uchun modul doim ≥ 0.</p>
<h2>|f(x)| = a ko'rinishi</h2><ul><li>a &gt; 0 bo'lsa, ikki holat: f(x) = a yoki f(x) = −a.</li><li>a = 0 bo'lsa: f(x) = 0.</li><li>a &lt; 0 bo'lsa: <b>yechim yo'q</b>.</li></ul>
${E("|2x − 3| = 7. Birinchi holat: 2x − 3 = 7, x = 5. Ikkinchi holat: 2x − 3 = −7, x = −2. Javob: −2; 5.")}
<h2>Geometrik ma'no</h2><p>|x − a| — son o'qida x dan a gacha masofa. |x − 2| = 5 «2 dan 5 birlik uzoqdagi sonlar» degani: −3 va 7.</p>${TOOL}
<h2>|f(x)| = |g(x)|</h2><p>Ikki holat: f(x) = g(x) yoki f(x) = −g(x).</p>${E("|x − 1| = |x + 5|: x − 1 = x + 5 — yechim yo'q; x − 1 = −x − 5 ⇒ x = −2.")}
${N("Murakkab tenglamalarda modul ichidagi ifoda nolga aylanadigan nuqtalar son o'qini oraliqlarga bo'ladi. Har bir oraliqda modulni ishorasiga qarab ochib yechiladi.")}`,
tool:{in:[["a","a",2,-6,6,1],["b","b",5,-2,8,1]],plot:{xr:[-12,12],yr:[-3,12],fns:v=>[[x=>Math.abs(x-v.a),"var(--p)"]],extra:(v,X,Y)=>hline(X,Y,v.b,"var(--y)",[-12,12])+(v.b>=0?[v.a-v.b,v.a+v.b].filter(x=>Math.abs(x)<=12).map(x=>pt(X,Y,x,v.b,"var(--b)")).join(""):"")},
 out:v=>`<p class="formula" style="margin:0">|x ${v.a<0?"+ "+(-v.a):"− "+v.a}| = ${fmt(v.b)}</p><div class="big" style="font-size:36px">${v.b<0?"Yechim yo'q":v.b===0?`x = ${fmt(v.a)}`:`x₁ = ${fmt(v.a-v.b)}, x₂ = ${fmt(v.a+v.b)}`}</div><p style="color:var(--mute);font-size:15px">Pushti — y = |x − a|, sariq punktir — y = b. Kesishish nuqtalari — ildizlar.</p>`},
quiz:[["|x| = 4 ildizlari:",["4","−4 va 4","Yo'q"],1,"Noldan 4 birlik uzoqdagi sonlar."],["|x + 1| = −3:",["x = −4","x = 2","Yechim yo'q"],2,"Modul manfiy bo'lmaydi."],["|3x − 6| = 0:",["x = 2","x = −2","x = 0"],0,"3x − 6 = 0."]]},

"irratsional-tenglama":{prac:"r",html:`<p><b>Irratsional tenglama</b> — noma'lum ildiz ostida turgan tenglama: √(x + 3) = 5.</p>
<h2>Yechish usuli</h2><ol><li><b>Aniqlanish sohasi:</b> ildiz ostidagi ifoda ≥ 0.</li><li>Ildizni yolg'iz qoldirib, ikki tomonni <b>kvadratga</b> ko'taramiz.</li><li>Hosil bo'lgan tenglamani yechamiz.</li><li><b>Albatta tekshiramiz!</b> Kvadratga ko'tarishda «begona» ildizlar paydo bo'lishi mumkin.</li></ol>
${E("√(x + 3) = 5 ⇒ x + 3 = 25 ⇒ x = 22. Tekshiruv: √25 = 5 ✓")}
${E("√(x + 6) = x. Kvadratga: x + 6 = x² ⇒ x² − x − 6 = 0 ⇒ x = 3 yoki x = −2. Tekshiruv: √9 = 3 ✓, √4 = 2 ≠ −2 ✗. Javob: x = 3.")}
${N("<b>Diqqat:</b> √A = B tenglamada B ≥ 0 bo'lishi shart, chunki arifmetik ildiz manfiy bo'lmaydi. Shuning uchun √(x − 1) = −2 ning yechimi yo'q.")}
<h2>Grafikda</h2>${TOOL}`,
tool:{in:[["a","a",3,-8,8,1],["b","b",5,-2,6,1]],plot:{xr:[-10,40],yr:[-2,8],fns:v=>[[x=>x+v.a<0?NaN:Math.sqrt(x+v.a),"var(--g)"]],extra:(v,X,Y)=>hline(X,Y,v.b,"var(--y)",[-10,40])+(v.b>=0&&v.b*v.b-v.a<=40?pt(X,Y,v.b*v.b-v.a,v.b,"var(--b)"):"")},
 out:v=>`<p class="formula" style="margin:0">√(x ${v.a<0?"− "+(-v.a):"+ "+v.a}) = ${fmt(v.b)}</p><div class="big" style="font-size:36px">${v.b<0?"Yechim yo'q":`x = ${fmt(v.b*v.b)} ${v.a<0?"+ "+(-v.a):"− "+v.a} = ${fmt(v.b*v.b-v.a)}`}</div>`},
quiz:[["√(x − 4) = 3. x = ?",["13","7","5"],0,"x − 4 = 9."],["√(2x) = −4 ning yechimi:",["x = 8","x = −8","Yo'q"],2,"Arifmetik ildiz manfiy bo'lmaydi."],["Irratsional tenglamada nimani albatta qilish kerak?",["Tekshirish","Bo'lish","Logarifmlash"],0,"Begona ildizlarni chiqarib tashlash uchun."]]},

"korsatkichli-tenglama":{prac:"m",html:`<p><b>Ko'rsatkichli tenglama</b> — noma'lum daraja ko'rsatkichida turgan tenglama: 2ˣ = 32, 3²ˣ⁻¹ = 27.</p>
<h2>Asosiy g'oya: bir xil asosga keltirish</h2><p>Agar aᶠ⁽ˣ⁾ = aᵍ⁽ˣ⁾ bo'lsa (a &gt; 0, a ≠ 1), u holda f(x) = g(x).</p>
${E("2ˣ⁺¹ = 16 ⇒ 2ˣ⁺¹ = 2⁴ ⇒ x + 1 = 4 ⇒ x = 3.")}
${E("9ˣ = 27 ⇒ 3²ˣ = 3³ ⇒ 2x = 3 ⇒ x = 1,5.")}
<h2>Yangi o'zgaruvchi kiritish</h2>${E("4ˣ − 3 · 2ˣ − 4 = 0. 2ˣ = t (t &gt; 0) desak: t² − 3t − 4 = 0 ⇒ t = 4 yoki t = −1. t = −1 to'g'ri kelmaydi (2ˣ &gt; 0). 2ˣ = 4 ⇒ x = 2.")}
<h2>Asos bir xilga keltirilmasa</h2><p>Logarifm yordam beradi: 2ˣ = 7 ⇒ x = log₂ 7 ≈ 2,807.</p>${TOOL}
${N("aˣ doim musbat. Shuning uchun 3ˣ = −9 kabi tenglamaning yechimi yo'q.")}`,
tool:{in:[["a","Asos a","2",[["2","2"],["3","3"],["5","5"],["0.5","0,5"]]],["c","Natija c",32]],plot:{xr:[-4,6],yr:[-2,40],fns:v=>[[x=>(+v.a)**x,"var(--o)"]],extra:(v,X,Y)=>{const x=Math.log(v.c)/Math.log(+v.a);return hline(X,Y,v.c,"var(--y)",[-4,6])+(v.c>0&&v.c<=40&&Math.abs(x)<=6?pt(X,Y,x,v.c,"var(--b)"):"")}},
 out:v=>{const a=+v.a;if(v.c<=0)return`<div class="big" style="font-size:34px">Yechim yo'q</div><p>${String(v.a).replace(".",",")}ˣ doim musbat.</p>`;const x=Math.log(v.c)/Math.log(a);return`<p class="formula" style="margin:0">${String(v.a).replace(".",",")}ˣ = ${fmt(v.c)}</p><div class="big" style="font-size:36px">x = ${Number.isInteger(Math.round(x*1e9)/1e9)?fmt(x,0):"log "+fmt(v.c)+" ≈ "+fmt(x,4)}</div>`}},
quiz:[["3ˣ = 81. x = ?",["3","4","27"],1,"81 = 3⁴."],["2ˣ⁻¹ = 8. x = ?",["3","4","2"],1,"x − 1 = 3."],["5ˣ = −25 ning yechimi:",["x = −2","x = 2","Yo'q"],2,"5ˣ doim musbat."]]},

"logarifmik-tenglama":{prac:"n",html:`<p><b>Logarifmik tenglama</b> — noma'lum logarifm belgisi ostida turgan tenglama: log₂(x + 1) = 3.</p>
<h2>Yechish usuli</h2><ol><li><b>Aniqlanish sohasi (ASS):</b> logarifm ostidagi ifoda &gt; 0, asos &gt; 0 va ≠ 1.</li><li>Ta'rifdan foydalanamiz: logₐ f(x) = b ⇒ f(x) = aᵇ.</li><li>Topilgan ildiz ASS ga tegishli ekanini tekshiramiz.</li></ol>
${E("log₃(2x − 1) = 2 ⇒ 2x − 1 = 9 ⇒ x = 5. ASS: 2 · 5 − 1 = 9 &gt; 0 ✓")}
<h2>Xossalardan foydalanish</h2>${E("lg x + lg(x − 3) = 1 ⇒ lg(x(x − 3)) = 1 ⇒ x² − 3x = 10 ⇒ x = 5 yoki x = −2. ASS: x &gt; 3, shuning uchun faqat x = 5.")}
<h2>Bir xil asosli logarifmlar tengligi</h2><p>logₐ f(x) = logₐ g(x) ⇒ f(x) = g(x) (va ikkalasi ham musbat).</p>${TOOL}
${N("ASSni unutish — eng ko'p uchraydigan xato. Imtihonda har bir javobni logarifm ostiga qo'yib tekshiring!")}`,
tool:{in:[["a","Asos a","2",[["2","2"],["3","3"],["10","10"]]],["k","k",2,1,5,1],["m","m",-1,-10,10,1],["b","b",3,0,4,1]],plot:{xr:[-2,30],yr:[-3,6],fns:v=>[[x=>v.k*x+v.m>0?Math.log(v.k*x+v.m)/Math.log(+v.a):NaN,"var(--g)"]],extra:(v,X,Y)=>{const x=((+v.a)**v.b-v.m)/v.k;return hline(X,Y,v.b,"var(--y)",[-2,30])+(x>=-2&&x<=30?pt(X,Y,x,v.b,"var(--b)"):"")}},
 out:v=>{const a=+v.a,p=a**v.b,x=(p-v.m)/v.k;return`<p class="formula" style="margin:0">log${v.a==="10"?"₁₀":v.a==="2"?"₂":"₃"}(${v.k===1?"":v.k}x ${v.m<0?"− "+(-v.m):"+ "+v.m}) = ${v.b}</p><p>${v.k}x ${v.m<0?"− "+(-v.m):"+ "+v.m} = ${v.a}${sup(v.b)} = ${fmt(p)}</p><div class="big" style="font-size:36px">x = ${fmt(x,4)}</div><p>ASS tekshiruvi: ${fmt(v.k*x+v.m)} &gt; 0 ✓</p>`}},
quiz:[["log₂ x = 5. x = ?",["10","32","25"],1,"x = 2⁵."],["lg(x − 2) = 1. x = ?",["12","3","10"],0,"x − 2 = 10."],["log₃(x) = log₃(7 − x). x = ?",["3,5","7","0"],0,"x = 7 − x."]]},

"trigonometrik-tenglama":{prac:"o",html:`<p><b>Trigonometrik tenglama</b> — noma'lum trigonometrik funksiya ostida turgan tenglama: sin x = ½, cos 2x = 0.</p>
<p>Trigonometrik funksiyalar davriy bo'lgani uchun bunday tenglamalarning ildizlari <b>cheksiz ko'p</b>. Shuning uchun javob umumiy formula bilan yoziladi (n — istalgan butun son).</p>
<h2>Eng sodda tenglamalar</h2><table class="mt" style="width:100%;max-width:640px"><tr><th>Tenglama</th><th>Yechimi</th></tr><tr><td>sin x = a, |a| ≤ 1</td><td>x = (−1)ⁿ arcsin a + πn</td></tr><tr><td>cos x = a, |a| ≤ 1</td><td>x = ± arccos a + 2πn</td></tr><tr><td>tg x = a</td><td>x = arctg a + πn</td></tr><tr><td>sin x = 0</td><td>x = πn</td></tr><tr><td>cos x = 0</td><td>x = π/2 + πn</td></tr></table>
${E("sin x = ½. Asosiy yechimlar [0°; 360°) da: 30° va 150°. Umumiy: x = (−1)ⁿ π/6 + πn.")}
${N("|a| &gt; 1 bo'lsa, sin x = a va cos x = a tenglamalarining yechimi yo'q: sinus va kosinus −1 dan 1 gacha qiymat oladi.")}
<h2>Grafikda ko'ring</h2><p>y = sin x (yoki cos x) to'lqini va y = a chizig'ining kesishish nuqtalari — ildizlar.</p>${TOOL}
<h2>Murakkabroq tenglamalar</h2>${E("2sin²x − sin x − 1 = 0. sin x = t: 2t² − t − 1 = 0 ⇒ t = 1 yoki t = −½. sin x = 1 ⇒ x = 90°; sin x = −½ ⇒ x = 210°, 330° ([0°; 360°) oralig'ida).")}`,
tool:{in:[["f","Funksiya","sin",[["sin","sin x"],["cos","cos x"]]],["a","a",0.5,-1.2,1.2,0.1]],plot:{xr:[0,360],yr:[-1.5,1.5],fns:v=>[[x=>Math[v.f](x*Math.PI/180),"var(--p)"]],extra:(v,X,Y)=>{let g=hline(X,Y,v.a,"var(--y)",[0,360]);if(Math.abs(v.a)<=1){const b=(v.f==="sin"?Math.asin(v.a):Math.acos(v.a))*180/Math.PI;const r=v.f==="sin"?[b,180-b]:[b,360-b];[...new Set(r.map(x=>Math.round(((x%360)+360)%360*1000)/1000))].forEach(x=>g+=pt(X,Y,x,v.a,"var(--b)"))}return g}},
 out:v=>{if(Math.abs(v.a)>1+1e-9)return`<div class="big" style="font-size:34px">Yechim yo'q</div><p>|a| &gt; 1.</p>`;const b=(v.f==="sin"?Math.asin(v.a):Math.acos(v.a))*180/Math.PI,r=v.f==="sin"?[b,180-b]:[b,360-b],u=[...new Set(r.map(x=>Math.round(((x%360)+360)%360*100)/100))].sort((x,y)=>x-y);return`<p class="formula" style="margin:0">${v.f} x = ${fmt(v.a,1)}</p><div class="big" style="font-size:34px">x = ${u.map(x=>fmt(x,2)+"°").join("; ")}</div><p>[0°; 360°) oralig'ida. Qolgan ildizlar ${v.f==="sin"||u.length>1?"360°":"360°"} ga karrali qo'shib topiladi.</p>`}},
quiz:[["cos x = 1 ning [0°; 360°) dagi ildizi:",["0°","90°","180°"],0,"cos 0° = 1."],["sin x = 2:",["x = 90°","x = 30°","Yechim yo'q"],2,"Sinus 1 dan katta bo'lmaydi."],["tg x = 1 ning [0°; 180°) dagi ildizi:",["45°","60°","90°"],0,"tg 45° = 1."]]}
});
}
