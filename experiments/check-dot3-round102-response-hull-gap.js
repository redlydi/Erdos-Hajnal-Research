// R102 finite checks of exact native response dual and group-clique obstruction.
let seed=102;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
const assert=(x,s)=>{if(!x)throw Error(s)};
let cases=0,portfolioChecks=0,cutChecks=0,convexChecks=0,fixtureChecks=0;
function flow(n,A,b,r,w) {
 const N=2*n+2,s=2*n,t=s+1,p=Array.from({length:N},()=>Array(N).fill(0));
 for(let x=0;x<n;x++)p[s][x]=b[x];
 for(let y=0;y<n;y++)p[n+y][t]=r[y];
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(x===y||A[x][y])p[x][n+y]=b[x]*r[y]/Math.max(w[x],w[y]);
 let F=0;for(let step=0;step<1000;step++){let prev=Array(N).fill(-1),Q=[s];prev[s]=s;for(let k=0;k<Q.length&&prev[t]<0;k++)for(let j=0;j<N;j++)if(p[Q[k]][j]>1e-12&&prev[j]<0){prev[j]=Q[k];Q.push(j)}
 if(prev[t]<0)break;let d=Infinity;for(let j=t;j!==s;j=prev[j])d=Math.min(d,p[prev[j]][j]);for(let j=t;j!==s;j=prev[j]){p[prev[j]][j]-=d;p[j][prev[j]]+=d}F+=d;}return F;
}
for(let it=0;it<800;it++){
 let n=6,A=Array.from({length:n},()=>Array(n).fill(0));for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)A[x][y]=A[y][x]=+(rnd()<.5);
 const mem=S=>Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
 const hom=S=>{for(let x of mem(S))for(let y of mem(S))if(x<y&&A[x][y])return false;return true};
 const inds=Array.from({length:1<<n},(_,i)=>i).filter(hom);
 let w=Array.from({length:n},()=>rnd()+.01),rank=Math.max(...inds.map(S=>mem(S).reduce((s,x)=>s+w[x],0)));w=w.map(v=>v/rank);
 let r=Array.from({length:n},()=>rnd()),r0=r.reduce((a,b)=>a+b);r=r.map(v=>v/r0*rnd());let rs=r.reduce((a,b)=>a+b);
 const soft=b=>b.reduce((a,v)=>a+v,0)+r.reduce((s,v,y)=>s+v*Math.max(0,1-b.reduce((u,t,x)=>u+((x===y||A[x][y])?t/Math.max(w[x],w[y]):0),0)),0);
 let extremes=inds.map(S=>w.map((v,x)=>(S>>x&1)?v:0));let max=Math.max(...extremes.map(soft)),all=true;
 for(let b of extremes){let F=flow(n,A,b,r,w),bs=b.reduce((s,v)=>s+v);if(F+1e-9<bs+rs-1)all=false;let maxcut=0;
  for(let U=0;U<1<<n;U++){let bU=b.map((v,x)=>(U>>x&1)?v:0);maxcut=Math.max(maxcut,soft(bU));cutChecks++}
  assert(Math.abs(F-(bs+rs-maxcut))<1e-9,"soft mincut identity");portfolioChecks++;
 }
 assert(all===(max<=1+1e-9),"extreme equivalence");
 for(let j=0;j<12;j++){let v=extremes.map(()=>rnd()),tot=v.reduce((s,x)=>s+x);v=v.map(x=>x/tot);let b=w.map((_,x)=>extremes.reduce((s,z,i)=>s+v[i]*z[x],0));assert(soft(b)<=max+1e-9,"convex extreme");if(all)assert(flow(n,A,b,r,w)+1e-9>=b.reduce((s,v)=>s+v)+rs-1,"mixture response");convexChecks++}
 cases++;
}
// C5 independent clone cover by its five edges; 10 target labels, 5 exterior singleton vertices.
let T=10,k=5,N=15,orig=[],group=[];for(let i=0;i<5;i++){orig.push(i,(i+1)%5);group.push(i,i)}
const adj=(x,y)=>{if(x===y)return false;if(x<T&&y<T){let d=(orig[x]-orig[y]+5)%5;return d===1||d===4}if(x>=T&&y>=T)return false;return x<T?group[x]===y-T:group[y]===x-T};
let alphaT=0,alphaG=0,omegaT=0;
for(let S=0;S<(1<<N);S++){let inds=Array.from({length:N},(_,x)=>x).filter(x=>S>>x&1),stable=true,clique=true;for(let x of inds)for(let y of inds)if(x<y){if(adj(x,y))stable=false;else clique=false}
 if(clique&&S<(1<<T))omegaT=Math.max(omegaT,inds.length);
 if(!stable)continue;alphaG=Math.max(alphaG,inds.length);if(S<(1<<T))alphaT=Math.max(alphaT,inds.length);
 let anti=0;for(let t=0;t<T;t++)if(!inds.some(x=>x===t||adj(x,t)))anti++;
 assert(anti/T<=1-inds.length/k+1e-12,"fake uniform response");fixtureChecks++;
}
assert(alphaG===5&&alphaT===4&&omegaT===2,"fixture ranks");
const report=JSON.stringify({cases,portfolioChecks,cutChecks,convexChecks,fixtureChecks,alphaG,alphaT,omegaT});if(typeof console!=="undefined")console.log(report);report;