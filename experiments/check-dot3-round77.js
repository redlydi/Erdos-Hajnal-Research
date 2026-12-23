
let seed=770123;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=a=>a.reduce((x,y)=>x+y,0),check=(z,msg)=>{if(!z)throw Error(msg)},tol=1e-8;
let norms=0,activationCases=0,rowCases=0,rows=0,rowCaps=0,pairCaps=0,tagProjectionChecks=0,coverCases=0;
// Omission-norm case: K2 in a complete multipartite graph, each part weight <=1.
for(let t=0;t<400;t++){
 let n=160+(t%4)*40,part=4,w=Array(n).fill(1/part),nu=Array(n).fill(1/n),C=64;
 check(Math.max(...nu.map((v,x)=>v/w[x]))<=1/16+tol,"dispersion");
 for(let i=0;i<n;i+=part){check(sum(w.slice(i,i+part))<=1+tol,"actual J-free independent part norm");norms++}
 let remove=arr(n,x=>rand()<.03),T=arr(n,x=>x).filter(x=>!remove[x]),mass=T.length/n;
 let selected=[];for(let i=0;i<5;i++){let x=Math.floor(rand()*n),y=Math.floor(rand()*n);if(x!==y&&Math.floor(x/part)!==Math.floor(y/part))selected.push([x,y])}
 let cap=C*(part/n)**2/part, bill=1-mass+selected.length*cap;
 if(bill>=1/8)continue;
 let probs=arr(n,x=>remove[x]?0:(4/mass)*nu[x]/w[x]),expected=sum(probs.map((v,x)=>v*w[x])),cost=sum(selected.map(([x,y])=>probs[x]*probs[y]*Math.min(w[x],w[y])));
 check(Math.abs(expected-4)<tol&&cost<=selected.length*cap+tol,"weighted activation estimate");
 let achieved=false;for(let trials=0;trials<30;trials++){let S=new Set(arr(n,x=>x).filter(x=>rand()<probs[x]));for(let [x,y]of selected)if(S.has(x)&&S.has(y))S.delete(x);
 if(S.size/part>1){let Z=[...S];check(Z.some(x=>Z.some(y=>Math.floor(x/part)!==Math.floor(y/part))),"contains actual edge");check(selected.every(([x,y])=>!S.has(x)||!S.has(y)),"avoids projection masks");achieved=true;break}}
 check(achieved,"positive core sample");activationCases++;
}
for(let t=0;t<800;t++){
 let nr=4,nx=3,ny=8,n=nx+ny,m=arr(n,()=>.05+rand());let norm=sum(m);m=m.map(v=>v/norm);let W=arr(n,()=>.1+.8*rand()),lam=arr(nr,()=>.1+rand()),a=arr(nr,()=>arr(nx,x=>rand()*m[x])),b=arr(nr,()=>arr(ny,y=>2*rand()*m[nx+y])),e=arr(nr,r=>arr(nx,x=>arr(ny,y=>lam[r]*a[r][x]*b[r][y]/Math.max(W[x],W[nx+y])*rand())));
 // enforce actual row, column, total physical cap via one scale per row and then globally.
 for(let r=0;r<nr;r++)for(let x=0;x<nx;x++){let q=sum(e[r][x]),scale=q>0?Math.min(1,lam[r]*a[r][x]/q):1;e[r][x]=e[r][x].map(v=>v*scale)}
 let Q=sum(lam.map((l,r)=>l*sum(a[r]))),g=sum(e.map(rows=>sum(rows.map(sum)))),c=g/Q,ret=0,pTotal=0,P=arr(nr,()=>arr(nx,()=>Array(ny).fill(0))),coil=0;
 for(let r=0;r<nr;r++)for(let x=0;x<nx;x++){let mass=sum(e[r][x]);if(mass<c*lam[r]*a[r][x]/2||mass<=0)continue;ret+=mass;rows++;let nu=e[r][x].map(v=>v/mass);
  for(let y=0;y<ny;y++){check(nu[y]<=4/c*m[nx+y]/W[nx+y]+tol,"conditional native row cap");rowCaps++}
  // Actual receiver motif K2 on the complete receiver bank; maximal fractional matching.
  let rem=e[r][x].slice();for(let y=0;y<ny;y++)for(let z=y+1;z<ny;z++){let w=Math.min(rem[y],rem[z]);if(w<=0)continue;rem[y]-=w;rem[z]-=w;P[r][x][y]+=w;P[r][x][z]+=w;pTotal+=w;check(y!==z,"distinct actual receiver labels")}
  coil+=sum(rem);
 }
 check(ret>=g/2-tol,"selected row mass");check(Math.abs(2*pTotal+coil-ret)<tol,"row usage mass");
 for(let r=0;r<nr;r++)for(let x=0;x<nx;x++)for(let y=0;y<ny;y++){check(P[r][x][y]<=e[r][x][y]+tol,"same-history collective pair");pairCaps++}
 for(let y=0;y<ny;y++){let used=sum(P.map(R=>sum(R.map(X=>X[y])))),old=sum(e.map(R=>sum(R.map(X=>X[y]))));check(used<=old+tol,"pooled cap");tagProjectionChecks++}
 rowCases++;
}
for(let t=0;t<300;t++){
 // An actual complete bipartite support with K2 motifs in both actual banks.
 // Uniform exact collective pair and unary law provides a direct cover test.
 let n=100,g=.4,removedX=arr(n,()=>rand()<.001),removedY=arr(n,()=>rand()<.001),E=new Set();
 for(let i=0;i<10;i++)E.add(Math.floor(rand()*n)*n+Math.floor(rand()*n));
 let capBill=g*((removedX.filter(Boolean).length+removedY.filter(Boolean).length)/n+E.size/(n*n));
 let X=arr(n,x=>x).filter(x=>!removedX[x]),Y=arr(n,y=>y).filter(y=>!removedY[y]);
 let actualResidual=sum(X.map(x=>Y.filter(y=>!E.has(x*n+y)).length))*g/(n*n);
 check(actualResidual>=g-capBill-tol,"delete physical native resources once");
 if(actualResidual<g/2)continue;
 let found=false;for(let attempt=0;attempt<100;attempt++){let xs=arr(2,()=>X[Math.floor(rand()*X.length)]),ys=arr(2,()=>Y[Math.floor(rand()*Y.length)]);if(xs[0]===xs[1]||ys[0]===ys[1])continue;if(xs.some(x=>ys.some(y=>E.has(x*n+y))))continue;found=true;break}
 check(found,"literal joined motif avoids paid pair masks");coverCases++;
}
console.log(JSON.stringify({norms,activationCases,rowCases,rows,rowCaps,pairCaps,tagProjectionChecks,coverCases}));

