/* MatemUz — Ma'lumotlar, Pul va Fizika darslari */
{
const nums=s=>(String(s).match(/-?\d[\d\s]*(?:[.,]\d+)?/g)||[]).map(x=>+x.replace(/\s/g,"").replace(",","."));
const pairs=s=>String(s).split(/[;\n]|,(?=\s*[^\d\s])/).map(x=>x.split(":")).filter(p=>p.length===2&&p[0].trim()&&!isNaN(+p[1].replace(/\s/g,"").replace(",","."))).map(([a,b])=>[a.trim(),+b.replace(/\s/g,"").replace(",",".")]);
const COL=["var(--b)","var(--p)","var(--g)","var(--y)","var(--o)","var(--l)","var(--r)","#9ee7e0"];
const bars=(rows,unit="")=>{const mx=Math.max(...rows.map(r=>r[1]),1e-9);return`<div class="bars">${rows.map(([l,v],i)=>`<div><span>${esc(l)}</span><i style="width:${Math.max(0,v)/mx*100}%;background:${COL[i%COL.length]}"></i><span>${fmt(v)}${unit}</span></div>`).join("")}</div>`};
const pie=rows=>{const t=rows.reduce((a,r)=>a+Math.max(0,r[1]),0);if(!t)return"";let a=-Math.PI/2,g="";rows.forEach(([l,v],i)=>{const f=Math.max(0,v)/t,b=a+f*2*Math.PI;if(f>=0.9999)g+=`<circle cx="90" cy="90" r="80" fill="${COL[i%COL.length]}"/>`;else if(f>0)g+=`<path d="M90,90 L${90+80*Math.cos(a)},${90+80*Math.sin(a)} A80,80 0 ${f>0.5?1:0} 1 ${90+80*Math.cos(b)},${90+80*Math.sin(b)} Z" fill="${COL[i%COL.length]}" stroke="var(--board)" stroke-width="2"/>`;a=b});return`<div class="row" style="gap:20px;align-items:center"><svg viewBox="0 0 180 180" style="width:180px" role="img" aria-label="Doiraviy diagramma">${g}</svg><div>${rows.map(([l,v],i)=>`<div><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${COL[i%COL.length]}"></span> ${esc(l)} — ${fmt(Math.max(0,v)/t*100,1)}%</div>`).join("")}</div></div>`};

Object.assign(L,{
"malumot-turlari":{html:`<p><b>Ma'lumotlar</b> — biz yig'gan faktlar: sinfdoshlarning bo'yi, sevimli mevasi, kunlik harorat. Ularni to'g'ri tahlil qilish uchun avval turini aniqlash kerak.</p>
<h2>Turlari</h2><ul><li><b>Sifat ma'lumotlari</b> — so'z bilan ifodalanadi: rang, mevaning nomi, viloyat.</li><li><b>Son ma'lumotlari</b> — son bilan ifodalanadi:<ul><li><b>Diskret</b> — sanaladi, butun bo'ladi: oiladagi bolalar soni.</li><li><b>Uzluksiz</b> — o'lchanadi, istalgan qiymat olishi mumkin: bo'y (152,4 sm), vazn.</li></ul></li></ul>
<h2>Ma'lumot yig'ish</h2><p>So'rovnoma, kuzatish, o'lchash yoki tajriba orqali. Yig'ilgan ma'lumotni <b>chastota jadvaliga</b> joylaymiz — har bir qiymat necha marta uchraganini sanaymiz.</p>
<h2>Chastota jadvali tuzing</h2><p>Sinfdoshlaringizning javoblarini vergul bilan yozing:</p>${TOOL}
${N("Sifat ma'lumotlaridan o'rta arifmetik hisoblab bo'lmaydi, lekin modasini (eng ko'p uchraganini) topsa bo'ladi.")}`,
tool:{in:[["s","Javoblar","olma, uzum, olma, anor, qovun, uzum, olma, anor, olma, qovun, uzum, olma","text"]],out:v=>{const w=String(v.s).split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean);if(!w.length)return"Javoblarni kiriting.";const c={};w.forEach(x=>c[x]=(c[x]||0)+1);const r=Object.entries(c).sort((a,b)=>b[1]-a[1]);return`<table class="mt"><tr><th>Qiymat</th><th>Chastota</th><th>Ulush</th></tr>${r.map(([k,n])=>`<tr><td>${esc(k)}</td><td>${n}</td><td>${fmt(n/w.length*100,1)}%</td></tr>`).join("")}<tr><th>Jami</th><th>${w.length}</th><th>100%</th></tr></table>${bars(r)}<p>Moda: <b>${esc(r[0][0])}</b></p>`}},
quiz:[["Ko'zning rangi qanday ma'lumot?",["Sifat","Diskret","Uzluksiz"],0,"So'z bilan ifodalanadi."],["Sinfdagi o'quvchilar soni:",["Uzluksiz","Diskret","Sifat"],1,"Sanaladi, butun son."],["Bo'y uzunligi qanday ma'lumot?",["Diskret","Uzluksiz","Sifat"],1,"O'lchanadi, istalgan qiymat."]]},

diagramma:{html:`<p>Diagramma ma'lumotni bir qarashda tushunishga yordam beradi. Har bir savolga o'z diagrammasi mos.</p>
<ul><li><b>Ustunli diagramma</b> — guruhlarni solishtirish uchun: qaysi meva ko'proq sotildi?</li><li><b>Chiziqli diagramma</b> — vaqt bo'yicha o'zgarish uchun: oylik harorat.</li><li><b>Doiraviy diagramma</b> — butunning qismlari uchun: oila byudjeti qanday taqsimlangan? Bo'laklar yig'indisi 100%.</li></ul>
<h2>O'z diagrammangizni tuzing</h2><p>«nom: son» ko'rinishida, vergul bilan ajratib yozing:</p>${TOOL}
${N("Diagrammani o'qishda o'qning noldan boshlanishini tekshiring. 98 dan boshlangan o'q kichik farqni juda katta qilib ko'rsatadi.")}`,
tool:{in:[["s","Ma'lumotlar","Toshkent: 3000, Samarqand: 1300, Farg'ona: 1000, Buxoro: 300, Xiva: 100","text"]],out:v=>{const r=pairs(v.s);if(!r.length)return"«nom: son» ko'rinishida kiriting.";return`<h3 style="margin-top:0">Ustunli</h3>${bars(r)}<h3>Doiraviy</h3>${pie(r)}<p style="font-size:14px;color:var(--mute)">Namuna ma'lumotlar — o'ylab topilgan sonlar.</p>`}},
quiz:[["Vaqt bo'yicha o'zgarishni ko'rsatishga qaysi diagramma mos?",["Doiraviy","Chiziqli","Hech qaysi"],1,"Chiziqli diagramma trendni ko'rsatadi."],["Doiraviy diagramma bo'laklari yig'indisi:",["100%","360%","50%"],0,"Butun — 100%."],["Doirada 25% qancha burchak egallaydi?",["25°","90°","180°"],1,"360° × 0,25 = 90°."]]},

"orta-qiymat":{html:`<p>Ko'p sonlarni bitta son bilan ifodalashning uch usuli bor. Ular har xil savollarga javob beradi.</p>
<ul><li><b>O'rta arifmetik</b> — hamma sonlar yig'indisi ularning soniga bo'linadi.</li><li><b>Mediana</b> — sonlar tartiblanganda o'rtadagi son. Sonlar juft bo'lsa, o'rtadagi ikkitasining o'rtachasi olinadi.</li><li><b>Moda</b> — eng ko'p uchraydigan son.</li><li><b>Kenglik</b> — eng katta va eng kichik son ayirmasi.</li></ul>
<div class="tool"><label for="mi" style="font-weight:800">Sonlarni kiriting (bo'sh joy yoki vergul bilan):</label><textarea id="mi" rows="2">5 4 3 5 5 4 2 5 4 3 5 4</textarea><p style="margin:0;font-size:14px;color:var(--mute)">Namuna: 12 o'quvchining matematikadan baholari.</p><div class="stats" id="ms"></div><div><b>Tartiblangan:</b> <span id="mso"></span></div><div class="bars" id="mbar"></div></div>
<h2>Qachon qaysi biri?</h2>${E("5 kishining oyligi (mln so'm): 4, 4, 5, 6 va 31. O'rta arifmetik 10 mln — lekin hech kim deyarli shuncha olmaydi! Mediana 5 mln esa haqiqiy holatni yaxshiroq ko'rsatadi. Bitta juda katta son o'rta arifmetikni «tortib ketadi».")}
${N("Do'kon qaysi o'lchamdagi poyabzaldan ko'proq olib kelishini bilmoqchi bo'lsa, unga <b>moda</b> kerak.")}`,
quiz:[["2, 4, 9 sonlarining o'rta arifmetigi:",["5","4","15"],0,"(2 + 4 + 9) ÷ 3 = 5."],["1, 3, 3, 8, 10 sonlarining medianasi:",["5","3","8"],1,"Tartiblangan qatorda o'rtadagi son — 3."],["7, 2, 7, 5, 2, 7 dagi moda:",["2","5","7"],2,"7 uch marta uchraydi."]],
init(){const up=()=>{const a=($("#mi").value.match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>+x.replace(",",".")).slice(0,200);if(!a.length){$("#ms").innerHTML="<p>Kamida bitta son kiriting.</p>";$("#mso").textContent="";$("#mbar").innerHTML="";return}
 const s=[...a].sort((x,y)=>x-y),n=s.length,sum=s.reduce((x,y)=>x+y,0),med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,cnt={};s.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt)),mods=Object.keys(cnt).filter(k=>cnt[k]===mx);
 $("#ms").innerHTML=[["O'rta arifmetik",fmt(sum/n)],["Mediana",fmt(med)],["Moda",mx===1?"yo'q":mods.map(Number).map(x=>fmt(x)).join("; ")],["Kenglik",fmt(s[n-1]-s[0])],["Soni",n]].map(([l,v])=>`<div>${l}<b>${v}</b></div>`).join("");
 $("#mso").textContent=s.map(x=>fmt(x)).join(", ");$("#mbar").innerHTML=Object.keys(cnt).sort((x,y)=>x-y).map(k=>`<div><span>${fmt(+k)}</span><i style="width:${cnt[k]/mx*100}%"></i><span>${cnt[k]}×</span></div>`).join("")};$("#mi").oninput=up;up()}},

ehtimollik:{html:`<p><b>Ehtimollik</b> — hodisa qanchalik ro'y berishi mumkinligini 0 dan 1 gacha (yoki 0% dan 100% gacha) son bilan ifodalash. 0 — mumkin emas, 1 — albatta ro'y beradi.</p>
<p class="formula">P = qulay natijalar ÷ barcha natijalar</p>
${E("Kubikda 6 tushish ehtimoli: 1 ÷ 6 ≈ 0,17. Juft son tushish ehtimoli: 3 ÷ 6 = 0,5 (2, 4, 6).")}
<h2>Tajriba</h2><p>Nazariya bir narsa, amaliyot boshqa. Ko'p marta tashlasak, natijalar nazariy ehtimollikka yaqinlashadi — bu <b>katta sonlar qonuni</b>.</p>${TOOL}
<h2>Mustaqil hodisalar</h2><p>Ikki tanga birga gerb tushishi: ½ × ½ = ¼. Tanga «xotira»ga ega emas: 5 marta gerb tushgan bo'lsa ham, keyingisida gerb ehtimoli baribir ½.</p>
${N("Lotereyada yutish ehtimoli juda kichik — ko'pincha milliondan bir atrofida.")}`,
tool:{in:[["t","Nima tashlaymiz?","d",[["c","Tanga"],["d","Kubik"]]],["n","Tashlashlar soni",60,10,2000,10]],btn:"Qayta tashlash",out:v=>{const k=v.t==="c"?2:6,lab=v.t==="c"?["Gerb","Raqam"]:["1","2","3","4","5","6"],c=Array(k).fill(0);for(let i=0;i<v.n;i++)c[Math.floor(Math.random()*k)]++;return bars(lab.map((l,i)=>[l,c[i]]))+`<p>Nazariy kutilgan: har biriga ${fmt(v.n/k,1)} ta (${fmt(100/k,1)}%). Haqiqiy: ${c.map(x=>fmt(x/v.n*100,1)+"%").join(", ")}.</p>`}},
quiz:[["Tangada raqam tushish ehtimoli:",["¼","½","1"],1,"2 natijadan 1 tasi."],["Kubikda 7 tushish ehtimoli:",["0","1/7","1/6"],0,"Bunday natija yo'q — mumkin emas."],["Ikki kubikda ikkalasi ham 6 tushishi:",["1/6","1/12","1/36"],2,"1/6 × 1/6."]]},

kombinatorika:{html:`<p><b>Kombinatorika</b> — «necha xil usulda?» degan savolga javob beradi.</p>
<h2>Ko'paytirish qoidasi</h2><p>3 xil ko'ylak va 4 xil shimdan 3 × 4 = 12 xil kiyim to'plami tuzish mumkin.</p>
<h2>O'rin almashtirish: n!</h2><p>n ta narsani qatorga necha xil tartibda terish mumkin? n! = 1 × 2 × … × n. 4 kitobni javonga 4! = 24 xil usulda qo'yish mumkin.</p>
<h2>O'rinlashtirish va guruhlash</h2><ul><li><b>O'rinlashtirish A(n, k)</b> — n tadan k tasini tanlab, <b>tartib muhim</b> bo'lganda: sinf sardori va o'rinbosarini tanlash. A = n! ÷ (n − k)!</li><li><b>Guruhlash C(n, k)</b> — tartib muhim emas: 3 kishilik jamoa tanlash. C = n! ÷ (k!(n − k)!)</li></ul>${TOOL}
${E("10 o'quvchidan 3 kishilik navbatchilar guruhini tanlash: C(10, 3) = 120 usul. Agar 1-, 2-, 3-o'rin bo'lsa: A(10, 3) = 720.")}
${N("0! = 1 deb kelishilgan.")}`,
tool:{in:[["n","n (jami)",10,0,20,1],["k","k (tanlanadi)",3,0,20,1]],out:v=>{const f=x=>{let r=1;for(let i=2;i<=x;i++)r*=i;return r};const{n,k}=v;if(k>n)return"k n dan katta bo'lmasin.";return`<div class="stats"><div>n!<b>${fmt(f(n),0)}</b></div><div>A(n, k)<b>${fmt(f(n)/f(n-k),0)}</b></div><div>C(n, k)<b>${fmt(f(n)/(f(k)*f(n-k)),0)}</b></div></div>`}},
quiz:[["5! = ?",["25","120","60"],1,"1 × 2 × 3 × 4 × 5 = 120."],["2 xil choy va 3 xil shirinlikdan nechta juftlik?",["5","6","8"],1,"2 × 3 = 6."],["5 kishidan 2 kishilik jamoa (tartib muhim emas):",["10","20","25"],0,"C(5, 2) = 10."]]},

som:{html:`<p>O'zbekiston milliy valyutasi — <b>so'm</b>. Pul bilan hisoblashda qo'shish, ayirish va ko'paytirish har kuni kerak bo'ladi.</p>
<h2>Pulni yig'ish</h2><p>Kerakli summani eng kam banknot bilan to'lash uchun avval eng kattasidan boshlaymiz, keyin qolganiga kichigini olamiz.</p>${TOOL}
${E("3 ta non (har biri 4 000) va 2 litr sut (har biri 12 000): 3 × 4 000 + 2 × 12 000 = 12 000 + 24 000 = 36 000 so'm.")}
<h2>Taxminiy hisob</h2><p>Do'konda tez hisoblash uchun narxlarni yaxlitlang: 9 900 + 14 800 + 5 200 ≈ 10 000 + 15 000 + 5 000 = 30 000 so'm.</p>
${N("Narxlarni solishtirishda birlik narxiga qarang: 1,5 kg 27 000 so'm (1 kg — 18 000) va 1 kg 19 000 so'm. Birinchisi arzonroq.")}`,
tool:{in:[["s","Summa (so'm)",87500]],out:v=>{let s=Math.max(0,Math.round(v.s/100)*100);const o=s,D=[200000,100000,50000,20000,10000,5000,2000,1000,500,200,100],r=[];D.forEach(d=>{const k=Math.floor(s/d);if(k){r.push([d,k]);s-=k*d}});return`<div class="big" style="font-size:38px">${fmt(o,0)} so'm</div><table class="mt"><tr><th>Qiymat</th><th>Soni</th></tr>${r.map(([d,k])=>`<tr><td>${fmt(d,0)}</td><td>× ${k}</td></tr>`).join("")}</table><p style="font-size:14px;color:var(--mute)">Hisob uchun namunaviy qiymatlar to'plami ishlatilgan.</p>`}},
quiz:[["4 ta daftar, har biri 3 500 so'm. Jami?",["14 000","12 500","7 500"],0,"4 × 3 500."],["50 000 so'mdan 32 000 so'm ishlatildi. Qoldi?",["18 000","22 000","28 000"],0,"50 000 − 32 000."],["Qaysi biri arzon: 2 kg 30 000 yoki 1 kg 16 000?",["2 kg 30 000","1 kg 16 000"],0,"1 kg 15 000 so'mga tushadi."]]},

qaytim:{html:`<p>Xarid qilganda to'langan puldan narx ayiriladi — qolgani <b>qaytim</b>.</p><p class="formula">qaytim = to'langan − jami narx</p>
<h2>Sotuvchi usuli: «qo'shib sanash»</h2><p>Ayirish o'rniga narxdan to'langan summagacha qo'shib boramiz. Xarid 37 300 so'm, 50 000 berildi: 37 300 → 37 500 (+200) → 38 000 (+500) → 40 000 (+2 000) → 50 000 (+10 000). Qaytim: 12 700 so'm.</p>
<h2>Savat</h2><p>Mahsulot va narxlarni yozing:</p>${TOOL}
${N("Kassadan chiqishdan oldin chekni tekshiring: taxminiy summa bilan solishtirish xatoni darhol ko'rsatadi.")}`,
tool:{in:[["s","Xarid (nom narx, vergul bilan)","non 4000, sut 12000, choy 15500, shakar 9800","text"],["p","To'langan (so'm)",50000]],out:v=>{const items=String(v.s).split(",").map(x=>{const m=x.match(/(.*?)(\d[\d\s]*)\s*$/);return m?[m[1].trim()||"mahsulot",+m[2].replace(/\s/g,"")]:null}).filter(Boolean);const t=items.reduce((a,b)=>a+b[1],0),c=v.p-t;return`<table class="mt">${items.map(([n,p])=>`<tr><td style="text-align:left">${esc(n)}</td><td>${fmt(p,0)}</td></tr>`).join("")}<tr><th style="text-align:left">Jami</th><th>${fmt(t,0)}</th></tr></table><div class="big" style="font-size:40px">${c>=0?"Qaytim: "+fmt(c,0)+" so'm":"Yetmaydi: "+fmt(-c,0)+" so'm"}</div>`}},
quiz:[["Xarid 23 000, berildi 50 000. Qaytim?",["27 000","33 000","23 000"],0,"50 000 − 23 000."],["Xarid 8 700, berildi 10 000. Qaytim?",["1 300","2 300","1 700"],0,"8 700 + 1 300 = 10 000."],["3 ta 2 500 so'mlik muzqaymoqqa 10 000 berdingiz. Qaytim?",["2 500","7 500","5 000"],0,"10 000 − 7 500."]]},

"bank-foizi":{html:`<p>Bankka pul qo'ysangiz (<b>omonat</b>), bank sizga foiz to'laydi. Kredit olsangiz, aksincha, siz bankka foiz to'laysiz.</p>
<h2>Oddiy foiz</h2><p>Foiz har yili faqat boshlang'ich summaga hisoblanadi:</p><p class="formula">S = P × (1 + r·n)</p>
<h2>Murakkab foiz</h2><p>Foiz har yili jamg'arilgan summaga — «foizga ham foiz» — hisoblanadi:</p><p class="formula">S = P × (1 + r)ⁿ</p>
<p>Bu yerda P — boshlang'ich summa, r — yillik foiz stavkasi (o'nli kasrda), n — yillar soni.</p>${TOOL}
${E("10 000 000 so'm yillik 20% da 3 yilga. Oddiy: 10 mln × 1,6 = 16 mln. Murakkab: 10 mln × 1,2³ = 17,28 mln.")}
${N("«72 qoidasi»: murakkab foizda pul taxminan 72 ÷ (foiz) yilda ikki baravar bo'ladi. 12% da ≈ 6 yil. Kreditda ham xuddi shunday tez o'sadi — ehtiyot bo'ling!")}`,
tool:{in:[["P","Boshlang'ich summa",10000000],["r","Yillik foiz (%)",20],["n","Yillar",5,1,20,1]],out:v=>{const r=v.r/100,rows=[...Array(v.n)].map((_,i)=>[i+1,v.P*(1+r*(i+1)),v.P*(1+r)**(i+1)]);return`<div class="scroll"><table class="mt"><tr><th>Yil</th><th>Oddiy</th><th>Murakkab</th></tr>${rows.map(([y,a,b])=>`<tr><td>${y}</td><td>${fmt(a,0)}</td><td>${fmt(b,0)}</td></tr>`).join("")}</table></div><p>Murakkab foiz ${v.n} yilda <b>${fmt(rows[v.n-1][2]-rows[v.n-1][1],0)}</b> so'm ko'proq beradi.</p>`}},
quiz:[["1 mln so'm 10% oddiy foizda 2 yilda:",["1,2 mln","1,21 mln","1,1 mln"],0,"1 × (1 + 0,1 × 2)."],["1 mln so'm 10% murakkab foizda 2 yilda:",["1,2 mln","1,21 mln","1,02 mln"],1,"1 × 1,1² = 1,21."],["Qaysi tezroq o'sadi?",["Oddiy","Murakkab"],1,"Foizga ham foiz qo'shiladi."]]},

byudjet:{html:`<p><b>Byudjet</b> — daromad va xarajatlar rejasi. U pulni qayerga ketayotganini ko'rish va jamg'arish imkonini beradi.</p>
<h2>Asosiy qoida</h2><p class="formula">qoldiq = daromad − xarajatlar</p><p>Qoldiq musbat bo'lsa — jamg'arma, manfiy bo'lsa — qarz.</p>
<h2>50/30/20 qoidasi</h2><p>Mashhur maslahat: daromadning taxminan 50% i zarur ehtiyojlarga (oziq-ovqat, kommunal, yo'l), 30% i xohishlarga, 20% i jamg'armaga.</p>${TOOL}
${E("Oila daromadi 8 mln so'm. 20% jamg'arish uchun har oy 1,6 mln so'm ajratiladi. Bir yilda 19,2 mln so'm yig'iladi.")}
${N("Kichik kundalik xarajatlar yig'ilib katta summa bo'ladi: kuniga 15 000 so'mlik qahva oyiga 450 000 so'm.")}`,
tool:{in:[["d","Oylik daromad",8000000],["s","Xarajatlar (nom: summa, vergul bilan)","Oziq-ovqat: 3000000, Kommunal: 800000, Yo'l: 600000, Kiyim: 700000, Dam olish: 900000","text"]],out:v=>{const r=pairs(v.s),t=r.reduce((a,b)=>a+b[1],0),q=v.d-t;return`<div class="stats"><div>Xarajatlar<b>${fmt(t,0)}</b></div><div>Qoldiq<b style="color:${q>=0?"var(--g)":"var(--r)"}">${fmt(q,0)}</b></div><div>Jamg'arma ulushi<b>${fmt(v.d?q/v.d*100:0,1)}%</b></div></div>${pie(q>0?[...r,["Jamg'arma",q]]:r)}<p style="font-size:14px;color:var(--mute)">Namuna summalar.</p>`}},
quiz:[["Daromad 5 mln, xarajat 4,2 mln. Qoldiq?",["0,8 mln","1,2 mln","9,2 mln"],0,"5 − 4,2."],["50/30/20 qoidasida jamg'armaga necha foiz?",["50%","30%","20%"],2,"20%."],["6 mln daromadning 20% i:",["1,2 mln","600 ming","2 mln"],0,"6 × 0,2."]]},

tezlik:{html:`<p><b>Tezlik</b> — vaqt birligida bosib o'tilgan masofa. Uchta kattalik bir-biriga bog'liq:</p><p class="formula">s = v × t   v = s ÷ t   t = s ÷ v</p>
<p>s — masofa, v — tezlik, t — vaqt. Birliklar mos bo'lishi shart: km va soat bilan km/soat, m va s bilan m/s.</p>${TOOL}
${E("Toshkentdan Samarqandgacha ≈ 300 km. «Afrosiyob» poyezdi bu yo'lni taxminan 2 soatda bosadi. O'rtacha tezlik 300 ÷ 2 = 150 km/soat.")}
<h2>Uchrashuv masalasi</h2><p>Ikki mashina bir-biriga qarab yursa, ular <b>tezliklari yig'indisi</b> bilan yaqinlashadi. 200 km masofadan 60 va 40 km/soat tezlikda chiqsa, 200 ÷ 100 = 2 soatda uchrashadi.</p>
${N("O'rtacha tezlik — tezliklarning o'rtachasi emas! Umumiy yo'lni umumiy vaqtga bo'lish kerak.")}`,
tool:{in:[["f","Nimani topamiz?","v",[["v","Tezlik v"],["s","Masofa s"],["t","Vaqt t"]]],["s","Masofa s (km)",300],["v","Tezlik v (km/soat)",150],["t","Vaqt t (soat)",2]],out:v=>{if(v.f==="v")return v.t?`<div class="big">v = ${fmt(v.s)} ÷ ${fmt(v.t)} = ${fmt(v.s/v.t)} km/soat</div><p>= ${fmt(v.s/v.t/3.6)} m/s</p>`:"Vaqt 0 bo'lmasin.";if(v.f==="s")return`<div class="big">s = ${fmt(v.v)} × ${fmt(v.t)} = ${fmt(v.v*v.t)} km</div>`;if(!v.v)return"Tezlik 0 bo'lmasin.";const t=v.s/v.v;return`<div class="big">t = ${fmt(v.s)} ÷ ${fmt(v.v)} = ${fmt(t)} soat</div><p>= ${Math.floor(t)} soat ${Math.round(t%1*60)} daqiqa</p>`}},
quiz:[["60 km/soat tezlikda 3 soatda qancha yo'l?",["20 km","180 km","63 km"],1,"60 × 3."],["120 km ni 2 soatda bosdi. Tezlik?",["60 km/soat","240 km/soat","118 km/soat"],0,"120 ÷ 2."],["Piyoda 5 km/soat. 15 km ga necha soat?",["3","75","10"],0,"15 ÷ 5."]]},

kuch:{html:`<p><b>Kuch</b> — jismni harakatga keltiradigan, to'xtatadigan yoki shaklini o'zgartiradigan ta'sir. U <b>nyuton</b> (N) larda o'lchanadi.</p>
<h2>Nyutonning ikkinchi qonuni</h2><p class="formula">F = m × a</p><p>m — massa (kg), a — tezlanish (m/s²). Og'ir aravani itarish uchun ko'proq kuch kerak.</p>
<h2>Og'irlik kuchi</h2><p>Yer barcha jismlarni o'ziga tortadi: <b>P = m × g</b>, bu yerda g ≈ 9,8 m/s². Massa hamma joyda bir xil, og'irlik esa sayyoraga bog'liq: Oyda g ≈ 1,6 m/s², shuning uchun u yerda 6 baravar yengil bo'lasiz.</p>${TOOL}
${N("Massa (kg) va og'irlik (N) — har xil narsalar. Kundalik tilda «og'irligim 50 kg» deymiz, lekin fizikada bu massa.")}`,
tool:{in:[["m","Massa m (kg)",50],["a","Tezlanish a (m/s²)",2]],out:v=>`<div class="stats"><div>F = m × a<b>${fmt(v.m*v.a)} N</b></div><div>Yerdagi og'irlik<b>${fmt(v.m*9.8)} N</b></div><div>Oydagi og'irlik<b>${fmt(v.m*1.62)} N</b></div><div>Marsdagi og'irlik<b>${fmt(v.m*3.71)} N</b></div></div>`},
quiz:[["m = 10 kg, a = 3 m/s². F = ?",["30 N","13 N","3,3 N"],0,"10 × 3."],["Kuch birligi:",["Kilogramm","Nyuton","Joul"],1,"Nyuton (N)."],["Oyda massa qanday o'zgaradi?",["Kamayadi","Oshadi","O'zgarmaydi"],2,"O'zgaradigan narsa — og'irlik."]]},

energiya:{html:`<p><b>Energiya</b> — ish bajarish qobiliyati. U <b>joul</b> (J) larda o'lchanadi.</p>
<ul><li><b>Kinetik energiya</b> — harakat energiyasi: E = m·v² ÷ 2. Tezlik ikki baravar oshsa, energiya to'rt baravar oshadi!</li><li><b>Potensial energiya</b> — balandlik energiyasi: E = m·g·h.</li></ul>
<h2>Energiyaning saqlanish qonuni</h2><p>Energiya yo'qolmaydi va yo'qdan paydo bo'lmaydi, faqat bir turdan boshqasiga o'tadi. Tepadan tushayotgan to'pning potensial energiyasi kinetik energiyaga aylanadi.</p>${TOOL}
${E("1 kg olma 5 m balandlikdan tushsa: Ep = 1 × 9,8 × 5 = 49 J. Yerga yetganda tezligi √(2 × 9,8 × 5) ≈ 9,9 m/s.")}
${N("Shuning uchun avtomobil tezligi oshganda tormoz yo'li juda tez uzayadi: 60 dan 120 km/soatga oshsa, to'xtash uchun 4 baravar ko'p energiya so'ndirish kerak.")}`,
tool:{in:[["m","Massa (kg)",1],["v","Tezlik (m/s)",10],["h","Balandlik (m)",5]],out:v=>`<div class="stats"><div>Kinetik<b>${fmt(v.m*v.v*v.v/2)} J</b></div><div>Potensial<b>${fmt(v.m*9.8*v.h)} J</b></div><div>Shu balandlikdan tushganda tezlik<b>${fmt(Math.sqrt(2*9.8*Math.max(0,v.h)))} m/s</b></div></div>`},
quiz:[["m = 2 kg, v = 3 m/s. Kinetik energiya?",["9 J","6 J","18 J"],0,"2 × 9 ÷ 2 = 9."],["Tezlik 2 baravar oshsa, kinetik energiya:",["2 baravar","4 baravar","O'zgarmaydi"],1,"v² ga bog'liq."],["Energiya birligi:",["Nyuton","Vatt","Joul"],2,"Joul (J)."]]},

bosim:{html:`<p><b>Bosim</b> — kuchning qanday yuzaga taqsimlanishi. Bir xil kuch kichik yuzaga tushsa, bosim katta bo'ladi.</p><p class="formula">p = F ÷ S</p>
<p>Birligi — <b>paskal</b> (Pa): 1 Pa = 1 N/m². Shuning uchun o'tkir pichoq yaxshi kesadi (yuza kichik), chang'i esa qorga botmaydi (yuza katta).</p>${TOOL}
<h2>Suyuqlik bosimi</h2><p>Suv ostida chuqurlashgan sari bosim ortadi: <b>p = ρ·g·h</b>. Suvda har 10 m chuqurlik taxminan 1 atmosfera (≈ 100 000 Pa) qo'shadi.</p>
${N("Atmosfera bosimi dengiz sathida ≈ 101 325 Pa. Tog'ga chiqqan sari kamayadi — shuning uchun tog'da suv 100 °C dan pastda qaynaydi.")}`,
tool:{in:[["F","Kuch F (N)",600],["S","Yuza S (sm²)",300],["h","Suv chuqurligi h (m)",10]],out:v=>`<div class="stats"><div>Bosim p = F ÷ S<b>${v.S?fmt(v.F/(v.S/10000),0):"—"} Pa</b></div><div>Suv bosimi (${fmt(v.h)} m)<b>${fmt(1000*9.8*v.h,0)} Pa</b></div></div><p>600 N — taxminan 60 kg odam og'irligi. 300 sm² — ikki poyabzal tagining yuzasi.</p>`},
quiz:[["F = 100 N, S = 2 m². p = ?",["50 Pa","200 Pa","102 Pa"],0,"100 ÷ 2."],["Nega igna oson sanchiladi?",["Yuzasi kichik — bosim katta","Og'ir bo'lgani uchun","Uzun bo'lgani uchun"],0,"p = F ÷ S, S kichik."],["Suvda chuqurlashganda bosim:",["Kamayadi","Oshadi","O'zgarmaydi"],1,"p = ρgh."]]}
});
}
