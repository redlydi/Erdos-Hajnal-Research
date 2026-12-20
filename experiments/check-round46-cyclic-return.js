/* Exact finite checks of actual cycle arc factors, plus reversible trace certificate. */
'use strict';
let seed=7464217;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
const m=3;
const zero=()=>Array.from({length:m},()=>Array(m).fill(0));
const unit=()=>zero().map((r,i)=>r.map((_,j)=>+(i===j)));
const prod=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0)));
const trans=A=>A[0].map((_,j)=>A.map(r=>r[j]));
let cycles=0,chordCells=0;
for(let it=0;it<200;it++){
 const l=3+it%4;
 const edges=Array.from({length:l},()=>zero().map(r=>r.map(()=>+(rand()<.52))));
 const labels=[], pair=Array.from({length:l},()=>Array.from({length:l},zero));let trace=0;
 (function add(){
  if(labels.length<l){for(let x=0;x<m;x++){labels.push(x);add();labels.pop();}return;}
  if(labels.some((x,i)=>!edges[i][x][labels[(i+1)%l]]))return;
  trace++;
  for(let i=0;i<l;i++)for(let j=i+1;j<l;j++)pair[i][j][labels[i]][labels[j]]++;
 })();
 function arc(i,j){let A=unit();for(let x=i;x!==j;x=(x+1)%l)A=prod(A,edges[x]);return A;}
 for(let i=0;i<l;i++)for(let j=i+1;j<l;j++){
  const A=arc(i,j),B=arc(j,i);
  for(let x=0;x<m;x++)for(let y=0;y<m;y++){chordCells++;if(A[x][y]*B[y][x]!==pair[i][j][x][y])throw Error('wrong actual pair marginal');}
  const via=A.reduce((s,r,x)=>s+r.reduce((z,v,y)=>z+v*B[y][x],0),0);
  if(via!==trace)throw Error('wrong return');
 }
 cycles++;
}
const tripleReturns=q=>{
  let rt=0;for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++){
   const mod=x=>(x+q)%q;
   rt+=+(mod(b-a)<=1&&mod(c-b)<=1&&mod(a-c)>=1&&mod(a-c)<=2);
  }return rt;
};
if([5,11,101].some(q=>tripleReturns(q)))throw Error('connected token counterexample no longer zero');
for(let it=0;it<300;it++){
 const U=zero().map((r,i)=>r.map((_,j)=>rand()/18+(i===j?.82:0))),V=zero().map((r,i)=>r.map((_,j)=>rand()/18+(i===j?.82:0)));
 const A=prod(U,trans(U)),C=prod(V,trans(V));
 const sm=X=>X.flat().reduce((s,x)=>s+x,0)/m;
 const a=sm(A),c=sm(C),tr=prod(A,C).reduce((s,r,i)=>s+r[i],0);
 if(tr+1e-12<Math.max(0,a+c-1)**2/(a*c))throw Error('PSD inequality');
}
console.log(JSON.stringify({cycles,chordCells,psdPairs:300,connectedZeroReturn:[5,11,101]}));
