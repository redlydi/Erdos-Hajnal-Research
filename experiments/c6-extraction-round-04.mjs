/* node experiments/c6-extraction-round-04.mjs */
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const seq=n=>Array.from({length:n},(_,i)=>i);
const matrix=n=>seq(n).map(()=>new Uint8Array(n));
function choose(xs,k){
  const out=[],s=[];
  const loop=t=>{if(s.length===k){out.push(s.slice());return;}
    for(let i=t;i<=xs.length-k+s.length;i++){s.push(xs[i]);loop(i+1);s.pop();}};
  loop(0);return out;
}
const edges=(A,S)=>choose(S,2).reduce((a,[x,y])=>a+A[x][y],0);
const connected=(A,S)=>{
  const seen=new Set([S[0]]);for(const x of seen)for(const y of S)if(A[x][y])seen.add(y);
  return seen.size===S.length;
};
const degree=(A,S,x)=>S.reduce((a,y)=>a+A[x][y],0);
const isC=(A,S)=>S.every(x=>degree(A,S,x)===2)&&connected(A,S);
const isPath=(A,S)=>S.map(x=>degree(A,S,x)).sort().join("")==="11"+"2".repeat(S.length-2)&&connected(A,S);
function isPrime(A){
  const V=seq(A.length);
  for(const [a,b] of choose(V,2)){
    const U=new Set([a,b]);
    for(const x of U)for(const y of V)if(!U.has(y)&&A[y][x]!==A[y][a])U.add(y);
    if(U.size!==A.length)return false;
  }
  return true;
}
const link=(A,x,y,v=1)=>{A[x][y]=A[y][x]=v;};
const prism=(i,j)=>i!==j&&(Math.floor(i/3)===Math.floor(j/3)||i%3===j%3);
const six10=choose(seq(10),6),four10=choose(seq(10),4);let all10=0,p410=0,start,uniqueRoots=0;
for(let i=0;i<6;i++)for(let m=0;m<64;m++){
  const bit=j=>(m>>j)&1;
  if(seq(6).every(j=>j===i||bit(j)===+prism(i,j)))continue;
  for(let repeated=0;repeated<2;repeated++)for(let tail=0;tail<2;tail++){
    const A=matrix(10),type=[repeated,1-repeated,1-repeated];
    for(const [x,y] of choose(seq(6),2))link(A,x,y,+prism(x,y));
    for(let j=0;j<6;j++){
      for(let k=0;k<3;k++)link(A,6+k,j,j===i?type[k]:+prism(i,j));
      link(A,9,j,bit(j));
    }
    for(let k=0;k<3;k++)link(A,9,6+k,1-bit(i));
    link(A,6,7,0);link(A,6,8);link(A,7,8,tail);
    assert(isPrime(A)&&!six10.some(S=>isC(A,S)),"invalid 10-role attachment");
    all10++;
    if(isPath(A,[i,6,7,8])){
      p410++;
      let reps=0;
      for(const y of seq(10)) for(const B of four10){
        if(B.includes(y)||!isPath(A,B)||degree(A,B,y)%2===0)continue;
        const T=seq(10).filter(x=>x!==y&&!B.includes(x));
        if(T.some(x=>{const d=degree(A,B,x);return d!==0&&d!==4;}))continue;
        const C=matrix(6);
        for(const [x,z] of choose(seq(6),2))link(C,x,z,1-(z===5?A[T[x]][B[0]]:A[T[x]][T[z]]));
        if(isC(C,seq(6)))reps++;
      }
      assert(reps===1,"nonunique P4-cell and splitter");uniqueRoots++;
      if(i===0&&m===54&&repeated===0&&tail===0)start=A;
    }
  }
}
assert(all10===1488&&p410===744&&start,"catalog count mismatch");
const V=seq(10),P5=choose(V,5).some(S=>isPath(start,S));
const hist={},quad=0;
for(const S of four10){
  const C={};
  for(const x of V)if(!S.includes(x)){const key=S.map(y=>start[x][y]).join("");(C[key]??=[]).push(x);}
  const max=Math.max(...Object.values(C).map(B=>B.length));
  hist[max]=(hist[max]??0)+1;
  for(const B of Object.values(C))for(const [v,w] of choose(V,2))
    assert(new Set(B.map(b=>2*start[v][b]+start[w][b])).size<4,"four bulk corners");
}
let alpha=0,omega=0;
for(let k=1;k<=10;k++)for(const S of choose(V,k)){
  const e=edges(start,S);if(e===0)alpha=Math.max(alpha,k);if(e===k*(k-1)/2)omega=Math.max(omega,k);
}
assert(!P5&&alpha===3&&omega===5,"T10 stress template mismatch");
console.log("Role-labelled T10 catalog:",JSON.stringify({all10,p410,uniqueRoots}));
console.log("Stress template:",JSON.stringify({P5,alpha,omega,fourAnchorMaximumDistribution:hist,traceClassesWithFourJointBits:quad}));
const primeOdd={};
for(const n of [4,5,6]){
  const X=seq(n),pairs=choose(X,2),sets4=choose(X,4),sets5=choose(X,5);
  let p=0,odd=0,full=0;
  for(let bits=0;bits<2**pairs.length;bits++){
    const A=matrix(n);pairs.forEach(([i,j],k)=>link(A,i,j,(bits>>k)&1));
    if(!isPrime(A))continue;p++;
    const bad=sets5.some(S=>isC(A,S));if(bad)odd++;
    const rows=sets4.filter(S=>isPath(A,S)).map(S=>S.reduce((x,v)=>x|(1<<v),0));
    const basis=new Uint8Array(n);let rank=0;
    for(let r of rows)for(let k=n-1;k>=0;k--)if((r>>k)&1){
      if(basis[k])r^=basis[k];else{basis[k]=r;rank++;break;}
    }
    if(rank===n-1)full++;
    assert(!bad||rank===n-1,"prime imperfect parity rank test failed");
  }
  primeOdd[n]={prime:p,nonperfect:odd,fullParityRank:full};
}
console.log("Prime P4 parity (finite sanity check):",JSON.stringify(primeOdd));

const path4=seq(4),partnerFree=[];
for(let z=0;z<16;z++){
  const A=matrix(5);
  for(let j=0;j<3;j++)link(A,j,j+1);
  for(let j=0;j<4;j++)link(A,j,4,(z>>j)&1);
  if(!path4.some(u=>isPath(A,seq(5).filter(i=>i!==u))))partnerFree.push(z);
}
assert(partnerFree.join()==="0,6,15","P4 partner table mismatch");
console.log("Profiles allowing no P4 replacement (LSB = first endpoint):",JSON.stringify(partnerFree));
