// Finite guards for the proofs in the round 36 note. No asymptotic claim.
const assert = (x, msg) => { if (!x) throw Error(msg); };
let orderChecks = 0, priorityChecks = 0, tournamentChecks = 0;
const sub = (a,b) => (a & b) === a;
for(let a=1;a<8;++a)for(let b=1;b<8;++b)
for(let c=1;c<8;++c)for(let d=1;d<8;++d)for(let f=0;f<4;++f){
  const u=(f&1)?sub(b,a):sub(a,b), v=(f&2)?sub(d,c):sub(c,d);
  const x=(f&1)?sub(a,b):sub(b,a), y=(f&2)?sub(c,d):sub(d,c);
  assert(((u||v)&&(x||y)) === (a===b||c===d||(u&&y)||(x&&v)), "two-direction rule");
  ++orderChecks;
}
for(let active=1;active<128;++active)for(let shift=0;shift<7;++shift){
  const s=Array.from({length:7},(_,i)=>i+1).filter(i=>active>>(i-1)&1);
  const w=i=>1+(i+shift)%7;
  const nbr=i=>s.filter(j=>sub(i,j)||sub(j,i));
  const D=Math.max(...s.map(i=>nbr(i).reduce((t,j)=>t+w(j),0)));
  const sum=s.reduce((t,i)=>t+w(i)*w(i),0);
  const expected=s.reduce((t,i)=>t+w(i)**2/nbr(i).reduce((a,j)=>a+w(j),0),0);
  let mx=0;
  for(let sel=active;sel;sel=(sel-1)&active){
    const t=s.filter(i=>sel>>(i-1)&1);
    if(t.every((i,h)=>t.slice(h+1).every(j=>!sub(i,j)&&!sub(j,i))))
      mx=Math.max(mx,t.reduce((q,i)=>q+w(i),0));
  }
  assert(mx+1e-8>=expected && expected+1e-8>=sum/D,"weighted priority");
  ++priorityChecks;
}
for(let n=1;n<=6;++n){
  const m=n*(n-1)/2;
  for(let mask=0;mask<2**m;++mask){
    let h=0;const out=Array(n).fill(0);
    for(let i=0;i<n;++i)for(let j=i+1;j<n;++j)++out[(mask>>h++&1)?i:j];
    assert(out.reduce((s,d)=>s+2**(n-d),0)<=2*(2**n-1),"tournament sink count");
    ++tournamentChecks;
  }
}
function graph(n) {
  const edges=Array(n).fill(0);
  return {edges, add:(x,y)=>{edges[x]|=1<<y;edges[y]|=1<<x;}};
}
const pop=Array(1<<14).fill(0);
for(let s=1;s<pop.length;++s)pop[s]=pop[s>>1]+(s&1);
const subs=[];
for(let s=0;s<1<<14;++s)if(pop[s]===6)subs.push([s,Array.from({length:14},(_,v)=>v).filter(v=>s>>v&1)]);
function hasPrism(g){
  return subs.some(([s,vs])=>{
    for(const v of vs)if(pop[g[v]&s]!==3)return false;
    for(const v of vs)for(const w of vs)if((g[v]>>w&1)&&(g[v]&g[w]&s))return true;
    return false;
  });
}
const pair=[],outer=[];
for(let i=0;i<6;++i)for(let j=i+1;j<6;++j)
  (j-i===1||j-i===5?outer:pair).push([i,j]);
