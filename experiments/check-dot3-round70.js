// R70 finite checks: posterior subprior and exact price telescoping on cluster graphs.
let seed=702026;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const ass=x=>{if(!x)throw Error("R70 failed")};
const norm=x=>{let s=x.reduce((a,b)=>a+b);return x.map(a=>a/s)};
let cases=0,edges=0,locals=0,couplings=0;
for(let t=0;t<3000;t++){
 const n=10,m=norm(Array.from({length:n},()=>Math.exp(-60*r()))),cells=[[[0],[1,2]],[[3],[4,5]],[[6],[7]]],cl=[0,0,0,1,1,1,2,2,3,3];
 const cs=cells.map(C=>C.map(S=>S.reduce((a,x)=>a+m[x],0))),mass=cs.map(x=>x[0]+x[1]),q=mass.reduce((a,b)=>a+b),bal=cs.reduce((a,x)=>a+Math.min(...x),0);
 const wp=(p,e)=>{let sums=Array(4).fill(0);p.forEach((v,i)=>sums[cl[i]]+=v);let w=sums.reduce((a,b)=>a+b,0);return p.map((v,i)=>v===0?0:e===0?sums[cl[i]]/w:v/sums[cl[i]])};
 const old=[wp(m,0),wp(m,1)];
 const dotlog=(p,A,B)=>p.reduce((z,x,i)=>z+(x>0?x*Math.log(A[i]/B[i]):0),0);
 const tree=(j,pth)=>{
  let H={j,pth};
  if(j===cells.length){
   let nu=m.slice();for(let i=0;i<j;i++){let b=pth[i];for(let z of cells[i][1-b])nu[z]=0;for(let z of cells[i][b])nu[z]*=2;}
   let p=nu.map(x=>r()<.08?0:x);H.p=p;H.nu=nu;
  } else {
   H.k=[tree(j+1,[...pth,0]),tree(j+1,[...pth,1])];H.l=[.5,.5];H.p=m.map((_,x)=>H.k[0].p[x]*H.l[0]+H.k[1].p[x]*H.l[1]);
  }
  H.w=H.p.reduce((a,b)=>a+b,0);H.W=[wp(H.p,0),wp(H.p,1)];H.G=[dotlog(H.p,H.W[0],old[0]),dotlog(H.p,H.W[1],old[1])];return H;
 };
 const root=tree(0,[]);let budget=0,inc=0,drift=0,expectedMass=0,lost=0,Edisc=0,Lgain=0,R=0,entropy=0,variance=0,markloss=0;
 function walk(H,prob){
   if(!H.k){let w0=H.nu.reduce((a,b)=>a+b,0);R+=prob*Math.abs(H.w-1);variance+=prob*(w0-1)**2;entropy+=prob*H.nu.reduce((a,x,i)=>a+(x>0?x*Math.log(x/m[i]):0),0);budget+=prob*(H.G[0]+H.G[1]);lost+=prob*H.nu.slice(0,8).reduce((a,v,i)=>a+v-H.p[i],0);return}
   const [U,V]=H.k,i=H.j,c=mass[i],kap=Math.min(H.l[0]*U.w,H.l[1]*V.w);
   for(let b=0;b<2;b++){
     const C=H.k[b],p=H.l[b],S=cells[i][b],M=S.reduce((a,z)=>a+C.p[z],0);
     expectedMass+=prob*p*M;
     for(let e=0;e<2;e++){
       let g=dotlog(C.p,C.W[e],H.W[e]);ass(g>=-1e-10);
       inc+=prob*p*g;
       let dr=S.reduce((a,z)=>a+(C.p[z]>0?C.p[z]*Math.abs(H.W[e][z]/C.W[e][z]-1):0),0);
       ass(dr<=2*Math.max(0,g)+2*Math.sqrt((Math.max(0,g)+1e-14)*M)+1e-10);drift+=prob*p*dr;locals++;
     }
     edges++;
     walk(C,prob*p);
   }
   if(kap>0){
     const law=C=>Array.from({length:4},(_,j)=>{let S=cl.map((v,x)=>v===j&&C.p[x]>0?x:-1).filter(x=>x>=0);return {S,p:S.reduce((a,x)=>a+C.p[x],0)/C.w}});
     const A=law(U),B=law(V),O=cl.map((_,x)=>x).filter(x=>!cells[i].flat().includes(x));
     let d=0,g0=0,g1=0,f0=0,f1=0;
     for(let u of A)for(let v of B){
       let P=u.p*v.p;if(P===0)continue;
       let diff=O.filter(x=>u.S.includes(x)!==v.S.includes(x)).reduce((a,x)=>a+H.W[1][x],0),
          m0=u.S.filter(x=>cells[i][0].includes(x)).reduce((a,x)=>a+H.W[1][x],0),m1=v.S.filter(x=>cells[i][1].includes(x)).reduce((a,x)=>a+H.W[1][x],0),
          z0=1-u.S.reduce((a,x)=>a+H.W[1][x],0),z1=1-v.S.reduce((a,x)=>a+H.W[1][x],0);
       ass(diff>=m0+m1-z0-z1-1e-10);d+=P*diff;couplings++;
     }
     Edisc+=prob*kap*d;
     Lgain+=prob*kap*(cells[i][0].reduce((a,x)=>a+U.p[x],0)/U.w+cells[i][1].reduce((a,x)=>a+V.p[x],0)/V.w);
   }
 }
 walk(root,1);ass(Math.abs(budget-root.G[0]-root.G[1]-inc)<1e-9);ass(Math.abs(expectedMass-(q-lost))<1e-9);
 ass(drift<=2*Math.max(0,inc)+2*Math.sqrt(Math.max(0,inc)*2*q)+1e-9);
 ass(Math.abs(entropy-q*Math.log(2))<1e-9);ass(variance<=Math.max(...mass)*q+1e-9);ass(Lgain>=q-lost-4*q*R-1e-9&&Lgain<=q-lost+1e-9);
 ass(Edisc>=q-lost-4*q*R-3*budget-2*Math.sqrt(Math.max(0,budget)*q)-1e-9);
 cases++;
}
console.log(JSON.stringify({cases,edges,locals,couplings}));
let rows=0,score=0,trimTests=0;
for(let t=0;t<3000;t++){
 const n=9,m=norm(Array.from({length:n},()=>Math.exp(-40*r()))),pi=norm(Array.from({length:n},()=>.001+r())),cells=[[[0],[1,2,3]],[[4,5],[6]],[[7],[8]]];
 const G=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)G[i][j]=G[j][i]=+(r()<.4);
 const c=cells.map(C=>C.flat().reduce((a,x)=>a+m[x],0)),a=Math.max(...c),q=c.reduce((a,b)=>a+b,0);
 const y=Math.max(...m,...G.map(row=>row.reduce((a,b,j)=>a+b*m[j],0))),d=.001+r()*.3,beta=d>=q?0:Math.exp(-d*d/(8*a*(Math.min(q,y)+d)));
 let E=m.map(()=>0),rem=m.map(()=>0),J=0,V=0,Arem=0,Rrem=0,mean=0,var0=0,abs=0;
 for(let mask=0;mask<8;mask++){
  let prob=1/8,nu=m.map(()=>0);
  for(let j=0;j<cells.length;j++)for(let x of cells[j][(mask>>j)&1])nu[x]=2*m[x];
  let w0=nu.reduce((a,b)=>a+b,0);mean+=prob*w0;var0+=prob*(w0-1)**2;
  J+=prob*nu.reduce((z,x,i)=>z+(x>0?x*Math.log(x/m[i]):0),0);
  V+=prob*nu.reduce((z,x,i)=>z+x*pi[i]/m[i],0);
  let kept=nu.map((x,i)=>x>0&&G[i].reduce((z,b,j)=>z+b*nu[j],0)<=y+2*a+d);
  const w=nu.reduce((z,p,i)=>z+(kept[i]?p:0),0);abs+=prob*Math.abs(w-1);
  for(let i=0;i<n;i++){
   E[i]+=prob*nu[i];
   if(!kept[i]){rem[i]+=prob*nu[i];Rrem+=prob*nu[i];Arem+=prob*nu[i]*pi[i]/m[i];}
   else ass(G[i].reduce((z,b,j)=>z+(kept[j]?b*nu[j]:0),0)/w<=(y+2*a+d)/w+1e-10);
   rows++;
  }
  if(w>0){
   const s=.01+.1*r(),xi=.01+.1*r(),eta=.01*r(),gain=.1*r(),loguv=m.map((x,i)=>eta+xi*Math.log(y)-xi+s*Math.log(x)+xi*pi[i]/x);
   const lhs=nu.reduce((z,p,i)=>z+(kept[i]?p*(-s*Math.log(p/w)+loguv[i]):0),0)-xi*w*Math.log((y+2*a+d)/w)+w*gain;
   const Er=nu.reduce((z,p,i)=>z+(kept[i]?p*Math.log(p/m[i]):0),0),Vr=nu.reduce((z,p,i)=>z+(kept[i]?p*pi[i]/m[i]:0),0);
   const rhs=w*eta-s*Er+(s+xi)*w*Math.log(w)+xi*(Vr-w)-xi*w*Math.log1p((2*a+d)/y)+w*gain;
   ass(Math.abs(lhs-rhs)<1e-9);ass(w*Math.log(w)>=w-1-1e-10);score++;
  }
 }
 ass(Math.abs(J-q*Math.log(2))<1e-9&&Math.abs(V-1)<1e-9&&Math.abs(mean-1)<1e-9);ass(var0<=a*q+1e-9&&abs<=Math.sqrt(a*q)+Rrem+1e-9);ass(Rrem<=beta+1e-9&&Arem<=beta+1e-9);
 for(let i=0;i<n;i++){ass(Math.abs(E[i]-m[i])<1e-9&&rem[i]<=beta*m[i]+1e-9);trimTests++;}
}
console.log(JSON.stringify({rows,score,trimTests}));