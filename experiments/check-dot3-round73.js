
let seed=730122;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const check=(x,msg)=>{if(!x)throw Error(msg)};
const tol=2e-8, sum=a=>a.reduce((x,y)=>x+y,0);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const bit=(x,i)=>(x>>>i)&1, idx=(x,n)=>arr(n,i=>i).filter(i=>bit(x,i));
function add(map,x,p){if(p>1e-16)map.set(x,(map.get(x)||0)+p)}
function inc(l,w){return arr(w.length,i=>{let a=0;for(let [x,p]of l)if(bit(x,i))a+=p*w[i];return a})}
function flow(mu,W,A,mark,cell){
 const n=mu.length,N=2*n+2,S=2*n,T=S+1,C=arr(N,()=>Array(N).fill(0));
 for(let x=0;x<n;x++){if(mark[x])C[S][x]=mu[x];C[n+x][T]=mu[x];for(let y=0;y<n;y++)if(mark[x]&&x!==y&&cell[x]!==cell[y]&&!A[x][y])C[x][n+y]=mu[x]*mu[y]/Math.max(W[x],W[y])}
 let v=0;
 while(true){let p=Array(N).fill(-1),Q=[S];p[S]=S;for(let i=0;i<Q.length&&p[T]<0;i++)for(let y=0;y<N;y++)if(p[y]<0&&C[Q[i]][y]>1e-13){p[y]=Q[i];Q.push(y)}if(p[T]<0){let U=arr(n,x=>mark[x]&&p[x]<0),V=arr(n,y=>p[n+y]>=0),bill=0;
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(mark[x]&&!U[x]&&!V[y]&&x!==y&&cell[x]!==cell[y]&&!A[x][y])bill+=mu[x]*mu[y]/Math.max(W[x],W[y]);
 let unary=sum(mu.filter((_,x)=>U[x]))+sum(mu.filter((_,x)=>V[x]));check(Math.abs(v-bill-unary)<tol,'flow');return {v,U,V,bill,unary}}
 let a=Infinity;for(let y=T;y!==S;y=p[y])a=Math.min(a,C[p[y]][y]);for(let y=T;y!==S;y=p[y]){C[p[y]][y]-=a;C[y][p[y]]+=a}v+=a
 }
}
let cases=0, merges=0, packets=0, capChecks=0, nonvacuous=0;
function run(mu,W,A,groups,leaves,randomCut=false){
 const n=mu.length,k=groups.length,cell=Array(n).fill(-1),mark=Array(n).fill(false);
 groups.forEach((g,i)=>g.flat().forEach(x=>{cell[x]=i;mark[x]=true}));
 let cut=flow(mu,W,A,mark,cell);
 if(randomCut){let U=arr(n,x=>mark[x]&&rand()<.25),V=arr(n,x=>rand()<.25),bill=0;for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(mark[x]&&!U[x]&&!V[y]&&x!==y&&cell[x]!==cell[y]&&!A[x][y])bill+=mu[x]*mu[y]/Math.max(W[x],W[y]);cut={U,V,bill,unary:sum(mu.filter((_,x)=>U[x]))+sum(mu.filter((_,x)=>V[x]))};cut.v=cut.unary+bill}
 const removed=arr(n,x=>cut.U[x]||cut.V[x]);let base=0,baseM=0,prunedBase=0,prunedM=0,C=0,G=0;
 for (let l of leaves){let a=inc(l.L,W);for(let x=0;x<n;x++){check(a[x]<=4*l.z[x]+tol,'leaf cap');check(l.z[x]<=2*mu[x]+tol,'posterior');capChecks++}
 base+=sum(a)/2**k;baseM+=sum(a.filter((_,x)=>mark[x]))/2**k;let L=new Map();
 for(let [s,p]of l.L){let t=s;for(let x=0;x<n;x++)if(removed[x])t&=~(1<<x);add(L,t,p)}l.L=L;a=inc(L,W);prunedBase+=sum(a)/2**k;prunedM+=sum(a.filter((_,x)=>mark[x]))/2**k;
 }
 check(base-prunedBase<=4*cut.unary+tol,'leaf vertex bill');check(baseM-prunedM<=4*cut.unary+tol,'leaf mark bill');
 for(let i=k-1;i>=0;i--){let out=[];for(let h=0;h<2**i;h++){
 let a=leaves[2*h],b=leaves[2*h+1],children=[a,b],L=new Map(),z=arr(n,x=>(a.z[x]+b.z[x])/2),gain=0,cost=0;
 for(let j=0;j<2;j++){let source=children[j],rec=children[1-j],sa=inc(source.L,W);gain+=sum(groups[i][j].map(x=>sa[x]))/2;
 for(let [s,ps]of source.L)for(let [r,pr]of rec.L){let tr=0;for(let x of groups[i][j])if(bit(s,x))tr|=1<<x;
 let t=r|tr,p=ps*pr/2;let pay=0;
 for(let x of idx(tr,n))for(let y of idx(r,n))if(cell[y]!==i&&!A[x][y]&&bit(t,x)&&bit(t,y)){let l=W[x]<=W[y]?x:y;t&=~(1<<l);pay+=W[l]}
 for(let x of idx(t,n))for(let y of idx(t,n))check(x===y||A[x][y],'not actual packet');
 add(L,t,p);cost+=p*pay;packets++;
 }
 }
 C+=cost/2**i;G+=gain/2**i;let ia=inc(a.L,W),ib=inc(b.L,W),ic=inc(L,W);
 check(Math.abs(sum(ic)-(sum(ia)+sum(ib))/2-gain+cost)<tol,'mass telescope');
 for(let x=0;x<n;x++){let cap=(cell[x]>=i?8:4)*z[x];check(ic[x]<=cap+tol,'recursive cap');check((!removed[x])||ic[x]<tol,'global deletion');capChecks++}
 out.push({z,L});merges++;
 }leaves=out}
 let top=sum(inc(leaves[0].L,W));check(top<=1+tol,'feasibility');check(G+ C>=prunedM-tol,'marked telescope');check(C<=128*cut.bill+tol,'global arc bill');check(Math.abs(top-prunedBase-G+C)<tol,'global telescope');
 check(base+baseM-1<=256*cut.v+tol,'pooled theorem');if(base+baseM>1+tol)nonvacuous++;cases++;
}
for(let t=0;t<400;t++){
 let n=7,k=2,groups=[[[0],[1,2]],[[3],[4]]],A=arr(n,()=>Array(n).fill(false));for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)A[x][y]=A[y][x]=rand()<.5;for(let g of groups)for(let x of g[0])for(let y of g[1])A[x][y]=A[y][x]=true;
 let mu=arr(n,()=>.05+rand());let mass=sum(mu);mu=mu.map(x=>x/mass);
 let max=1;for(let s=1;s<1<<n;s++){let I=idx(s,n);if(I.every(x=>I.every(y=>x===y||A[x][y])))max=Math.max(max,I.length)}
 let W=Array(n).fill(1/max),leaves=[];
 for(let z=0;z<4;z++){let m=mu.slice();groups.forEach((g,i)=>g.forEach((G,j)=>G.forEach(x=>m[x]=j===bit(z,k-i-1)?2*mu[x]:0)));m=m.map(x=>rand()<.1?0:x);
 let L=new Map(),allowed=arr(n,x=>m[x]>0);for(let a=0;a<12;a++){let s=0;for(let x=0;x<n;x++)if(allowed[x]&&rand()<.5&&idx(s,n).every(y=>A[x][y]))s|=1<<x;add(L,s,1/12)}
 let d=inc(L,W),factor=Math.min(1,...d.map((v,x)=>v>0?4*m[x]/v:1));for(let [s,p]of L)L.set(s,p*factor);add(L,0,1-factor);leaves.push({z:m,L})}
 run(mu,W,A,groups,leaves,t%2===0);
}
for(let t=0;t<80;t++){
 // R71 local exact saturated clique law, one paired cell.
 let n=11,q=.01+.09*rand(),mu=arr(n,x=>x<9?(1-q)/9:q/2),W=Array(n).fill(.5),A=arr(n,()=>Array(n).fill(false));for(let x=0;x<9;x++){A[x][(x+1)%9]=A[(x+1)%9][x]=true;if(x%3<2)A[x][9+x%3]=A[9+x%3][x]=true}A[9][10]=A[10][9]=true;
 let leaves=arr(2,j=>{let z=mu.slice();z[9+j]=q;z[10-j]=0;let L=new Map();for(let x=0;x<9;x++){if(x%3===j)add(L,(1<<x)|(1<<(9+j)),2*q/3);let y=(x+1)%9;add(L,(1<<x)|(1<<y),(x%3===j||y%3===j)?(1-4*q)/9:(1+2*q)/9)}let a=inc(L,W);check(a.every((v,x)=>Math.abs(v-z[x])<tol),'R71 exact prior');return {z,L}});run(mu,W,A,[[[9],[10]]],leaves,t%2===0)
}
console.log(JSON.stringify({cases,merges,packets,capChecks,nonvacuous}))