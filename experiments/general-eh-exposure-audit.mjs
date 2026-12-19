// Finite audits for the exposure note. No asymptotic conclusion is inferred.
const assert=(p,s)=>{if(!p)throw Error(s);};
const pop=n=>{let s=0;for(;n;n&=n-1)++s;return s;};
let families=0, checks=0;
for(let family=0;family<65536;++family) {
  let shattered=0;
  for(let subset=0;subset<16;++subset) {
    let projections=0;
    for(let x=0;x<16;++x) if(family&(1<<x)) projections|=1<<(x&subset);
    if(pop(projections)===(1<<pop(subset)))++shattered;
  }
  assert(shattered>=pop(family),"shattered family bound");
  ++families;
}
for(let graph=0;graph<1024;++graph){
  const adj=[0,0,0,0,0];
  let p=0;
  for(let i=0;i<5;++i)for(let j=i+1;j<5;++j,++p)if(graph&(1<<p)){
    adj[i]|=1<<j; adj[j]|=1<<i;
  }
  for(let t=0;t<32;++t){
    const W=adj.map((_,i)=>((t>>i)&1)?(i+2):0);
    const lower=W.reduce((s,w,i)=>s+w*(60/(1+pop(adj[i]))),0);
    let opt=0;
    for(let b=0;b<32;++b){
      if(adj.some((row,i)=>(b&(1<<i))&&(b&row)))continue;
      opt=Math.max(opt,W.reduce((s,w,i)=>s+((b>>i)&1)*w,0));
    }
    assert(60*opt>=lower,"weighted conflict thinning");
    ++checks;
  }
}
// Both individual signs mass 1/2 for each of two pins, no mixed trace.
const traces=[0,0,3,3];
for(const bit of [1,2])assert(traces.filter(s=>s&bit).length===2,"bad marginal");
assert(!traces.includes(1)&&!traces.includes(2),"missing joint trace");
const comp=traces.map(s=>3^s);
assert(!comp.includes(1)&&!comp.includes(2),"complement changed obstruction");
// Prism & C6: stage uses only one of two actual labels in each bank,
// while preserving both labels in the original transfer block.
let orientations=0;
for(const complemented of [false,true]){
  const h=(i,j)=>{
    if(i===j)return false;const d=Math.abs(i-j);
    const truth=d!==1&&d!==5;
    return complemented?!truth:truth;
  };
  const n=11, g=Array.from({length:n},()=>new Uint8Array(n));
  const edge=(u,v)=>{g[u][v]=g[v][u]=1;};
  for(let i=1;i<=5;++i){
    const B=[2*i-1,2*i];
    edge(0,B[1]);
    for(let j=i+1;j<=5;++j)if(h(i,j)){
      for(const x of B)for(const y of [2*j-1,2*j])edge(x,y);
    }
  }
  const picked=[0,...[1,2,3,4,5].map(i=>2*i-1+Number(h(0,i)))];
  for(let i=0;i<=5;++i)for(let j=i+1;j<=5;++j)
    assert(g[picked[i]][picked[j]]===Number(h(i,j)),"wrong signed lift");
  ++orientations;
}
console.log(`Verified ${families} trace families, ${checks} weighted graphs, ${orientations} signed lifts, and the two-pin obstruction.`);
