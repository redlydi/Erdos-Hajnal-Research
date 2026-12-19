// Finite regression for the scoped Hall-to-two-blocker certificate.
// Run with Node.js. The general proof is in notes/dot3-scoped-blocker-payment-round15.md.
'use strict';
const assert=require('node:assert/strict');
const pop=x=>x ? 1+pop(x&(x-1)) : 0;
const bit=i=>1<<i;
function masks(n,b) {
  const arr=[];
  for(let m=0;m<2**(2*b);m++){
    let ok=true; for(let i=0;i<b;i++) if(((m>>(2*i))&3)===3)ok=false;
    if(ok)arr.push(m);
  }
  return arr;
}
const iset=(x,n)=>Array.from({length:n},(_,i)=>i).filter(i=>x&bit(i));
function neighborhood(inc,T) {return T.reduce((a,j)=>a|inc[j],0);}
function deficit(real,opts) {
  return Math.max(...opts.map(P=>P.length-pop(neighborhood(real,P))));
}
function bestPaired(eligible,n,b) {
  function go(i,used){
    if(i===b)return 0;
    let ans=go(i+1,used);
    for(const a of iset(eligible[2*i]&~used,n))
      for(const d of iset(eligible[2*i+1]&~(used|bit(a)),n))
        ans=Math.max(ans,1+go(i+1,used|bit(a)|bit(d)));
    return ans;
  }
  return go(0,0);
}
function certificate(n,b,eligible,k){
  const adj=Array(n+2*b).fill(0);
  function edge(u,v){adj[u]|=bit(v);adj[v]|=bit(u);}
  for(let j=0;j<2*b;j++){
    if(j%2===0)edge(n+j,n+j+1);
    for(const i of iset(eligible[j],n))edge(n+j,i);
  }
  const donorMask=bit(n)-1, all=bit(n+2*b)-1;
  for(let U=0;U<=all;U++) {
    let todo=all&~U, o=0, avoid=0, single=0;
    while(todo){
      let C=0, frontier=todo&-todo;
      while(frontier){
        const t=frontier&-frontier;frontier^=t;
        C|=t;
        frontier|=(adj[31-Math.clz32(t)]&todo&~C);
      }
      todo&=~C;
      if(pop(C)%2===0)continue;
      o++;
      if(C&donorMask){const cand=C&donorMask;avoid|=cand&-cand;}
      else {assert.equal(pop(C),1);single|=C;}
    }
    if(2*k!==n+pop(U)-o)continue;
    const T=[];
    for(let i=0;i<b;i++){
      const lo=2*i, hi=lo+1, a=bit(n+lo), c=bit(n+hi);
      if(single&a)T.push(lo);
      else if(single&c)T.push(hi);
      else if(!(U&(a|c)))T.push(eligible[lo]&avoid ? hi:lo);
    }
    assert.equal(neighborhood(eligible,T)&avoid,0);
    return T;
  }
  throw Error('Tutte set missing');
}
let cases=0, leakage=0, flags=0, rnd=12345678;
const rand=()=>{rnd=(Math.imul(rnd,1664525)+1013904223)|0;return rnd>>>0;};
for(const [n,b] of [[4,2],[3,3]]) {
  const opts=masks(n,b).map(m=>iset(m,2*b));
  for(let t=0;t<3**(n*b);t++){
    let x=t;const eligible=Array(2*b).fill(0);
    for(let i=0;i<b;i++)for(let j=0;j<n;j++){
      const z=x%3;x=(x-z)/3;if(z)eligible[2*i+z-1]|=bit(j);
    }
    const k=bestPaired(eligible,n,b), T=certificate(n,b,eligible,k);
    assert(2*k>=b-deficit(eligible,opts));
    const extra=bit(n)-1;
    const real=eligible.map(m=>m|(rand()>>>16)&extra);
    const d=deficit(real,opts);
    if(b-2*k-d>0)flags++;
    const out=pop(neighborhood(real,T)&~neighborhood(eligible,T));
    assert(out>=b-2*k-d);
    // Find a genuine Hall matching with enough actual out-of-scope incidences.
    function leakMatch(i,used,l) {
      if(i===T.length)return l;
      const p=T[i];let val=leakMatch(i+1,used,l);
      for(const j of iset(real[p]&~used,n))
        val=Math.max(val,leakMatch(i+1,used|bit(j),l+Number(!(eligible[p]&bit(j)))));
      return val;
    }
    assert(leakMatch(0,0,0)>=b-2*k-d);
    leakage++;cases++;
  }
}
let sharp=0;
for(let b=1;b<=8;b++){
  const n=b+1;
  const eligible=Array.from({length:2*b},(_,i)=>i%2?(bit(n)-1)^bit(i>>1):bit(i>>1));
  assert.equal(deficit(eligible,masks(n,b).map(m=>iset(m,2*b))),0);
  assert.equal(bestPaired(eligible,n,b),Math.ceil(b/2));
  sharp++;
}
console.log(JSON.stringify({scopedSystems:cases,leakageTests:leakage,nontrivialLeakage:flags,sharpCases:sharp}));

// Independently compare directed pair-cut costs with exact bipartite stable rank.
let spliceMatrices=0, spliceTests=0, spliceLosses=0;
const f=15;
for(let table=0;table<4096;table++){
  let x=table;const rows=[];
  for(let i=0;i<4;i++){let row=bit(i);
    for(let j=0;j<4;j++)if(i!==j){if(x&1)row|=bit(j);x>>=1;}
    rows.push(row);
  }
  spliceMatrices++;
  const union=Array.from({length:16},(_,S)=>neighborhood(rows,iset(S,4)));
  for(let p=1;p<=f;p++)for(let q=1;q<=f;q++){
    if((p&q)||(union[p]&q))continue;
    let size=0;
    for(let X=0;X<=f;X++)
      if((X&p)===p&&!(union[X]&q))size=Math.max(size,pop(X)+4-pop(union[X]));
    let cut=4;
    for(let U=0;U<=f;U++)if(!(U&(p|q))){
      let reach=p, old=-1;
      while(old!==reach){old=reach;reach|=union[reach]&~U;}
      if(!(reach&q))cut=Math.min(cut,pop(U));
    }
    assert.equal(size,4-cut);spliceTests++;if(cut)spliceLosses++;
  }
}
console.log(JSON.stringify({spliceMatrices,spliceTests,spliceLosses}));