let traceChecks=0;
for(let t=0;t<10000;t++){
 let n=12,nu=arr(n,()=>.01+rand()),total=sum(nu);nu=nu.map(x=>x/total);
 let permitted=arr(n,()=>rand()<.4),a=sum(nu.filter((_,x)=>permitted[x]));if(a===0)continue;
 let row=.01+rand(),threshold=a/2;for(let y=0;y<n;y++)if(permitted[y]){
  let q=nu[y]/a;check(q<=nu[y]/threshold+tol,"filtered density");
  check(row*a*q<=row*nu[y]+tol,"restore original trace mass");traceChecks+=2;
 }
}
console.log(JSON.stringify({traceChecks}));

let lamTrees=0,lamRecords=0,lamResources=0,lamLeafCells=0,lamPairChecks=0;
for(let t=0;t<500;t++){
 let k=2+Math.floor(rand()*5),n=2*k+3,N=(1<<(k+1))-1;
 let depth=v=>Math.floor(Math.log2(v+1)),parent=v=>Math.floor((v-1)/2),path=v=>{let A=[v];while(v>0){v=parent(v);A.unshift(v)}return A},prob=v=>2**(-depth(v));
 let m=arr(n,()=>.05+rand()),zsum=sum(m);m=m.map(v=>v/zsum);let leafStart=(1<<k)-1;
 let z=arr(N,()=>Array(n).fill(0));
 for(let l=0;l<1<<k;l++){let i=leafStart+l;z[i]=arr(n,x=>x<2*k?(x%2===((l>>(k-1-Math.floor(x/2)))&1)?2*m[x]:0):m[x]);z[i]=z[i].map(v=>rand()<.1?0:v)}
 for(let i=leafStart-1;i>=0;i--)z[i]=arr(n,x=>(z[2*i+1][x]+z[2*i+2][x])/2);
 let yr=arr(N,()=>arr(n,()=>rand()*.1)),pr=arr(N,()=>arr(2*k,()=>arr(n,()=>rand()*.1))),selY=arr(N,()=>Array(n).fill(false)),selP=arr(N,()=>arr(2*k,()=>Array(n).fill(false))),baseBill=0,actualBill=0,expBill=0;
 let ty=rand()/9,tp=rand()/9,W=arr(n,()=>.1+.9*rand());
 for(let v=0;v<N;v++){let A=path(v).slice(0,-1);
  for(let y=0;y<n;y++){let before=sum(A.map(a=>yr[a][y])),after=before+yr[v][y],cap=prob(v)*z[v][y],p=Math.max(0,Math.min(1/9,after)-Math.min(1/9,before))*9;
   check(p<=9*yr[v][y]+tol,"lam receiver probability");selY[v][y]=before<ty&&ty<=after;expBill+=p*cap;baseBill+=yr[v][y]*cap;if(selY[v][y])actualBill+=cap;lamResources++;
   for(let x=0;x<2*k;x++){let b=sum(A.map(a=>pr[a][x][y])),a=b+pr[v][x][y],cap=prob(v)*m[x]*m[y]/Math.max(W[x],W[y]),p=Math.max(0,Math.min(1/9,a)-Math.min(1/9,b))*9;
    check(p<=9*pr[v][x][y]+tol,"lam pair probability");selP[v][x][y]=b<tp&&tp<=a;expBill+=p*cap;baseBill+=pr[v][x][y]*cap;if(selP[v][x][y])actualBill+=cap;lamResources++}
  }
 }
 check(expBill<=9*baseBill+tol,"expected prefix rounding");
 let leafRemoved=0,prefixBill=0;
 for(let v=0;v<N;v++)for(let y=0;y<n;y++)if(selY[v][y])prefixBill+=prob(v)*z[v][y];
 for(let l=leafStart;l<N;l++){let A=path(l);for(let y=0;y<n;y++){if(A.some(v=>selY[v][y]))leafRemoved+=prob(l)*4*z[l][y];lamLeafCells++}}
 check(leafRemoved<=4*prefixBill+tol,"prefix leaf removal union");
 for(let v=0;v<leafStart;v++){let d=depth(v),A=path(v);
  for(let j=0;j<2;j++){let x=2*d+j;
   for(let y=0;y<n;y++){if(Math.floor(y/2)===d&&y<2*k)continue;
    let u=sum(A.map(a=>yr[a][y])),q=sum(A.map(a=>pr[a][x][y])),ordinary=arr(7,()=>rand()*.12),sumOrd=sum(ordinary);
    ordinary[0]+=Math.max(0,1-sumOrd-u-q);
    check(sum(ordinary)+u+q>=1-tol,"dual full record cover");
    check(ordinary.some(a=>a>=1/9-tol)||A.some(a=>selY[a][y])||A.some(a=>selP[a][x][y]),"laminar rounded all records");lamRecords++;
   }
  }
 }
 for(let v=0;v<N;v++)for(let x=0;x<2*k;x++){let d=Math.floor(x/2);if(d<depth(v)||d>=k)continue;let relevant=arr(1<<d,h=>(1<<d)-1+h).filter(h=>path(h).includes(v));
  let amount=sum(relevant.map(h=>prob(h)/2*z[2*h+1+(x%2)][x]));check(Math.abs(amount-prob(v)*z[v][x])<tol,"unique source prefix identity");check(sum(relevant.map(h=>prob(h)))<=prob(v)+tol,"unique pair exposure level");lamPairChecks++;
 }
 lamTrees++;
}
console.log(JSON.stringify({lamTrees,lamRecords,lamResources,lamLeafCells,lamPairChecks}));

