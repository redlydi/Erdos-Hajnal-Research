"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
const path=(n)=>Array.from({length:n-1},(_,i)=>[i,i+1]);
const cycle=(n)=>[...path(n),[0,n-1]];
const pr=[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]];
const blocks=[{n:5,H:cycle(5),e:[0,2]},{n:6,H:cycle(6),e:[0,3]},{n:6,H:pr,e:[0,4]}];
const g=(n)=>Array.from({length:n},()=>new Uint8Array(n));
const add=(A,u,v)=>{A[u][v]=A[v][u]=1};
const D=g(18);
let start=0;
for(const b of blocks){b.start=start;for(const [x,y] of [...b.H,b.e])add(D,x+start,y+start);start+=b.n}
for(let i=0;i<17;i++)add(D,i,17);
const G=g(72);
for(let u=0;u<4;u++)for(let x=0;x<18;x++)for(let y=x+1;y<18;y++)if(D[x][y])add(G,u*18+x,u*18+y);
for(let u=0;u<3;u++)for(const tag of [0,2])add(G,u*18+tag,(u+1)*18+tag);
function inducedCycles(A,k){
 let number=0;
 for(let a=0;a<A.length;a++){
  const dfs=(L)=>{
   const u=L[L.length-1];
   if(L.length===k){if(L[1]<u)number++;return}
   for(let v=a+1;v<A.length;v++)if(A[u][v]&&!L.includes(v)){
    if(A[v][a]!==+(L.length===k-1||L.length===1))continue;
    if(L.slice(1,-1).some(x=>A[x][v]))continue;
    dfs([...L,v]);
   }
  };
  dfs([a]);
 }
 return number;
}
function prisms(A){
 const triangles=[];
 for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++)if(A[a][b])
 for(let c=b+1;c<A.length;c++)if(A[a][c]&&A[b][c])triangles.push([a,b,c]);
 let t=0;
 for(let i=0;i<triangles.length;i++)for(let j=i+1;j<triangles.length;j++){
  const x=triangles[i],y=triangles[j];
  if(x.some(v=>y.includes(v)))continue;
  if(x.every(v=>y.filter(w=>A[v][w]).length===1)&&y.every(v=>x.filter(w=>A[v][w]).length===1))t++;
 }
 return t;
}
const tests=[D,G].map(A=>[inducedCycles(A,5),inducedCycles(A,6),prisms(A)]);
assert(tests.flat().every(x=>x===0),"forbidden graph in wired fixture");
let jobs=0;
for(const b of blocks){
 const H=g(b.n),J=g(b.n);for(const [x,y] of b.H){add(H,x,y);add(J,x,y)}add(J,...b.e);
 for(let owner=0;owner<4;owner++){
  const x=b.e[0],y=b.e[1],L=Array.from({length:b.n},(_,i)=>owner*18+b.start+i);
  for(let i=0;i<b.n;i++)for(let j=0;j<b.n;j++)assert(G[L[i]][L[j]]===J[i][j],"anchor internal bits");
  for(const port of [x,y]){
   const valid=[];
   for(let o=0;o<4;o++)if(L.every((v,i)=>i===x||i===y||G[o*18+b.start+port][v]===H[port][i]))valid.push(o);
   assert(valid.length===1&&valid[0]===owner,"true conditional domain");
  }
  assert(G[L[x]][L[y]]===1&&H[x][y]===0,"last forbidden target bit");
  jobs++;
 }
}
function support(pattern,ports,u,v){
 const Ax=g(5);for(const [x,y] of pattern)add(Ax,x,y);
 const f=Array(5).fill(-1);f[ports[0]]=u;f[ports[1]]=v;
 if(G[u][v]!==Ax[ports[0]][ports[1]])return 0;
 let count=0;
 function rec(){
  const p=f.indexOf(-1);
  if(p<0){count++;return}
  for(let w=0;w<72;w++)if(!f.includes(w)&&f.every((x,j)=>x===-1||G[w][x]===Ax[p][j])){
   f[p]=w;rec();f[p]=-1;
  }
 }
 rec();return count;
}
const house=[...cycle(5),[0,2]];
let red=0,blue=0;
for(let u=0;u<4;u++)for(let v=0;v<4;v++){
 const a=u*18,b=v*18+2;
 const r=support(path(5),[0,4],a,b);
 // Square of C5+02 is 0,2,3,4, so (0,3) are opposite.
 const g=support(house,[0,3],a,b);
 assert((r>0)===(Math.abs(u-v)===3),"red support");
 assert((g>0)===(Math.abs(u-v)===1),"blue support");
 if(r)red++;if(g)blue++;
}
console.log(JSON.stringify({orders:[18,72],inducedC5C6Prism:tests,exactConditionalJobs:jobs,orderedSliceSupport:{red,blue}}));