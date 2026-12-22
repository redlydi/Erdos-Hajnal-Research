// R69 finite checks: posterior subprior and exact price telescoping on cluster graphs.
let seed=692026;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const ass=x=>{if(!x)throw Error("R69 failed")};
const norm=x=>{let s=x.reduce((a,b)=>a+b);return x.map(a=>a/s)};
let cases=0,edges=0,locals=0,couplings=0;
for(let t=0;t<3000;t++){
 const n=10,m=norm(Array.from({length:n},()=>.001+r())),cells=[[[0],[1,2]],[[3],[4,5]],[[6],[7]]],cl=[0,0,0,1,1,1,2,2,3,3];
 const cs=cells.map(C=>C.map(S=>S.reduce((a,x)=>a+m[x],0))),mass=cs.map(x=>x[0]+x[1]),q=mass.reduce((a,b)=>a+b),bal=cs.reduce((a,x)=>a+Math.min(...x),0);
 const wp=(p,e)=>{let sums=Array(4).fill(0);p.forEach((v,i)=>sums[cl[i]]+=v);let w=sums.reduce((a,b)=>a+b,0);return p.map((v,i)=>v===0?0:e===0?sums[cl[i]]/w:v/sums[cl[i]])};
 const old=[wp(m,0),wp(m,1)];
 const dotlog=(p,A,B)=>p.reduce((z,x,i)=>z+(x>0?x*Math.log(A[i]/B[i]):0),0);
 const tree=(j,pth)=>{
  let H={j,pth};
  if(j===cells.length){
   let nu=m.slice();for(let i=0;i<j;i++){let b=pth[i];for(let z of cells[i][1-b])nu[z]=0;for(let z of cells[i][b])nu[z]*=mass[i]/cs[i][b];}
   let p=nu.map(x=>r()<.08?0:x);H.p=p;H.nu=nu;
  } else {
   H.k=[tree(j+1,[...pth,0]),tree(j+1,[...pth,1])];H.l=cs[j].map(x=>x/mass[j]);H.p=m.map((_,x)=>H.k[0].p[x]*H.l[0]+H.k[1].p[x]*H.l[1]);
  }
  H.w=H.p.reduce((a,b)=>a+b,0);H.W=[wp(H.p,0),wp(H.p,1)];H.G=[dotlog(H.p,H.W[0],old[0]),dotlog(H.p,H.W[1],old[1])];return H;
 };
 const root=tree(0,[]);let budget=0,inc=0,drift=0,expectedMass=0,lost=0,Edisc=0,Lgain=0,R=1-root.w;
 function walk(H,prob){
   if(!H.k){budget+=prob*(H.G[0]+H.G[1]);lost+=prob*H.nu.slice(0,8).reduce((a,v,i)=>a+v-H.p[i],0);return}
   const [U,V]=H.k,i=H.j,c=mass[i],kap=Math.min(H.l[0]*U.w,H.l[1]*V.w);
   for(let b=0;b<2;b++){
     const C=H.k[b],p=H.l[b],S=cells[i][b],M=S.reduce((a,z)=>a+C.p[z],0);
     expectedMass+=prob*p*M;
     for(let e=0;e<2;e++){
       let g=dotlog(C.p,C.W[e],H.W[e]);ass(g>=-1e-10);
       inc+=prob*p*g;
       let dr=S.reduce((a,z)=>a+(C.p[z]>0?C.p[z]*Math.abs(H.W[e][z]/C.W[e][z]-1):0),0);
       ass(dr<=2*Math.max(0,g)+2*Math.sqrt(Math.max(0,g)*M)+1e-10);drift+=prob*p*dr;locals++;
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
 ass(Lgain>=2*bal-2*q*R-lost-1e-9&&Lgain<=4*bal+2*q*R+1e-9);
 ass(Edisc>=2*bal-2*q*R-lost-3*budget-2*Math.sqrt(Math.max(0,budget)*(4*bal+2*q*R))-1e-9);
 cases++;
}
console.log(JSON.stringify({cases,edges,locals,couplings}));