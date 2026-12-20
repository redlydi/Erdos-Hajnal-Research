"use strict";
const check=(x,s)=>{if(!x)throw Error(s)};
const pc=x=>{let k=0;while(x){x&=x-1;k++}return k};
function edgePairs(n){const I=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)I.push([i,j]);return I}
function partitions(n,f,a=[],top=-1){if(a.length===n){f(a);return}for(let i=0;i<=top+1;i++)partitions(n,f,[...a,i],Math.max(i,top));}
let pressure=0,hall=0,p3=0;
for(let n=1;n<=5;n++){
 const I=edgePairs(n);
 for(let m=0;m<1<<I.length;m++){
  const N=Array(n).fill(0);
  I.forEach(([i,j],k)=>{if((m>>k)&1){N[i]|=1<<j;N[j]|=1<<i}});
  const stable=(S,M=N)=>M.every((a,i)=>!(S&(1<<i))||!(a&S));
  let A=0,W=0;const maxS=[];
  const K=N.map((a,i)=>((1<<n)-1)^a^(1<<i));
  for(let S=0;S<1<<n;S++){if(stable(S))A=Math.max(A,pc(S));if(stable(S,K))W=Math.max(W,pc(S));}
  for(let S=0;S<1<<n;S++)if(pc(S)===A&&stable(S))maxS.push(S);
  for(const S of maxS)for(let T=0;T<1<<n;T++)if(!(S&T)&&pc(T)>A){
   const disjoint=I.every(([x,y],k)=>!(m&(1<<k))||!(T&(1<<x))||!(T&(1<<y))||!(N[x]&N[y]&S));
   if(!disjoint)continue;
   hall++;
   check(2*pc(T)<=A*(A+1),"quadratic witness bound");
   let found=false;
   for(let J=0;J<1<<n;J++)if(pc(J)===5&&!(J&~(S|T))&&I.filter(([x,y],k)=>(m&(1<<k))&&((J&T)&(1<<x))&&((J&T)&(1<<y))).length===1){
    if(N.every((a,i)=>!(J&(1<<i))||pc(a&J)===2))found=true;
   }
   check(found,"odd-hole defect certificate");
  }
  let best=Infinity, greedy=0,used=0;
  partitions(n,L=>{
   let count=0;for(let i=0;i<I.length;i++){const [x,y]=I[i];if(+ (L[x]===L[y])!==((m>>i)&1))count++;}
   best=Math.min(best,count);
  });
  for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)for(let z=y+1;z<n;z++){
   const k=[I.findIndex(([i,j])=>i===x&&j===y),I.findIndex(([i,j])=>i===x&&j===z),I.findIndex(([i,j])=>i===y&&j===z)];
   const bits=k.reduce((s,j)=>s|(1<<j),0);if(pc(bits&m)===2&&!(bits&used)){greedy++;used|=bits}
  }
  check(best<=9*greedy&&2*A*(W+1)*best>=n*(n-A*W),"cluster pair certificate");
  p3++;
  const P=M=>{let v=0;for(let S=0;S<1<<n;S++)if(stable(S,M))v+=2**(n-pc(S));return v};
  for(let i=0;i<I.length;i++)if(!(m&(1<<i))){
   const [x,y]=I[i],M=N.slice();M[x]|=1<<y;M[y]|=1<<x;
   // activity a=1/2, sharp factor 9/8.
   check(8*P(N)<=9*P(M),"pressure edge factor");pressure++;
  }
 }
}
console.log(JSON.stringify({hallWitnesses:hall,graphsForClusterBound:p3,pressureEdgeTests:pressure}));