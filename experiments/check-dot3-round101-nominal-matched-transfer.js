// R101 audited finite nominal-packet matching/cap transfer, not hard optimizer existence.
let seed=101;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
const assert=(x,s)=>{if(!x)throw Error(s)};
let cases=0,pairs=0,actualAssemblies=0,cutChecks=0,infoChecks=0,nominalChecks=0,klChecks=0;
function flow(n,X,Y,adj,left,right,arc){
 const N=n+2,s=n,t=n+1,res=Array.from({length:N},()=>Array(N).fill(0));
 for(const x of X)res[s][x]=left[x];for(const y of Y)res[y][t]=right[y];
 for(const x of X)for(const y of Y)if(adj(x,y))res[x][y]=arc(x,y);
 const initial=res.map(r=>r.slice());let mass=0;
 for(let step=0;step<1000;step++){
  let prev=Array(N).fill(-1),Q=[s];prev[s]=s;for(let i=0;i<Q.length&&prev[t]<0;i++)for(let v=0;v<N;v++)if(prev[v]<0&&res[Q[i]][v]>1e-12){prev[v]=Q[i];Q.push(v)}
  if(prev[t]<0)break;let d=Infinity;for(let v=t;v!==s;v=prev[v])d=Math.min(d,res[prev[v]][v]);for(let v=t;v!==s;v=prev[v]){res[prev[v]][v]-=d;res[v][prev[v]]+=d}mass+=d;
 }
 return {mass,d:(x,y)=>Math.max(0,initial[x][y]-res[x][y])};
}
for(let it=0;it<1100;it++){
 const n=7,full=127,X0=7,Y0=24,E0=96, e=it%2;
 const A=Array.from({length:n},()=>Array(n).fill(0));for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)A[x][y]=A[y][x]=+(rnd()<.53);
 const members=S=>Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
 const cross=(x,y)=>!!((X0>>x&1)&&(Y0>>y&1)||(Y0>>x&1)&&(X0>>y&1));
 const hom=(S,nom)=>{for(let x of members(S))for(let y of members(S))if(x<y&&A[x][y]===e&&!(nom&&cross(x,y)))return false;return true};
 let maxN=0,maxO=0,nom=[];for(let S=1;S<=full;S++){let k=members(S).length;if(hom(S,false))maxO=Math.max(maxO,k);if(hom(S,true)){if(k>maxN){maxN=k;nom=[]}if(k===maxN)nom.push(S)}}
 if(maxN<=maxO)continue;
 let probs=nom.map(()=>.02+rnd()),total=probs.reduce((s,v)=>s+v);probs=probs.map(v=>v/total);
 let a=Array(n).fill(1/maxN),w=Array(n).fill(1/maxO);
 // Occasionally replace uniform old weights by random real feasible weights, no log-optimum claim.
 if(it%3===0){w=w.map(v=>.05+rnd());let cap=0;for(let S=1;S<=full;S++)if(hom(S,false))cap=Math.max(cap,members(S).reduce((s,x)=>s+w[x],0));w=w.map(v=>v/cap)}
 let m=Array(n).fill(0);nom.forEach((S,i)=>members(S).forEach(x=>m[x]+=probs[i]*a[x]));
 const X=members(X0).filter(x=>m[x]>0),Y=members(Y0).filter(x=>m[x]>0);if(!X.length||!Y.length)continue;
 let Delta=m.reduce((s,v,x)=>s+v*Math.log(w[x]/a[x]),0);if(Delta<=1e-6)continue;
 let R=Math.max(1,4/(Math.E*Delta)),clips=w.map((v,x)=>Math.min(1,R*a[x]/v));for(let x of members(E0))clips[x]=1;
 const sx=X.reduce((s,x)=>s+m[x],0),sy=Y.reduce((s,y)=>s+m[y],0),sig=m.map((v,x)=>X.includes(x)?v/sx:0),tau=m.map((v,y)=>Y.includes(y)?v/sy:0);
 let contexts=new Map();nom.forEach((S,i)=>{let C=S&E0;if(!contexts.has(C))contexts.set(C,{p:0,x:new Map(),y:new Map()});let o=contexts.get(C);o.p+=probs[i];for(let [M,I] of [[o.x,S&X0],[o.y,S&Y0]])M.set(I,(M.get(I)||0)+probs[i])});
 let match=[],g=0,oldWeight=0,Hint=0,G=Array.from({length:n},()=>Array(n).fill(0));
 for(let [C,o] of contexts){let bx=Array(n).fill(0),by=Array(n).fill(0),F=Array.from({length:n},()=>Array(n).fill(0));
  for(let [I,p] of o.x)for(let x of members(I))bx[x]+=p/o.p*clips[x]*w[x];
  for(let [I,p] of o.y)for(let y of members(I))by[y]+=p/o.p*clips[y]*w[y];
  for(let [I,p] of o.x)for(let [J,r] of o.y){let K=I|J|C;assert(hom(K,true)&&members(K).length===maxN,"nominal recombination");nominalChecks++;
    let S=I|J;for(let U=S;;U=(U-1)&S){let prob=p*r/o.p;for(let z of members(S))prob*=U>>z&1?clips[z]:1-clips[z];if(prob>1e-16){
      let XX=members(U&X0),YY=members(U&Y0),f=flow(n,XX,YY,(x,y)=>A[x][y]===e,w,w,()=>2);
      let weight=members(U|C).reduce((s,z)=>s+w[z],0);assert(f.mass>=weight-1-1e-9,"actual cover gain");oldWeight+=prob*weight;
      for(let x of XX)for(let y of YY)F[x][y]+=prob*f.d(x,y);actualAssemblies++;
    }if(!U)break;}
  }
  for(let x of X)for(let y of Y){assert(F[x][y]<=o.p*bx[x]*by[y]/Math.max(w[x],w[y])+1e-9,"conditional arc bound");pairs++;
   G[x][y]+=o.p*bx[x]*by[y]/(R*R*sig[x]*tau[y]);g+=F[x][y];if(F[x][y]>0)match.push({C,x,y,v:F[x][y],rx:bx[x]/(R*sig[x]),ry:by[y]/(R*tau[y])});
  }
 }
 const clipLoss=m.reduce((s,v,z)=>s+(((X0|Y0)>>z&1)?v*Math.max(0,Math.log(w[z]/(a[z]*R))):0),0);
 assert(g>=Math.exp(Delta-clipLoss)-1-1e-9,"mass gain");
 const nat=flow(n,X,Y,(x,y)=>A[x][y]===e,sig,tau,(x,y)=>sig[x]*tau[y]/Math.max(w[x],w[y])).mass;cutChecks++;
 let cov=match.reduce((s,r)=>s+r.v*Math.min(1,1/G[r.x][r.y]),0)/(R*R),harm=match.reduce((s,r)=>s+r.v/(1+Math.min(r.rx,r.ry)),0)/(2*R*R);
 assert(nat>=Math.max(cov,harm)-1e-9,"native transfer");
 if(g>1e-10){
  const ec=match.reduce((s,r)=>s+r.v*Math.max(0,Math.log(G[r.x][r.y])),0)/g;
  const em=match.reduce((s,r)=>s+r.v*Math.max(0,Math.log(Math.min(r.rx,r.ry))),0)/g;
  assert(cov>=g*Math.exp(-ec)/(R*R)-1e-9&&harm>=g*Math.exp(-em)/(4*R*R)-1e-9,"information moment");infoChecks++;
  const px=new Map(),py=new Map(),pc=new Map(),mxy=new Map(),mcx=new Map(),mcy=new Map(),add=(M,k,v)=>M.set(k,(M.get(k)||0)+v);
  for(const z of match){let v=z.v/g;add(px,z.x,v);add(py,z.y,v);add(pc,z.C,v);add(mxy,z.x+","+z.y,v);add(mcx,z.C+","+z.x,v);add(mcy,z.C+","+z.y,v);}
  const info=(M,A,B)=>Array.from(M.entries()).reduce((s,[key,v])=>{let [x,y]=key.split(",").map(Number);return s+v*Math.log(v/(A.get(x)*B.get(y)))},0);
  const ixy=info(mxy,px,py),icx=info(mcx,pc,px),icy=info(mcy,pc,py);
  for(let L of [1,2,4,8]){
   let ep=Math.min(1,R*R*L*nat/g),ee=Math.min(1,2*R*R*(1+L)*nat/g);
   assert(ixy+1e-9>=(1-ep)*Math.log(L)-ep*Math.log(R*R)+2*Math.log(g)-Math.log(2),"pair KL");
   let lower=(1-ee)*Math.log(L)-ee*Math.log(R)+2*Math.log(g)-Math.log(2);
   assert(icx+1e-9>=lower&&icy+1e-9>=lower,"external KL");klChecks+=3;
  }
 }
 cases++;
}
let dispersionChecks=0,dispPairChecks=0,dispReceipts=0;
for(let it=0;it<800;it++){
 let n=7,e=it%2,X=7,Y=24,E=96,full=127,A=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)A[x][y]=A[y][x]=+(rnd()<.5);
 const mem=S=>Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
 const hom=S=>{for(let x of mem(S))for(let y of mem(S))if(x<y&&A[x][y]===e)return false;return true};
 let k=0,pack=[];for(let S=1;S<=full;S++)if(hom(S)){let c=mem(S).length;if(c>k){k=c;pack=[]}if(c===k)pack.push(S)}
 let w=Array(n).fill(1/k),pr=pack.map(()=>.01+rnd()),total=pr.reduce((s,v)=>s+v);pr=pr.map(v=>v/total);
 let by=new Map();pack.forEach((S,i)=>{let C=S&E;if(!by.has(C))by.set(C,[]);by.get(C).push([S,pr[i]])});
 let d=0,g=0;
 for(let [C,ar] of by){let p=ar.reduce((s,[_S,v])=>s+v,0),bX=Array(n).fill(0),bY=Array(n).fill(0),F=Array.from({length:n},()=>Array(n).fill(0));
  for(let [S,v] of ar){for(let x of mem(S&X))bX[x]+=v/p*w[x];for(let y of mem(S&Y))bY[y]+=v/p*w[y]}
  for(let [I,v] of ar)for(let [J,r] of ar){let ai=mem(I&X).length/k,aj=mem(J&X).length/k,xx=mem((ai>=aj?I:J)&X),yy=mem((ai>=aj?J:I)&Y),f=flow(n,xx,yy,(x,y)=>A[x][y]===e,w,w,()=>2);
   d+=v*r/p*Math.abs(ai-aj);g+=v*r/p*f.mass/2;for(let x of xx)for(let y of yy)F[x][y]+=v*r/p*f.d(x,y)/2;}
  for(let x of mem(X))for(let y of mem(Y)){assert(F[x][y]<=p*bX[x]*bY[y]/Math.max(w[x],w[y])+1e-10,"dispersion pair cap");dispPairChecks++;}
 }
 assert(g>=d/2-1e-10,"dispersion matching");dispersionChecks++;if(d>1e-8)dispReceipts++;
}
const report=JSON.stringify({cases,pairs,actualAssemblies,cutChecks,infoChecks,nominalChecks,klChecks,dispersionChecks,dispPairChecks,dispReceipts});if(typeof console!=="undefined")console.log(report);report;