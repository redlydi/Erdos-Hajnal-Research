
let seed=800123;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=a=>a.reduce((x,y)=>x+y,0),check=(z,msg)=>{if(!z)throw Error(msg)},tol=1e-8;
const add=(m,key,v)=>m.set(key,(m.get(key)||0)+v);
const tuples=(k,n)=>{let r=[[]];for(let i=0;i<k;i++)r=r.flatMap(x=>arr(n,y=>[...x,y]));return r};
const idx=(mask,n)=>arr(n,i=>i).filter(i=>mask>>i&1);
let weightCases=0,weightCaps=0,rowCases=0,actualLP=0,LPchecks=0,restoreCases=0,projectionChecks=0,lockChecks=0,productChecks=0;
// A small packing simplex for nonnegative constraints, feasible zero solution.
function pack(A,b){
 let m=b.length,n=A[0]?.length||0;if(!n)return 0;
 let T=arr(m+1,i=>arr(n+m+1,j=>i===m?(j<n?-1:0):j<n?A[i][j]:j===n+m?b[i]:j-n===i?1:0));
 for(let step=0;step<10000;step++){
  let col=T[m].findIndex((v,j)=>j<n+m&&v<-1e-12);if(col<0)return T[m][n+m];
  let r=-1,ratio=Infinity;for(let i=0;i<m;i++)if(T[i][col]>1e-12){let v=T[i][n+m]/T[i][col];if(v<ratio-1e-12){r=i;ratio=v}}
  if(r<0)throw Error("unbounded packing");let z=T[r][col];T[r]=T[r].map(v=>v/z);for(let i=0;i<=m;i++)if(i!==r){let q=T[i][col];T[i]=T[i].map((v,j)=>v-q*T[r][j])}
 }throw Error("simplex iterations");
}
for(let t=0;t<1000;t++){
 let k=2+Math.floor(rand()*3),n=3,s=.005+.035*rand(),d=.5+2*rand(),kap=.5+3*rand(),m=arr(k,()=>arr(n,()=>Math.exp(-5-50*rand()))),rec=tuples(k,n).filter(()=>rand()<.6);
 let weights=rec.map(z=>z.reduce((v,j,i)=>v*m[i][j]**(1-d*s),1)*rand());
 // Product sublaw on all labels: sum m^(1-ds) <=1 per coordinate on this fixture,
 // so all its nonempty projections are <= the product.
 for(let i=0;i<k;i++)check(sum(m[i].map(v=>v**(1-d*s)))<=1+tol,"product cap fixture");
 for(let mask=1;mask<1<<k;mask++){
  let I=idx(mask,k),P=new Map(),W=new Map();
  rec.forEach((z,r)=>{let key=I.map(i=>z[i]).join(','),w=Math.max(...z.map((j,i)=>m[i][j]))**(-kap*s);add(P,key,weights[r]);add(W,key,weights[r]*w)});
  for(let [key,v]of W){let z=key.split(',').map(Number),cap=I.reduce((p,i,j)=>p*m[i][z[j]]**(1-(d+kap)*s),1),unit=I.reduce((p,i,j)=>p*m[i][z[j]]**(1-d*s),1);check(v<=cap+tol&&P.get(key)<=unit+tol,"coarsest weighting all projections");weightCaps++}
 }weightCases++;
}
for(let t=0;t<800;t++){
 let n=3,k=2,s=.02,d=1,kap=2,roles=tuples(k,n),m=arr(k,()=>arr(n,()=>.01+.1*rand())),records=roles.filter(()=>rand()<.55);
 let A=[],b=[];
 for(let mask=1;mask<1<<k;mask++){let I=idx(mask,k);for(let z of tuples(I.length,n)){A.push(records.map(r=>I.every((i,j)=>r[i]===z[j])?1:0));b.push(I.reduce((p,i,j)=>p*m[i][z[j]]**(1-(d+kap)*s),1))}}
 let V=pack(A,b);actualLP++;
 // The full capacity is finite and <= every singleton cap sum.
 for(let i=0;i<k;i++){check(V<=sum(m[i].map(v=>v**(1-(d+kap)*s)))+tol,"actual conditional projection LP");LPchecks++}
 // A synthetic genuine weighted unit law must fit that same conditional packing.
 let raw=records.map(z=>z.reduce((p,j,i)=>p*m[i][j]**(1-d*s),1)*.5);
 let weighted=raw.map((v,r)=>v*Math.max(...records[r].map((j,i)=>m[i][j]))**(-kap*s));
 for(let i=0;i<A.length;i++){check(sum(weighted.map((v,j)=>A[i][j]*v))<=b[i]+tol,"weighted real LP feasible");LPchecks++}
 check(sum(weighted)<=V+tol,"weighted receipt bounded by capacity");LPchecks++;
}
for(let t=0;t<1200;t++){
 let n=12,q=arr(n,()=>rand()),norm=sum(q);q=q.map(v=>v/norm);let V=arr(n,()=>rand()*.1),S=1+rand()*2,M=sum(q.map((v,i)=>v*Math.min(1,S*V[i])));
 let keep=arr(n,i=>S*V[i]<1),altRemoved=sum(q.filter((_,i)=>!keep[i]));
 if(M<.25){check(altRemoved<.25+tol,"row cap paid cut");let residual=sum(q.map((v,i)=>keep[i]?v*V[i]:0));check(residual<1/(4*S)+tol,"row unit residual");
 // intersect a genuine second unary-cut-induced record deletion (simulated by a set of rows of mass <1/4).
 let lost=0,other=arr(n,i=>{if(rand()<.15&&lost+q[i]<.24){lost+=q[i];return false}return true});
 let mass=sum(q.filter((_,i)=>other[i]&&keep[i]));check(mass>.5-tol,"intersect actual record trims");let bound=sum(q.map((v,i)=>other[i]&&keep[i]?v/mass*V[i]:0));check(bound<1/(2*S)+tol,"normalized weighted receipt obstruction");LPchecks+=4
 }rowCases++;
}
for(let t=0;t<400;t++){
 // Four-role old full record, with two internal slots jointly replaced on their own banks.
 let h=4,n=2,J=[2,3],rec=tuples(h,n),P=rec.map(()=>.1+rand()),total=sum(P);P=P.map(v=>v/total);
 let m=arr(h,()=>arr(n,()=>Math.exp(-3-12*rand()))),s=.02,d=.5,kappa=2,B=4,rep=tuples(2,n),output=new Map();
 for(let i=0;i<rec.length;i++){let r=rec[i];for(let z of rep){let c=z.reduce((v,j,i)=>v*m[J[i]][j]**(1-(d+kappa)*s),1);let newRec=[r[0],r[1],...z];add(output,newRec.join(','),P[i]*c)}}
 for(let mask=1;mask<1<<h;mask++){
 let I=idx(mask,h),S=I.filter(i=>J.includes(i)),U=I.filter(i=>!J.includes(i)),old=new Map(),out=new Map();
 rec.forEach((z,i)=>add(old,U.map(j=>z[j]).join(','),P[i]));
 for(let [key,v]of output){let z=key.split(',').map(Number);add(out,I.map(j=>z[j]).join(','),v)}
 for(let [key,v]of out){let z=key.split(',').map(Number),ret=U.map(i=>z[I.indexOf(i)]).join(','),cap=old.get(ret)*S.reduce((a,i)=>a*m[i][z[I.indexOf(i)]]**(1-(d+kappa)*s),1);
 check(v<=cap+tol,"all actual batch projection restoration");projectionChecks++}
 }restoreCases++;
}
for(let n=2;n<100;n++){
 const E=(a,b)=>(a===0&&b===0)||(a>0&&b>0);
 check(arr(n,i=>i).filter(a=>E(a,0)).length===1&&arr(n,i=>i).filter(b=>E(0,b)).length===1,"single replacement lock");
 check(arr(n-1,i=>i+1).every(a=>arr(n-1,i=>i+1).every(b=>E(a,b))),"actual joint replacements");lockChecks+=3
}
for(let t=0;t<5000;t++){
 let logp=3+10*rand(),s=.001+.02*rand(),d=1,kap=.5+3*rand(),ageA=logp*1000/s,ageB=2*ageA/(kap*s)+10,logg=-(1-d*s)*ageA-Math.log(4);
 check(logg+kap*s*(ageA+ageB)>0,"product weighted receipt huge");
 check(logg+kap*s*ageA<-50*logp,"coarsest receipt tiny");
 check(100*logp-(1-5*s)*ageA<-50*logp,"coarse singleton obstructs output");productChecks+=3;
}
console.log(JSON.stringify({weightCases,weightCaps,actualLP,rowCases,LPchecks,restoreCases,projectionChecks,lockChecks,productChecks}));

