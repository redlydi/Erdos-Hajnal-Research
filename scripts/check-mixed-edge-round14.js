// Independent finite checks for the round-14 examples. Run: node scripts/check-mixed-edge-round14.js
'use strict';
const assert=require('node:assert/strict');
const pop=x=>x ? 1+pop(x&(x-1)) : 0;
const odd=k=>Array.from({length:2**k},(_,i)=>i).filter(i=>pop(i)%2);
function graph(n) {
  const g=Array.from({length:n},()=>new Uint8Array(n));
  return {g, edge:(a,b)=>{g[a][b]=g[b][a]=1;}};
}
function subsets(n,k,f,a=[],l=0) {
  if (!k) return f(a);
  for(let i=l;i<=n-k;i++){a.push(i);subsets(n,k-1,f,a,i+1);a.pop();}
}
const degree=(g,S)=>S.map(u=>S.reduce((a,v)=>a+g[u][v],0)).sort((a,b)=>a-b);
function connected(g,S) {
  const seen=new Set([S[0]]), queue=[S[0]];
  for(let i=0;i<queue.length;i++) for(const v of S)
    if(g[queue[i]][v]&&!seen.has(v)){seen.add(v);queue.push(v);}
  return seen.size===S.length;
}
function parityHost(b) {
  const masks=odd(2*b), {g,edge}=graph(3+b*masks.length);
  edge(0,1); edge(1,2);
  for(const [a,t] of masks.entries()) for(let j=0;j<b;j++){
    const u=3+a*b+j;
    if(j)edge(u-1,u);
    if((t>>j)&1)edge(0,u);
    if((t>>(b+j))&1)edge(2,u);
    for(let i=0;i<a;i++)for(let l=0;l<b;l++)
      if(b>=4 || b===3&&(((t>>j)|(t>>(b+j)))&1)&&(((masks[i]>>l)|(masks[i]>>(b+l)))&1))
        edge(u,3+i*b+l);
  }
  for(let t=1;t<(1<<(2*b))-1;t++)
    assert.equal(masks.reduce((a,m)=>a+(-1)**pop(t&m),0),0);
  return g;
}
let g=parityHost(2), cnt=0;
subsets(g.length,5,S=>{cnt++;assert(!(degree(g,S).every(d=>d===2)&&connected(g,S)));});
console.log('C5 host: all '+cnt+' five-sets; no induced C5; 14 proper parity sums zero.');
g=parityHost(3);
let pairs=0, cycles=0;
for(let u=0;u<g.length;u++)for(let v=u+1;v<g.length;v++)if(!g[u][v]){
  pairs++;
  const U=[],V=[];
  for(let w=0;w<g.length;w++){
    if(g[u][w]&&!g[v][w])U.push(w);
    if(!g[u][w]&&g[v][w])V.push(w);
  }
  for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++)if(!g[U[i]][U[j]])
    for(const a of V)if(g[a][U[i]]&&!g[a][U[j]])
      for(const b of V)if(g[b][U[j]]&&!g[b][U[i]]&&!g[a][b])cycles++;
}
assert.equal(cycles,0); assert.equal(pairs,2187);
console.log('C6 host: '+pairs+' candidate opposite nonedges; no induced C6; 62 proper parity sums zero.');
parityHost(4); console.log('C7 selected masks: 254 proper parity sums zero.');

const c5=(a,b)=>[1,4].includes(Math.abs(a-b));
const sq=graph(25);
for(let u=0;u<25;u++)for(let v=u+1;v<25;v++){
  const i=Math.floor(u/5),j=Math.floor(v/5);
  if(i===j?c5(u%5,v%5):c5(i,j))sq.edge(u,v);
}
cnt=0;subsets(25,6,S=>{cnt++;assert(!(degree(sq.g,S).join()==='1,1,2,2,2,2'&&connected(sq.g,S)));});
const fixed=[5,0,15,16], all=Array.from({length:25},(_,i)=>i).filter(i=>!fixed.includes(i));
const X=all.filter(x=>fixed.map(u=>sq.g[x][u]).join()==='0,1,0,0');
const Y=all.filter(y=>fixed.map(u=>sq.g[y][u]).join()==='0,0,1,0');
assert.deepEqual(X,[7,8]);assert.deepEqual(Y,[19]);
for(const u of X)for(const v of Y)assert(!sq.g[u][v]&&Math.floor(u/5)!==Math.floor(v/5));
console.log('C5 substitution: all '+cnt+' six-sets; no induced P6; fixed-core candidate banks '+X+' and '+Y+'.');

function route(k,s) {
  assert(s%2===0&&s<=k);
  // Edge colors alternate at the first s cyclic turns, and are constant on the rest.
  const col=Array.from({length:k},(_,i)=>Math.min(i,s)%2);
  const K=graph(3*k-s), used=[];
  let hub=2*k;
  for(let i=0;i<k;i++){
    const a=2*i,b=a+1,prev=(i+k-1)%k;
    used.push(a,b);
    K.edge(b,2*((i+1)%k));
    if(col[i]!==col[prev])K.edge(a,b);
    else{K.edge(a,hub);K.edge(b,hub);used.push(hub++);}
  }
  assert.equal(used.length,3*k-s);
  assert(degree(K.g,used).every(d=>d===2)&&connected(K.g,used));
}
for(let n=6;n<=100;n++) {
  let found=false;
  for(let k=2;k<=Math.ceil(n/2);k++){
    const s=3*k-n;if(s>=0&&s<=k&&s%2===0){route(k,s);found=true;break;}
  }
  assert(found);
}
console.log('Explicit two-row port cycle adjacency verified for all lengths 6..100.');
