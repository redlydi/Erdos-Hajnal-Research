"use strict";
// Finite verification of matching cleanup and true cycle components.
// Run with node; the paper proof does not depend on these checks.
const n=16, V=Array.from({length:n},(_,i)=>i);
const parts=[V.map(i=>i>>2),V.map(i=>(i>>2)^(i&3))];
const shores=[V.map(i=>i&1),V.map(i=>(i>>1)&1)];
const key=(a,b)=>Math.min(a,b)*n+Math.max(a,b);
let seed=123456;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>24)&1;
const check=(x,s)=>{if(!x)throw Error(s);};
function matching(A,B,has) {
  const size=B.length;
  let best=[];
  function go(i,used,m) {
    if(i===A.length){if(m.length>best.length)best=m.slice();return;}
    go(i+1,used,m);
    for(let j=0;j<size;j++)if(!(used>>j&1)&&has(A[i],B[j])){
      m.push([A[i],B[j]]);go(i+1,used|1<<j,m);m.pop();
    }
  }
  go(0,0,[]);return best;
}
function connected(W,has) {
  const Q=[W[0]], Y=new Set(Q);
  for(let i=0;i<Q.length;i++)for(const b of W)if(!Y.has(b)&&has(Q[i],b)){Y.add(b);Q.push(b);}
  return W.length>0&&Y.size===W.length;
}
function cycleLinked(W,has) {
  const rep=new Map();
  for(const a of W)for(const b of W)if(a<b&&has(a,b))rep.set(key(a,b),key(a,b));
  let classes=rep.size;
  function root(a){while(rep.get(a)!==a)a=rep.get(a);return a;}
  for(const a of W){
    function paths(P) {
      if(classes<=1)return;
      const b=P[P.length-1];
      if(P.length>=3&&has(a,b)){
        const r=root(key(a,b));
        for(let i=1;i<P.length;i++){
          const t=root(key(P[i-1],P[i]));if(t!==r){rep.set(t,r);classes--;}
        }
      }
      if(P.length<6)for(const c of W)if(c>a&&!P.includes(c)&&has(b,c))paths(P.concat(c));
    }
    paths([a]);
  }
  return classes===1;
}
let graphs=0, cleanupSteps=0, faultAndSignTrials=0, verifiedCoherent=0;
for(const q of [2,3])for(let t=0;t<14;t++){
  const E=new Map();
  for(const a of V)for(const b of V)if(a<b){
    let u=rnd()===1;
    if(parts[0][a]===parts[0][b]&&shores[0][a]!==shores[0][b])u=true;
    if(parts[1][a]===parts[1][b]&&shores[1][a]!==shores[1][b])u=false;
    E.set(key(a,b),u);
  }
  const has=(a,b,s)=>a!==b&&E.get(key(a,b))===(s===0);
  const hits=new Set();let U=V.slice();
  while(true){
    let moved=false;
    stage: for(const s of [0,1])for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
      const m=matching(U.filter(a=>parts[s][a]===i),U.filter(a=>parts[s][a]===j),(a,b)=>has(a,b,s));
      if(m.length&&m.length<q){
        const id=s*9+3*i+j;
        check(!hits.has(id),"empty pair reappeared");hits.add(id);
        const del=new Set(m.flat());U=U.filter(a=>!del.has(a));
        moved=true;cleanupSteps++;break stage;
      }
    }
    if(!moved)break;
  }
  check(n-U.length<=2*(q-1)*hits.size,"cleanup budget");
  for(const del of (q===2?[-1]:[-1,...U]))for(const s of [0,1]){
    const W=U.filter(a=>a!==del), f=(a,b)=>has(a,b,s);
    const Q=[0,1,2,3].map(i=>W.filter(a=>parts[s][a]===i));
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
      const m=matching(Q[i],Q[j],f);
      check(m.length===0||m.length>=2,"matching robustness");
    }
    // Require two actual surviving labels on each shore, as in the theorem.
    if(Q.every(X=>[0,1].every(c=>X.filter(a=>shores[s][a]===c).length>=2))&&connected(W,f)){
      check(cycleLinked(W,f),"intrinsic cycle class");verifiedCoherent++;
    }
    faultAndSignTrials++;
  }
  graphs++;
}
let validThreeDyads=0;const pairs=[];
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if((a>>1)!==(b>>1))pairs.push([a,b]);
for(let mask=0;mask<2**pairs.length;mask++){
  const red=new Set(pairs.filter((_,i)=>mask>>i&1).map(([a,b])=>key(a,b)));
  const f=(a,b)=>a!==b&&((a>>1)===(b>>1)||red.has(key(a,b)));
  let valid=true;
  for(const a of [0,2,4]){
    const b=a+1,Q=[a],D=new Map([[a,0]]);
    for(let i=0;i<Q.length;i++)for(let j=0;j<6;j++)
      if(f(Q[i],j)&&key(Q[i],j)!==key(a,b)&&!D.has(j)){
        D.set(j,D.get(Q[i])+1);Q.push(j);
      }
    if((D.get(b)??99)<=5)valid=false;
  }
  if(!valid)continue;
  for(const i of [0,1,2]){
    const O=[];
    for(const j of [0,1,2])if(i!==j){
      const m=pairs.filter(([a,b])=>((a>>1)===Math.min(i,j)&&
        (b>>1)===Math.max(i,j))&&red.has(key(a,b)));
      check(m.length<=1,"multiple contacts");
      if(m.length)O.push(m[0].find(a=>(a>>1)===j)^1);
    }
    for(let a=0;a<O.length;a++)for(let b=a+1;b<O.length;b++)
      check(!f(O[a],O[b]),"opposite endpoints not stable");
  }
  validThreeDyads++;
}
console.log(JSON.stringify({graphs,cleanupSteps,faultAndSignTrials,verifiedCoherent,validThreeDyads}));
