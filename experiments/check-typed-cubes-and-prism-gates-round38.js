// Finite guards for literal templates in round 38. No asymptotic inference.
const assert=(x,m)=>{if(!x)throw Error(m);};
const rng=n=>Array.from({length:n},(_,i)=>i);
const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
const G=n=>Array(n).fill(0);
const e=(g,x,y)=>g[x]>>y&1;
const add=(g,x,y)=>{g[x]|=1<<y;g[y]|=1<<x;};
const induced=(g,L)=>{const u=G(L.length);for(const [i,j] of pairs(rng(L.length)))if(e(g,L[i],L[j]))add(u,i,j);return u;};
const subs=(n,k)=>{const a=[];function go(i,q){if(q.length===k){a.push(q);return;}for(let j=i;j<=n-k+q.length;++j)go(j+1,[...q,j]);}go(0,[]);return a;};
const prism=(g,q)=>q.every(i=>q.reduce((n,j)=>n+e(g,i,j),0)===3)&&q.some(i=>q.some(j=>e(g,i,j)&&q.some(k=>e(g,i,k)&&e(g,j,k))));
const hasPrism=g=>subs(g.length,6).some(q=>prism(g,q));
const memo=new Map();
function fiveSub(g){
 if(g.length<=5)return true;
 const key=g.join(",");if(memo.has(key))return memo.get(key);
 for(let m=1;m<(1<<g.length)-1;++m){
  const A=rng(g.length).filter(i=>m>>i&1),B=rng(g.length).filter(i=>!(m>>i&1));
  if(A.length<=1||!B.every(b=>A.every(a=>e(g,b,a)===e(g,b,A[0]))))continue;
  if(fiveSub(induced(g,A))&&fiveSub(induced(g,[A[0],...B]))){memo.set(key,true);return true;}
 }
 memo.set(key,false);return false;
}
const free=[[2,3],[2,5],[2,6],[3,5],[3,6],[4,5],[4,6],[5,6]];
let mixedTwo=0;const codes=[];
for(let r=0;r<2;++r)for(let a=0;a<4;++a)for(let b=0;b<4;++b)if(a!==b)for(let t=0;t<2;++t){
 let win=-1;
 for(let f=t;f<256;f+=2){
  const g=G(7);if(r)add(g,0,1);add(g,3,4);
  [a,a,b,...rng(4).filter(i=>i!==a&&i!==b)].forEach((w,i)=>{for(let j=0;j<2;++j)if(w>>j&1)add(g,j,2+i);});
  free.forEach(([i,j],k)=>{if(f>>k&1)add(g,i,j);});
  if(fiveSub(g)){win=f;break;}
 }
 assert(win>=0,"seven-site same-b word gadget");codes.push(win);++mixedTwo;
}
let factorChecks=0, factorShattered=0;
for(let mask=0;mask<1024;++mask){
 const g=G(5);pairs(rng(5)).forEach(([i,j],k)=>{if(mask>>k&1)add(g,i,j);});
 for(const Q of subs(5,3)){
  const s=new Set([0,7]);
  for(let i=0;i<5;++i){
   const w=Q.reduce((a,j,k)=>a+(e(g,i,j)<<k),0);
   s.add(w);s.add(Q.includes(i)?w|(1<<Q.indexOf(i)):w);
  }
  if(s.size===8){++factorShattered;const k=pairs(Q).reduce((a,[x,y])=>a+e(g,x,y),0);assert(k===1||k===2,"homogeneous extended triple");}
  ++factorChecks;
 }
}
const tg=G(11),groups=[[0,3,4],[1,5,6],[2,7,8],[9],[10]];
for(const [i,j] of [[0,1],[1,2],[0,3],[2,4]])for(const a of groups[i])for(const b of groups[j])add(tg,a,b);
add(tg,0,3);add(tg,1,5);add(tg,2,7);
const tc=G(12);for(const [i,j] of pairs(rng(12)))if(i<11&&j<11&&e(tg,i,j))add(tc,i,j);
const tripleWords=[...new Set(rng(9).map(i=>3+i).map(i=>rng(3).reduce((a,j)=>a+(e(tc,i,j)<<j),0)))];
assert(tripleWords.length===8 && fiveSub(tc),"actual P3 cube + isolate");
const cp=G(9);for(const [i,j] of pairs(rng(8)))if(j-i>1)add(cp,i,j);
assert(!hasPrism(cp),"co-P8 same-pole opposed but nonsimultaneous switches");
let twoSignHub=0, hubSingle=[];
for(let c=0;c<2;++c){
 const g=G(8);for(let i=0;i<4;++i)add(g,i,i+1);for(let i=0;i<5;++i)add(g,i,5);
 for(const i of [0,1,2,4])add(g,i,6);for(const i of [0,1,3,4])add(g,i,7);
 if(c)add(g,6,7);
 assert(hasPrism(g),"actual P5+hub gate");if(c===0)hubSingle=[hasPrism(induced(g,rng(7))),hasPrism(induced(g,[0,1,2,3,4,5,7]))];
 ++twoSignHub;
}
let neutralChecks=0,neutralSubsets=0;
for(let L=3;L<=7;++L){
 const n=L+1,S=rng(L+1).map(i=>n+i),T=rng(L+1).map(i=>n+L+1+i),g=G(3*(L+1));
 for(const i of rng(L))add(g,i,i+1);
 for(const s of S)for(const t of T)add(g,s,t);
 for(let i=1;i<L;++i)for(let j=0;j<=i;++j){add(g,i,S[j]);add(g,i,T[j]);}
 add(g,0,S[0]);add(g,0,T[0]);add(g,0,T[L]);
 add(g,L,S[0]);add(g,L,S[L]);add(g,L,T[0]);
 for(const s of subs(g.length,6)){assert(!prism(g,s),"arbitrarily long neutral transport guard");++neutralSubsets;}
 ++neutralChecks;
}

