/* Finite sanity checks; not an asymptotic proof. node experiments/check-dot3-round49.js */
(() => {
 let seed=49;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 const check=(b,m)=>{if(!b)throw Error(m)};
 // Primal simplex: pack legal tuples against nonnegative arc capacities.
 function pack(edges,cap){
   const H=cap.length, L=edges.length, D=L+H+1;
   const a=Array.from({length:H+1},()=>Array(D).fill(0));
   for(let i=0;i<H;i++){a[i][L+i]=1;a[i][D-1]=cap[i]}
   edges.forEach((xs,j)=>{a[H][j]=-1;for(const x of xs)a[x][j]=1});
   for(let step=0;step<10000;step++){
     const j=a[H].findIndex((z,k)=>k<D-1&&z< -1e-8);
     if(j<0)return a[H][D-1];
     let r=-1;
     for(let i=0;i<H;i++)if(a[i][j]>1e-8&&(r<0||a[i][D-1]/a[i][j]<a[r][D-1]/a[r][j]-1e-8))r=i;
     check(r>=0,'unbounded'); const v=a[r][j]; for(let k=0;k<D;k++)a[r][k]/=v;
     for(let i=0;i<=H;i++)if(i!==r){const f=a[i][j];for(let k=0;k<D;k++)a[i][k]-=f*a[r][k]}
   }
   throw Error('simplex iteration limit')
 }
 let maxGap=0,instances=0;
 for(let it=0;it<160;it++){
   const cap=Array.from({length:16},()=> (rng()>>>24)%5);
   const diag=(rng()>>>21)%16;const records=[];
   for(let x=0;x<16;x++){const [a,b,c,d]=[x&1,(x>>1)&1,(x>>2)&1,(x>>3)&1];
     if(!(diag&(1<<(2*a+c))))continue;
     records.push([2*a+b,4+2*b+c,8+2*c+d,12+2*d+a]);}
   const beta=pack(records,cap), masks=records.map(t=>t.reduce((s,j)=>s|(1<<j),0));
   let tau=cap.reduce((s,v)=>s+v,0);const costs=new Uint16Array(65536);
   for(let x=0;x<65536;x++){if(x){const bit=x&-x;costs[x]=costs[x^bit]+cap[31-Math.clz32(bit)]}
     if(costs[x]<tau&&masks.every(m=>m&x))tau=costs[x]}
   check(beta<=tau+1e-7&&tau<=2*beta+1e-7,'square LP inequality');if(beta>0)maxGap=Math.max(maxGap,tau/beta);instances++;
 }
 let affine=[];
 for(const [q,mod] of [[2,3],[4,7],[8,11],[16,19]]){
   const mult=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&q)a^=mod;}return r};
   let counts=[0,0], n=0;
   for(let xa=0;xa<q/2;xa++)for(let ya=0;ya<q;ya++)for(let xc=q/2;xc<q;xc++)for(let yc=0;yc<q;yc++){
     const l=[0,0];for(let slope=0;slope<q;slope++)if(mult(slope,xa^xc)===(ya^yc))l[+(slope>=q/2)]++;
     check(l[0]+l[1]===1&&l[0]*l[1]===0,'affine return');counts[0]+=l[0];counts[1]+=l[1];n++;
   }
   check(counts[0]===n/2&&counts[1]===n/2,'unaries');affine.push({q,endpointPairs:n,returns:0});
 }
 const AP=[];
 for(const [N,S] of [[17,[0,1,3]],[31,[1,2,4,8]],[101,[1,2,4,8,16]]]){
   const T=new Set(S.map(a=>(2*a)%N));let triangles=0;
   for(let x=0;x<N;x++)for(const a of S)for(const b of S)if(T.has((a+b)%N)){triangles++;check(a===b,'not progression free')}
   check(triangles===N*S.length,'triangle count');AP.push({N,d:S.length,triangles,markovOverlap:1/S.length});
 }
 console.log(JSON.stringify({square:{instances,maxGap},affine,AP},null,2));
 return {square:{instances,maxGap},affine,AP}
})()