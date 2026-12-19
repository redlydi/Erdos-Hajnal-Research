import assert from "node:assert/strict";
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const subsets=n=>[...Array(1<<n).keys()];
let forests=0,trees=0,treeHelly=0,boxes=0,rareFibers=0;
function testTree(n,edges){
 const Ns=Array(n).fill(0);
 for(const [a,b] of edges){Ns[a]|=1<<b;Ns[b]|=1<<a;}
 function connected(S){if(!S)return true;let R=S&-S,O=-1;while(R!==O){O=R;for(let i=0;i<n;i++)if(O&(1<<i))R|=Ns[i]&S;}return R===S;}
 for(const D of subsets(n)){
   let dp=new Map([[D,0]]);
   for(const [a,b] of edges){
     const n=new Map(dp);
     for(const [S,r] of dp)for(const u of [a,b])if(!(S&(1<<u)))n.set(S|(1<<u),Math.max(n.get(S|(1<<u))??0,r+1));
     dp=n;
   }
   assert.equal(Math.max(...dp.values()),edges.length-Math.max(0,pop(D)-1));forests++;
 }
 const allowed=subsets(n).filter(connected); trees++;
 for(const X of allowed)for(const Y of allowed)for(const Z of allowed)for(const K of allowed){
   const f=[X,Y,Z,K];const w=Math.max(...Array.from({length:n},(_,i)=>f.filter(x=>x&(1<<i)).length));
   const bad=f.flatMap(x=>f.map(y=>!(x&y)?1:0)).reduce((a,b)=>a+b,0);
   assert((4-w)**2<=bad);treeHelly++;
 }
}
testTree(4,[[0,1],[1,2],[2,3]]);
testTree(4,[[0,1],[0,2],[0,3]]);
testTree(5,[[0,1],[1,2],[2,3],[2,4]]);
let rng=74;const next=m=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>12)%m;};
const path=[0,1,2,3,4,6,7];
for(let o=0;o<12000;o++){
 const a=Array.from({length:1+next(25)},()=>[path[next(7)],path[next(7)]]);
 let w=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)w=Math.max(w,a.filter(([X,Y])=>(X&(1<<i))&&(Y&(1<<j))).length);
 const bad=a.flatMap(([X,Y])=>a.map(([P,Q])=>!(X&P)||!(Y&Q)?1:0)).reduce((a,b)=>a+b,0);
 assert((a.length-w)**2<=2*bad);boxes++;
}
for(let o=0;o<5000;o++){
 const A=6,k=1+next(3),m=1+next(200);const labels=Array.from({length:m},()=>next(1<<A));
 const masks=subsets(A).filter(S=>pop(S)===k);const low=Math.floor(m/(4*masks.length*(1<<k)));
 const bad=new Set();
 for(const M of masks){
   const count=Array(1<<A).fill(0);for(const F of labels)count[F&M]++;
   for(let i=0;i<m;i++)if(count[labels[i]&M]<low)bad.add(i);
 }
 assert(bad.size*4<=m);
 for(const M of masks)if(new Set(labels.filter((_,i)=>!bad.has(i)).map(F=>F&M)).size===(1<<k)){
   const bins=new Map();for(const F of labels){const B=F&M;bins.set(B,(bins.get(B)??0)+1);}
   assert.equal(bins.size,1<<k);assert(Math.min(...bins.values())>=Math.max(1,low));
 }
 rareFibers++;
}
console.log(JSON.stringify({trees,forests,treeHelly,boxes,rareFibers}));
