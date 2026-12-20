// Finite guards for the round 37 repair notes (no asymptotic claims).
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const pairs=(a)=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
const range=n=>Array.from({length:n},(_,i)=>i);
const ids=(n,k)=>{const a=[];for(let s=0;s<1<<n;++s){let q=range(n).filter(i=>(s>>i)&1);if(q.length===k)a.push(q);}return a;};
const graph=n=>Array(n).fill(0);
const add=(g,a,b)=>{g[a]|=1<<b;g[b]|=1<<a;};
const edge=(g,a,b)=>(g[a]>>b)&1;
const prism=(g,q)=>q.every(i=>q.reduce((n,j)=>n+edge(g,i,j),0)===3)&&q.some(i=>q.some(j=>edge(g,i,j)&&q.some(k=>edge(g,i,k)&&edge(g,j,k))));
const cycle=[[0,4],[4,2],[2,3],[3,1],[1,5],[5,0]];
function lock(c){
  const g=graph(12);
  for(const [a,b] of pairs(range(6))){
    const e=cycle.findIndex(([i,j])=>(i===a&&j===b)||(i===b&&j===a));
    for(let s=0;s<2;++s)for(let t=0;t<2;++t)
      if(e<0 || (s^t^(c>>e&1)))add(g,2*a+s,2*b+t);
  }
  return g;
}
let oddLocks=0,evenLocks=0,moves=0;
const six=ids(12,6);
for(let c=0;c<64;++c){
  const g=lock(c), odd=range(6).reduce((h,i)=>h^(c>>i&1),0);
  assert(six.some(q=>prism(g,q))===!odd,"global cyclic lock");
  if(!odd){++evenLocks;continue;}
  ++oddLocks;
  for(let m=0;m<64;++m){
    const pairsBad=cycle.filter(([a,b])=>edge(g,2*a+(m>>a&1),2*b+(m>>b&1)));
    if(pairsBad.length!==1)continue;
    for(const a of pairsBad[0]){
      const f=m^(1<<a), revised=cycle.filter(([u,v])=>edge(g,2*u+(f>>u&1),2*v+(f>>v&1)));
      assert(revised.length===1 && String(revised)!==String(pairsBad), "one-chord defect motion");
      ++moves;
    }
  }
}
function compose(a,b){
  let q=0;
  for(let i=0;i<2;++i)for(let j=0;j<2;++j)for(let k=0;k<2;++k)
    if((a>>(2*i+k)&1)&&(b>>(2*k+j)&1))q|=1<<(2*i+j);
  return q;
}
const tables=range(16).filter(x=>(x&3)&&(x&12)&&(x&5)&&(x&10));
let relationCycles=0, relationLocks=0;
function rec(m,step,parity,allPerm){
  if(step===6){
    ++relationCycles;
    const locked=!(m&9);if(locked)++relationLocks;
    assert(locked===(allPerm&&!!parity),"surjective relation cycle");
    return;
  }
  for(const t of tables)rec(compose(m,t),step+1,parity^(t===6),allPerm&&(t===9||t===6));
}
rec(9,0,0,true);
// Gauge all odd triangles; test 1024 tournament coefficient patterns on six roles.
let atlasChecks=0;
for(let mask=0;mask<1024;++mask){
  const n=6,C=Array.from({length:n},()=>Array(n).fill(0));
  let pos=0;
  for(const [i,j] of pairs(range(n))){
    C[i][j]=(i===0?0:mask>>pos++&1); C[j][i]=C[i][j]^1;
  }
  const h=Array.from({length:n},(_,i)=>((mask>>(i%10))&1));
  for(let i=0;i<n;++i)for(let j=0;j<n;++j)C[i][j]^=h[i];
  for(const [i,j,k] of ids(n,3)){
    assert((C[i][j]^C[j][i]^C[i][k]^C[k][i]^C[j][k]^C[k][j])===1,"odd triangle invariant");
    ++atlasChecks;
  }
}
const a=[0,1,0],b=[1,0,1],p=range(3).map(i=>range(3).map(j=>+(i<=j)^a[i]^b[j]));
assert(JSON.stringify(p)==="[[0,1,0],[0,0,1],[1,0,0]]","transitive rematching");
let matchingTests=0,matchingPrisms=0;
const e6=pairs(range(6));
for(let mask=0;mask<1<<15;++mask){
  const g=graph(6); e6.forEach(([a,b],i)=>{if(mask>>i&1)add(g,a,b);});
  let rungs=false;
  for(const p of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
    if(range(3).some(i=>!edge(g,i,3+p[i])))continue;
    ++matchingTests;
    const good=range(3).every(i=>range(3).every(j=>i===j || (edge(g,i,j)&&edge(g,p[i]+3,p[j]+3)&&!edge(g,i,p[j]+3))));
    if(good){++matchingPrisms;rungs=true;assert(prism(g,range(6)),"real matching gave prism");}
  }
  if(rungs)assert(prism(g,range(6)),"aligned prism");
}
assert(matchingPrisms===6,"exact physical partition count");
function mixedFixture(sm,tm){
  const g=graph(3+sm.length+tm.length);add(g,0,1);add(g,1,2);
  for(let i=0;i<sm.length;++i){
    for(let j=0;j<tm.length;++j)add(g,3+i,3+sm.length+j);
    for(let x=0;x<3;++x)if(sm[i]>>x&1)add(g,x,3+i);
  }
  for(let j=0;j<tm.length;++j)for(let x=0;x<3;++x)if(tm[j]>>x&1)add(g,x,3+sm.length+j);
  return g;
}
let alternatingGuards=0;
for(const g of [mixedFixture([5,6],[3,5,7]),mixedFixture([1,6,4],[3,1,4])]){
  assert(!ids(g.length,6).some(q=>prism(g,q)),"alternating induced P3 did not produce prism");
  ++alternatingGuards;
}
let seed=1302, maskedChecks=0, safeRoles=0;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>16;}
const slots=pairs(range(4));
for(let q=0;q<4096;++q){
  const g=graph(8);for(const [a,b] of pairs(range(8)))if(rnd()&1)add(g,a,b);
  const x=range(4).map(i=>2*i+(rnd()&1));
  const mask=slots.map(()=>+(rnd()%4===0));
  const hidden=Array(8).fill(0);
  slots.forEach(([i,j],k)=>{
    if(!mask[k]){
      const d=edge(g,x[i],x[j]);
      for(let t=0;t<2;++t)if(edge(g,2*j+t,x[i])!==d)hidden[2*j+t]=1;
      for(let t=0;t<2;++t)if(edge(g,2*i+t,x[j])!==d)hidden[2*i+t]=1;
    }
  });
  const marked=x.reduce((s,v)=>s|(1<<v),0), ban=hidden.reduce((s,v,i)=>s|(v<<i),0);
  for(let R=0;R<256;++R){
    if((R&marked)!==marked||(R&ban))continue;
    ++maskedChecks;
    for(const i of range(4)){
      const trueNeighbors=new Set(),degree=slots.reduce((a,[j,k],ell)=>a+(mask[ell]&&(i===j||i===k)?1:0),0);
      for(const j of range(4))if(i!==j)for(let t=0;t<2;++t)
        if((R>>(2*j+t)&1)&&edge(g,x[i],2*j+t)!==edge(g,x[i],x[j]))trueNeighbors.add(j);
      assert(trueNeighbors.size<=degree,"safe cells don't have hidden-masked wrong-neighbor channels");
      ++safeRoles;
    }
  }
}
const result={oddLocks,evenLocks,moves,relationCycles,relationLocks,atlasChecks,matchingTests,matchingPrisms,alternatingGuards,maskedChecks,safeRoles};
console.log(JSON.stringify(result));
