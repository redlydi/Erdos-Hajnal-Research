// Run with Node.js. Finite checks are supplementary to the analytic proofs.
import assert from "node:assert/strict";
const pop = n => {let k=0; for(;n;n&=n-1)k++; return k};
const pairs = n => Array.from({length:n},(_,i)=>i).flatMap(i=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1]));
function modules(a) {
  let n=a.length, full=(1<<n)-1, out=[];
  for(let m=1;m<full;m++) if(pop(m)>=2 && a.every((r,i)=>(m>>i&1)||!(r&m)||(r&m)===m))out.push(m);
  return out;
}
const a=[184,156,90,7,167,17,132,83];
const toggle=(v,i,j)=>v.map((row,k)=>row^(k===i?1<<j:k===j?1<<i:0));
assert.deepEqual(modules(a),[]);
for(const [i,j] of pairs(8)) assert.deepEqual(modules(toggle(a,i,j)),[]);
let p=[], count=0, min=Infinity, ps=pairs(8);
function go(){
  if(p.length===8){
    if(p.every((v,i)=>v===i))return;
    count++; min=Math.min(min,ps.filter(([i,j])=>((a[i]>>j)&1)!==((a[p[i]]>>p[j])&1)).length);
    return;
  }
  for(let i=0;i<8;i++)if(!p.includes(i)){p.push(i);go();p.pop();}
}
go();assert.equal(count,40319);assert.equal(min,4);
const dot=(u,v)=> pop(u&v)%2===1;
const adj15=Array.from({length:15},(_,i)=>Array.from({length:15},(_,j)=>i!==j&&dot(i+1,j+1)?(1<<j):0).reduce((a,b)=>a|b,0));
assert.deepEqual(modules(adj15),[]);
const d15=Math.min(...pairs(15).map(([i,j])=>pop((adj15[i]^adj15[j])&~((1<<i)|(1<<j)))));
assert.equal(d15,6);
assert(dot(1,3)&&dot(4,12)&&[1,3].every(i=>[4,12].every(j=>!dot(i,j))));
const h6=[14,21,35,17,10,4];
assert.deepEqual(modules(h6),[]);
const h8=[0,0,0,0,0,0,0,0];
for(const [i,j] of [...pairs(4),[0,4],[1,5],[2,6],[3,7],[4,5],[5,6],[6,7]]){h8[i]|=1<<j;h8[j]|=1<<i}
assert.deepEqual(modules(h8),[]);
console.log(JSON.stringify({primeVariants:28,nonidentityPermutations:count,minDisplacement:min,dotProductModules:0,dotProductMinDistinguishers:d15,h6Prime:true,guardPetalH8Prime:true}));
