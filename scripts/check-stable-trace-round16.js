// Finite construction and classification checks for round 16.
'use strict';
const assert=require('node:assert/strict');
const pop=x=>x ? 1+pop(x&(x-1)) : 0;
const bit=i=>1<<i;
function testOrder(g,terminalPair) {
  const full=bit(g.length)-1, M=new Map();
  function solve(S) {
    if(full===S || terminalPair&&pop(full^S)<=2) return true;
    if(M.has(S))return M.get(S);
    const live=full^S;
    let active=0;
    for(let i=0;i<g.length;i++) if(S&bit(i))active|=g[i]&live;
    for(let i=0;i<g.length;i++)if(live&bit(i)){
      if((active&bit(i)) && (active&~(g[i]|bit(i)))) continue;
      if(solve(S|bit(i))){M.set(S,true);return true;}
    }
    M.set(S,false);return false;
  }
  return solve(0);
}
function split(g) {
  const full=bit(g.length)-1;
  for(let C=0;C<=full;C++){
    let ok=true;const I=full^C;
    for(let j=0;j<g.length;j++){
      if(C&bit(j)){if((g[j]&C)!==(C^bit(j)))ok=false;}
      else if(g[j]&I)ok=false;
    }
    if(ok)return true;
  }
  return false;
}
function prime(g) {
  const full=bit(g.length)-1;
  for(let M=1;M<full;M++){
    if(pop(M)<2)continue;
    let modular=true;
    for(let j=0;j<g.length;j++)if(!(M&bit(j))){
      const n=g[j]&M;
      if(n!==0&&n!==M){modular=false;break;}
    }
    if(modular)return false;
  }
  return true;
}
for(const n of [4,5,6]){
  const L=n*(n-1)/2, full=bit(n)-1;
  let strictBoth=0, deferredBoth=0, nonsplitPrimeDeferredBoth=0;
  let witness=null;
  for(let code=0;code<2**L;code++){
    const g=Array(n).fill(0);let e=0;
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,e++)if(code&bit(e)){g[i]|=bit(j);g[j]|=bit(i);}
    const gc=g.map((v,i)=>full^(v|bit(i)));
    if(testOrder(g,false)&&testOrder(gc,false))strictBoth++;
    if(testOrder(g,true)&&testOrder(gc,true)){
      deferredBoth++;
      if(!split(g)&&prime(g)){nonsplitPrimeDeferredBoth++;if(!witness)witness=g;}
    }
  }
  console.log(JSON.stringify({n,strictBoth,deferredBoth,nonsplitPrimeDeferredBoth,witness}));
}
// Explicit 2-covering matrix with 16 columns: the four affine coordinate bits.
let covers=0;
const rows=4, cols=16, repeated=4;
for(let a=0;a<rows;a++)for(let b=0;b<rows;b++)if(a!==b){
  const count=[0,0,0,0];
  for(let pos=0;pos<cols;pos++)count[((pos>>a)&1)+2*((pos>>b)&1)]++;
  assert(count.every(c=>c===repeated));covers++;
}
console.log(JSON.stringify({explicitCoverOrderedPairs:covers,repeated}));
// Densely allowed 3-cell pattern substituted by arbitrary true internal shapes.
const shapes=[[[0,1],[1,2]],[[0,1],[1,2],[0,2]],[]], sizes=[3,3,2], n=8;
const G=Array(n).fill(0), off=[0,3,6];
function add(u,v){G[u]|=bit(v);G[v]|=bit(u);}
for(let i=0;i<3;i++)for(const [a,b] of shapes[i])add(off[i]+a,off[i]+b);
for(let i=0;i<sizes[0];i++)for(let j=0;j<sizes[1];j++)add(i,off[1]+j);
for(let i=0;i<sizes[1];i++)for(let j=0;j<sizes[2];j++)add(off[1]+i,off[2]+j);
let truePairs=0;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  const i=a<3?0:a<6?1:2, j=b<3?0:b<6?1:2;
  const want=i===j?shapes[i].some(([u,v])=>a===off[i]+u&&b===off[i]+v):(j-i===1);
  assert.equal(!!(G[a]&bit(b)),want);truePairs++;
}
console.log(JSON.stringify({trueSubstitutionPairs:truePairs}));
