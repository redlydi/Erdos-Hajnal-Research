"use strict";
const log=x=>x>0?Math.log(x):0;
const hb=x=>x<=0||x>=1?0:-x*log(x)-(1-x)*log(1-x);
// Exact integer P5 certificate, denominator 2000.
const Y=700, base=[596,348,104,348,596], target=[600,350,100,350,600];
const A=[[1],[0,2],[1,3],[2,4],[3]];
const degrees=v=>A.map(S=>S.reduce((a,j)=>a+v[j],0));
const adj=degrees(base), tgt=degrees(target);
const al=[0,1,1,1,0];
const cols=degrees(al);
const debt=al.reduce((z,l,i)=>z+l*(Y-adj[i]),0);
const missing=2000-base.reduce((x,y)=>x+y,0);
if(adj.some(v=>v>Y)||tgt.some(v=>v>Y)||target.reduce((x,y)=>x+y,0)!==2000||cols.some(v=>v<1)||debt>=missing)throw Error("LP certificate");
let seed=2026;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let checks=0, maxErr=0;
for(let trial=0;trial<512;trial++){
 const N=8,K=4, bank=Array.from({length:N},(_,i)=>i>>1);
 const W=Array.from({length:N},()=>.5+rnd());
 const Z=W.reduce((a,b)=>a+b,0);for(let i=0;i<N;i++)W[i]/=Z;
 const a=Array.from({length:N},()=>Array(N).fill(false));
 const E=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(bank[i]!==bank[j]&&rnd()<.4){a[i][j]=a[j][i]=true;E.push([i,j]);}
 const mass=S=>S.reduce((z,x)=>z+W[x],0);
 function leaf(S) {
  if(!S.length)return {law:[[[],1]],bill:0};
  const u=mass(S);const law=Array.from({length:K},(_,b)=>S.filter(x=>bank[x]===b)).filter(x=>x.length).map(x=>[x,mass(x)/u]);
  return {law,bill:u*law.reduce((z,[_,t])=>z-t*log(t),0)};
 }
 function tree(S,lo,hi) {
  if(!S.length||hi-lo===1)return leaf(S);
  const mid=(lo+hi)>>1;
  const cross=E.filter(([x,y])=>S.includes(x)&&S.includes(y)&&bank[x]<mid&&bank[y]>=mid);
  let min=Infinity, X=[];
  for(let m=0;m<1<<S.length;m++){
   const C=S.filter((_,i)=>m>>i&1);
   if(mass(C)<min&&cross.every(([a,b])=>C.includes(a)||C.includes(b))){min=mass(C);X=C;}
  }
  const U=S.filter(x=>!X.includes(x)),l=tree(U.filter(x=>bank[x]<mid),lo,mid),r=tree(U.filter(x=>bank[x]>=mid),mid,hi);
  const d=mass(X)/mass(S), z=leaf(X);
  return {law:[...z.law.map(([m,q])=>[m,q*d]),...l.law.flatMap(([p,f])=>r.law.map(([q,g])=>[[...p,...q],(1-d)*f*g]))],bill:l.bill+r.bill+z.bill+mass(S)*hb(d)};
 }
 const ans=tree(Array.from({length:N},(_,i)=>i),0,K);
 const Pi=Array(N).fill(0);
 for(const [I,p] of ans.law)if(p>0){for(const x of I){if(I.some(y=>a[x][y]))throw Error("not independent");Pi[x]+=p;}}
 const err=Math.abs(ans.bill-W.reduce((z,w,i)=>z-w*log(Pi[i]),0));maxErr=Math.max(maxErr,err);if(err>1e-10||Pi.some(x=>x<=0))throw Error("entropy");
 checks++;
}
const result={restoration:{missing,dualUpperBoundOnAdded:debt,redistributionFeasible:true},separator:{checks,maxErr,failures:0}};
console.log(JSON.stringify(result));
