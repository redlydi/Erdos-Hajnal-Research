// R98 weighted same-context native energy & posterior entropy audit.
let seed=3187;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const sum=a=>a.reduce((x,y)=>x+y,0);function ok(x,msg){if(!x)throw Error(msg)}
let cases=0,energy=0,tails=0,entropy=0,exact=0,info=0;
for(let it=0;it<1100;it++){
 const n=3+Math.floor(rnd()*7),G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=0;y<x;y++)G[x][y]=G[y][x]=+(rnd()<.5);
 const ids=Array.from({length:n},(_,i)=>i),wt=[ids.map(()=>.1+rnd()),ids.map(()=>.1+rnd())];
 // w[sign 1] stable weight; w[sign 0] clique weight
 for(let e=0;e<2;e++){
  let max=0;for(let mask=1;mask<(1<<n);mask++){let S=ids.filter(i=>mask>>i&1);if(S.every((x,j)=>S.slice(j+1).every(y=>G[x][y]!==e)))max=Math.max(max,sum(S.map(x=>wt[e][x])));}
  wt[e]=wt[e].map(w=>w/max);
  let p=ids.map(()=>rnd()),ss=sum(p);p=p.map(x=>x/ss);
  let en=sum(ids.map(x=>sum(ids.map(y=> (x===y||G[x][y]===e)?p[x]*p[y]/Math.max(wt[e][x],wt[e][y]):0))));
  ok(en>=1-1e-10,'old native energy');energy++;
 }
 let k=2+Math.floor(rnd()*4),lam=Array.from({length:k},()=>rnd()+.01),ls=sum(lam);lam=lam.map(x=>x/ls);
 let P=lam.map(()=>{let a=ids.map((_,x)=>rnd()<.2?0:rnd()+.01);if(!sum(a))a[0]=1;let z=sum(a);return a.map(v=>v/z)});
 let words=lam.map(()=>ids.map(()=>+(rnd()<.5))),B=ids.map(()=>rnd()<.7);
 let sigma=ids.map(x=>sum(lam.map((l,c)=>l*P[c][x])));
 const Dist=sum(lam.map((l,c)=>l*sum(ids.map(x=>B[x]?sum(ids.map(y=>B[y]&&x!==y&&G[x][y]!==words[c][y]?P[c][x]*P[c][y]/Math.max(wt[G[x][y]][x],wt[G[x][y]][y]):0)):0))));
 const alpha=sum(sigma.filter((_,x)=>B[x])),Hpart=sum(lam.map((l,c)=>l*sum(P[c].map((p,x)=>B[x]&&p>0?-p*Math.log(p):0))));
 const old=sum(lam.map((l,c)=>l*sum(P[c].map((p,x)=>B[x]?-p*Math.log(wt[1-words[c][x]][x]):0))));
 for(let tau of [1,.3,.1,.03,.01,.001]){
  let q=sum(lam.map((l,c)=>l*sum(P[c].filter((p,x)=>B[x]&&p<=tau*wt[1-words[c][x]][x]))));
  ok(3*q*q/4<=tau*q+Dist+1e-10,'low posterior tail');tails++;
  let beta=sum(lam.map((l,c)=>l*sum(sigma.filter((_,x)=>B[x]&&P[c][x]>tau*wt[1-words[c][x]][x]))));
  let heavy=alpha-q,I=sum(lam.map((l,c)=>l*sum(P[c].map((p,x)=>p? p*Math.log(p/sigma[x]):0))));
  if(beta>0){ok(I+Math.log(2)+1e-10>=heavy*Math.log(1/beta),'list information');info++;}
 }
 ok(Hpart<=old+4/3+1/Math.E+Math.sqrt(4*Dist/3)*Math.log(n)+1e-10,'entropy');entropy++;
 // exact same-context code on homogeneous posterior supports (all labels)
 let c=it%2,S=ids.filter(x=>x===0||G[0][x]===c),keep=[];
 for(let x of S)if(keep.every(y=>G[x][y]===c))keep.push(x);
 let r=keep.map(()=>.1+rnd()),rs=sum(r);r=r.map(x=>x/rs);
 ok(-sum(r.map(x=>x*Math.log(x)))<=-sum(r.map((p,i)=>p*Math.log(wt[1-c][keep[i]])))+1e-10,'exact Gibbs');exact++;
 cases++;
}
console.log({cases,energy,tails,entropy,exact,info});
