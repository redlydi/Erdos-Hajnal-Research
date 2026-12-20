"use strict";
const edges=[[0,5],[0,6],[0,7],[0,11],[1,7],[1,9],[1,10],[1,11],[2,4],[2,5],[2,8],[2,10],[3,5],[3,8],[3,10],[3,11],[4,9],[4,11],[5,9],[6,8],[6,9],[6,10],[7,8]];
const A=Array.from({length:12},()=>Array(12).fill(false));
for(const [x,y] of edges) A[x][y]=A[y][x]=true;
const parts=[[0,1,2,3],[4,5,6,7],[8,9,10,11]];
let triangles=0,stables5=0,checked5=0, alpha=0;
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++) if(A[i][j]&&A[i][k]&&A[j][k]) triangles++;
for(let mask=0;mask<4096;mask++){
 const S=Array.from({length:12},(_,i)=>i).filter(i=>(mask>>i)&1);
 if(S.length===5) checked5++;
 if(S.every((x,j)=>S.slice(j+1).every(y=>!A[x][y]))){
  alpha=Math.max(alpha,S.length); if(S.length===5)stables5++;
 }
}
const perms=xs=>xs.length?xs.flatMap(x=>perms(xs.filter(y=>y!==x)).map(ys=>[x,...ys])):[[]];
let matchingPairs=0;
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
 if(perms(parts[j]).some(q=>parts[i].every((x,k)=>A[x][q[k]])))matchingPairs++;
if(triangles||stables5||alpha!==4||matchingPairs!==3||checked5!==792)throw Error("Hall-cycle fixture");
const result={triangles,checked5,stables5,alpha,matchingPairs};
console.log(JSON.stringify(result));
