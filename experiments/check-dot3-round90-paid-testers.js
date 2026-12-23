// R90 check explicit conditional kernels and scale inequalities (not a hard optimizer).
'use strict';
let seed=628311;
let rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),ck=(b,s)=>{if(!b)throw Error(s)};
let rows=0,signs=0,products=0,projections=0,scale=0;
for(let it=0;it<1100;it++){
 const n=8+Math.floor(rnd()*8);
 // Real pair matching, random same-bank graph. Y and separator are literal disjoint labels.
 const X=Array.from({length:n},(_,i)=>i),Y=Array.from({length:n},(_,i)=>i+n),b=2*n;
 const m0=Array.from({length:2*n+1},()=>.5+rnd()),total=m0.reduce((a,b)=>a+b),m=m0.map(a=>a/total);
 const nu0=X.map(x=>m[x]*(.5+rnd())),nu=nu0.map(a=>a/nu0.reduce((x,y)=>x+y)),D=Math.max(1,...X.map(x=>nu[x]/m[x]));
 const G=Array.from({length:2*n+1},()=>Array(2*n+1).fill(0));
 let e=+(rnd()<.5);
 for(let x of X)for(let z of X)if(x<z)G[x][z]=G[z][x]=+(rnd()<.5);
 for(let x of X)for(let y of Y)G[x][y]=G[y][x]=x===y-n?e:1-e;
 for(let x of X.concat(Y))G[x][b]=G[b][x]=1;
 // Test formula with a meaningful positive delta for finite graphs (asymptotic fingerprint separate).
 const delta=.12, Q=nu.slice();
 const out=[new Map(),new Map()];
 for(let x of X){
   const y=x+n, deg=[0,0];for(let z of X)if(z!==x&&G[z][y]!==e)deg[G[x][z]]+=nu[z];
   if(deg.some(a=>a<delta/2))continue;
   rows++;
   const laws=[0,1].map(s=>X.map(z=>z!==x&&G[z][y]!==e&&G[x][z]===s?nu[z]/deg[s]:0));
   for(let s of [0,1]){
    ck(Math.abs(laws[s].reduce((a,b)=>a+b)-1)<1e-10,'normalized law');
    for(let z of X)if(laws[s][z]>0){
     ck(z!==x&&G[x][z]===s&&G[y][z]===1-e&&G[z][b]===1,'actual wrong-sign continuation');
     ck(laws[s][z]<=2*D*m[z]/delta+1e-12,'conditional cap');signs++;
     let key=z+','+y+','+b;out[s].set(key,(out[s].get(key)||0)+Q[x]*laws[s][z]);
    }
   }
   for(let z of X)for(let v of X)if(laws[0][z]*laws[1][v]>0){ck(z!==v,'both conditional signs distinct');ck(laws[0][z]*laws[1][v]<=4*D*D*m[z]*m[v]/(delta*delta)+1e-12,'joint cap');products++}
 }
 for(let s of [0,1])for(let [key,prob] of out[s]){
   const [z,y]=key.split(',').map(Number);ck(prob<=2*D*m[z]/delta*nu[y-n]+1e-12,'full cap using kept face');projections++;
 }
}
for(let k=50;k<=140;k++){
 const s=1/k,lp=k*k, E=3, A=2, A0=1, C0=20;  // log p and enormous atom scales, avoid underflow
 for(let age of [2*k**3,k**4,100*k**4]){
   const la=-age, logD=Math.log(C0)+(A+A0)*lp-E*s*la, logT=lp+logD, logDelta=-12*logT;
   const lx=la-0.8/s, logNuMax=logD+la;
   ck(logD<=Math.log(C0)+(A+A0)*lp-E*s*lx+1e-9,'grade restore');
   ck(Math.abs(logDelta-12*E*s*la+12*(Math.log(C0)+(1+A+A0)*lp))<1e-4,'weighted legal receipt uniform');
   ck(Math.log(2)+logD-logDelta<=Math.log(2)+13*Math.log(C0)+(13*(A+A0)+12)*lp-13*E*s*lx+1e-4,'conditioned power');
   if(k>=100)ck(logNuMax<logDelta-3*Math.log(2),'self atom small');
   scale++;
 }
}
console.log(JSON.stringify({rows,signs,products,projections,scale}));
