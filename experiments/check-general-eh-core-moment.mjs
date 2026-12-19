// Run: node experiments/check-general-eh-core-moment.mjs
const n=4;
const allPairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function forestRank(k, pairs){
  const par=Array.from({length:k},(_,i)=>i);
  function rep(x){while(par[x]!==x)x=par[x];return x;}
  let r=0;
  for(const [a,b] of pairs){const A=rep(a),B=rep(b);if(A!==B){par[A]=B;r++;}}
  return r;
}
let cases=0, exactCoreImproves=0;
for(let g=0;g<64;g++){
  const A=Array.from({length:n},()=>Array(n).fill(false));
  allPairs.forEach(([a,b],k)=>A[a][b]=A[b][a]=!!(g&(1<<k)));
  const d=1+Math.max(...A.map(row=>row.filter(Boolean).length));
  for(let bit=0;bit<=1;bit++)for(let U=0;U<4;U++)for(let V=0;V<4;V++){
    const D=[[2,3]];
    for(let i=0;i<2;i++){if((U>>i)&1)D.push([i,2]);if((V>>i)&1)D.push([i,3]);}
    const base=forestRank(4,D);
    if(bit)D.push([0,1]);
    const f=forestRank(4,D);
    let count=0;
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let u=0;u<n;u++)for(let v=0;v<n;v++){
      if(new Set([a,b,u,v]).size!==4||A[a][b]!==!!bit||!A[u][v])continue;
      if(Number(A[a][u])+2*Number(A[b][u])===U&&
         Number(A[a][v])+2*Number(A[b][v])===V)count++;
    }
    const estimate=n**(4-f)*d**f;
    if(count>estimate)throw new Error(JSON.stringify({g,bit,U,V,count,estimate}));
    if(f>base&&d<n)exactCoreImproves++;
    cases++;
  }
}
console.log(JSON.stringify({cases,exactCoreImproves}));