// Run node experiments/check-spectral-grid-08.mjs. Finite tests, not proofs.
import assert from "node:assert/strict";
const pairs=n=>Array.from({length:n},(_,i)=>i).flatMap(i=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1]));
function mat(n,mask){let out=Array.from({length:n},()=>Array(n).fill(0));pairs(n).forEach(([i,j],k)=>out[i][j]=out[j][i]=(mask>>k)&1);return out;}
function encode(M,p=Array.from({length:M.length},(_,i)=>i)){return pairs(M.length).reduce((a,[i,j],k)=>a+(M[p[i]][p[j]]<<k),0);}
function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];}
let p4=perms([0,1,2,3]),canon=Array.from({length:64},(_,i)=>Math.min(...p4.map(p=>encode(mat(4,i),p))));
let hist=[0,0,0,0,0];
for(let h=0;h<64;h++)for(let q=0;q<2;q++)for(let profile=0;profile<256;profile++){
  let t=[0,1,2,3].map(i=>(profile>>(2*i))&3), k=0;
  for(let [i,j,actual] of [[0,1,0],[2,3,0],[0,2,1],[1,3,1]]){
    let u=t[i],v=t[j], m=q+2*(u&1)+4*(v&1)+8*(u>>1)+16*(v>>1)+32*(1-actual);
    if(canon[m]===canon[h])k++;
  }
  hist[k]++;
}
assert.deepEqual(hist,[19128,9968,3192,480,0]);
function ranks(M) {
  let n=M.length,ma=1,mw=1;
  for(let z=1;z<(1<<n);z++){
    let a=true,b=true,u=Array.from({length:n},(_,i)=>i).filter(i=>z>>i&1);
    for(let i=0;i<u.length;i++)for(let j=i+1;j<u.length;j++) if(M[u[i]][u[j]])a=false;else b=false;
    if(a)ma=Math.max(ma,u.length);if(b)mw=Math.max(mw,u.length);
  }return [ma,mw];
}
let minima=[], eq=0, clawTests=0;
const claw=canon[1+2+4];
for(let n=1;n<=5;n++){
 let min=Infinity;
 for(let g=0;g<(1<<pairs(n).length);g++){
   let M=mat(n,g),[a,w]=ranks(M);min=Math.min(min,a*w);
   if(n===5&&a===2&&w===2){eq++;
     for(const [i,j] of pairs(5)){M[i][j]=M[j][i]=1-M[i][j];
       for(let v=0;v<5;v++){let u=[0,1,2,3,4].filter(i=>i!==v);
         let F=u.map(i=>u.map(j=>M[i][j])); assert.notEqual(canon[encode(F)],claw);}
       clawTests++;M[i][j]=M[j][i]=1-M[i][j];
     }
   }
 } minima.push(min);
}
assert.deepEqual(minima,[1,2,3,4,4]);assert.equal(eq,12);assert.equal(clawTests,120);
assert((2**.45+3)/(2*5**.45)>1);
let checked=0;
function threshold(M){
 let s=Array.from({length:M.length},(_,i)=>i);
 while(s.length){let j=s.findIndex(i=>s.every(k=>k===i||!M[i][k])||s.every(k=>k===i||M[i][k]));if(j<0)return false;s.splice(j,1);}
 return true;
}
for(let n=5;n<=6;n++)for(let g=0;g<(1<<pairs(n).length);g++){
 let G=mat(n,g), deg=G.map(row=>row.reduce((a,b)=>a+b,0));
 let o=Array.from({length:n},(_,i)=>i).sort((i,j)=>deg[i]-deg[j]||i-j);
 let A=o.map(i=>o.map(j=>G[i][j])),B=mat(n,0),I=0;
 for(let v=0;v<n;v++){let ar=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),k=A[v].reduce((a,b)=>a+b,0),seen=0;
  ar.forEach((i,j)=>{if(A[i][v])seen++; else I+=seen; B[i][v]=+(j>=n-1-k);});
 }
 let C=B.map((row,i)=>row.map((v,j)=>v&B[j][i]));
 let cost=pairs(n).filter(([i,j])=>C[i][j]!==A[i][j]).length;
 assert(threshold(C));assert(cost<=2*Math.sqrt(n*I)+1e-10);checked++;
}
console.log(JSON.stringify({singleCoreProfiles:hist,leastRankProducts:minima,clawFreeFlips:clawTests,thresholdSortGraphs:checked}));
