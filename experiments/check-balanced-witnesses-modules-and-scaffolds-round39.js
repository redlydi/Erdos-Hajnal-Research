// Finite and numerical guards; does not prove any asymptotic statement.
const assert=(x,m)=>{if(!x)throw Error(m);};
const rng=n=>Array.from({length:n},(_,i)=>i);
const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
let seed=391939;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
function inner(a,b){return a.reduce((s,x,i)=>s+x*b[i],0);}
let balanced=0,maxRow=0,maxMoment=0;
for(let trial=0;trial<12;++trial){
 const n=32,v=rng(n), A=v.map(()=>v.map(()=>0)), edge=(i,j)=>{A[i][j]=A[j][i]=1;};
 for(let i=0;i<n;++i)edge(i,(i+1)%n);
 for(const [i,j] of pairs(v))if(rand()<.022)edge(i,j);
 const d=A.map(row=>row.reduce((a,b)=>a+b)), D=d.reduce((a,b)=>a+b),nu=d.map(x=>x/D);
 const K=A.map((row,i)=>row.map((x,j)=>x*D/(d[i]*d[j])));
 const B=A.map((row,i)=>row.map((x,j)=>(1-x-(i===j?1:0))/(1-d[i]*d[j]/D)));
 const row=B.map(x=>inner(x,nu));
 const mean=x=>inner(x,nu), rhs=row.map(x=>1-x);
 let f=v.map(()=>0);
 for(let t=0;t<200;++t){
   const u=v.map(i=>rhs[i]+(1-row[i])*f[i]+mean(f)-inner(B[i],f.map((x,j)=>x*nu[j])));
   const m=mean(u);f=u.map(x=>x-m/2);
 }
 const N=B.map((row,i)=>row.map((a,j)=>a*(1+f[i]+f[j])));
 for(const g of [K,N])for(const x of g)maxRow=Math.max(maxRow,Math.abs(inner(x,nu)-1));
 assert(maxRow<1e-10,"balanced rows");
 for(const [i,j] of pairs(v))assert(A[i][j]===1 ? N[i][j]===0 : K[i][j]===0,"literal supports");
 let direct=0,gram=0;
 for(const i of v)for(const j of v)for(const l of v){
   let c=0;for(const w of v)c+=nu[w]*K[i][w]*K[j][w]*N[l][w];direct+=nu[i]*nu[j]*nu[l]*c*c;
 }
 for(const i of v)for(const j of v){
  let a=0,b=0;for(const w of v){a+=nu[w]*K[w][i]*K[w][j];b+=nu[w]*N[w][i]*N[w][j];}
  gram+=nu[i]*nu[j]*a*a*b;
 }
 maxMoment=Math.max(maxMoment,Math.abs(direct-gram));assert(maxMoment<1e-9,"signed second moment");++balanced;
}
let moduleCases=0, hitChecks=0;
for(let mask=0;mask<1024;++mask){
 const n=5,v=rng(n),bits=Array(n).fill(0);
 pairs(v).forEach(([a,b],k)=>{if(mask>>k&1){bits[a]|=1<<b;bits[b]|=1<<a;}});
 const pop=Array.from({length:32},(_,i)=>v.reduce((k,j)=>k+(i>>j&1),0));
 const stable=S=>v.every(i=>!(S>>i&1)||!(bits[i]&S));
 const best=S=>{let best=0;for(let t=S;t;t=(t-1)&S)if(pop[t]>pop[best]&&stable(t))best=t;return best;};
 let live=31,t=0;
 const opt=pop[best(live)],b=v.map(()=>opt/n),stages=[];
 while(pop[live]>n/2){
  const u=best(live), h=Math.min(...v.filter(i=>u>>i&1).map(i=>b[i]));
  assert(h>1e-12,"positive duration");
  stages.push([live,u]);t+=h;
  for(const i of v)if(u>>i&1){b[i]-=h;if(b[i]<1e-10)live^=1<<i;}
 }
 assert(t>=.5-1e-10,"duration fair");
 for(let W=1;W<32;++W)for(let M=W;M;M=(M-1)&W){
  if(v.some(i=>(W>>i&1)&&!(M>>i&1)&&(bits[i]&M)!==0&&(bits[i]&M)!==M))continue;
  ++moduleCases;
  for(const [L,I] of stages)if((I&M)&&!(I&~W)){
    assert(pop[I&M]===pop[best(L&M)],"private module maximal witness");++hitChecks;
  }
 }
}

function scaffold(h){
 if(h===0)return {n:1,edges:[],ends:[0],cert:[]};
 const u=scaffold(h-1),off=u.n+3,a=u.n,w=u.n+1,b=u.n+2;
 const ends=[...u.ends,...u.ends.map(x=>x+off)];
 const edges=[...u.edges,...u.edges.map(([x,y])=>[x+off,y+off]),[a,w],[w,b],...rng(u.n).map(x=>[x,a]),...rng(u.n).map(x=>[b,x+off])];
 const cert=[...u.cert,...u.cert.map(v=>v.map(x=>x+off))];
 for(const x of u.ends)for(const y of u.ends)cert.push([x,a,w,b,y+off]);
 return {n:2*u.n+3,edges,ends,cert};
}
let lcaChecks=0,scaffoldChecks=0;
for(let h=1;h<=5;++h){
 const u=scaffold(h),S=new Set();for(const [a,b] of u.edges){S.add(a*u.n+b);S.add(b*u.n+a);}
 assert(u.cert.length===u.ends.length*(u.ends.length-1)/2,"pair certificate count");
 for(const [x,y] of pairs(u.ends))assert(!S.has(x*u.n+y),"stable terminals before complement");
 for(const c of u.cert){
  const axes=rng(5);
  for(const [i,j] of pairs(axes))assert(S.has(c[i]*u.n+c[j])===(j-i===1),"literal LCA antipath");
  ++lcaChecks;
 }
 ++scaffoldChecks;
}
const result={balanced,maxRow,maxMoment,moduleCases,hitChecks,lcaChecks,scaffoldChecks};
console.log(JSON.stringify(result));
