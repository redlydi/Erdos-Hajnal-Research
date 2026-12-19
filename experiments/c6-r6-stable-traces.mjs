// Exact stable-rail fixture; run with node experiments/c6-r6-stable-traces.mjs.
const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const pop = n => { let p=0; for (;n;n &= n-1) ++p; return p; };
function fixture(k, F) {
  const N=k+F.length+2, a=N-2, b=N-1;
  const g=Array.from({length:N},()=>new Uint8Array(N));
  const set=(u,v)=>{g[u][v]=g[v][u]=1;};
  for(let i=0;i<k;++i) {
    set(i,a);
    for(let j=0;j<F.length;++j) if(F[j]&(1<<i)) set(i,k+j);
  }
  for(let i=0;i<F.length;++i) {
    set(k+i,b);
    for(let j=i+1;j<F.length;++j) {
      const both=F[i]&F[j];
      if(both!==F[i]&&both!==F[j]) set(k+i,k+j);
    }
  }
  return g;
}
function auditSix(g) {
  const N=g.length, chosen=new Int32Array(6), deg=new Uint8Array(6);
  let checked=0,cycles=0;
  function walk(start, i) {
    if(i===6) {
      ++checked; deg.fill(0);
      for(let x=0;x<6;++x) for(let y=x+1;y<6;++y) if(g[chosen[x]][chosen[y]]) {
        ++deg[x]; ++deg[y];
      }
      if(!deg.every(d=>d===2)) return;
      // A 2-regular six-set is either a 6-cycle or two triangles.
      let j=-1,l=-1;
      for(let x=1;x<6;++x) if(g[chosen[0]][chosen[x]]) {if(j<0)j=x;else l=x;}
      if(!g[chosen[j]][chosen[l]]) ++cycles;
      return;
    }
    for(let v=start; v<=N-6+i; ++v){chosen[i]=v;walk(v+1,i+1);}
  }
  walk(0,0); return {checked,cycles};
}
function chains(k) {
  let C=[[0]];
  for(let i=0;i<k;++i) {
    const bit=1<<i, D=[];
    for(const c of C){
      D.push([...c,c[c.length-1]|bit]);
      if(c.length>1) D.push(c.slice(0,-1).map(x=>x|bit));
    }
    C=D;
  }
  return C.sort((a,b)=>b.length-a.length);
}
const cycle=Array.from({length:6},(_,i)=>Uint8Array.from({length:6},(_,j)=>Number(Math.abs(i-j)===1||Math.abs(i-j)===5)));
assert(auditSix(cycle).cycles===1,"positive control");
let sixSets=0, ranks=0;
for(let k=0;k<=5;++k){
  const F=Array.from({length:1<<k},(_,i)=>i), out=auditSix(fixture(k,F));
  assert(out.cycles===0,`forbidden C6 in full Boolean fixture k=${k}`);
  sixSets+=out.checked;
  console.log(`k=${k}: ${out.checked} six-sets, 0 cycles`);
}
for(let k=0;k<=9;++k){
  const C=chains(k), all=C.flat(), rank=Array(k+1).fill(0);
  assert(new Set(all).size===(1<<k)&&all.length===(1<<k),"not a partition");
  const dim=Array(k+1).fill(0);
  for(const x of all) ++dim[pop(x)];
  for(let w=0;w<=C.length;++w){
    if(w>0) for(const x of C[w-1]) ++rank[pop(x)];
    for(let r=0;r<=k;++r){
      assert(rank[r]===Math.min(w,dim[r]),`bad saturation k=${k},w=${w},r=${r}`);
      ++ranks;
    }
  }
}
console.log(`VERIFIED ${sixSets} six-sets, ${ranks} rank-saturation values`);

// Controls for the prime six-bank obstruction: Paley(17) and all flip orbits.
function forSets(n,k,callback){
  const a=[];
  function rec(start){
    if(a.length===k){callback(a);return;}
    for(let i=start;i<=n-k+a.length;++i){a.push(i);rec(i+1);a.pop();}
  }
  rec(0);
}
const qResidues=new Set([1,2,4,8,9,13,15,16]);
const paley=Array.from({length:17},(_,i)=>Uint8Array.from({length:17},(_,j)=>
  Number(qResidues.has((i-j+17)%17))));
let fourSets=0;
forSets(17,4,a=>{
  let e=0;
  for(let i=0;i<4;++i) for(let j=i+1;j<4;++j) e+=paley[a[i]][a[j]];
  assert(e>0&&e<6,"Paley17: homogeneous set of size four");
  ++fourSets;
});
const paleySix=auditSix(paley);
assert(paleySix.cycles===0,"Paley17 contains a C6");
console.log(`Paley17: ${fourSets} four-sets, ${paleySix.checked} six-sets, 0 forbidden outcomes`);
for(let d=1;d<=3;++d) {
  const H=cycle.map(r=>r.slice()); H[0][d]^=1; H[d][0]^=1;
  for(let mask=1;mask<63;++mask){
    if(pop(mask)<2) continue;
    let split=false;
    for(let v=0;v<6;++v) if(!(mask&(1<<v))){
      let seen=0;
      for(let u=0;u<6;++u) if(mask&(1<<u)) seen+=H[v][u];
      if(seen>0&&seen<pop(mask)) split=true;
    }
    assert(split,`flip orbit ${d} is not prime`);
  }
  // Removing the flipped endpoint 0 leaves exactly the consecutive P5.
  for(let i=1;i<=5;++i) for(let j=i+1;j<=5;++j)
    assert(H[i][j]===Number(j===i+1),`flip orbit ${d} has no designated P5`);
}
console.log("All 3 one-toggle C6 orbits are prime and contain P5");

// Same-root positive control: induced D and P6 and independent donor fills coexist.
const K=Array.from({length:9},()=>new Uint8Array(9));
for (const pair of ["01","03","12","15","24","26","34","35","45","67","58"]){
  const [u,v]=Array.from(pair,Number); K[u][v]=K[v][u]=1;
}
assert(auditSix(K).cycles===0,"guarded fixture has an induced C6");
for(const [a,edges,want] of [
  [[3,0,1,2,6,7],["01","12","23","34","45"],1],
  [[3,0,1,2,6,8],["01","12","23","34"],1],
  [[3,1,4,0,2,5],["01","12","23","34","04","35","45"],0]
]){
  for(let i=0;i<6;++i) for(let j=i+1;j<6;++j)
    assert(K[a[i]][a[j]]===(edges.includes(`${i}${j}`)?want:1-want),
      "wrong actual shared-root motif");
}
console.log("Nine-role common-root fixture: 84 six-sets, exact motifs");
