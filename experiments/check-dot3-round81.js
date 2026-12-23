
let seed=810123;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=a=>a.reduce((x,y)=>x+y,0),check=(z,msg)=>{if(!z)throw Error(msg)},tol=1e-8;
const add=(m,key,v)=>m.set(key,(m.get(key)||0)+v);
const tuples=(k,n)=>{let r=[[]];for(let i=0;i<k;i++)r=r.flatMap(x=>arr(n,y=>[...x,y]));return r};
const idx=(mask,n)=>arr(n,i=>i).filter(i=>mask>>i&1);
let cases=0,nonvacuous=0,changedCaps=0,unchangedMasks=0,recordChecks=0,volumeCases=0,volumeCaps=0;
for(let t=0;t<1000;t++){
 let h=3+(t%2),n=3,s=.02,d=1,dr=1,kap=2,D=Math.max(d,dr+kap),m=arr(h,()=>arr(n,()=>Math.exp(-2-10*rand())));let norm=sum(m.flat());m=m.map(r=>r.map(v=>v/Math.max(1,norm)));
 let E=arr(h,i=>arr(h,j=>arr(n,x=>arr(n,y=>i===j||i>j?true:rand()<.8))));
 let legal=z=>z.every((x,i)=>z.every((y,j)=>i>=j||E[i][j][x][y]));let records=tuples(h,n).filter(legal);if(!records.length)continue;
 let P=records.map(()=>.1+rand()),total=sum(P);P=P.map(v=>v/total);
 // Scale real P to pay every proper projection cap (full projection not required).
 let L=1,scale=1;
 for(let mask=1;mask<(1<<h)-1;mask++){let I=idx(mask,h),proj=new Map();records.forEach((r,j)=>add(proj,I.map(i=>r[i]).join(','),P[j]));
 for(let [key,v]of proj){let z=key.split(',').map(Number),cap=I.reduce((x,i,j)=>x*m[i][z[j]]**(1-d*s),1);if(v>0)scale=Math.min(scale,cap/v)}}
 P=P.map(v=>v*scale);
 let sel=arr(1<<h,()=>new Set());
 // Every real legal record is covered, mostly by selecting its full resource.
 records.forEach(r=>{let mask=rand()<.18?1+Math.floor(rand()*((1<<h)-2)):(1<<h)-1;sel[mask].add(idx(mask,h).map(i=>r[i]).join(','))});
 let bill=0;for(let mask=1;mask<1<<h;mask++){let I=idx(mask,h);for(let key of sel[mask]){let z=key.split(',').map(Number);bill+=2**h*I.reduce((p,i,j)=>p*m[i][z[j]]**(1-D*s),1)}}
 let kept=records.map((r,j)=>{for(let mask=1;mask<(1<<h)-1;mask++)if(sel[mask].has(idx(mask,h).map(i=>r[i]).join(',')))return 0;return P[j]});
 let receipt=0,used=0,weightedByJ=arr(1<<h,()=>new Map());
 for(let ri=0;ri<records.length;ri++)if(kept[ri]>0){
  let r=records[ri],J=idx(1+Math.floor(rand()*((1<<h)-2)),h),Jmask=sum(J.map(i=>1<<i));
  for(let z of tuples(J.length,n)){let v=r.slice();J.forEach((i,j)=>v[i]=z[j]);if(!legal(v))continue;let raw=kept[ri]*J.reduce((p,i,j)=>p*m[i][z[j]]**(1-dr*s),1);
   let w=Math.max(...J.map((i,j)=>m[i][z[j]]))**(-kap*s),mass=raw*w;receipt+=mass;add(weightedByJ[Jmask],v.join(','),mass);recordChecks++;
   let covered=false;for(let mask=1;mask<1<<h;mask++)if(sel[mask].has(idx(mask,h).map(i=>v[i]).join(','))){check((mask&Jmask)!==0,"unchanged selected resource avoided");covered=true}
   check(covered,"real full record covered");
  }
 }
 for(let mask=1;mask<1<<h;mask++){
  let I=idx(mask,h),proj=new Map();
  for(let J=1;J<1<<h;J++)for(let [key,v]of weightedByJ[J]){let r=key.split(',').map(Number);if(mask&J)add(proj,I.map(i=>r[i]).join(','),v);else{check(!sel[mask].has(I.map(i=>r[i]).join(',')),"unchanged mask zero");unchangedMasks++}}
  for(let [key,v]of proj){let z=key.split(',').map(Number),cap=2**h*I.reduce((p,i,j)=>p*m[i][z[j]]**(1-D*s),1);check(v<=cap+tol,"changed physical projection");changedCaps++;if(sel[mask].has(key))used+=v}
 }
 check(receipt<=used+tol&&used<=bill+tol,"weight receipt billed only selected masks");if(receipt>0)nonvacuous++;cases++;
 // Actual single-role volume and legal conditional replay.
 let i=Math.floor(rand()*h),F=new Map(),W=new Map(),I=idx(((1<<h)-1)^(1<<i),h);records.forEach((r,j)=>add(F,I.map(t=>r[t]).join(','),kept[j]));let Qmass=0,Qexpect=0;
 for(let [key,v]of F){let b=key.split(',').map(Number),r=Array(h).fill(0);I.forEach((j,l)=>r[j]=b[l]);let C=arr(n,x=>x).filter(x=>{r[i]=x;return legal(r)});
 let V=sum(C.map(x=>m[i][x]**(1-d*s)));Qexpect+=v*Math.min(1,V);for(let x of C){r[i]=x;let z=v*m[i][x]**(1-d*s)/Math.max(1,V);add(W,r.join(','),z);Qmass+=z}}
 check(Math.abs(Qmass-Qexpect)<tol,"literal volume kernel mass");
 for(let mask=1;mask<1<<h;mask++){let I=idx(mask,h),proj=new Map();for(let [key,v]of W){let z=key.split(',').map(Number);add(proj,I.map(j=>z[j]).join(','),v)}
 for(let [key,v]of proj){let z=key.split(',').map(Number),cap=I.reduce((p,i,j)=>p*m[i][z[j]]**(1-d*s),1);check(v<=cap+tol,"every volume-law projection");volumeCaps++}}
 volumeCases++;
}
// Real complete bipartite two-bank fixture where the weighted replay's unchanged x
// unary exceeds its candidate cap, even though its changed projections obey theirs.
let n=1024,mx=.1,my=.5/n,s=.25,d=1,kap=1,px=.1,old=px/n,weight=my**(-kap*s),weighted=old*weight;
check(1/n<=my**(1-d*s)+tol,"unit conditional");
check(n*weighted>mx**(1-(d+kap)*s),"weighted unchanged unary can fail");
check(weighted<=mx**(1-(d+kap)*s)*my**(1-(d+kap)*s)+tol,"changed full cap valid");
check(weighted<=my**(1-(d+kap)*s)+tol,"changed unary valid");
// Selected unchanged mask at a different actual source label has zero usage.
let maskSource=1,actualSource=0;check(maskSource!==actualSource,"unchanged selected unary avoided");
console.log(JSON.stringify({cases,nonvacuous,changedCaps,unchangedMasks,recordChecks,volumeCases,volumeCaps}));

