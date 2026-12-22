// R66 audit: exact algebra and finite packet entropy optimization.
// Graphs/weights here are test data, not hard optimizer examples.
let seed=662026;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const ass=x=>{if(!x)throw Error("R66 failed")};
const norm=a=>{let s=a.reduce((x,y)=>x+y,0);return a.map(x=>x/s)};
let entropyChecks=0,localChecks=0,stationaryChecks=0,dualChecks=0;
for(let k=0;k<20000;k++){
 let n=2+Math.floor(10*r()),p=norm(Array.from({length:n},()=>.001+r())),a=norm(Array.from({length:n},()=>.001+r())).map(x=>x*r()); // use one common sum correction below
 let sum=a.reduce((x,y)=>x+y,0);ass(sum<=1+1e-12);
 let D=p.reduce((v,x,i)=>v+x*Math.log(x/a[i]),0),phi=p.reduce((v,x,i)=>v+x*(a[i]/x-1-Math.log(a[i]/x)),0);
 ass(Math.abs(D-(1-sum+phi))<1e-10);ass(D>=1-sum-1e-10);entropyChecks++;
 let J=p.map(()=>r()<.5),T=0,A=0;
 for(let i=0;i<n;i++)if(J[i]){T+=p[i];A+=Math.abs(p[i]-a[i]);ass((a[i]-p[i])**2/(2*(a[i]+p[i]))<=p[i]*(a[i]/p[i]-1-Math.log(a[i]/p[i]))+1e-10)}
 ass(A<=2*D+2*Math.sqrt(D*T)+1e-10);localChecks++;
}
for(let k=0;k<10000;k++){
 const n=6,m=norm(Array.from({length:n},()=>.01+r())),pi=norm(Array.from({length:n},()=>.01+r())),cells=[[0,1],[2,3],[4],[5]],c=cells.map(C=>C.reduce((a,x)=>a+m[x],0)),reps=cells.map((C,i)=>C.length===1||r()<m[C[0]]/c[i]?C[0]:C[1]),live=cells.map(()=>r()>.3);
 if(!live.some(Boolean))live[0]=true;
 const w=c.reduce((a,x,i)=>a+(live[i]?x:0),0),s=.01+.1*r(),xi=.01+.2*r(),eta=.05*r(),y=.1+.4*r(),d=.1*r(),Y=(y+d)/w, gain=.1*r();
 const loguv=m.map((x,i)=>eta+xi*Math.log(y)-xi+s*Math.log(x)+xi*pi[i]/x);
 const L=live.reduce((acc,b,i)=>b?acc+c[i]*(-s*Math.log(c[i]/w)+loguv[reps[i]]):acc,0)-xi*w*Math.log(Y)+w*gain;
 const E=live.reduce((a,b,i)=>a+(b?c[i]*Math.log(c[i]/m[reps[i]]):0),0),V=live.reduce((a,b,i)=>a+(b?c[i]*pi[reps[i]]/m[reps[i]]:0),0);
 const rhs=w*eta-s*E+(s+xi)*w*Math.log(w)+xi*(V-w)-xi*w*Math.log1p(d/y)+w*gain;
 ass(Math.abs(L-rhs)<1e-10);stationaryChecks++;
}
for(let k=0;k<200;k++){
 const n=5,p=norm(Array.from({length:n},()=>.2+r())),G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)G[x][y]=G[y][x]=+(r()<.5);
 for(let e=0;e<2;e++){
  let sets=[];for(let mask=1;mask<2**n;mask++){let S=Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1);if(S.every(x=>S.every(y=>x===y||G[x][y]===e)))sets.push(S)}
  const w=Array.from({length:n},()=>.01+r()/n);
  let a=w.map(x=>x/n);
  for(let iter=0;iter<2000;iter++){
   const val=S=>S.reduce((z,x)=>z+p[x]*w[x]/a[x],0);
   let K=sets.reduce((best,S)=>val(S)>val(best)?S:best,sets[0]),v=w.map((x,i)=>K.includes(i)?x:0),t=1;
   if(val(K)<=1+1e-7)break;
   // line-search objective, derivative decreasing
   let lo=0,hi=1-1e-12;for(let j=0;j<35;j++){let t=(lo+hi)/2,der=p.reduce((z,x,i)=>z+x*(v[i]-a[i])/((1-t)*a[i]+t*v[i]),0);if(der>0)lo=t;else hi=t}
   t=(lo+hi)/2;a=a.map((x,i)=>(1-t)*x+t*v[i]);
  }
  let max= Math.max(...sets.map(S=>S.reduce((z,x)=>z+p[x]*w[x]/a[x],0)));
  let D=p.reduce((z,x,i)=>z+x*Math.log(x/a[i]),0),price=w.map((x,i)=>x*p[i]/a[i]/max);
  ass(sets.every(S=>S.reduce((z,x)=>z+price[x],0)<=1+1e-10));
  let g=p.reduce((z,x,i)=>z+x*Math.log(price[i]/w[i]),0);ass(g<=D+1e-10&&Math.abs(D-g-Math.log(max))<1e-10);dualChecks++;
 }
}
console.log(JSON.stringify({entropyChecks,localChecks,stationaryChecks,dualChecks}));