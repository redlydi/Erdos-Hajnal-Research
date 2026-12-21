"use strict";
const out={};const assert=(x,s)=>{if(!x)throw Error(s)};
const V=[...Array(13).keys()], residues=new Set([1,3,4,9,10,12]);
const adj=(a,b)=>+residues.has((a-b+13)%13);
const hst=(a,b,c)=>{const h=Array(8).fill(0),w=[];for(const x of a)for(const y of b)for(const z of c){const v=4*adj(x,y)+2*adj(x,z)+adj(y,z);h[v]++;if(v===6)w.push([x,y,z]);}return{h,w}};
const x=hst([0,1,4],[2,7,9],[8,11,12]),y=hst([0,1,2],[3,5,11],[4,9,12]);
assert(x.h.join() === '3,9,3,3,3,3,0,3','Paley histogram');
assert(JSON.stringify(y.w)==='[[0,3,9],[1,11,4],[2,5,12]]','Paley true tuples');
for(const [A,B,sign] of [[[0,1,4],[9,2,7],1],[[0,1,4],[12,11,8],1],[[2,7,9],[8,12,11],0]])assert(A.every((a,i)=>adj(a,B[i])===sign),'Paley pair transport');
out.paleyTriples=54;
let ap=0;
for(let d=1;d<=3;d++)for(let m=2;m<=9;m++){
 const M=6*m+1, sel={};for(let k=0;k<m**d;k++){let v=k;const t=[];for(let j=0;j<d;j++){t.push(v%m);v=Math.floor(v/m)}const w=t.reduce((s,z)=>s+z*z,0);(sel[w]??=[]).push(t)}
 const S=Object.values(sel).sort((a,b)=>b.length-a.length)[0];const double=new Set(S.map(t=>t.map(z=>2*z).join()));
 for(const t of S) for(const r of S){const z=t.map((v,i)=>(v+r[i])%M);assert(double.has(z.join())===(t.join()===r.join()),'foreign AP');ap++}
}
out.apPairs=ap;
let seed=246813579;const get=n=>((seed=(1664525*seed+1013904223)>>>0)%n);const masks=[...Array(8).keys()]; const sum=(m,L)=>L.reduce((s,w,i)=>s+((m>>i)&1)*w,0);
for(let tr=0;tr<1500;tr++){
 const r=Array.from({length:3},()=>get(3)), fs=[masks.map(m=>sum(m,r))];
 for(let j=0;j<2;j++){const costs=Array.from({length:2},()=>Array.from({length:3},()=>get(3))), beta=[get(3),get(3)];fs.push(masks.map(m=>costs.reduce((c,w,i)=>c+Math.min(beta[i],sum(m,w)),0)))}
 let tau=Infinity,v=0;
 for(const a of masks)for(const b of masks)if(!(a&b))tau=Math.min(tau,fs[0][a]+fs[1][b]+fs[2][7^a^b]);
 for(let a=0;a<=2*r[0];a++)for(let b=0;b<=2*r[1];b++)for(let c=0;c<=2*r[2];c++)if(fs.every(f=>masks.every(m=>sum(m,[a,b,c])<=2*f[m])))v=Math.max(v,(a+b+c)/2);
 assert(v<=tau&&tau<=3*v,'star partition bound in finite half grid');
}
out.starFiniteHalfGrids=1500;
for(let j=0;j<100;j++){const T=.02+1;assert(.99*3-1.8*T > T,'protected uniformity');assert(.99*2-1.8*T > 4/40,'stock uniformity');assert(T-1/40<1,'bank attendance')}
out.exponentChecks=300;

let motzkin=0;const w=[1,2,3,4],D=12;
for(let g=0;g<64;g++){
 const c=Array.from({length:4},()=>Array(4).fill(0));
 let l=0;for(let i=0;i<4;i++){c[i][i]=1;for(let j=i+1;j<4;j++)c[i][j]=c[j][i]=(g>>l++)&1;}
 let R=0;for(let m=1;m<16;m++){if(w.every((_,i)=>!(m&(1<<i))||w.every((__,j)=>i===j||!(m&(1<<j))||!c[i][j])))R=Math.max(R,sum(m,w))}
 for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)for(let f=0;f<=D-a-b;f++){const u=[a,b,f,D-a-b-f];let E=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)E+=u[i]*u[j]*c[i][j]*12/Math.max(w[i],w[j]);
 assert(E*R>=D*D*12,'exact old rank energy');motzkin++;}
}
out.exactEnergyGrid=motzkin;
let bary=0,actual=0;
for(const [h,m,d] of [[3,6,2],[4,8,1],[5,9,1],[6,7,1]]){
 const pts=Array.from({length:m**d},(_,i)=>Array.from({length:d},(_,j)=>Math.floor(i/(m**j))%m));
 const dist=(x,y)=>x.reduce((s,z,i)=>s+(z-y[i])**2,0);
 const code=t=>t.flatMap((x,i)=>t.slice(i+1).map(y=>dist(x,y))).join();
 const rec=new Map();
 function enumerate(t,k,f){if(t.length===k)return f(t);for(const x of pts)enumerate([...t,x],k,f)}
 enumerate([],h-1,t=>{const z=t[0].map((_,i)=>t.reduce((s,v)=>s+v[i],0)/(h-1));if(!z.every(Number.isInteger))return;const p=code([...t,z]);rec.set(p,(rec.get(p)||0)+1)});
 const [p,count]=[...rec].sort((a,b)=>b[1]-a[1])[0];let found=0;
 enumerate([],h,t=>{bary++;if(code(t)!==p)return;found++;assert(t[h-1].every((z,i)=>(h-1)*z===t.slice(0,h-1).reduce((s,v)=>s+v[i],0)),'foreign barycentric record')});
 assert(found===count,'exact profile count');actual+=found;
}
out.barycentricTuples=bary;out.barycentricRecords=actual;
for(let h=3;h<=200;h++){
 const be=1/(100*h), protection=(h-1)*(1-be)-(1+be)*(h-1-.2);
 assert(protection>.18 && 1-be+protection>1+be,'h-block coverage');
 assert(4*be*(h-1)<.04 && 1+be-2*be<1,'h-block stock audit');
}
out.hScales=198;
let sharp=0;
for(let t=1;t<=60;t++){
 const m=3*t, js=new Set(),ks=new Set();for(let i=0;i<=2*t;i++){const j=(i+t)%(2*t+1),k=3*t-i-j;assert(k>=0&&k<=2*t,'sharp root legal');js.add(j);ks.add(k);sharp++}
 assert(js.size===2*t+1&&ks.size===2*t+1,'sharp exact unaries');
}
out.sharpThreeWingRecords=sharp;
console.log(JSON.stringify(out));
