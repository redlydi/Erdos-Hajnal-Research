// R68: exact finite checks of star extraction and group mask algebra.
let seed=682026;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const ass=x=>{if(!x)throw Error("R68 failed")};
const norm=x=>{let s=x.reduce((a,b)=>a+b);return x.map(a=>a/s)};
let flows=0,stars=0,cuts=0,maskCases=0,tailChecks=0,scoreChecks=0;
for(let t=0;t<4000;t++){
 const nx=4,ny=4,N=10,X=[0,1,2,3],Y=[4,5,6,7];
 const m=norm(Array.from({length:N},()=>.001+r())),P=X.map(()=>Y.map(()=>r()<.4?0:.001+r()));
 let tot=P.flat().reduce((a,b)=>a+b,0);if(tot===0)continue;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)P[i][j]/=tot;
 let sig=P.map(row=>row.reduce((a,b)=>a+b,0)),tau=Y.map((_,j)=>P.reduce((a,row)=>a+row[j],0));
 let D=Math.max(1,...sig.map((x,i)=>x/m[i]),...tau.map((x,j)=>x/m[j+nx]));
 const W=Array.from({length:N},()=>.001+.999*r());
 let M=Infinity;for(let a=0;a<16;a++)for(let b=0;b<16;b++){
   let bill=sig.reduce((z,x,i)=>z+x*((a>>i)&1),0)+tau.reduce((z,x,j)=>z+x*((b>>j)&1),0);
   for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(!((a>>i)&1)&&!((b>>j)&1)&&P[i][j]>0)bill+=sig[i]*tau[j]/Math.max(W[i],W[j+nx]);
   M=Math.min(M,bill);cuts++;
 }
 ass(M>=sig.reduce((a,x)=>a+x*x,0)-1e-10&&M>=tau.reduce((a,x)=>a+x*x,0)-1e-10);
 let live=new Set([...X.filter(i=>sig[i]>=m[i]/4),...Y.filter(y=>tau[y-nx]>=m[y]/4)]);
 let F=P.map((row,i)=>row.map((x,j)=>live.has(i)&&live.has(j+nx)?x/D:0)),g=F.flat().reduce((a,b)=>a+b,0);
 ass(g>=.75/D-1e-10);ass([...live].every(x=>m[x]<=4*Math.sqrt(M)+1e-9));
 const edges=(x,y)=>x<nx&&y>=nx?F[x][y-nx]:y<nx&&x>=nx?F[y][x-nx]:0;
 let parts=[],balance=0;
 while(true){
  let eligible=[...live].filter(x=>[...live].some(y=>edges(x,y)>0));if(!eligible.length)break;
  let x=eligible.reduce((best,y)=>m[y]>m[best]?y:best),S=[],b=0;
  for(let y of live)if(edges(x,y)>0&&b<m[x]-1e-14){S.push(y);b+=m[y]}
  ass(S.length&&S.every(y=>m[y]<=m[x]+1e-14));let C=[x,...S],mass=m[x]+b,bal=Math.min(m[x],b);
  let charge=0;for(let i of X)for(let y of Y)if(live.has(i)&&live.has(y)&&(C.includes(i)||C.includes(y)))charge+=edges(i,y);
  ass(charge<=3*bal+1e-10&&mass<=12*Math.sqrt(M)+1e-10);
  C.forEach(y=>live.delete(y));balance+=bal;parts.push({x,S,mass,bal});stars++;
 }
 ass(balance>=g/3-1e-10);
 let kept=parts.filter(C=>C.bal>=C.mass/(8*D)),A=kept.filter(C=>C.x<nx),B=kept.filter(C=>C.x>=nx);
 const Bmass=A=>A.reduce((z,C)=>z+C.bal,0);kept=Bmass(A)>=Bmass(B)?A:B;
 ass(Bmass(kept)>=1/(16*D)-1e-10);ass(kept.reduce((z,C)=>z+C.mass,0)>=1/(8*D)-1e-10);
 flows++;
}
for(let t=0;t<3000;t++){
 const n=9,m=norm(Array.from({length:n},()=>.001+r())),pi=norm(Array.from({length:n},()=>.001+r())),cells=[[[0],[1,2,3]],[[4,5],[6]],[[7],[8]]];
 const G=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)G[i][j]=G[j][i]=+(r()<.4);
 const c=cells.map(C=>C.flat().reduce((a,x)=>a+m[x],0)),a=Math.max(...c),q=c.reduce((a,b)=>a+b,0);
 const y=Math.max(...m,...G.map(row=>row.reduce((a,b,j)=>a+b*m[j],0))),d=.01+r()*.3,beta=d>=q?0:Math.exp(-d*d/(4*a*(Math.min(q,y)+d)));
 let E=m.map(()=>0),rem=m.map(()=>0),J=0,V=0,Ecost=0,Arem=0,Rrem=0;
 for(let mask=0;mask<2**cells.length;mask++){
  let prob=1,nu=m.map(()=>0);
  for(let j=0;j<cells.length;j++){let S=cells[j][(mask>>j)&1],sz=S.reduce((a,x)=>a+m[x],0);prob*=sz/c[j];for(let x of S)nu[x]=c[j]*m[x]/sz;}
  ass(Math.abs(nu.reduce((a,b)=>a+b)-1)<1e-10);
  J+=prob*nu.reduce((z,x,i)=>z+(x>0?x*Math.log(x/m[i]):0),0);
  V+=prob*nu.reduce((z,x,i)=>z+x*pi[i]/m[i],0);
  let kept=nu.map((x,i)=>x>0&&G[i].reduce((z,b,j)=>z+b*nu[j],0)<=y+a+d);
  const w=nu.reduce((z,p,i)=>z+(kept[i]?p:0),0);
  for(let i=0;i<n;i++){
   E[i]+=prob*nu[i];
   if(!kept[i]){rem[i]+=prob*nu[i];Rrem+=prob*nu[i];Arem+=prob*nu[i]*pi[i]/m[i];}
   else ass(G[i].reduce((z,b,j)=>z+(kept[j]?b*nu[j]:0),0)/w<=(y+a+d)/w+1e-10);
  }
  if(w>0){
   const s=.01+.1*r(),xi=.01+.1*r(),eta=.01*r(),gain=.1*r(),loguv=m.map((x,i)=>eta+xi*Math.log(y)-xi+s*Math.log(x)+xi*pi[i]/x);
   const lhs=nu.reduce((z,p,i)=>z+(kept[i]?p*(-s*Math.log(p/w)+loguv[i]):0),0)-xi*w*Math.log((y+a+d)/w)+w*gain;
   const Er=nu.reduce((z,p,i)=>z+(kept[i]?p*Math.log(p/m[i]):0),0),Vr=nu.reduce((z,p,i)=>z+(kept[i]?p*pi[i]/m[i]:0),0);
   const rhs=w*eta-s*Er+(s+xi)*w*Math.log(w)+xi*(Vr-w)-xi*w*Math.log1p((a+d)/y)+w*gain;
   ass(Math.abs(lhs-rhs)<1e-9);scoreChecks++;
  }
  maskCases++;
 }
 let exact=0;for(let C of cells){let b=C[0].reduce((z,x)=>z+m[x],0),c=C[1].reduce((z,x)=>z+m[x],0);exact+=b*Math.log((b+c)/b)+c*Math.log((b+c)/c)}
 ass(Math.abs(J-exact)<1e-10&&Math.abs(V-1)<1e-10);ass(Rrem<=beta+1e-9&&Arem<=beta+1e-9);
 for(let i=0;i<n;i++){ass(Math.abs(E[i]-m[i])<1e-10&&rem[i]<=beta*m[i]+1e-10);tailChecks++;}
}
console.log(JSON.stringify({flows,stars,cuts,maskCases,tailChecks,scoreChecks}));