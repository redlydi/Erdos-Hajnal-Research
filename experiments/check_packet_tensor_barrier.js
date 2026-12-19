"use strict";
const n=5;
const range=Array.from({length:n},(_,i)=>i);
const edge=(i,j)=>[1,4].includes((i-j+n)%n);
const U=range.map(i=>range.map(j=>i===j?2:(!edge(i,j)?1:0)));
const V=range.map(i=>range.map(j=>i===j?2:(edge(i,j)?1:0)));
const prod=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,z,k)=>s+z*B[k][j],0)));
const P=prod(U,V);
for(const i of range) for(const j of range)
  if(P[i][j]!==3+(i===j?1:0)) throw new Error("kernel product mismatch");
const kron=(A,B)=>A.flatMap(row=>B.map(rb=>row.flatMap(x=>rb.map(y=>x*y))));
for(let m=1;m<=6;m++) {
  let z=range.map(i=>range.map(j=>i===j?1:0));
  for(let k=0;k<m;k++) z=prod(z,P);
  const target=16**m+4;
  if(z.reduce((s,row,i)=>s+row[i],0)!==target) throw new Error("base trace mismatch");
  for(let d=1;d<=4;d++) {
    // BigInt accumulation; use exact entries before taking the tensor trace.
    let power=[[1n]];
    for(let i=0;i<d;i++)power=kron(power,z.map(row=>row.map(BigInt)));
    const count=power.reduce((s,row,i)=>s+row[i],0n);
    if(count!==BigInt(target)**BigInt(d))throw new Error("tensor trace mismatch");
  }
}
function gridProduct(clique){ // a matched column plus two possible cycle edges if not complete
  const E=(i,j)=>Math.floor(i/3)!==Math.floor(j/3)&&
    (clique||((j%3-i%3+3)%3)!==(i<j?2:1));
  for(let i=0;i<3;i++) if(!E(i,i+3))throw new Error("missing matched packet");
  const degrees=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>+E(i,j)).reduce((a,b)=>a+b));
  if(degrees.some(x=>x!==(clique?3:2)))throw new Error("unexpected degree");
  const TS=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>+(Math.floor(i/3)===Math.floor(j/3))));
  const TC=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>+(i%3===j%3)));
  if(prod(TS,TC).flat().some(x=>x!==1))throw new Error("grid packet product mismatch");
}
gridProduct(false);gridProduct(true);
console.log("25 exact coordinate products; 24 exact tensor trace checks; 2 matched packet grids passed");
