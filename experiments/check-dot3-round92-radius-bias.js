// R92 finite signed-radius bias / dual defect and physical row checks.
'use strict';
let seed=67891;
let rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let ck=(b,s)=>{if(!b)throw Error(s)};
let sum=a=>a.reduce((x,y)=>x+y,0),graphs=0,duals=0,rows=0,exactExamples=0;
function audit(adj,w,cells){
 const n=w.length,ix=Array(n);cells.forEach((C,i)=>C.forEach(z=>ix[z]=i));
 const c=cells.map(C=>sum(C.map(z=>w[z]))),old=w.map((_,z)=>sum(w.map((m,r)=>m*adj[z][r]))),y=Math.max(...w,...old);
 if(c.some(a=>a>y+1e-12))return;
 const d0=w.map((_,z)=>sum(w.map((m,r)=>ix[z]===ix[r]?0:m*adj[z][r])));
 for(let trial=0;trial<20;trial++){
  let b=w.map(()=>rand()),tb=sum(b);b=b.map(x=>x/tb);
  let cost=0,mean=0,MAD=0,qq=[];
  for(let i=0;i<cells.length;i++){
   let C=cells[i],aa=C.map(r=>sum(b.map((v,z)=>ix[z]===i?0:v*adj[z][r]))),m=C.map(r=>w[r]/c[i]);
   let bar=sum(aa.map((v,j)=>v*m[j])),order=C.map((_,j)=>j).sort((j,k)=>aa[j]-aa[k]),rem=1,q=m.map(()=>0);
   for(let j of order){q[j]=Math.min(rem,2*m[j]);rem-=q[j]}
   ck(Math.abs(sum(q)-1)<1e-10,'cap feasible');
   let low=sum(aa.map((x,j)=>x*q[j])),mad=sum(aa.map((x,j)=>Math.abs(x-bar)*m[j]));
   ck(bar-low>=mad/2-1e-10&&bar-low<=mad+1e-10,'spread bound');
   mean+=c[i]*bar;cost+=c[i]*low;MAD+=c[i]*mad;qq.push(q);
  }
  ck(Math.abs(mean-sum(b.map((v,z)=>v*d0[z])))<1e-10,'actual slack identity');
  ck(y-cost>=sum(b.map((v,z)=>v*(y-d0[z])))+MAD/2-1e-10,'dual defect bound');duals++;
  let dq=w.map((_,z)=>sum(cells.map((C,i)=>ix[z]===i?0:c[i]*sum(C.map((r,j)=>qq[i][j]*adj[z][r])))));
  ck(Math.abs(sum(b.map((v,z)=>v*dq[z]))-cost)<1e-10,'expected bias row');
  for(let repTrial=0;repTrial<3;repTrial++){
    let reps=cells.map((C,i)=>{let t=rand();for(let j=0;j<C.length;j++){t-=qq[i][j];if(t<=0)return C[j]}return C[C.length-1]});
    let pushed=z=>sum(cells.map((C,i)=>ix[z]===i?0:c[i]*adj[z][reps[i]]));
    let rho=Math.max(...dq)+.03;
    let survivors=reps.filter(z=>pushed(z)<=rho);
    for(let z of survivors)ck(sum(survivors.map(r=>r===z?0:c[ix[r]]*adj[z][r]))<=rho+1e-12,'retained actual row');
    rows+=survivors.length;
  }
 }
 graphs++;
}
for(let it=0;it<1100;it++){
 let n=7+Math.floor(rand()*5),adj=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)adj[x][y]=adj[y][x]=+(rand()<.4);
 let w=Array.from({length:n},()=>.5+rand()),total=sum(w);w=w.map(x=>x/total);
 let cells=[],pos=0;while(pos<n){let l=Math.min(n-pos,1+Math.floor(rand()*3));cells.push(Array.from({length:l},()=>pos++))}
 audit(adj,w,cells)
}
// Cube: unbiased partition along one bit gives y0=3/8 and d0=1/4 for all rows.
// This only verifies possible radius reduction, not a hard optimizer.
let adj=Array.from({length:8},(_,x)=>Array.from({length:8},(_,z)=>[1,2,4].includes(x^z)?1:0));
let cell=[[0,1],[2,3],[4,5],[6,7]];
for(let x=0;x<8;x++)ck(sum(adj[x])/8===3/8&&sum(adj[x].filter((_,z)=>(z>>1)!==(x>>1)))/8===.25,'cube decrease');
// Uniform actual row dual in cube gives A_i(v)=2/8, constant, so y_*=1/4.
for(let C of cell)for(let v of C)ck(sum(adj[v].filter((_,z)=>!C.includes(z)))/8===.25,'cube exact dual');
exactExamples++;
audit(adj,Array(8).fill(1/8),cell);
// Disjoint spike: singleton saturated row sees no pair cells, so Delta=0.
let G=Array.from({length:10},()=>Array(10).fill(0));for(let x=0;x<3;x++)for(let y=3;y<6;y++)G[x][y]=G[y][x]=1;G[6][7]=G[7][6]=G[8][9]=G[9][8]=1;
let w=Array(10).fill(.1), C=[[0],[1],[2],[3],[4],[5],[6,7],[8,9]];
let y0=Math.max(...G.map(row=>sum(row)*.1));ck(Math.abs(y0-.3)<1e-12&&[6,7,8,9].every(z=>G[0][z]===0),'spike flat dual');exactExamples++;audit(G,w,C);
console.log(JSON.stringify({graphs,duals,rows,exactExamples}));
