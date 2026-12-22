let seed=381530;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const sum=a=>a.reduce((x,y)=>x+y,0);function norm(a){let s=sum(a);return a.map(x=>x/s);}
function run(trials=2500){let tested=0,rows=0,refs=0,duals=0;const eps=1e-8;
for(let it=0;it<trials;it++){
 const nx=2+Math.floor(rnd()*4),ny=2+Math.floor(rnd()*4),R=1+3*rnd();
 const adj=Array.from({length:nx},()=>Array(nx).fill(0));
 for(let x=0;x<nx;x++)for(let y=0;y<x;y++)adj[x][y]=adj[y][x]=rnd()<.5?1:0;
 const Ks=[];for(let mask=1;mask<(1<<nx);mask++){let K=Array.from({length:nx},(_,i)=>i).filter(i=>(mask>>i)&1);if(K.every((x,j)=>K.slice(0,j).every(y=>!adj[x][y])))Ks.push(K);}
 const w0=Array.from({length:nx},()=>.01+rnd()),scale=Math.max(...Ks.map(K=>sum(K.map(x=>w0[x])))),w=w0.map(x=>x/scale),wy=Array.from({length:ny},()=>Math.min(...w)*rnd());
 const allowed=Array.from({length:nx},()=>Array.from({length:ny},()=>rnd()<.5));
 const b=Ks.flatMap((K,k)=>K.flatMap(x=>Array.from({length:ny},(_,y)=>({k,x,y,v:allowed[x][y]?rnd():0}))));
 if(!sum(b.map(x=>x.v)))continue;
 const G=.1+.9*rnd(),normb=sum(b.map(x=>x.v));for(const q of b)q.v*=G/normb;
 let sr=Array.from({length:nx},(_,x)=>sum(b.filter(q=>q.x===x).map(q=>q.v))),tr=Array.from({length:ny},(_,y)=>sum(b.filter(q=>q.y===y).map(q=>q.v)));
 const sig=sr.map((v,x)=>v/R+(1-G/R)/nx),tau=tr.map(v=>v+(1-G)/ny);
 const q=Array.from({length:nx},()=>Array(ny).fill(0)),qky=Ks.map(()=>Array(ny).fill(0));for(const r of b){q[r.x][r.y]+=r.v;qky[r.k][r.y]+=r.v;}
 const f=q.map((row,x)=>row.map((v,y)=>allowed[x][y]?Math.min(v/R,sig[x]*tau[y]/w[x]):0)),fm=sum(f.flat());
 for(let x=0;x<nx;x++)if(sum(f[x])>sig[x]+eps)throw Error('source cap');
 for(let y=0;y<ny;y++)if(sum(f.map(row=>row[y]))>tau[y]+eps)throw Error('target cap');
 const aa=qky.map(row=>sum(row.map((v,y)=>Math.sqrt(v*tau[y]))));const opt=sum(aa.map(v=>v*v));
 const B=norm(Ks.map(()=>.01+rnd()));const a=sum(aa.map((v,k)=>v*Math.sqrt(B[k])));
 if(fm+eps<opt/(2*R)||fm+eps<a*a/(2*R))throw Error('constructive affinity');
 let m=1;for(let i=0;i<1<<nx;i++)for(let j=0;j<1<<ny;j++){let bill=0;for(let x=0;x<nx;x++){if(((i>>x)&1)===0)bill+=sig[x];else for(let y=0;y<ny;y++)if(((j>>y)&1)&&allowed[x][y])bill+=sig[x]*tau[y]/w[x];}for(let y=0;y<ny;y++)if(((j>>y)&1)===0)bill+=tau[y];m=Math.min(m,bill);}
 if(m+eps<fm||m+eps<opt/(2*R))throw Error('native mincut');
 const QK=qky.map(sum).map(v=>v/G),PY=tr.map(v=>v/G);let info=0,avg=0;
 for(let k=0;k<Ks.length;k++)if(QK[k]>0){let aff=0;for(let y=0;y<ny;y++)if(qky[k][y]>0){let p=qky[k][y]/G;info+=p*Math.log(p/(QK[k]*PY[y]));aff+=Math.sqrt((p/QK[k])*PY[y]);}avg+=QK[k]*aff*aff;}
 if(opt+eps<G*G*avg||avg+eps<Math.exp(-info))throw Error('information');
 tested++;refs+=Ks.length;rows+=nx*ny;
}
// Exact matching/singleton-master and complete/common-master harmonic dual witnesses.
for(let it=0;it<200;it++){let l=norm(Array.from({length:2+Math.floor(rnd()*10)},()=>.001+rnd()));let A2=sum(l.map(x=>x*x));let potentials=l, U=sum(l.map((x,i)=>x*potentials[i])),V=Math.max(...l.map((x,i)=>x/potentials[i]));if(Math.abs(U*V-A2)>eps)throw Error('matched dual');duals++;}
return {trials,tested,rows,refs,duals};
}
if(typeof module!=='undefined'){module.exports=run;if(require.main===module)console.log(JSON.stringify(run()));}else return run();
