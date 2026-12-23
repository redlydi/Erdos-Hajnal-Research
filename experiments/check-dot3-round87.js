// Round 87 finite audit: no optimizer existence claim
'use strict';
let seed=92841;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const ck=(b,s)=>{if(!b)throw Error(s)};
const F=(a,b)=>a&&b?a*Math.log1p(b/a)+b*Math.log1p(a/b):0;
let graphs=0,cuts=0,submods=0,greedyTests=0,dualTests=0,signs=0,fixtureTests=0;
for(let it=0;it<1400;it++){
 let n=7+Math.floor(rand()*4), h=2+Math.floor(rand()*3);
 let w=Array.from({length:n},()=>Math.exp(-20*rand())), sum=w.reduce((a,b)=>a+b,0); w=w.map(x=>x/sum);
 let adj=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)adj[x][z]=adj[z][x]=+(rand()<0.45);
 let row=w.map((_,x)=>w.reduce((a,m,z)=>a+m*adj[x][z],0)), y=Math.max(...w,...row), C=Array.from({length:h},(_,i)=>i), c=C.reduce((a,x)=>a+w[x],0);
 if(c>y+1e-13)continue;
 let rep=Math.floor(rand()*h), X=C.filter(x=>x!==rep), Y=Array.from({length:n-h},(_,i)=>i+h), N=1<<Y.length, all=N-1;
 let s=0.01+rand()*.45, xi=.001+rand()*.1, d=rand()*.3*c, pi=Array(n).fill(0);pi[row.indexOf(Math.max(...row))]=1;
 let T=w.map((m,i)=>s*m+xi*pi[i]), k=X.map(x=>T[x]+(2-s)*w[x]*(1+Math.log(c/w[x])));
 let danger=Y.map(z=>row[z]+c*adj[rep][z]-C.reduce((a,x)=>a+w[x]*adj[x][z],0)>y+d+1e-13);
 let masks=X.map(x=>Y.map(z=>adj[x][z]===adj[rep][z]?-1:adj[x][z]));
 let r=X.map((x,j)=>Array.from({length:N},(_,S)=>{
   let a=[0,0], bad=false;
   for(let l=0;l<Y.length;l++) if((S>>l)&1 && masks[j][l]>=0){
     if(masks[j][l]===0&&danger[l])bad=true;
     else a[masks[j][l]]+=w[Y[l]];
   }
   return Math.min(k[j],bad?k[j]:F(w[x],a[0])+F(w[x],a[1]));
 }));
 for(let j=0;j<X.length;j++){
  for(let U=0;U<N;U++){
    for(let i=0;i<Y.length;i++) if(!((U>>i)&1)){
      ck(r[j][U|(1<<i)]>=r[j][U]-1e-11,'monotone');
      for(let z=i+1;z<Y.length;z++)if(!((U>>z)&1)){
        ck(r[j][U|(1<<i)]+r[j][U|(1<<z)]+1e-11>=r[j][U]+r[j][U|(1<<i)|(1<<z)],'submodular');
        submods++;
      }
    }
  }
  let a=Y.map(()=>rand()), order=Y.map((_,i)=>i).sort((i,j)=>a[j]-a[i]), S=0,v=Array(Y.length).fill(0);
  for(let l of order){v[l]=r[j][S|(1<<l)]-r[j][S];S|=1<<l}
  for(let U=0;U<N;U++)ck(v.reduce((t,f,i)=>t+(((U>>i)&1)?f:0),0)<=r[j][U]+1e-11,'greedy feasible');
  greedyTests++;
 }
 let tv=Array.from({length:N},(_,S)=>Y.reduce((a,z,l)=>a+(((S>>l)&1)?T[z]:0),0));
 let costs=Array.from({length:N},(_,Z)=>tv[Z]+r.reduce((a,q)=>a+q[all^Z],0)), min=Math.min(...costs);
 for(let Z=0;Z<N;Z++){
   let removed=new Set(Y.filter((z,l)=>(Z>>l)&1));
   for(let j=0;j<X.length;j++) if(r[j][all^Z]>=k[j]-1e-13)removed.add(X[j]);
   let remainC=C.filter(x=>!removed.has(x)), remainY=Y.filter(z=>!removed.has(z)), c1=remainC.reduce((a,x)=>a+w[x],0);
   let actual=remainY.concat([rep]), pushed=z=>z===rep?c1:w[z];
   for(let z of actual) ck(actual.reduce((a,x)=>a+(x!==z?adj[z][x]*pushed(x):0),0)<=y+d+1e-11,'true retained radius');
   for(let x of remainC) if(x!==rep) for(let z of remainY) if(adj[x][z]!==adj[rep][z]){
      ck(!(adj[x][z]===0&&danger[Y.indexOf(z)]),'unsafe upward error survives');signs++;
   }
   cuts++;
 }
 for(let trial=0;trial<4;trial++){
  let lam=trial===0?Y.map((_,l)=>+(!!((costs.indexOf(min)>>l)&1))):Y.map(()=>rand());
  let levels=[0,1,...lam].sort((a,b)=>a-b), integral=0, greedyDual=Y.reduce((a,z,l)=>a+T[z]*lam[l],0);
  for(let j=0;j<X.length;j++){
    let order=Y.map((_,l)=>l).sort((a,b)=>lam[a]-lam[b]), S=0;
    for(let l of order){greedyDual+=(1-lam[l])*(r[j][S|(1<<l)]-r[j][S]);S|=1<<l}
  }
  for(let i=1;i<levels.length;i++){let t=(levels[i]+levels[i-1])/2,Z=0;for(let l=0;l<Y.length;l++)if(lam[l]>t)Z|=1<<l;integral+=(levels[i]-levels[i-1])*costs[Z]}
  ck(Math.abs(greedyDual-integral)<1e-10,'layer cake dual');
  ck(greedyDual+1e-10>=min,'dual above cut');
  if(trial===0)ck(Math.abs(greedyDual-min)<1e-10,'indicator dual optimal');
  dualTests++;
 }
 graphs++;
}
for(let k=4;k<=90;k++){
 let s=1/k, a=1, b=4/s, gain=(1-s)*F(a,a), oldT=s*b, source=s*a+(2-s)*a*(1+Math.log(2));
 ck(Math.min(oldT,source,F(a,b))>=gain,'strengthened fixture receipt feasible');
 // exact log asymptotic upper for literal full cap, no overflow
 let logn=k**4*Math.log(2), logp=Math.log(4)+k*k*Math.log(2), logm=-k*k*Math.log(2)-logn+Math.log(s/8), logz=logm+Math.log(4/s);
 for(let D of [1,3,7])if(k>4*D){
   let A=3, logbound=Math.log(2)+logn+A*logp+2*(1-D*s)*logz;
   ck(Number.isFinite(logbound),'finite logarithmic bound');
   if(k>=50)ck(logbound/logp<-100,'full cap superpoly diagnostic');
   fixtureTests++;
 }
}
console.log(JSON.stringify({graphs,cuts,submods,greedyTests,dualTests,signs,fixtureTests}));
