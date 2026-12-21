// Standalone finite checks of actual receiver clipping, and of the literal q-free score bound.
const assert=(x,m)=>{if(!x)throw Error(m)};
let cutCases=0,commonClips=0,literalQBounds=0;
function flow(c,S,T){
 const n=c.length, r=c.map(a=>[...a]);let f=0,sourceSide=[];
 while(true){
  const par=Array(n).fill(-1),Q=[S];par[S]=S;
  for(let i=0;i<Q.length;i++)for(let j=0;j<n;j++)if(par[j]<0&&r[Q[i]][j]>0){par[j]=Q[i];Q.push(j)}
  if(par[T]<0){sourceSide=Q;break}
  let d=Infinity;for(let i=T;i!==S;i=par[i])d=Math.min(d,r[par[i]][i]);
  for(let i=T;i!==S;i=par[i])r[par[i]][i]-=d,r[i][par[i]]+=d;f+=d;
 }
 return [f,r,new Set(sourceSide)];
}
let seed=20261221;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}
for(let t=0;t<4096;t++){
 const U=3,Q=5,N=U+Q+2,S=N-2,T=N-1,h=Array.from({length:Q},()=>1+rand(19));
 let totals=[], outputs=[];
 for(let k=0;k<4;k++){
  const c=Array.from({length:N},()=>Array(N).fill(0));
  for(let i=0;i<U;i++){c[S][i]=1+rand(33);for(let j=0;j<Q;j++)c[i][U+j]=rand(26);}
  for(let j=0;j<Q;j++)c[U+j][T]=h[j];
  const [v,res,side]=flow(c,S,T);
  let miss=0,paid=0,bill=0,demandOutside=0;
  for(let i=0;i<U;i++)if(!side.has(i))miss+=c[S][i];
  for(let j=0;j<Q;j++){
   if(side.has(U+j)){paid+=h[j];assert(res[U+j][T]===0,'saturated real receiver in actual cut')}
   else{demandOutside+=h[j];for(let i=0;i<U;i++)if(side.has(i))bill+=c[i][U+j];}
  }
  assert(v===miss+paid+bill,'cut budget');
  assert(h.reduce((a,b)=>a+b,0)-v<=demandOutside,'actual min-cut unpaid demand');
  outputs.push(h.map((x,j)=>x-res[U+j][T]));totals.push(v);cutCases++;
 }
 const shared=h.map((x,j)=>Math.min(x,...outputs.map(y=>y[j])));
 const hm=h.reduce((a,b)=>a+b,0),d=totals.map(v=>hm-v).reduce((a,b)=>a+b,0);
 assert(shared.reduce((a,b)=>a+b,0)>=hm-d,'same-label receiver clipping');
 commonClips++;
}
const N=13;
for(let t=0;t<4096;t++){
 // Two true marker banks, one common-candidate stock and actual outside centers.
 const A=[0,1],B=[2,3],U=[4,5,6],Q=[7,8,9,10,11,12],D=U.concat(Q);
 const W=Array.from({length:N},()=>Array(N).fill(false));
 for(let x=0;x<N;x++)for(let y=x+1;y<N;y++)W[x][y]=W[y][x]=(rand(997)<370);
 const mu0=Array.from({length:N},()=>1+rand(93)),den=mu0.reduce((a,b)=>a+b,0),mu=mu0.map(x=>x/den);
 const u=Array.from({length:N},()=>0.03+rand(50)/100),wU=U.reduce((s,x)=>s+mu[x],0),nu=q=>mu[q]/wU;
 const beta=q=>(A.filter(x=>!W[x][q]).length+B.filter(x=>!W[x][q]).length)/2;
 let j=0,rhs=0;
 for(const y of Q){
  let F=0;
  for(const a of A)for(const b of B)if(!W[a][y]&&!W[b][y]){
   let p=0,r=0,q=0;
   for(const z of D)if(W[y][z]){
    if(W[a][z]&&W[b][z])q+=mu[z]/u[z];
    else if(W[a][z])p+=mu[z]/u[z];else if(W[b][z])r+=mu[z]/u[z];
   }
   const f=Math.min(1,p)*Math.min(1,r);F+=f/4;j+=mu[y]*f*Math.min(1,q)/4;
  }
  const d=U.reduce((a,q)=>a+(W[y][q]?nu(q)/Math.max(u[y],u[q]):0),0);
  for(const q of U)if(W[y][q]){
   const g=mu[y]*nu(q)/Math.max(u[y],u[q])/Math.max(1,d);
   rhs+=wU*g*Math.max(0,F-beta(q));
  }
 }
 assert(j+1e-12>=rhs,'literal common-q lower score');literalQBounds++;
}
console.log(JSON.stringify({cutCases,commonClips,literalQBounds}));
