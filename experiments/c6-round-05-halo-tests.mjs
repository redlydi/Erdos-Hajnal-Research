// Exact local checks for the joined-halo palette and one-sided prism witnesses.
import assert from "node:assert/strict";
function graph(n) {
  return Array.from({length:n},()=>new Uint8Array(n));
}
function add(A,i,j){A[i][j]=A[j][i]=1;}
function prism(A) {
  const T=[];
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(A[i][j])
    for(let k=j+1;k<A.length;k++)if(A[i][k]&&A[j][k])T.push([i,j,k]);
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){
    const L=T[i],R=T[j];
    if(L.some(x=>R.includes(x)))continue;
    if(L.every(x=>R.reduce((s,y)=>s+A[x][y],0)===1)&&
       R.every(x=>L.reduce((s,y)=>s+A[x][y],0)===1))return true;
  }
  return false;
}
const edges=[[0,1],[0,2],[1,2]];
let checked=0;
for(let a=0;a<8;a++)for(let b=0;b<8;b++){
  const A=graph(9);
  for(const [u,v] of edges)add(A,u,v);
  edges.forEach(([u,v],k)=>{if((a>>k)&1)add(A,3+u,3+v);if((b>>k)&1)add(A,6+u,6+v)});
  for(let i=0;i<3;i++){add(A,i,i+3);add(A,i,i+6);}
  for(let i=3;i<6;i++)for(let j=6;j<9;j++)add(A,i,j);
  assert(prism(A)); checked++;
}
console.log("Shared singleton triangle: all",checked,"internal halo patterns produce prism");
const B=graph(6);
// Tester triangle 0,1 in B_X; 2 in B_Y. Roots 3,4 in X; 5 in Y.
for (const [i,j] of [[0,1],[1,2],[0,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]]) add(B,i,j);
assert(prism(B));
console.log("One-sided halo with test triangle and an X edge: induced prism");
