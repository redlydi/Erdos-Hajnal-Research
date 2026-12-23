
let seed=790123;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=a=>a.reduce((x,y)=>x+y,0),check=(z,msg)=>{if(!z)throw Error(msg)},tol=1e-8;
function maxflow(n,m,sigma,tau,tar){
 let S=n+m,T=S+1,N=T+1,C=arr(N,()=>Array(N).fill(0));
 for(let x=0;x<n;x++){C[S][x]=sigma[x];for(let y=0;y<m;y++)C[x][n+y]=tar[x][y]}
 for(let y=0;y<m;y++)C[n+y][T]=tau[y];let val=0;
 while(true){let p=Array(N).fill(-1),Q=[S];p[S]=S;for(let i=0;i<Q.length&&p[T]<0;i++)for(let y=0;y<N;y++)if(p[y]<0&&C[Q[i]][y]>1e-14){p[y]=Q[i];Q.push(y)}if(p[T]<0){let U=arr(n,x=>p[x]<0),V=arr(m,y=>p[n+y]>=0),bill=0;
   for(let x=0;x<n;x++)for(let y=0;y<m;y++)if(!U[x]&&!V[y])bill+=tar[x][y];
   check(Math.abs(val-bill-sum(sigma.filter((_,x)=>U[x]))-sum(tau.filter((_,y)=>V[y])))<tol,"actual mincut");
   return {val,U,V,bill}}
 let a=Infinity;for(let y=T;y!==S;y=p[y])a=Math.min(a,C[p[y]][y]);for(let y=T;y!==S;y=p[y]){C[p[y]][y]-=a;C[y][p[y]]+=a}val+=a
 }
}
let cutCases=0,bothCold=0,residualChecks=0,eligCases=0,eligRecords=0,eligCaps=0,ageChecks=0,restoreCases=0,projectionChecks=0;
for(let t=0;t<1200;t++){
 let n=12,m=12,k=8,s=.005+.03*rand(),kap=1+3*rand(),Bamp=1+3*rand(),Aamp=1+3*rand();
 let mu=arr(n+m+k,()=>.05+rand());let norm=sum(mu)*3;mu=mu.map(x=>x/norm);let E=arr(n, x=>arr(m,y=>x===y||rand()<.025)),q=arr(n,x=>arr(m,y=>E[x][y]?(x===y?1:.1)*(.5+rand()):0)),g=sum(q.map(sum));q=q.map(r=>r.map(v=>v/g));let sigma=q.map(sum),tau=arr(m,y=>sum(q.map(r=>r[y])));
 // Each replacement is a literal + x-z and - y-z in these physical banks.
 let XZ=arr(n,x=>arr(k,z=>rand()<.08)),YZ=arr(m,y=>arr(k,z=>rand()<.92));
 let unit=arr(n,x=>arr(m,y=>E[x][y]?sigma[x]*tau[y]*(mu[x]*mu[n+y])**(-s):0));
 let cap=unit.map(r=>r.map(v=>v*Aamp)),direct=maxflow(n,m,sigma,tau,cap);
 let altUnit=arr(n,x=>arr(m,y=>q[x][y]*sum(arr(k,z=>XZ[x][z]&&!YZ[y][z]?mu[n+m+z]**(1-(kap+1)*s):0))));
 let erase=arr(n,x=>arr(m,y=>q[x][y]<=Bamp*altUnit[x][y])),altVal=sum(arr(n,x=>sum(arr(m,y=>Math.min(q[x][y],Bamp*altUnit[x][y])))));
 if(direct.val<.25&&altVal<.25){
  let qr=arr(n,x=>arr(m,y=>!direct.U[x]&&!direct.V[y]&&!erase[x][y]?q[x][y]:0)),mass=sum(qr.map(sum));
  check(mass>.5-tol,"intersect actual pair-record cuts");qr=qr.map(r=>r.map(v=>v/mass));
  let sr=qr.map(sum),tr=arr(m,y=>sum(qr.map(r=>r[y]))),directResidual=sum(arr(n,x=>sum(arr(m,y=>E[x][y]?sr[x]*tr[y]*(mu[x]*mu[n+y])**(-s):0))));
  let altResidual=sum(arr(n,x=>sum(arr(m,y=>qr[x][y]*sum(arr(k,z=>XZ[x][z]&&!YZ[y][z]?mu[n+m+z]**(1-(kap+1)*s):0))))));
  check(directResidual<1/Aamp+tol,"normalized surviving direct bill");check(altResidual<1/(2*Bamp)+tol,"normalized weighted alternate bill");residualChecks+=3;bothCold++;
 }
 cutCases++;
 // Eligibility payment on own actual x,y source pair law. Exit requires x-z positive.
 let W=.1,K=Math.min(1,...mu.map(v=>W/v**s)),ex=arr(n,x=>arr(k,z=>XZ[x][z]&&sigma[x]>=mu[x]/4?rand()*mu[x]*mu[n+m+z]/W:0));
 for(let x=0;x<n;x++){let u=sum(ex[x]);if(u>mu[x])ex[x]=ex[x].map(v=>v*mu[x]/u)}
 for(let z=0;z<k;z++){let u=sum(ex.map(r=>r[z]));if(u>mu[n+m+z])for(let x=0;x<n;x++)ex[x][z]*=mu[n+m+z]/u}
 let ealt=0,walt=0,rmass=0,rweighted=0;
 for(let x=0;x<n;x++)for(let y=0;y<m;y++)if(q[x][y]>0){let row=0;for(let z=0;z<k;z++)if(XZ[x][z]&&!YZ[y][z]){let w=ex[x][z]*q[x][y]/sigma[x],v=K*w/4;ealt+=w;walt+=w*mu[n+m+z]**(-kap*s);rmass+=v;rweighted+=v*mu[n+m+z]**(-kap*s);row+=v;
 check(E[x][y]&&XZ[x][z]&&!YZ[y][z],"literal replacement signs");check(v<=q[x][y]*mu[n+m+z]**(1-s)+tol,"kernel unit cap");eligRecords++;eligCaps++}
 check(row<=q[x][y]+tol,"collective source pair");eligCaps++}
 check(Math.abs(rmass-K*ealt/4)<tol&&Math.abs(rweighted-K*walt/4)<tol,"actual eligibility weighted mass");eligCases++;
}
for(let t=0;t<10000;t++){
 let C=2+15*rand(),E=1+40*rand(),s=.001+.025*rand(),age=2+500*rand(),r=1+5*rand(),J=rand()*3,p=2+50*rand();
 let ageZ=Math.max(0,(age-J*Math.log(p)/s)/r)+100*rand();
 check(s*age<=J*Math.log(p)+r*s*ageZ+tol,"offset age condition");
 check(C*E*s*age<=C*E*J*Math.log(p)+C*E*r*s*ageZ+tol,"receiver own age absorption");ageChecks+=2;
}
for(let t=0;t<300;t++){
 // Actual three disjoint banks, full legal signs across them are X-Y+, X-Z+, Y-Z-.
 // Replace internal Z with another actual Z while preserving the original X,Y pair.
 let n=3,N=3*n,s=.02,kappa=2.5,B=2,mu=arr(N,()=>.05+rand()),norm=sum(mu)*2;mu=mu.map(v=>v/norm);
 let P=arr(n,()=>arr(n,()=>arr(n,()=>rand()))),mass=sum(P.flat(2));P=P.map(A=>A.map(B=>B.map(v=>v/mass)));
 let out=arr(n,()=>arr(n,()=>Array(n).fill(0))),factor=arr(n,z=>mu[2*n+z]**(1-(kappa+1)*s)),F=sum(factor),L=Math.max(1,F**-1)*B;
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let old=0;old<n;old++)for(let z=0;z<n;z++)out[x][y][z]+=P[x][y][old]*factor[z]/F;
 for(let mask=1;mask<8;mask++){
 let a=new Map(),orig=new Map(),roles=arr(3,i=>i).filter(i=>mask>>i&1),oldRoles=roles.filter(i=>i!==2);
 const add=(map,key,v)=>map.set(key,(map.get(key)||0)+v);
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++){let r=[x,y,z];add(a,roles.map(i=>r[i]).join(','),out[x][y][z]);add(orig,oldRoles.map(i=>r[i]).join(','),P[x][y][z])}
 for(let [key,v]of a){let tuple=key.split(',').map(Number),oldKey=tuple.filter((_,j)=>roles[j]!==2).join(','),cap=orig.get(oldKey);if(mask&4)cap*=L*factor[tuple[tuple.length-1]];check(v<=cap+tol,"original proper face after actual replacement");projectionChecks++}
 }
 restoreCases++;
}
console.log(JSON.stringify({cutCases,bothCold,residualChecks,eligCases,eligRecords,eligCaps,ageChecks,restoreCases,projectionChecks}));