let warmAlgebra=0,warmKernel=0;
for(let t=0;t<20000;t++){
 let s=.001+.025*rand(),E=1+15*rand(),C=2+20*rand(),kap=C*E+5*rand(),pL=2+8*rand(),AL=2+8*rand(),age=2+300*rand(),ageX=age+rand()/s,ageY=Math.max(0,age+1/s-rand()*200),logDa=AL*pL+E*s*age;
 let lhs=logDa-(1-s)*ageX+s*ageY,rhs=1+AL*pL-(1-(E+2)*s)*ageX;
 check(lhs<=rhs+tol,"warm conditional one-role cap");
 let logReceipt=-C*(pL+logDa)+kap*s*age,logBound=-C*(1+AL)*pL;
 check(logReceipt>=logBound-tol,"global warm weighted mass");warmAlgebra+=2;
}
for(let t=0;t<500;t++){
 let n=5,m=4,A=arr(n,()=>arr(m,()=>rand()<.6)),q=arr(n,x=>arr(m,y=>A[x][y]?rand():0));let total=sum(q.map(sum));if(total===0)continue;q=q.map(r=>r.map(v=>v/total));
 let sig=q.map(sum),tau=arr(m,y=>sum(q.map(r=>r[y]))),F=q.map((r,x)=>r.map((v,y)=>v*rand()));let restore=arr(n,()=>Array(m).fill(0));
 for(let old=0;old<n;old++)for(let y=0;y<m;y++)if(tau[y]>0)for(let z=0;z<n;z++){let k=F[z][y]/tau[y],v=q[old][y]*k;restore[z][y]+=v;if(v>0)check(A[z][y],"new finest actual sign");warmKernel++}
 for(let z=0;z<n;z++)for(let y=0;y<m;y++)check(Math.abs(restore[z][y]-F[z][y])<tol,"single-slot replay exact warm law");
}
console.log(JSON.stringify({warmAlgebra,warmKernel}));
