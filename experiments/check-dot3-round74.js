
let seed=730122;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const check=(x,msg)=>{if(!x)throw Error(msg)};
const tol=2e-8, sum=a=>a.reduce((x,y)=>x+y,0);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const bit=(x,i)=>(x>>>i)&1, idx=(x,n)=>arr(n,i=>i).filter(i=>bit(x,i));
function add(map,x,p){if(p>1e-16)map.set(x,(map.get(x)||0)+p)}
function inc(l,w){return arr(w.length,i=>{let a=0;for(let [x,p]of l)if(bit(x,i))a+=p*w[i];return a})}
let cases=0, merges=0, packets=0, capChecks=0, nonvacuous=0;
function run(mu,W,A,groups,leaves,randomCut=false){
 const n=mu.length,k=groups.length,cell=Array(n).fill(-1),mark=Array(n).fill(false);
 groups.forEach((g,i)=>g.flat().forEach(x=>{cell[x]=i;mark[x]=true}));
 let U=arr(n,x=>mark[x]&&rand()<.12),V=arr(n,x=>rand()<.12),E=arr(n,x=>arr(n,y=>mark[x]&&x!==y&&cell[x]!==cell[y]&&!A[x][y]&&rand()<.35));let globalBill=0;for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(E[x][y])globalBill+=mu[x]*mu[y]/Math.max(W[x],W[y]);let cut={U,V,unary:sum(mu.filter((_,x)=>U[x]))+sum(mu.filter((_,x)=>V[x]))};let J=0,Ls=0,Lt=0,Eloc=0;
 const removed=arr(n,x=>cut.U[x]||cut.V[x]);let base=0,baseM=0,prunedBase=0,prunedM=0,C=0,G=0;
 for (let l of leaves){let a=inc(l.L,W);for(let x=0;x<n;x++){check(a[x]<=4*l.z[x]+tol,'leaf cap');check(l.z[x]<=2*mu[x]+tol,'posterior');capChecks++}
 base+=sum(a)/2**k;baseM+=sum(a.filter((_,x)=>mark[x]))/2**k;let L=new Map();
 for(let [s,p]of l.L){let t=s;for(let x=0;x<n;x++)if(removed[x])t&=~(1<<x);add(L,t,p)}l.L=L;a=inc(L,W);prunedBase+=sum(a)/2**k;prunedM+=sum(a.filter((_,x)=>mark[x]))/2**k;
 }
 check(base-prunedBase<=4*cut.unary+tol,'leaf vertex bill');check(baseM-prunedM<=4*cut.unary+tol,'leaf mark bill');
 for(let i=k-1;i>=0;i--){let out=[];for(let h=0;h<2**i;h++){
 let a=leaves[2*h],b=leaves[2*h+1],children=[a,b],L=new Map(),z=arr(n,x=>(a.z[x]+b.z[x])/2),gain=0,cost=0;
 for(let j=0;j<2;j++){let source=children[j],rec=children[1-j],sa=inc(source.L,W);gain+=sum(groups[i][j].map(x=>sa[x]))/2;let tag=rand()<.18, Rs=arr(n,x=>groups[i][j].includes(x)&&rand()<.25),Rt=arr(n,y=>cell[y]!==i&&rand()<.25),local=arr(n,x=>arr(n,y=>groups[i][j].includes(x)&&cell[y]!==i&&!A[x][y]&&!U[x]&&!V[y]&&!tag&&!Rs[x]&&!Rt[y]&&!E[x][y]));let lambda=2**(-i-1);if(tag)J+=lambda*sum(groups[i][j].map(x=>source.z[x]));Ls+=lambda*sum(source.z.filter((_,x)=>Rs[x]));Lt+=lambda*sum(rec.z.filter((_,y)=>Rt[y]));for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(local[x][y])Eloc+=lambda*source.z[x]*rec.z[y]/Math.max(W[x],W[y]);
 for(let [s,ps]of source.L)for(let [r,pr]of rec.L){let tr=0;for(let x of groups[i][j])if(bit(s,x))tr|=1<<x;
 let t=r|tr,p=ps*pr/2;let pay=0;for(let x of idx(tr,n))if(tag||Rs[x]){t&=~(1<<x);pay+=W[x]}if(!tag)for(let y of idx(r,n))if(Rt[y]&&bit(t,y)){t&=~(1<<y);pay+=W[y]}
 for(let x of idx(tr,n))for(let y of idx(r,n))if(cell[y]!==i&&!A[x][y]&&bit(t,x)&&bit(t,y)){check(E[x][y]||local[x][y],'uncovered actual conflict');let l=W[x]<=W[y]?x:y;t&=~(1<<l);pay+=W[l]}
 for(let x of idx(t,n))for(let y of idx(t,n))check(x===y||A[x][y],'not actual packet');
 add(L,t,p);cost+=p*pay;packets++;
 }
 }
 C+=cost/2**i;G+=gain/2**i;let ia=inc(a.L,W),ib=inc(b.L,W),ic=inc(L,W);
 check(Math.abs(sum(ic)-(sum(ia)+sum(ib))/2-gain+cost)<tol,'mass telescope');
 for(let x=0;x<n;x++){let cap=(cell[x]>=i?8:4)*z[x];check(ic[x]<=cap+tol,'recursive cap');check((!removed[x])||ic[x]<tol,'global deletion');capChecks++}
 out.push({z,L});merges++;
 }leaves=out}
 let top=sum(inc(leaves[0].L,W));check(top<=1+tol,'feasibility');check(G+ C>=prunedM-tol,'marked telescope');check(C<=4*J+4*Ls+8*Lt+128*globalBill+32*Eloc+tol,'seven resource repair bill');check(Math.abs(top-prunedBase-G+C)<tol,'global telescope');
 check(base+baseM-1<=8*cut.unary+2*(4*J+4*Ls+8*Lt+128*globalBill+32*Eloc)+tol,'seven resource cover theorem');if(base+baseM>1+tol)nonvacuous++;cases++;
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
let exactHist=0,exactRecords=0,exactProjections=0;
for(let d=1;d<=8;d++)for(let q of [.01,.05,.1]){
 let n=11*d,m=arr(n,x=>x%11<9?(1-q)/(9*d):q/(2*d)),sx=Array(n).fill(0),ty=Array(n).fill(0),xy=new Map(),total=0;
 for(let i=0;i<d;i++)for(let h=0;h<2**i;h++)for(let j=0;j<2;j++){
 let l=2**(-i-1),x=11*i+9+j,mass=0;
 for(let z=0;z<9;z++)if(z%3!==j){let y=11*i+z,v=l*q/(6*d);
 check(v<=l*(q/d)*((1-q)/(9*d))*2*d+tol,'full cap');check(v<=l*(1-q)/(9*d)+tol,'local receiver');exactProjections+=2;
 sx[x]+=v;ty[y]+=v;add(xy,x*n+y,v);mass+=v;total+=v;exactRecords++}
 check(Math.abs(mass-l*q/d)<tol,'tag and source history cap');exactHist++;exactProjections+=2;
 }
 for(let x=0;x<n;x++){check(sx[x]<=m[x]+tol&&ty[x]<=m[x]+tol,'global unaries');exactProjections+=2}
 for(let [key,v]of xy){let x=Math.floor(key/n),y=key%n;check(v<=m[x]*m[y]*2*d+tol,'global pair');exactProjections++}
 check(Math.abs(total-q)<tol,'saturated exact history exit');
}
console.log(JSON.stringify({exactHist,exactRecords,exactProjections}));