let keptCases=0,keptChecks=0;
for(let t=0;t<400;t++){
 let h=4,n=2,J=arr(h,i=>i).filter(i=>rand()<.6);if(J.length===0||J.length===h)J=[0,2];
 let rec=tuples(h,n),P=rec.map(()=>.1+rand()),total=sum(P);P=P.map(v=>v/total);
 let m=arr(h,()=>arr(n,()=>Math.exp(-3-35*rand()))),s=.02,kappa=2,d=1,rep=tuples(J.length,n),output=new Map();
 for(let i=0;i<rec.length;i++){let r=rec[i];for(let z of rep){let c=z.reduce((v,j,i)=>v*m[J[i]][j]**(1-(d+kappa)*s),1),newRec=r.slice();J.forEach((j,i)=>newRec[j]=z[i]);add(output,newRec.join(','),P[i]*c)}}
 for(let mask=1;mask<1<<h;mask++){
 let I=idx(mask,h),S=I.filter(i=>J.includes(i)),U=I.filter(i=>!J.includes(i)),old=new Map(),out=new Map();
 rec.forEach((z,i)=>add(old,U.map(j=>z[j]).join(','),P[i]));
 for(let [key,v]of output){let z=key.split(',').map(Number);add(out,I.map(j=>z[j]).join(','),v)}
 for(let [key,v]of out){let z=key.split(',').map(Number),ret=U.map(i=>z[I.indexOf(i)]).join(','),cap=old.get(ret)*S.reduce((a,i)=>a*m[i][z[I.indexOf(i)]]**(1-(d+kappa)*s),1);
 check(v<=cap+tol,"kept-face replay after removing old bookkeeping pair coordinates");keptChecks++}
 }keptCases++;
}
console.log(JSON.stringify({keptCases,keptChecks}));
