// node experiments/general-eh-round10-audit.mjs
// Exact finite checks. The unbounded assertions are proved in the note.
function check(x, message) { if (!x) throw Error(message); }
const ps = [[0],[1],[2],[3]];
for (let i=0;i<4;i++) for(let j=i+1;j<4;j++) ps.push([i,j]);
function target(x,y) {
  if (x===y) return false;
  if (x>y) return target(y,x);
  return x<10 ? y<10 || !ps[x].includes(y-10) : true;
}
let checkedModules=0, checkedFour=0;
for(let s=1;s<(1<<14)-1;s++) {
  const I=Array.from({length:14},(_,v)=>v).filter(v=>s>>v&1);
  if(I.length>1) {
    check(Array.from({length:14},(_,v)=>v).some(v=>!(s>>v&1)&&I.some(w=>target(v,w)!==target(v,I[0]))),"module");
    checkedModules++;
  }
  if(I.length===4) {
    check(!I.every(x=>I.filter(y=>target(x,y)).length===1),"induced 2K2");
    checkedFour++;
  }
}
function construction(q) {
  const d=(q-1)/2, m=q*d, loc=i=>[Math.floor(i/q),i%q];
  const inc=(x,y,a,b)=>(y-a*x-b)%q===0;
  // A,B are point sets (x from disjoint d-sets); C,D are line sets
  // (slope from disjoint d-sets). Additional labels within AB/CD are local.
  const dense=(i,j)=>{const [x,y]=loc(i),[a,b]=loc(j); return !inc(x,y,a,b);};
  function edge(u,v) {
    if(u>=v) return u===v ? false : edge(v,u);
    if(u<10) {
      if(v<10)return true;
      const type=Math.floor((v-10)/m);
      return type<4 ? !ps[u].includes(type) : u===type-4;
    }
    const a=Math.floor((u-10)/m), b=Math.floor((v-10)/m), i=(u-10)%m,j=(v-10)%m;
    if(a===b)return false;
    if(a===0&&b===1 ||a===2&&b===3)return dense(i,j);
    if(a<2&&2<=b&&b<4) {
      let [x,y]=loc(i),[s,t]=loc(j); return inc(x+a*(d+1),y,s+(b-2)*(d+1),t);
    }
    return b===4&&(a===0||a===2) || b===5&&(a===1||a===3);
  }
  const shores=Array.from({length:6},(_,k)=>Array.from({length:m},(_,i)=>10+k*m+i));
  const edges=(S,T)=>S.flatMap(x=>T.filter(y=>edge(x,y)).map(y=>[x,y]));
  const e=edges(shores[0],shores[1]), f=edges(shores[2],shores[3]);
  check(e.length===m*(m-d)&&f.length===m*(m-d),"role density");
  for(let i=0;i<4;i++){
    const R=shores[i], T=shores[i^1];
    check(R.every(u=>T.filter(v=>edge(u,v)).length===m-d),"nonuniform role marginals");
    check(R.every(u=>ps.every((bad,j)=>edge(j,u)===!bad.includes(i))),"wrong exact trace");
  }
  let paths=0;
  for(let k=0;k<2;k++) for(const [a,b] of [e,f][k])
    for(const x of shores[4])for(const y of shores[5]) {
      check(edge(x,a)&&edge(a,b)&&edge(b,y)&&!edge(x,b)&&!edge(x,y)&&!edge(a,y),"route not induced");
      paths++;
    }
  for(const [a,b] of e) for(const [c,d] of f)
    check(!(edge(a,c)&&edge(a,d)&&edge(b,c)&&edge(b,d)),"compatible pair");
  for(const seed of [...shores[4],...shores[5]]) {
    const N=shores.flat().filter(x=>edge(seed,x));
    check(new Set(N.map(x=>Math.floor((x-10)/m))).size===2,"bad seed neighbors");
  }
  return {q,m,e,f,paths,edge,shores};
}
let path=0, comparisons=0, rects=0;
for(const q of [3,5,7]){
  const {m,e,f,paths,edge,shores}=construction(q);path+=paths;comparisons+=e.length*f.length;
  if(q<=5) for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    // Increment one row per subset; exact integer mixing check on all rectangles.
    const S=shores[i], T=shores[j], M=1<<m, rows=Array(M), sizes=new Uint16Array(M);
    rows[0]=new Uint16Array(m);
    for(let a=1;a<M;a++){const low=a&-a, k=31-Math.clz32(low);sizes[a]=sizes[a-low]+1;rows[a]=rows[a-low].map((e,l)=>e+Number(edge(S[k],T[l])));}
    const bSums=new Uint16Array(M);
    for(let a=1;a<M;a++)for(let b=1;b<M;b++){
      const lo=b&-b, k=31-Math.clz32(lo);
      bSums[b]=bSums[b-lo]+rows[a][k];
      const p=sizes[a]*sizes[b], incCount=(i^1)===j ?p-bSums[b]:bSums[b];
      check((q*incCount-p)**2<=q**3*p,"mixing bound");
      if(bSums[b]===0||bSums[b]===p)check(p<=q**3,"homogeneous rectangle too large");
      rects++;
    }
  }
}
// All cross-sign patterns on four two-vertex banks. Each role is a perfect matching.
let matrices=0,empty=0,covers=0,packing=0,thresholds=0;
for(let mask=0;mask<65536;mask++){
  const wrong=(u,v)=>Boolean(mask>>(4*u+v)&1);
  let distinct=0, all=true;
  const table=[[],[]];
  const found=[[],[]];
  for(let a=0;a<2;a++) {
    for(let b=0;b<2;b++) {
      const flags=[wrong(a,b),wrong(a,b+2),wrong(a+2,b),wrong(a+2,b+2)];
      const total=flags.filter(Boolean).length;distinct+=total;all&&=total>0;table[a][b]=total===0;
    }
    found[a]=Array.from({length:4},(_,v)=>wrong(a,v)||wrong(a+2,v));
  }
  const matched=(table[0][0]&&table[1][1])||(table[0][1]&&table[1][0])?2:table.flat().some(Boolean)?1:0;
  check(matched>=2-Math.floor(distinct/2),"matched-extension packing");packing++;
  if(all) {
    empty++;
    for(const t of [0,1,2]){
      const passes=Array.from({length:4},(_,v)=>Number(!found[0][v])+Number(!found[1][v]));
      check([0,1].every(b=>!(passes[b]>t&&passes[b+2]>=2-t)),"not a pooled cut");thresholds++;
    }
    check(distinct>=4,"not enough physical defects");
    for(const B of found){
      check([0,1].every(b=>B[b]||B[b+2]),"not a deletion cover");
      check(B.filter(Boolean).length>=2,"submatching deletion");
      covers++;
    }
  }
  matrices++;
}
const smallRows=["0111011","1001110","1001000","1110101","0101010","1100101","1001010"];
const small=(u,v)=>smallRows[u][v]==="1";
let smallModules=0,smallFour=0;
for(let s=1;s<127;s++){
  const I=Array.from({length:7},(_,v)=>v).filter(v=>s>>v&1);
  if(I.length>1){
    check(Array.from({length:7},(_,v)=>v).some(v=>!(s>>v&1)&&I.some(w=>small(v,w)!==small(v,I[0]))),"small module");
    smallModules++;
  }
  if(I.length===4){check(!I.every(x=>I.filter(y=>small(x,y)).length===1),"small 2K2");smallFour++;}
}
let polarityTuples=0,polarityGram=0;
for(const q of [3,5,7,11]){
  const pts=[];
  for(let i=0;i<q;i++)for(let j=0;j<q;j++)pts.push([1,i,j]);
  for(let j=0;j<q;j++)pts.push([0,1,j]);
  pts.push([0,0,1]);
  const N=pts.length, b=Math.floor(N/12), m=3*b;
  const M=pts.map(P=>pts.map(T=>Number(P.reduce((s,x,i)=>s+x*T[i],0)%q===0)));
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
    check(M[i].reduce((s,v,k)=>s+v*M[j][k],0)===(i===j?q+1:1),"polarity Gram");polarityGram++;
  }
  const shores=Array.from({length:4},(_,g)=>Array.from({length:m},(_,i)=>g*m+i));
  function addr(x) {const g=Math.floor(x/m), k=Math.floor((x%m)/b);return k<g?k:k+1;}
  const desired=(u,v)=>Boolean(M[u][v])!==(addr(u)===Math.floor(v/m)&&addr(v)===Math.floor(u/m));
  for(const a of shores[0])for(const b of shores[1])for(const c of shores[2])for(const d of shores[3]){
    check(!(desired(a,b)&&desired(a,c)&&desired(a,d)&&desired(b,c)&&desired(b,d)&&desired(c,d)),"addressed compatible tuple");
    polarityTuples++;
  }
}
console.log(JSON.stringify({checkedModules,checkedFour,path,comparisons,rects,matrices,empty,covers,packing,thresholds,smallModules,smallFour,polarityTuples,polarityGram}));