const rich=G(11), realRootBlocks=[[0,3],[1,4],[2,5]];
for(let i=0;i<3;++i){
  add(rich,i,i+3);
  for(const j of [i,(i+1)%3])for(const x of realRootBlocks[j])add(rich,x,6+i);
}
for(let i=0;i<9;++i)add(rich,i,9);
add(rich,9,10);
const stableWords=[...new Set(rng(8).map(i=>3+i).map(i=>rng(3).reduce((a,j)=>a+(e(rich,i,j)<<j),0)))];
assert(stableWords.length===8 && !hasPrism(rich),"cloned C6 spine with literal stable cube");
let momentChecks=0;
for(let mask=0;mask<512;++mask)for(let k=0;k<=3;++k){
  const u=rng(3),w=rng(3),bit=(x,y)=>(mask>>(x*3+y))&1;
  let m1=0,m2=0,e1=0,e2=0;
  for(const x of u)for(const y of u)for(const z of u){
    const row=[x,y,z];
    const hit=w.filter(v=>row.every((a,i)=>bit(a,v)===+(i<k))).length;
    m1+=hit;m2+=hit**2;
  }
  for(const a of w){
    const d=u.filter(v=>bit(v,a)).length;
    e1+=d**k*(3-d)**(3-k);
    for(const b of w){
      const p=u.filter(v=>bit(v,a)&&bit(v,b)).length;
      const n=u.filter(v=>!bit(v,a)&&!bit(v,b)).length;
      e2+=p**k*n**(3-k);
    }
  }
  assert(m1===e1 && m2===e2,"literal signed word moments");
  ++momentChecks;
}

let robustNeutralChecks=0,robustNeutralSubsets=0;
function list6(n,visit){
  const q=[];
  function go(x){
    if(q.length===6){visit(q);return;}
    for(let i=x;i<=n-6+q.length;++i){q.push(i);go(i+1);q.pop();}
  }
  go(0);
}
for(let L=1;L<=4;++L){
  const n=6+L,S=rng(L+6).map(i=>n+i),T=rng(L+6).map(i=>n+L+6+i),g=G(n+2*(L+6));
  for(const [a,b] of [...pairs([0,1,2]),...pairs([3,4,5])])add(g,a,b);
  add(g,2,6);add(g,5,5+L);
  for(let i=6;i<5+L;++i)add(g,i,i+1);
  for(const a of S)for(const b of T)add(g,a,b);
  const pref=(a,arr,e)=>{for(let i=0;i<=e;++i)add(g,a,arr[i]);};
  for(let i=0;i<3;++i)pref(i,S,i);
  add(g,0,T[L+4]);add(g,1,T[L+5]);add(g,2,T[0]);
  for(let i=1;i<=L;++i){pref(5+i,S,2+i);pref(5+i,T,i);}
  pref(5,S,L+3);pref(5,T,L+3);
  pref(3,T,L+1);pref(4,T,L+2);add(g,3,S[L+4]);add(g,4,S[L+5]);
  list6(g.length,q=>{assert(!prism(g,q),"endpoint-core neutral delay guard");++robustNeutralSubsets;});
  ++robustNeutralChecks;
}
const result={mixedTwo,codes,factorChecks,factorShattered,tripleWords:tripleWords.sort(),stableWords:stableWords.sort(),twoSignHub,hubSingle,neutralChecks,neutralSubsets,momentChecks,robustNeutralChecks,robustNeutralSubsets};
console.log(JSON.stringify(result));
