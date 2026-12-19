// node experiments/general-eh-round13-audit.mjs
const check=(x,s)=>{if(!x)throw Error(s)};
const pc=n=>{let s=0;while(n){s++;n&=n-1;}return s};
const M=[6,1537,1473,720,1768,720,1340,1852,1732,1466,982];
const edge=(i,j)=>M[i]>>j&1;
let p6sets=0,p6arms=0,lexArms=0,boxTests=0,rectTests=0,packetTests=0,chartDags=0,chartCycles=0,chargedPackets=0;
for(let i=0;i<11;i++)for(let j=0;j<11;j++)check(edge(i,j)===edge(j,i)&&(i!==j||!edge(i,j)),"symmetry");
for(let s=0;s<2048;s++)if(pc(s)===6){
  const vs=Array.from({length:11},(_,i)=>i).filter(i=>s>>i&1);
  const ds=vs.map(i=>pc(M[i]&s)).sort((a,b)=>a-b);
  if(ds.join(",")==="1,1,2,2,2,2"){
    let seen=1<<vs[0];
    for(let i=0;i<6;i++) for(const v of vs)if(seen>>v&1)seen|=M[v]&s;
    check(seen!==s,"induced P6");
  } p6sets++;
}
const sigs=["100100","010100","001100","000000","000110","000101"], target="000100", errs=Array(6).fill(0);
for(const [i,t] of [[10,4,3],[8,9,3],[6,3,9],[3,4,5],[8,6,3],[6,3,7]].entries()){
  const [a,b,c]=t;
  check(!edge(0,a)&&!edge(0,b)&&!edge(0,c)&&edge(a,b)&&edge(b,c)&&!edge(a,c),"negative legal arm");
  check(edge(0,1)&&edge(0,2)&&!edge(1,2),"positive legal arm");
  const sig=[1,2].flatMap(v=>t.map(u=>edge(v,u))).join("");
  check(sig===sigs[i],"wrong cross signature");
  [...sig].forEach((v,j)=>errs[j]+=+(v!==target[j]));
  p6arms++;
}
check(errs.every(x=>x===1),"facet errors");
function c5(u,v){
  if(u===v)return false;
  const a=Math.floor(u/5),b=Math.floor(v/5);
  const d=a===b?(u%5-v%5+5)%5:(a-b+5)%5;
  return d===1||d===4;
}
const U=[5,6,7,8,9,20,21,22,23,24],V=[10,11,12,13,14,15,16,17,18,19],lexSig={};
for(const a of U)for(const b of U)if(a!==b&&!c5(a,b))
for(const i of V)for(const j of V)for(const k of V)if(i!==j&&j!==k&&i!==k&&!c5(i,j)&&!c5(i,k)&&c5(j,k)){
  const s=[a,b].flatMap(w=>[i,j,k].map(v=>+c5(w,v))).join("");
  lexSig[s]=(lexSig[s]||0)+1;
  check([...s].filter((v,l)=>v!=="100010"[l]).length>=2,"lex Hamming");
  lexArms++;
}
check(lexSig["111000"]===500&&lexSig["000111"]===500&&lexSig["000000"]===200&&lexSig["111111"]===200,"lex signatures");
// Exact box Jensen (three roles, two labels each) and conditioning count.
for(let g=0;g<256;g++){
  let b=0;
  for(let u=0;u<8;u++)for(let v=0;v<8;v++){
    let yes=true;
    for(let s=0;s<8;s++)if(!(g>>((u&s)|(v&(7^s)))&1)){yes=false;break;}
    if(yes)b++;
  }
  check(BigInt(b)*8n**8n>=64n*BigInt(pc(g))**8n,"box Jensen");
  boxTests++;
}
// Two arbitrary legal arm families and four independent physical cross tables on singleton bits.
let seed=9416;
const next=n=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)%n;
for(let q=0;q<8000;q++){
  const legal=[next(15)+1,next(15)+1], cross=Array.from({length:4},()=>next(16));
  const A=pc(legal[0]),B=pc(legal[1]), T=Array(5).fill(0);
  const live=(u,v)=>Boolean((legal[0]>>u&1)&&(legal[1]>>v&1));
  const pass=(u,v,t)=>{for(let k=0;k<t;k++){const a=u>>(k>>1)&1,b=v>>(k&1)&1;if(!(cross[k]>>(2*a+b)&1))return false;}return true;};
  for(let u=0;u<4;u++)for(let v=0;v<4;v++)if(live(u,v))for(let t=0;t<=4;t++)T[t]+=+pass(u,v,t);
  const t=[1,2,3,4].find(t=>4*T[t]<T[t-1]); // p=1/2
  if(!t){check(256*T[4]>=A*B,"counted completion");continue;}
  const i=(t-1)>>1,j=(t-1)&1;
  let found=false;
  for(let a=0;a<2;a++)for(let b=0;b<2;b++){
    let good=0,size=0,x=new Set(),y=new Set();
    for(let u=0;u<4;u++)for(let v=0;v<4;v++)if((u>>(1-i)&1)===a&&(v>>(1-j)&1)===b&&live(u,v)&&pass(u,v,t-1)){
      size++;good+=+pass(u,v,t);x.add(u);y.add(v);
    }
    check(size===x.size*y.size,"factorization");
    if(size&&2*good<size)found=true;
  }
  check(found,"deficient fibre");rectTests++;
}
// Common joint colors preserve equal physical leaf counts if colors label entire packets.
for(let s=1;s<=100;s++){
  const T=2+s%8, n=5+s%11, C=Array.from({length:n},()=>[next(3),next(4)]);
  const w=new Map();
  for(let p=0;p<n;p++)for(let i=0;i<T;i++){
    const a=C[p].join(",");if(!w.has(a))w.set(a,Array(T).fill(0));w.get(a)[i]++;
  }
  check([...w.values()].every(row=>new Set(row).size===1),"packets not balanced");
  packetTests++;
}
for(let g=0;g<729;g++) {
  const N=Array.from({length:5},()=>[]);
  for(let i=0;i<2;i++)for(let j=2;j<5;j++){
    const a=Math.floor(g/3**(3*i+j-2))%3;
    if(a===1)N[i].push(j);if(a===2)N[j].push(i);
  }
  const deg=Array(5).fill(0),d=Array(5).fill(0);
  N.forEach(L=>L.forEach(j=>deg[j]++));
  const queue=deg.flatMap((v,i)=>v===0?[i]:[]);
  for(let k=0;k<queue.length;k++)for(const j of N[queue[k]]){
    d[j]=Math.max(d[j],1+d[queue[k]]); if(--deg[j]===0)queue.push(j);
  }
  let q,z;
  if(queue.length===5){chartDags++;
    q=1/(4*Math.cos(Math.PI/(Math.max(...d)+3))**2);
    z=d.map(n=>{let x=0;for(let i=0;i<=n;i++)x=q/(1-x);return x;});
  }else{chartCycles++;q=1/4;z=Array(5).fill(.5);}
  N.forEach((L,i)=>L.forEach(j=>check(z[i]+q/z[j]<=1+1e-10,"chart primal")));
}
for(let t=0;t<500;t++){
  const k=3+t%7, p=5+t%11, V=Array.from({length:k*p},(_,i)=>i);
  const F=Array.from({length:k*p},()=>new Set());
  for(const u of V)for(let v=u+1;v<V.length;v++)
    if(u%k!==v%k&&next(17)===0){F[u].add(v);F[v].add(u);}
  const bad=new Set(),C=Array.from({length:2},()=>Array.from({length:p},()=>new Set()));
  for(const u of V)for(const v of F[u])if(v>u){
    const a=Math.floor(u/k),b=Math.floor(v/k);
    if(a===b)bad.add(a);
    else{const x=(u+v)%2; C[x][a].add(b);C[x][b].add(a);}
  }
  const colors=C.map(N=>{
    const col=Array(p).fill(-1);
    for(let i=0;i<p;i++)if(!bad.has(i)){
      let t=0,S=new Set([...N[i]].map(j=>col[j]));while(S.has(t))t++;col[i]=t;
    }
    return col;
  });
  for(const u of V)for(const v of F[u]){
    const a=Math.floor(u/k),b=Math.floor(v/k);
    if(!bad.has(a)&&!bad.has(b))check(colors[0][a]!==colors[0][b]||colors[1][a]!==colors[1][b],"charged intra-cell defect");
  }
  chargedPackets++;
}
console.log(JSON.stringify({p6sets,p6arms,lexArms,lexSig,boxTests,rectTests,packetTests,chartDags,chartCycles,chargedPackets}));
