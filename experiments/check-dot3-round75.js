
let seed=750123;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=a=>a.reduce((x,y)=>x+y,0), check=(x,msg)=>{if(!x)throw Error(msg)},tol=1e-8;
let checks=0,gradeChecks=0,packingCases=0,projectionChecks=0,strong=0;
for(let t=0;t<500;t++){
 let n=7, A=arr(n,()=>Array(n).fill(false));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[i][j]=A[j][i]=rand()<.5;
 let m=arr(n,()=>Math.exp(-25*rand()));let norm=sum(m);m=m.map(x=>x/norm);
 let u=arr(n,()=>.05+rand()),v=arr(n,()=>.05+rand());let maxu=0,maxv=0;let sets=arr(1<<n,b=>arr(n,x=>x).filter(x=>b>>x&1));
 for(let I of sets){if(I.every(x=>I.every(y=>x===y||!A[x][y])))maxu=Math.max(maxu,sum(I.map(x=>u[x])));if(I.every(x=>I.every(y=>x===y||A[x][y])))maxv=Math.max(maxv,sum(I.map(x=>v[x])))}
 u=u.map(x=>x/maxu);v=v.map(x=>x/maxv);let s=.01+.1*rand(),K=Math.min(1,...m.map((x,i)=>u[i]*v[i]/x**s));
 for(let I of sets){if(!I.length)continue;for(let F of [2,3]){
 let free=F===2?I.every(x=>I.every(y=>x===y||!A[x][y])):I.every(x=>I.every(y=>I.every(z=>x===y||y===z||x===z||!A[x][y]||!A[x][z]||!A[y][z])));if(!free)continue;
 let delta=F===2?1:.5,c=F===2?1:.5,a=Math.max(...I.map(x=>m[x])),gamma=1-s-s/delta,B=c**(-1/delta)*K**(-1-1/delta)*2**(s/delta)*a**gamma/(1-2**(-gamma));
 for(let W of [u,v]){check(sum(I.map(x=>m[x]/W[x]))<=B+tol,"moment");gradeChecks++}
 }}
}
for(let t=0;t<1500;t++){
 let n=6,k=3,r=3,A=arr(n,()=>Array(n).fill(false));for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)A[x][z]=A[z][x]=rand()<.65;
 let b=arr(k,()=>arr(n,()=>rand()<.2?0:rand()/n/k));let g=sum(b.map(sum)),P=[],bad=0;for(let y=0;y<k;y++){
  let S=arr(n,x=>x).filter(x=>b[y][x]>0);let maxFree=0;
  for(let mask=0;mask<1<<n;mask++){let I=S.filter(x=>mask>>x&1);if(I.every(x=>I.every(z=>x===z||!A[x][z])))maxFree=Math.max(maxFree,sum(I.map(x=>b[y][x])))}
  bad+=maxFree;let rem=b[y].slice();
  for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)if(A[x][z]){let w=Math.min(rem[x],rem[z]);if(w>0){P.push({y,x,z,w});rem[x]-=w;rem[z]-=w}}
  check(rem.every((w,x)=>w>=-tol&&rem.every((v,z)=>x===z||!A[x][z]||w*v<tol)),"maximal residual");
 }
 let total=sum(P.map(p=>p.w));check(total>=(g-bad)/2-tol,"packing lower");if(g-bad>tol)strong++;
 let usage=arr(k,()=>Array(n).fill(0)),tags=arr(k,()=>arr(n,()=>{let q=arr(r,()=>rand());let norm=sum(q);return q.map(v=>v/norm)})),tagUsed=arr(k,()=>arr(n,()=>Array(r).fill(0)));
 for(let p of P){check(p.x!==p.z&&A[p.x][p.z]&&b[p.y][p.x]>0&&b[p.y][p.z]>0,"physical core");usage[p.y][p.x]+=p.w;usage[p.y][p.z]+=p.w;for(let i=0;i<r;i++)for(let j=0;j<r;j++){let v=p.w*tags[p.y][p.x][i]*tags[p.y][p.z][j];tagUsed[p.y][p.x][i]+=v;tagUsed[p.y][p.z][j]+=v;checks++}}
 for(let y=0;y<k;y++)for(let x=0;x<n;x++){check(usage[y][x]<=b[y][x]+tol,"collective pair cap");projectionChecks++;for(let j=0;j<r;j++){check(tagUsed[y][x][j]<=b[y][x]*tags[y][x][j]+tol,"collective tag cap");projectionChecks++}}
 packingCases++;
}
console.log(JSON.stringify({gradeChecks,packingCases,strong,checks,projectionChecks}));

let gradeAlgebra=0,coverSamples=0;
for(let t=0;t<10000;t++){
 let h=2+Math.floor(rand()*5),delta=.1+.9*rand(),s=delta/(8*(1+delta))*rand(),age=5+100*rand(),a=Math.exp(-age),K=Math.exp(-2*rand()),g=Math.exp(-4*rand()),k=1+Math.floor(rand()*h);
 let gamma=g*a**s/8+(1-g*a**s/8)*rand(),C0=4*(2*Math.E)**(1/delta)+h,N=Math.max(h,Math.ceil((2*Math.E/K)**(1/delta)*a**(-s/delta)));
 check(N<=C0*K**(-1/delta)*a**(-s/delta),"sample ceiling");
 let ages=arr(k,()=>age+rand()/s),dx=2+1/delta;
 let lhs=h*Math.log(2)+k*Math.log(N)+(1-k)*Math.log(gamma)-k*Math.log(K)-(1-s)*sum(ages);
 let rhs=h*Math.log(2)+k*Math.log(C0)-k*(1+1/delta)*Math.log(K)+(k-1)*Math.log(8/g)-(1-dx*s)*sum(ages);
 check(lhs<=rhs+tol,"full atom-power exponent");gradeAlgebra++;
}
for(let t=0;t<100;t++){
 // Complete multipartite graph with parts of size 2: any 5 distinct labels contain K3.
 let n=200,N=5,nu=Array(n).fill(1/n),removed=arr(n,x=>rand()<.05),remain=arr(n,x=>x).filter(x=>!removed[x]);let remMass=remain.length/n;
 let selected=new Set();for(let x=0;x<10;x++)selected.add(Math.floor(rand()*n)*n+Math.floor(rand()*n));let bill=removed.filter(Boolean).length/n+selected.size*8*N*N/(n*n);if(bill>=.25)continue;
 let success=false;
 for(let trial=0;trial<100;trial++){let S=arr(N,()=>remain[Math.floor(rand()*remain.length)]),unique=new Set(S);if(unique.size!==N)continue;if(S.some(x=>S.some(y=>selected.has(x*n+y))))continue;let parts=new Set(S.map(x=>Math.floor(x/2)));check(parts.size>=3,"actual K3");success=true;coverSamples++;break}
 check(success,"low cover sample");
}
console.log(JSON.stringify({gradeAlgebra,coverSamples}));
