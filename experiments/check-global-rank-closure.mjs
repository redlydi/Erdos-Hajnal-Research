// Run: node experiments/check-global-rank-closure.mjs
const pop = x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const ind=adj=>{
  const N=1<<adj.length, a=new Uint16Array(N);
  for(let m=1;m<N;m++){const v=31-Math.clz32(m&-m),r=m&(m-1);
    a[m]=Math.max(a[r],1+a[r&~adj[v]]);
  }
  return a[N-1];
};
function routed(n, base){
 const adj=Array(n).fill(0);
 function add(u,v){adj[u]|=1<<v;adj[v]|=1<<u;}
 for(const [u,v,l] of base){let w=u;for(let i=1;i<l;i++){const j=adj.push(0)-1;add(w,j);w=j;}add(w,v);}
 return adj;
}
function formula(n,base){
 const all=Array(n).fill(0), idx=Array(n).fill(-1), cnt=[], e=[];
 let rank=0;
 for(const [u,v,l] of base){rank+=Math.floor(l/2);if(!(l%2)){all[u]|=1<<v;all[v]|=1<<u;}}
 for(let v=0;v<n;v++)if(idx[v]<0){
   const queue=[v],id=cnt.length; idx[v]=id;let twice=0;
   for(let i=0;i<queue.length;i++)for(let w=0;w<n;w++)if(all[queue[i]]&(1<<w)){
     ++twice;if(idx[w]<0){idx[w]=id;queue.push(w);}
   }
   cnt.push(queue.length);e.push(twice/2);
 }
 let keep=cnt.map((v,i)=>e[i]===v-1);
 for(const [u,v,l] of base)if(l%2&&idx[u]===idx[v])keep[idx[u]]=false;
 const ids=keep.map((x,i)=>x?keep.slice(0,i).filter(Boolean).length:-1);
 const adj=Array(keep.filter(Boolean).length).fill(0);
 for(const [u,v,l] of base)if(l%2&&keep[idx[u]]&&keep[idx[v]]){
   const a=ids[idx[u]],b=ids[idx[v]];adj[a]|=1<<b;adj[b]|=1<<a;
 }
 return rank+ind(adj);
}
let routers=0;
for(let n=1;n<=4;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let z=0;z<3**E.length;z++){
   const B=[];let y=z;
   for(const [i,j] of E){const v=y%3;y=Math.floor(y/3);if(v)B.push([i,j,v+1]);}
   if(ind(routed(n,B))!==formula(n,B))throw Error("router rank");
   routers++;
 }
}
let parityVectors=0;
for(const k of [4,6,8,10,12]){
 const count=Array(1<<k).fill(0);
 for(let m=0;m<(1<<k);m++){
   let f=0;for(let j=0;j<k;j++){
     const a=(m>>j)&1,b=(m>>((j+1)%k))&1;
     f|=(a^b^(j===k-1?1:0))<<j;
   }
   count[f]++; parityVectors++;
 }
 for(let m=0;m<(1<<k);m++)if(count[m]!==2*(pop(m)%2))throw Error("parity obstruction");
}
let seed=20261219;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return seed>>>0;};
let capped=0, bridged=0, cutCases=0;
for(let it=0;it<800;it++){
 const N=2+rnd()%5,k=1+rnd()%2,n=N*k,cap=1+rnd()%k,upper=Array(n).fill(0);
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(Math.floor(u/k)!==Math.floor(v/k)&&rnd()%4===0){
   upper[u]|=1<<v;upper[v]|=1<<u;
 }
 let live=(1<<n)-1,M=[],r=Array(N).fill(0),degree=Math.max(...upper.map(pop));
 again:while(true){
   for(let u=0;u<n;u++)if((live>>u&1)&&(upper[u]&live)){
     const v=31-Math.clz32((upper[u]&live)&-(upper[u]&live));
     const i=Math.floor(u/k),j=Math.floor(v/k);
     M.push([u,v]);live&=~((1<<u)|(1<<v)|upper[u]|upper[v]);
     for(const a of [i,j])if(++r[a]===cap)live&=~(((1<<k)-1)<<(k*a));
     continue again;
   }
   break;
 }
 if((n-ind(upper))*cap>2*M.length*((1+degree)*cap+k))throw Error("capped charge");
 let seen=0;
 for(const [u,v] of M){if((seen&((1<<u)|(1<<v)))||((upper[u]|upper[v])&seen))throw Error("induced ports");
   seen|=(1<<u)|(1<<v);}
 if(r.some(x=>x>cap))throw Error("column cap");
 bridged+=M.length;capped++;
 const cols=M.map(([u,v])=>[Math.floor(u/k),Math.floor(v/k)]);
 const subsets=[];let blocked=0;
 for(let I=0;I<(1<<N);I++)if(pop(I)===(N>>1)){
   const a=cols.filter(([i,j])=>(I>>i&1)&&(I>>j&1)).length;
   blocked+=a;subsets.push(a);
 }
 const h=N>>1;
 if(blocked*N*(N-1)!==subsets.length*cols.length*h*(h-1))throw Error("guard-bank sampling");
 cutCases+=subsets.length;
}
console.log(JSON.stringify({routers,parityVectors,capped,bridged,cutCases}));
