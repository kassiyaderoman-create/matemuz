/* MatemUz — algebra misollari generatori (test, uy vazifasi, mashq) */
const GEN=(()=>{
const R=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ri=(r,lo,hi)=>lo+Math.floor(r()*(hi-lo+1));
const nz=(r,lo,hi)=>{let v=0;while(!v)v=ri(r,lo,hi);return v};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const n=x=>x<0?"−"+(-x):String(x);
const sup=k=>String(k).split("").map(d=>d==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("");
const sub=k=>String(k).split("").map(d=>"₀₁₂₃₄₅₆₇₈₉"[d]||d).join("");
const P=t=>{let s="";t.forEach(([c,v])=>{if(!c)return;const a=Math.abs(c),b=(a===1&&v?"":a)+v;s+=s?(c<0?" − ":" + ")+b:(c<0?"−":"")+b});return s||"0"};
const quadRoots=r=>{const r1=ri(r,-9,9),r2=ri(r,-9,9);return[r1,r2,P([[1,"x²"],[-(r1+r2),"x"],[r1*r2,""]])+" = 0"]};
const TR={sin:[["0",[0,180]],["1/2",[30,150]],["√2/2",[45,135]],["√3/2",[60,120]],["1",[90]],["−1/2",[210,330]],["−1",[270]]],cos:[["0",[90,270]],["1/2",[60,300]],["√2/2",[45,315]],["√3/2",[30,330]],["1",[0]],["−1/2",[120,240]],["−1",[180]]]};
const T={
a:{t:"Chiziqli tenglama",k:"6–7",m:r=>{const x=ri(r,-9,9),a=nz(r,-9,9),b=nz(r,-20,20);return{q:`${P([[a,"x"],[b,""]])} = ${n(a*x+b)}`,a:[x],kind:"one"}}},
b:{t:"Qavsli tenglama",k:"7",m:r=>{const x=ri(r,-8,8),a=ri(r,2,6),b=nz(r,-7,7);let c=nz(r,-5,5);if(c===a)c=a+1;const d=a*(x+b)-c*x;return{q:`${a}(${P([[1,"x"],[b,""]])}) = ${P([[c,"x"],[d,""]])}`,a:[x],kind:"one"}}},
c:{t:"Tenglamalar sistemasi",k:"7–8",m:r=>{const x=ri(r,-6,6),y=ri(r,-6,6);let a1,b1,a2,b2;do{a1=nz(r,-5,5);b1=nz(r,-5,5);a2=nz(r,-5,5);b2=nz(r,-5,5)}while(a1*b2-a2*b1===0);return{q:`${P([[a1,"x"],[b1,"y"]])} = ${n(a1*x+b1*y)} va ${P([[a2,"x"],[b2,"y"]])} = ${n(a2*x+b2*y)}`,a:[x,y],kind:"pair",h:"x; y"}}},
d:{t:"Tengsizlik",k:"8",m:r=>{const a=nz(r,-6,6),b=ri(r,-15,15),c=ri(r,-15,15),s=pick(r,[">","<"]),q=(c-b)/a,gt=(s===">")===(a>0);return{q:`${P([[a,"x"],[b,""]])} ${s} ${n(c)}. Eng ${gt?"kichik":"katta"} butun yechim`,a:[gt?Math.floor(q+1e-9)+1:Math.ceil(q-1e-9)-1],kind:"one"}}},
e:{t:"Kvadrat tenglama",k:"8",m:r=>{const[r1,r2,eq]=quadRoots(r);return{q:eq,a:[...new Set([r1,r2])],kind:"set",h:"x₁; x₂"}}},
f:{t:"Viyet teoremasi",k:"8",m:r=>{const[r1,r2,eq]=quadRoots(r);return{q:`${eq}. x₁² + x₂² = ?`,a:[r1*r1+r2*r2],kind:"one"}}},
g:{t:"Daraja xossalari",k:"7",m:r=>{const b=pick(r,[2,3,5]),e=ri(r,0,b===2?6:b===3?4:3),m=ri(r,2,9),k=ri(r,1,6),p=e+k-m;return{q:`${b}${sup(m)} · ${b}${sup(p)} ÷ ${b}${sup(k)} = ?`,a:[b**e],kind:"one"}}},
h:{t:"Logarifm",k:"10",m:r=>{const a=pick(r,[2,3,5]),k=ri(r,1,4);if(r()<.5){const i=ri(r,0,k),y=a**i;return{q:`log${sub(a)} ${y} + log${sub(a)} ${a**k/y*a} = ?`,a:[k+1],kind:"one"}}const y=ri(r,2,9);return{q:`log${sub(a)} ${y*a**k} − log${sub(a)} ${y} = ?`,a:[k],kind:"one"}}},
i:{t:"Arifmetik progressiya",k:"9",m:r=>{const a1=ri(r,-10,10),d=nz(r,-5,5),N=ri(r,5,20),s=r()<.5;return{q:`a₁ = ${n(a1)}, d = ${n(d)}. ${s?"S":"a"}${sub(N)} = ?`,a:[s?(2*a1+(N-1)*d)*N/2:a1+(N-1)*d],kind:"one"}}},
j:{t:"Geometrik progressiya",k:"9",m:r=>{const b=nz(r,-4,4),q=pick(r,[2,3,-2,-3]),N=ri(r,3,6);return{q:`b₁ = ${n(b)}, q = ${n(q)}. b${sub(N)} = ?`,a:[b*q**(N-1)],kind:"one"}}},
k:{t:"Ko'phad qiymati",k:"7",m:r=>{const a=nz(r,-4,4),b=ri(r,-9,9),c=ri(r,-9,9),t=ri(r,-4,4);return{q:`P(x) = ${P([[a,"x²"],[b,"x"],[c,""]])}. P(${n(t)}) = ?`,a:[a*t*t+b*t+c],kind:"one"}}},
l:{t:"Modulli tenglama",k:"9–10",m:r=>{const a=ri(r,-9,9),b=ri(r,1,9);return{q:`|${P([[1,"x"],[-a,""]])}| = ${b}`,a:[a-b,a+b],kind:"set",h:"x₁; x₂"}}},
m:{t:"Ko'rsatkichli tenglama",k:"10",m:r=>{const b=pick(r,[2,3,5]),mx=b===2?8:b===3?5:3;let x,k,c,E;do{x=ri(r,-3,5);k=ri(r,1,3);c=ri(r,-4,4);E=k*x+c}while(E<0||E>mx);return{q:`${b}^(${P([[k,"x"],[c,""]])}) = ${b**E}`,a:[x],kind:"one"}}},
n:{t:"Logarifmik tenglama",k:"10",m:r=>{const a=pick(r,[2,3,10]),e=ri(r,1,a===10?2:3),x=ri(r,-6,9),k=ri(r,1,5),c=a**e-k*x;return{q:`log${sub(a)}(${P([[k,"x"],[c,""]])}) = ${e}`,a:[x],kind:"one"}}},
o:{t:"Trigonometrik tenglama",k:"10",m:r=>{const f=pick(r,["sin","cos"]),[v,s]=pick(r,TR[f]);return{q:`${f} x = ${v}, x ∈ [0°; 360°). Ildizlar (gradusda)`,a:s,kind:"set",h:"30; 150"}}},
p:{t:"Foiz",k:"5–6",m:r=>{const p=pick(r,[5,10,12,15,20,25,30,40,50,75]),N=ri(r,1,50)*20;return{q:`${N} ning ${p}% i = ?`,a:[N*p/100],kind:"one"}}},
q:{t:"Kasrlar",k:"5–6",m:r=>{const b=ri(r,2,9),d=ri(r,2,9),a=ri(r,1,b-1),c=ri(r,1,d-1),s=r()<.5?1:-1,N=a*d+s*c*b,D=b*d;return{q:`${a}/${b} ${s>0?"+":"−"} ${c}/${d} = ?`,a:[N/D],kind:"frac",f:[N,D],h:"a/b"}}},
r:{t:"Irratsional tenglama",k:"10",m:r=>{const b=ri(r,1,9),a=ri(r,-20,20);return{q:`√(${P([[1,"x"],[a,""]])}) = ${b}`,a:[b*b-a],kind:"one"}}}
};
const g=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const show=it=>{if(it.kind==="frac"){const[N,D]=it.f,k=g(N,D)||1,s=(N<0)!==(D<0)?"−":"";return D/k===1?n(N/k):`${s}${Math.abs(N/k)}/${Math.abs(D/k)}`}if(it.kind==="pair")return`x = ${n(it.a[0])}; y = ${n(it.a[1])}`;return it.a.map(x=>n(Math.round(x*1e6)/1e6)).join("; ")};
const check=(it,str)=>{const s=String(str).replace(/−/g,"-").replace(/x\s*=|y\s*=/gi," ");if(it.kind==="frac"){const m=s.match(/(-?\d+)\s*\/\s*(-?\d+)/),v=m?+m[1]/+m[2]:+(s.match(/-?\d+(?:[.,]\d+)?/)||[""])[0].replace(",",".");return m||/\d/.test(s)?Math.abs(v-it.a[0])<1e-6:false}
 const nums=(s.match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>+x.replace(",","."));if(!nums.length)return false;const eq=(x,y)=>Math.abs(x-y)<1e-6;
 if(it.kind==="one")return nums.length===1&&eq(nums[0],it.a[0]);if(it.kind==="pair")return nums.length===2&&eq(nums[0],it.a[0])&&eq(nums[1],it.a[1]);
 const u=[...new Set(nums)].sort((x,y)=>x-y),w=[...it.a].sort((x,y)=>x-y);return u.length===w.length&&u.every((x,i)=>eq(x,w[i]))};
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const build=(codes,seed,count)=>{const r=R(seed),cs=codes.split("").filter(c=>T[c]);return[...Array(count)].map((_,i)=>{const c=cs[i%cs.length],it=T[c].m(r);it.c=c;return it})};
const code=(name,key,score)=>`${score}-${hash(String(name).trim().toLowerCase()+"|"+key+"|"+score).toString(36).slice(-4).toUpperCase()}`;
return{T,R,build,check,show,hash,code};
})();
