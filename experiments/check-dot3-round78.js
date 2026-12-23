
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
 groups.forEach((g,i)=>{g.flat().forEach(x=>cell[x]=i);g[0].forEach(x=>mark[x]=true)});
 let U=arr(n,x=>mark[x]&&rand()<.12),V=arr(n,x=>rand()<.12),E=arr(n,x=>arr(n,y=>mark[x]&&x!==y&&cell[x]!==cell[y]&&!A[x][y]&&rand()<.35));let globalBill=0;for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(E[x][y])globalBill+=mu[x]*mu[y]/Math.max(W[x],W[y]);let cut={U,V,unary:sum(mu.filter((_,x)=>U[x]))+sum(mu.filter((_,x)=>V[x]))};let J=0,Ls=0,Lt=0,Eloc=0;
 const removed=arr(n,x=>cut.U[x]||cut.V[x]);let base=0,baseM=0,prunedBase=0,prunedM=0,C=0,G=0;
 for (let l of leaves){let a=inc(l.L,W);for(let x=0;x<n;x++){check(a[x]<=4*l.z[x]+tol,'leaf cap');check(l.z[x]<=2*mu[x]+tol,'posterior');capChecks++}
 base+=sum(a)/2**k;baseM+=sum(a.filter((_,x)=>mark[x]))/2**k;let L=new Map();
 for(let [s,p]of l.L){let t=s;for(let x=0;x<n;x++)if(removed[x])t&=~(1<<x);add(L,t,p)}l.L=L;a=inc(L,W);prunedBase+=sum(a)/2**k;prunedM+=sum(a.filter((_,x)=>mark[x]))/2**k;
 }
 check(base-prunedBase<=4*cut.unary+tol,'leaf vertex bill');check(baseM-prunedM<=4*cut.unary+tol,'leaf mark bill');
 for(let i=k-1;i>=0;i--){let out=[];for(let h=0;h<2**i;h++){
 let a=leaves[2*h],b=leaves[2*h+1],children=[a,b],L=new Map(),z=arr(n,x=>(a.z[x]+b.z[x])/2),gain=0,cost=0;
 for(let j=0;j<2;j++){let source=children[j],rec=children[1-j],sa=inc(source.L,W);if(j===1){for(let [s,p]of rec.L)add(L,s,p/2);continue;}gain+=sum(groups[i][j].map(x=>sa[x]))/2;let tag=rand()<.18, Rs=arr(n,x=>groups[i][j].includes(x)&&rand()<.25),Rt=arr(n,y=>cell[y]!==i&&rand()<.25),local=arr(n,x=>arr(n,y=>groups[i][j].includes(x)&&cell[y]!==i&&!A[x][y]&&!U[x]&&!V[y]&&!tag&&!Rs[x]&&!Rt[y]&&!E[x][y]));let lambda=2**(-i-1);if(tag)J+=lambda*sum(groups[i][j].map(x=>source.z[x]));Ls+=lambda*sum(source.z.filter((_,x)=>Rs[x]));Lt+=lambda*sum(rec.z.filter((_,y)=>Rt[y]));for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(local[x][y])Eloc+=lambda*source.z[x]*rec.z[y]/Math.max(W[x],W[y]);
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

let folds=0,arcChecks=0,rowChecks=0,returnCases=0,gradeChecks=0;
for(let t=0;t<3000;t++){
 let k=2+Math.floor(rand()*6),D=1+99*rand(),cx=[],L=[],m=[],bank=[];
 for(let i=0;i<k;i++){let a=.01+rand(),b=a*(1/(8*D)+(2-1/(8*D))*rand());cx.push(m.length);m.push(a);bank.push(0);let q=2+Math.floor(rand()*4),ls=[];for(let j=0;j<q;j++){ls.push(m.length);m.push(b/q);bank.push(1)}L.push(ls)}
 for(let i=0;i<5;i++){m.push(.01+rand());bank.push(i%3)}
 let n=m.length,total=sum(m);m=m.map(v=>v/total);
 let E=arr(n,()=>Array(n).fill(false));for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)E[x][y]=E[y][x]=rand()<.4;
 for(let i=0;i<k;i++)for(let z of L[i])E[cx[i]][z]=E[z][cx[i]]=true;
 let s=.01+.1*rand(),W=arr(n,()=>1/n),K=Math.min(1,...m.map((v,x)=>W[x]/v**s));
 let ef=arr(k,i=>arr(n,y=>y===cx[i]||L[i].includes(y)||E[cx[i]][y]?0:rand()*m[cx[i]]*m[y]/Math.max(W[cx[i]],W[y])));
 for(let i=0;i<k;i++){let u=sum(ef[i]);if(u>m[cx[i]])ef[i]=ef[i].map(v=>v*m[cx[i]]/u)}
 for(let y=0;y<n;y++){let u=sum(ef.map(r=>r[y]));if(u>m[y])for(let i=0;i<k;i++)ef[i][y]*=m[y]/u}
 let X=arr(n,x=>x).filter(x=>bank[x]===0),Y=arr(n,x=>x).filter(x=>bank[x]===1),sx=sum(X.map(x=>m[x])),sy=sum(Y.map(y=>m[y])),sigma=arr(n,x=>bank[x]===0?m[x]/sx:0),tau=arr(n,y=>bank[y]===1?m[y]/sy:0);
 let phi=arr(n,y=>bank[y]===0?y:-1);
 for(let i=0;i<k;i++)for(let z of L[i])phi[z]=cx[i];
 let G=arr(n,()=>Array(n).fill(0)),R=0;
 for(let i=0;i<k;i++){let b=sum(L[i].map(z=>m[z]));check(b>=m[cx[i]]/(8*D)-tol&&b<=2*m[cx[i]]+tol,"star mass");
 for(let y=0;y<n;y++)if(ef[i][y]>0&&phi[y]>=0){let a=phi[y];check(a!==cx[i],"return anchor not source");let theta=sum(L[i].filter(z=>E[a][z]).map(z=>m[z]))/b;R+=ef[i][y]*theta;for(let z of L[i])if(E[a][z])G[a][z]+=ef[i][y]*m[z]/b}}
 check(Math.abs(sum(G.map(sum))-R)<tol,"actual return mass");
 for(let x=0;x<n;x++){
  check(sum(G[x])<=3*m[x]+tol,"anchor preimage unary");
  check(sum(G.map(row=>row[x]))<=8*D*m[x]+tol,"leaf unary");
  for(let z=0;z<n;z++)if(G[x][z]>0){
   check(bank[x]===0&&bank[z]===1&&E[x][z],"actual original sign and fixed banks");
   check(G[x][z]<=24*D/K*m[z]**(1-s)*m[x]+tol,"coarse leaf atom transfer");
   let g=G[x][z]*K/(384*D);check(g<=sigma[x]*tau[z]*(m[x]*m[z])**(-s)+tol,"unit power arc");arcChecks++;
  }
  check(sum(G[x])*K/(384*D)<=sigma[x]+tol,"scaled X unary");check(sum(G.map(row=>row[x]))*K/(384*D)<=tau[x]+tol,"scaled Y unary");rowChecks+=4;
 }
 if(R>0)returnCases++;folds++;
}
for(let t=0;t<10000;t++){
 let h=2+Math.floor(rand()*5),d=1+rand()*5,C=3+rand()*15,b=rand()*3,s=.001+.02*rand(),age=2+100*rand(),ageX=age+rand()/s,ageY=rand()*250+1,E=d*(h-1)+1,L=2+rand()*50,p=2+rand()*50,logDa=Math.log(2*h)+d*(h-1)+Math.log(L)+E*s*age;
 let lhs=Math.log(4)+C*Math.log(2*p)+(C+1)*logDa-(1-b*s)*ageX+b*s*ageY;
 let rhs=Math.log(4)+C*Math.log(2*p)+(C+1)*(Math.log(2*h)+d*(h-1)+Math.log(L))-(1-(b+(C+1)*E)*s)*ageX+b*s*ageY;
 check(lhs<=rhs+tol,"power-cap grade absorption");gradeChecks++;
}
console.log(JSON.stringify({folds,arcChecks,rowChecks,returnCases,gradeChecks}));

let fracCases=0,fracCaps=0,coverCases=0,cutChecks=0,highRows=0;
function maxflow(n,X,Y,sigma,tau,condition){
 let n2=2*n+2,S=2*n,T=S+1,C=arr(n2,()=>Array(n2).fill(0));
 for(let x of X){C[S][x]=sigma[x];for(let y of Y)if(condition(x,y))C[x][n+y]=2}
 for(let y of Y)C[n+y][T]=tau[y];let val=0;
 while(true){let p=Array(n2).fill(-1),Q=[S];p[S]=S;for(let i=0;i<Q.length&&p[T]<0;i++)for(let y=0;y<n2;y++)if(p[y]<0&&C[Q[i]][y]>1e-14){p[y]=Q[i];Q.push(y)}if(p[T]<0){
  let U=X.filter(x=>p[x]<0),V=Y.filter(y=>p[n+y]>=0),f=arr(n,x=>arr(n,y=>C[n+y][x]));
  check(Math.abs(sum(U.map(x=>sigma[x]))+sum(V.map(y=>tau[y]))-val)<tol,"weighted cover");
  for(let x of X)for(let y of Y)if(condition(x,y))check(U.includes(x)||V.includes(y),"actual high-payoff arc cut");
  return {val,U,V,f}
 }
 let a=Infinity;for(let y=T;y!==S;y=p[y])a=Math.min(a,C[p[y]][y]);for(let y=T;y!==S;y=p[y]){C[p[y]][y]-=a;C[y][p[y]]+=a}val+=a
 }
}
for(let t=0;t<1000;t++){
 let k=2+Math.floor(rand()*5),D=1+31*rand(),cx=[],L=[],m=[],bank=[];
 for(let i=0;i<k;i++){let a=.01+rand(),b=a*(1/(8*D)+(2-1/(8*D))*rand());cx.push(m.length);m.push(a);bank.push(0);let q=2+Math.floor(rand()*3),ls=[];for(let j=0;j<q;j++){ls.push(m.length);m.push(b/q);bank.push(1)}L.push(ls)}
 for(let i=0;i<5;i++){m.push(.01+rand());bank.push(i%3)}
 let n=m.length,total=sum(m);m=m.map(v=>v/total);
 let E=arr(n,()=>Array(n).fill(false));for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)E[x][y]=E[y][x]=rand()<.45;
 for(let i=0;i<k;i++)for(let z of L[i])E[cx[i]][z]=E[z][cx[i]]=true;
 let s=.03+.1*rand(),W=arr(n,()=>1/n),K=Math.min(1,...m.map((v,x)=>W[x]/v**s));
 let ef=arr(k,i=>arr(n,y=>y===cx[i]||L[i].includes(y)||E[cx[i]][y]?0:rand()*m[cx[i]]*m[y]/Math.max(W[cx[i]],W[y])));
 for(let i=0;i<k;i++){let u=sum(ef[i]);if(u>m[cx[i]])ef[i]=ef[i].map(v=>v*m[cx[i]]/u)}
 for(let y=0;y<n;y++){let u=sum(ef.map(r=>r[y]));if(u>m[y])for(let i=0;i<k;i++)ef[i][y]*=m[y]/u}
 let X=arr(n,x=>x).filter(x=>bank[x]===0),Y=arr(n,x=>x).filter(x=>bank[x]===1),sx=sum(X.map(x=>m[x])),sy=sum(Y.map(y=>m[y])),sigma=arr(n,x=>bank[x]===0?m[x]/sx:0),tau=arr(n,y=>bank[y]===1?m[y]/sy:0);
 let theta=arr(k,i=>arr(n,t=>sum(L[i].filter(z=>E[t][z]).map(z=>m[z]))/sum(L[i].map(z=>m[z]))));
 let payoff=arr(n,t=>arr(n,y=>tau[y]>0?Math.min(1,4*tau[y]/m[y])*sum(ef.map((r,i)=>r[y]*theta[i][t]))/tau[y]:0));
 let delta=.01+.3*rand(),{val,U,V,f}=maxflow(n,X,Y,sigma,tau,(x,y)=>E[x][y]&&payoff[x][y]>=delta);
 let pay=sum(X.map(x=>sum(Y.map(y=>f[x][y]*payoff[x][y]))));check(pay>=delta*val-tol,"high return support payoff");
 let Aker=arr(n,t=>arr(n,y=>bank[y]===0?(t===y?Math.min(1,4*sigma[y]/m[y]):0):tau[y]>0?Math.min(1,4*tau[y]/m[y])*f[t][y]/tau[y]:0));
 for(let t=0;t<n;t++)check(sum(Aker[t].map((v,y)=>v*m[y]))<=8*sigma[t]+tol,"fractional anchor capacity");
 let G=arr(n,()=>Array(n).fill(0));let R=0;
 for(let i=0;i<k;i++){let b=sum(L[i].map(z=>m[z]));for(let t of X){let mass=sum(ef[i].map((v,y)=>v*Aker[t][y]));R+=mass*theta[i][t];for(let z of L[i])if(E[t][z])G[t][z]+=mass*m[z]/b}}
 check(Math.abs(sum(G.map(sum))-R)<tol&&R>=pay-tol,"fractional return mass");
 for(let x=0;x<n;x++){
  check(sum(G[x])<=8*sigma[x]+tol&&sum(G.map(row=>row[x]))<=32*D*tau[x]+tol,"fractional old input unaries");
  for(let z=0;z<n;z++)if(G[x][z]>0){check(bank[x]===0&&bank[z]===1&&E[x][z],"true original folded pair");check(G[x][z]*K/(256*D)<=sigma[x]*tau[z]*(m[x]*m[z])**(-s)+tol,"fractional unit power");fracCaps++}
 }
 let eps=.01;for(let y of Y){let B=sum(ef.map(r=>r[y]));if(V.includes(y)||B<eps*tau[y])continue;for(let x of X)if(!U.includes(x)&&E[x][y]){check(sum(ef.map((r,i)=>r[y]*theta[i][x]))/B<=delta/eps+tol,"uniform anti-return");cutChecks++}highRows++}
 fracCases++;coverCases++;
}
console.log(JSON.stringify({fracCases,fracCaps,coverCases,cutChecks,highRows}));
