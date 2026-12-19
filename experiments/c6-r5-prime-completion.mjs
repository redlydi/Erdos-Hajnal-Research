/* node experiments/c6-r5-prime-completion.mjs */
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const seq=n=>Array.from({length:n},(_,i)=>i);
const matrix=n=>seq(n).map(()=>new Uint8Array(n));
function eachChoice(xs,k,visit){
  const u=[];
  const loop=t=>{if(u.length===k){visit(u);return;}
    for(let i=t;i<=xs.length-k+u.length;i++){u.push(xs[i]);loop(i+1);u.pop();}};
  loop(0);
}
const p=(i,j)=>i!==j&&(~~(i/3)===~~(j/3)||i%3===j%3);
const c5=(i,j)=>i!==j&&((i+1)%5===j||(j+1)%5===i);
const link=(A,x,y,v=1)=>{A[x][y]=A[y][x]=v;};
function prime(A,W=seq(A.length)){
  for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){
    const a=W[i],U=new Set([a,W[j]]);
    for(const x of U)for(const y of W)if(!U.has(y)&&A[y][x]!==A[y][a])U.add(y);
    if(U.size!==W.length)return false;
  }
  return true;
}
function cycle(A,S){
  if(!S.every(x=>S.reduce((a,y)=>a+A[x][y],0)===2))return false;
  const seen=new Set([S[0]]);for(const x of seen)for(const y of S)if(A[x][y])seen.add(y);
  return seen.size===S.length;
}
function prism(A,S){
  if(!S.every(x=>S.reduce((a,y)=>a+A[x][y],0)===3))return false;
  return S.some(x=>S.some(y=>A[x][y]&&S.some(z=>A[x][z]&&A[y][z])));
}
const hNumber=A=>{
  const n=A.length,top=(1<<n)-1,mask=A.map(r=>Array.from(r).reduce((a,b,i)=>a|(b<<i),0));
  const ind=new Uint8Array(top+1),clq=ind.slice();
  for(let j=1;j<=top;j++){
    const bit=j&-j,v=Math.log2(bit),R=j^bit;
    ind[j]=Math.max(ind[R],1+ind[R&~mask[v]]);
    clq[j]=Math.max(clq[R],1+clq[R&mask[v]]);
  }
  return Math.max(ind[top],clq[top]);
};
function chain(k){
  const A=matrix(11+k);
  for(let x=0;x<5;x++)for(let y=x+1;y<5;y++)link(A,x,y,+p(x,y));
  for(let x=5;x<11;x++){
    for(let y=0;y<5;y++)link(A,x,y,+p(5,y));
    for(let y=x+1;y<11;y++)link(A,x,y,+p(x-5,y-5));
  }
  for(let j=0;j<k;j++){
    const z=11+j;
    for(let x=0;x<5;x++)link(A,x,z,j===k-1?1:+p(x,5));
    for(let x=5;x<z;x++)link(A,x,z,j===0?+(x===5):+(j>=Math.floor(k/2))^+(x===z-1));
  }
  return A;
}
function distance(A){
  const X=seq(A.length).slice(11), queue=X.filter(z=>seq(6).some(j=>A[z][5+j]!==A[z][5]));
  const dist=Object.fromEntries(queue.map(x=>[x,1]));
  for(const x of queue){
    if(seq(5).some(a=>A[x][a]!==A[5][a]))return dist[x];
    for(const z of X)if(!dist[z]&&A[z][x]!==A[z][5]){
      dist[z]=dist[x]+1;queue.push(z);
    }
  }
  return Infinity;
}
const checks=[];
for(let k=1;k<=8;k++){
  const A=chain(k),V=seq(A.length);let cycles=0,nPrime=0;
  eachChoice(V,6,S=>{if(cycle(A,S))cycles++;});
  for(let b=0;b<(1<<k);b++)if(prime(A,V.filter(v=>v<11||((b>>(v-11))&1))))nPrime++;
  assert(distance(A)===k&&cycles===0&&nPrime===1&&prime(A),"rooted splitter chain check failed");
  checks.push({k,h:hNumber(A),checkedRootedSets:1<<k});
}
const H=matrix(31),W=seq(31),cells=new Map();
for(let x=0;x<30;x++)for(let y=x+1;y<30;y++)link(H,x,y,~~(x/5)===~~(y/5)?+c5(x%5,y%5):+p(~~(x/5),~~(y/5)));
for(let i=0;i<6;i++)link(H,30,5*i);
let pc=0,cc=0;
eachChoice(W,6,S=>{
  if(cycle(H,S))cc++;
  if(!prism(H,S))return;
  pc++;
  const full=S.reduce((a,x)=>a|(1<<x),0);
  for(const x of S){
    const key=full^(1<<x);
    cells.set(key,(cells.get(key)??0)|(1<<x));
  }
});
let bc=0,maxCell=0;
for(const mask of cells.values()){
  const U=W.filter(x=>(mask>>x)&1);
  maxCell=Math.max(maxCell,U.length);eachChoice(U,6,S=>{if(prism(H,S))bc++;});
}
assert(prime(H)&&pc===15721&&cc===0&&bc===0,"port lift benchmark failed");
console.log("Shortest rooted prime completions:",JSON.stringify(checks));
console.log("Prism port lift, six C5 fibres:",JSON.stringify({order:31,pc,cc,bc,maxCell,nonemptyCells:cells.size}));
