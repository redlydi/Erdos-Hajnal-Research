/* node experiments/c6-extraction-round-03.mjs */
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const seq=n=>Array.from({length:n},(_,i)=>i);
const matrix=n=>seq(n).map(()=>new Uint8Array(n));
function choose(xs,k){
  const out=[],s=[];
  const loop=t=>{if(s.length===k){out.push(s.slice());return;}
    for(let i=t;i<=xs.length-k+s.length;i++){s.push(xs[i]);loop(i+1);s.pop();}};
  loop(0);return out;
}
const isC6=(A,S)=>{
  if(!S.every(x=>S.reduce((a,y)=>a+A[x][y],0)===2))return false;
  const seen=new Set([S[0]]);for(const x of seen)for(const y of S)if(A[x][y])seen.add(y);
  return seen.size===6;
};
const isC5=(A,S)=>{
  if(!S.every(x=>S.reduce((a,y)=>a+A[x][y],0)===2))return false;
  const seen=new Set([S[0]]);for(const x of seen)for(const y of S)if(A[x][y])seen.add(y);
  return seen.size===5;
};
function prime(A){
  const V=seq(A.length);
  for(const [a,b] of choose(V,2)){
    const seen=new Set([a,b]);
    for(const x of seen)for(const y of V)if(!seen.has(y)&&A[y][x]!==A[y][a])seen.add(y);
    if(seen.size!==A.length)return false;
  }
  return true;
}
const edge=(A,x,y,v=1)=>{A[x][y]=A[y][x]=v;};
const prism=A=>{for(let x=0;x<6;x++)for(let y=x+1;y<6;y++)
  if(Math.floor(x/3)===Math.floor(y/3)||x%3===y%3)edge(A,x,y);return A;};
let twist=0,diamonds=0;
for(const [i,j] of choose(seq(6),2)){
  const A=prism(matrix(8));
  for(let x=0;x<6;x++){edge(A,6,x,Number(x===i||A[i][x]));edge(A,7,x,Number(x===j||A[j][x]));}
  edge(A,6,7,1-A[i][j]);
  assert(prime(A),"twist not prime");
  assert(!choose(seq(8),6).some(S=>isC6(A,S)),"twist contains C6");
  assert(choose(seq(8),4).some(S=>S.includes(6)&&S.includes(7)&&choose(S,2).reduce((a,[x,y])=>a+A[x][y],0)===5),"twist lacks glued diamond");
  twist++;
}
const profiles=[0,1,2].map(r=>seq(64).filter(m=>(m&(9<<r))===(9<<r)));
const h={},rungOnly=[];
for(const p of profiles[0])for(const q of profiles[1])for(const r of profiles[2]){
  const M=[p,q,r],valid=[];
  for(let e=0;e<8;e++){
    const A=prism(matrix(9));
    for(let j=0;j<3;j++)for(let i=0;i<6;i++)edge(A,6+j,i,(M[j]>>i)&1);
    edge(A,6,7,e&1);edge(A,6,8,(e>>1)&1);edge(A,7,8,(e>>2)&1);
    if(!choose(seq(9),6).some(S=>isC6(A,S)))valid.push(e);
  }
  h[valid.length]=(h[valid.length]??0)+1;
  if(p===9&&q===18&&r===36)rungOnly.push(...valid);
}
assert(h[8]===3296 && rungOnly.length===1 && rungOnly[0]===0,"trace table mismatch");
const V=seq(25),B=matrix(25), cyc=(i,j)=>(i+1)%5===j||(j+1)%5===i;
for(const [i,j] of choose(V,2)){
  const x=Math.floor(i/5),y=Math.floor(j/5);
  edge(B,i,j,Number(x===y?cyc(i%5,j%5):cyc(x,y)));
}
for(const [i,j] of [[17,11],[13,24],[12,18],[20,7],[19,3]])edge(B,i,j,1-B[i][j]);
let visits=0,c6=0;
for(const S of choose(V,6)){visits++;if(isC6(B,S))c6++;}
assert(prime(B)&&c6===0,"prime pivot counterexample mismatch");
for(const v of V)for(let bit=0;bit<=1;bit++){
  assert(seq(5).some(k=>{const cell=seq(5).map(j=>5*k+j);return !cell.includes(v)&&cell.every(w=>B[v][w]===bit)&&isC5(B,cell);}),"missing imperfect neighborhood");
}
console.log("True-clone twists checked:",twist);
console.log("Prism-rung profiles by number of legal inter-witness graphs:",JSON.stringify(h));
console.log("Prime 25-vertex pivot counterexample:",JSON.stringify({visits,c6,orderedNeighborhoodSides:50}));

const catalog=[];
for(const n of [7,8]){
  const slots=choose(seq(n),2).filter(([x,y])=>y>=6),six=choose(seq(n),6),four=choose(seq(n),4);
  const stats={primeC6free:0,primeC6freeDiamond:0,primeC6:0,decomposableC6free:0,decomposableC6:0};
  for(let mask=0;mask<(1<<slots.length);mask++){
    const A=prism(matrix(n));
    slots.forEach(([x,y],j)=>edge(A,x,y,(mask>>j)&1));
    const isPrime=prime(A),hasC6=six.some(S=>isC6(A,S));
    if(isPrime&&!hasC6){
      stats.primeC6free++;
      if(four.some(S=>choose(S,2).reduce((a,[x,y])=>a+A[x][y],0)===5))stats.primeC6freeDiamond++;
    } else if(isPrime) stats.primeC6++;
    else if(!hasC6) stats.decomposableC6free++;
    else stats.decomposableC6++;
  }
  catalog.push(stats);
}
assert(catalog[0].primeC6free===50&&catalog[1].primeC6free===6288,"prime catalog mismatch");
console.log("Fixed labelled prism extension catalog:",JSON.stringify(catalog));

let sync=0;
const six9=choose(seq(9),6);
for(let i=0;i<6;i++)for(let m=0;m<64;m++){
  const S=prism(matrix(9));let same=true;
  for(let j=0;j<6;j++)if(j!==i&&((m>>j)&1)!==S[i][j])same=false;
  if(same)continue;
  for(let f=0;f<2;f++){
    const A=prism(matrix(9));
    for(let j=0;j<6;j++){
      edge(A,6,j,Number(j===i||A[i][j]));edge(A,7,j,Number(j!==i&&A[i][j]));
      edge(A,8,j,(m>>j)&1);
    }
    edge(A,6,7,f);edge(A,6,8,1-((m>>i)&1));edge(A,7,8,1-((m>>i)&1));
    assert(prime(A)&&!six9.some(X=>isC6(A,X)),"invalid synchronized template");
    sync++;
  }
}
assert(sync===744,"wrong synchronized catalog count");
console.log("Nine-vertex simultaneous true/false splitter attachments:",sync);