const c6Pivot=Array(10).fill(0);
for(let t=0;t<3**9;++t){
  const g=graph(14);
  for(let i=0;i<7;++i)g.add(2*i,2*i+1);
  for(let i=0;i<6;++i){g.add(12,2*i);g.add(13,2*i+1);}
  for(const [i,j] of outer)g.add(2*i,2*j);
  let a=t,n=0;
  for(const [i,j] of pair){
    const k=a%3;a=Math.floor(a/3);
    if(k===0){++n;g.add(2*i+1,2*j+1);}
    else if(k===1)g.add(2*i,2*j+1);
    else g.add(2*i+1,2*j);
  }
  if(!hasPrism(g.edges))++c6Pivot[n];
}
assert(String(c6Pivot)==="512,432,204,88,18,12,6,0,0,0","pivot C6 histogram");
const wrongTransfer=graph(6);
for(const i of [0,1])for(const j of [2,3])wrongTransfer.add(i,j);
for(const [i,j] of [[4,5],[4,0],[4,2],[5,0],[5,1],[5,3]])wrongTransfer.add(i,j);
assert(wrongTransfer.edges.reduce((n,x)=>n+pop[x],0)===20,"six-label unrooted obstruction");
let rainbowChecks=0;
for(let center=1;center<=3;++center){
  const [a,b]=[1,2,3].filter(i=>i!==center);
  for(const [k,m] of [[a,b],[b,a]]) {
    const g=graph(8);
    for(let i=0;i<4;++i)g.add(2*i,2*i+1);
    for(let i=1;i<4;++i){g.add(0,2*i);g.add(1,2*i+1);}
    g.add(2*center,2*k);g.add(2*center+1,2*m+1);
    g.add(2*k,2*m+1);g.add(2*k+1,2*m);
    assert(hasPrism(g.edges),"physical rainbow gate");
    ++rainbowChecks;
  }
}
const rootedPrism=[];
for(let m=0;m<16;++m){
  const g=graph(6), bits=[[2,4],[2,5],[3,4],[3,5]];
  for(const [a,b] of [[0,1],[0,2],[0,3],[2,3],[1,4],[1,5],[4,5]])g.add(a,b);
  for(let i=0;i<4;++i)if(m>>i&1)g.add(...bits[i]);
  if(hasPrism(g.edges))rootedPrism.push(m);
}
assert(String(rootedPrism)==="6,9","rooted prism: only the two actual matchings");
let halfStateChecks=0;
for(let g=0;g<2;++g)for(let h=0;h<2;++h)for(let m=0;m<16;++m){
  const edge=(x,y)=>(m>>(2*x+y)&1);
  if(edge(g,0)+edge(g,1)>1||edge(0,h)+edge(1,h)>1)continue;
  for(let f=0;f<2;++f)if(edge(0,f)&&edge(1,1-f)){
    if((g^f)===h)assert(!edge(0,1-f)&&!edge(1,f),"aligned half-state matching");
    else if(edge(0,1-f)||edge(1,f))assert(edge(1-g,1-h),"only bad-bad extra bit");
    ++halfStateChecks;
  }
}
let unrootedChecks=0,unrootedExact=0,unrootedChord=0;
function classify(g) {
  function prism() {
    return g.every(x=>pop[x]===3)&&g.some((ns,i)=>g.some((ms,j)=>(ns>>j&1)&&(ns&ms)));
  }
  if(prism())return 1;
  if(g.reduce((k,ns)=>k+pop[ns],0)!==20)return 0;
  for(let i=0;i<6;++i)for(let j=i+1;j<6;++j)if(g[i]>>j&1){
    g[i]^=1<<j;g[j]^=1<<i;
    const pass=prism();
    g[i]^=1<<j;g[j]^=1<<i;
    if(pass)return 2;
  }
  return 0;
}
for(let a=1;a<4;++a)for(let b=1;b<4;++b)for(let c=1;c<4;++c)for(let d=1;d<4;++d){
 const g=graph(6);g.add(4,5);
 for(let i=0;i<2;++i)for(let j=2;j<4;++j)g.add(i,j);
 for(let i=0;i<2;++i){
  if(a>>i&1)g.add(4,i);if(b>>i&1)g.add(5,i);
  if(c>>i&1)g.add(4,2+i);if(d>>i&1)g.add(5,2+i);
 }
 const inc=(x,y)=>!sub(x,y)&&!sub(y,x);
 const strict=(x,y)=>x!==y&&!inc(x,y);
 const r=classify(g.edges);
 if(inc(a,b)&&inc(c,d)){assert(r===1,"unrooted exact prism");++unrootedExact;}
 else assert(r!==1,"no spurious unrooted exact prism");
 if((inc(a,b)&&strict(c,d))||(strict(a,b)&&inc(c,d))){
   assert(r===2,"unrooted one-chord repair");++unrootedChord;
 }
 ++unrootedChecks;
}
const result={orderChecks,priorityChecks,tournamentChecks,rainbowChecks,rootedPrism,halfStateChecks,unrootedChecks,unrootedExact,unrootedChord,c6PivotTables:3**9,c6Pivot};
console.log(JSON.stringify(result));