let antichainCases=0,retainedPrefixChecks=0;
for(let t=0;t<1000;t++){
 let k=2+Math.floor(rand()*7),n=(1<<k)-1,depth=v=>Math.floor(Math.log2(v+1)),path=v=>{let a=[v];while(v>0){v=Math.floor((v-1)/2);a.unshift(v)}return a},prob=v=>2**(-depth(v));
 let f=arr(n,v=>prob(v)*(rand()<.4?0:rand())/k),g=sum(f),G=f.slice(),eta=.05+.4*rand();for(let i=n-1;i>0;i--)G[Math.floor((i-1)/2)]+=G[i];
 let bad=arr(n,v=>G[v]<eta*g*prob(v)),first=arr(n,v=>v).filter(v=>bad[v]&&path(v).slice(0,-1).every(w=>!bad[w]));
 check(sum(first.map(prob))<=1+tol,"actual prefix antichain");
 let lost=0;for(let v=0;v<n;v++){if(path(v).some(w=>first.includes(w)))lost+=f[v];else if(f[v]>0)for(let w of path(v)){check(G[w]>=eta*g*prob(w)-tol,"original prefix reserve");retainedPrefixChecks++}}
 check(lost<=eta*g+tol,"first bad prefix one-time loss");antichainCases++;
}
console.log(JSON.stringify({antichainCases,retainedPrefixChecks}));
