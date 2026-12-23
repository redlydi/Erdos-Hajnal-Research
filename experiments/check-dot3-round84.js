const audit=(()=>{
 let seed=3817841,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const F=(x,y)=>x===0||y===0?0:x*Math.log1p(y/x)+y*Math.log1p(x/y);
 const check=(b,msg)=>{if(!b)throw Error(msg)};
 let stats={cases:0,representativeChoices:0,conditionalStars:0,varianceChecks:0,rankChecks:0,gradeChecks:0};
 for(let it=0;it<1400;it++){
   let sizes=[1+Math.floor(rand()*3),1+Math.floor(rand()*3),1+Math.floor(rand()*3)],n=sizes.reduce((a,b)=>a+b),cells=[],at=0;
   for(let z of sizes){cells.push(Array.from({length:z},()=>at++))}
   let m=Array.from({length:n},()=>Math.exp(-25*rand()));let sum=m.reduce((a,b)=>a+b);m=m.map(v=>v/sum);
   let G=Array.from({length:n},()=>Array(n).fill(false));for(let i=0;i<n;i++)for(let j=0;j<i;j++)G[i][j]=G[j][i]=rand()<.4;
   let c=cells.map(C=>C.reduce((a,i)=>a+m[i],0)),H=cells.map((C,k)=>C.reduce((a,x)=>a-m[x]/c[k]*Math.log(m[x]/c[k]),0));
   let T=H.reduce((a,h,k)=>a+h*c[k],0),v=cells.reduce((a,C,k)=>a+c[k]-Math.max(...C.map(x=>m[x])),0),q=cells.reduce((a,C,k)=>a+(C.length>1?c[k]:0),0),a=Math.max(0,...cells.map((C,k)=>C.length>1?c[k]:0)),y=Math.max(...m,...G.map(row=>row.reduce((s,b,j)=>s+(b?m[j]:0),0)));
   let data=[];
   function generate(rep,p){if(rep.length===cells.length){data.push({rep:rep.slice(),p});return}let k=rep.length;for(let x of cells[k])generate([...rep,x],p*m[x]/c[k])}
   generate([],1);let actualCost=0;
   let expectedStar=Array.from({length:n},()=>Array.from({length:n},()=>[0,0]));
   let radiusStats=Array.from({length:cells.length},()=>Array.from({length:n},()=>[0,0,0]));
   for(let {rep,p} of data){
      let leaves=Array.from({length:n},()=>[0,0]);
      for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++)for(let x of cells[i])for(let z of cells[j]){
        if(G[x][z]===G[rep[i]][rep[j]])continue;
        let sign=G[x][z]?1:0;
        if(G[x][z]!==G[rep[i]][z]){check(x!==rep[i],'direct center');leaves[x][sign]+=m[z]}
        else{check(z!==rep[j],'indirect center');leaves[z][sign]+=m[x]}
      }
      actualCost+=p*leaves.reduce((s,L,x)=>s+F(m[x],L[0])+F(m[x],L[1]),0);
      for(let i=0;i<cells.length;i++){
        for(let x of cells[i])for(let e=0;e<2;e++)expectedStar[x][rep[i]][e]+=p*leaves[x][e];
        let value=rep.reduce((s,r,k)=>s+(k!==i&&G[rep[i]][r]?c[k]:0),0);
        let R=radiusStats[i][rep[i]];R[0]+=p;R[1]+=p*value;R[2]+=p*value*value;
      }
      stats.representativeChoices++;
   }
   let bound=0;
   for(let i=0;i<cells.length;i++)for(let r of cells[i]){
     let p=m[r]/c[i];
     for(let x of cells[i])if(x!==r){
       let delta=[0,0];for(let z=0;z<n;z++)if(!cells[i].includes(z)&&G[x][z]!==G[r][z])delta[G[x][z]?1:0]+=m[z];
       for(let e=0;e<2;e++){check(expectedStar[x][r][e]<=p*delta[e]+1e-10,'conditional directional stars');bound+=p*F(m[x],delta[e]);stats.conditionalStars++}
     }
     let R=radiusStats[i][r],variance=R[2]/R[0]-(R[1]/R[0])**2;
     check(variance<=a*Math.min(v,T,q,y)+1e-10,'variance');stats.varianceChecks++;
   }
   check(actualCost<=bound+1e-9,'star Jensen');
   // Random old feasible ranks for the literal cells: exact maximum over homogeneous subsets.
   for(let C of cells)if(C.length>1){
     let u=C.map(()=>rand()+.001),w=C.map(()=>rand()+.001),U=0,V=0;
     for(let mask=1;mask<1<<C.length;mask++){let J=C.map((_,j)=>j).filter(j=>mask>>j&1),stable=true,clique=true;for(let j of J)for(let k of J)if(j<k){if(G[C[j]][C[k]])stable=false;else clique=false}if(stable)U=Math.max(U,J.reduce((s,j)=>s+u[j],0));if(clique)V=Math.max(V,J.reduce((s,j)=>s+w[j],0))}
     let loss=0,H0=0,ss=C.reduce((s,x)=>s+m[x],0);for(let j=0;j<C.length;j++){let p=m[C[j]]/ss;loss-=p*Math.log(u[j]*w[j]/(U*V));H0-=p*Math.log(p)}
     check(loss+1e-9>=Math.log(2)/Math.log(C.length)*H0,'local rank entropy');stats.rankChecks++;
   }
   stats.cases++;
 }
 // Geometric dyadic age sum: exact infinite sum for a dyadic initial atom.
 for(let i=0;i<10000;i++){let s=10**(-8*rand()),E=4*rand(),q=E+1,k=Math.floor(100000*rand()),z=Math.exp(-(q-E)*s*Math.log(2)),Mexp=k*Math.log(2),d=-Math.expm1(-(q-E)*s*Math.log(2)),v=Math.exp(-(q-E)*s*Mexp)*((1+Mexp)/d+Math.log(2)*z/(d*d));check(v<=20/(s*s)+1e-6,'dyadic bound');stats.gradeChecks++;}
 return stats;
})();if(typeof console!=='undefined')console.log(JSON.stringify(audit));audit;