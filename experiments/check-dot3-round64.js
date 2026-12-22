(() => {
 let seed=64002;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function ck(x,msg){if(!x)throw Error(msg)}
 let reps=0,errors=0,rows=0,means=0,budgetChecks=0,hybrid=0,atomBounds=0;
 const n=8,V=Array.from({length:n},(_,i)=>i),pairs=[[0,1],[2,3],[4,5]],cells=[...pairs,[6],[7]];
 const idx=x=>cells.findIndex(c=>c.includes(x)),sum=a=>a.reduce((s,x)=>s+x,0);
 const F=(a,b)=>a&&b?(a+b)*Math.log(a+b)-a*Math.log(a)-b*Math.log(b):0;
 for(let t=0;t<1200;t++){
   let adj=V.map(()=>V.map(()=>false));
   for(let x of V)for(let y of V)if(x<y)adj[x][y]=adj[y][x]=rnd()<.35;
   let m=V.map(()=>.5+rnd());let norm=sum(m);m=m.map(x=>x/norm);
   let c=cells.map(C=>sum(C.map(x=>m[x]))),q=sum(c.slice(0,3)),a=Math.max(...c.slice(0,3));
   let y=Math.max(...m,...V.map(x=>sum(V.filter(z=>adj[x][z]).map(z=>m[z]))),a); // upper bound on sparse open rows
   let delta=pairs.map(([x,z])=>sum(V.filter(v=>v!==x&&v!==z&&adj[x][v]!==adj[z][v]).map(v=>m[v]))),L=Math.max(...pairs.map(([x,z])=>Math.max(m[x]/m[z],m[z]/m[x])));
   let d=(.01+rnd()*.4)*q,vstar=Math.min(q,y);
   let beta=d>=q?0:Math.exp(-d*d/(4*a*(vstar+d)));
   let badProb=cells.map(()=>0),rowMean=cells.map(C=>C.map(()=>0)),weights=cells.map(C=>C.map(()=>0));
   let pi=V.map(()=>rnd());let pnorm=sum(pi);pi=pi.map(z=>z/pnorm);let ep=0;
   for(let bits=0;bits<8;bits++){
     let r=[...pairs.map((C,i)=>C[(bits>>i)&1]),6,7],b=pairs.map((C,i)=>C.find(x=>x!==r[i]));
     let prob=pairs.reduce((p,C,i)=>p*m[r[i]]/c[i],1);reps++;
     let stars=pairs.map(()=>[[],[]]);
     for(let x of V)for(let z of V)if(x<z&&idx(x)!==idx(z)&&adj[x][z]!==adj[r[idx(x)]][r[idx(z)]]){
       let i=idx(x),j=idx(z),centre=-1,leaf=-1;
       if(x!==r[i]&&z===r[j]){centre=i;leaf=z}
       else if(z!==r[j]&&x===r[i]){centre=j;leaf=x}
       else if(x!==r[i]&&z!==r[j]){
         if(adj[x][z]!==adj[r[i]][z]){centre=i;leaf=z}
         else {centre=j;leaf=x;ck(adj[r[i]][z]!==adj[r[i]][r[j]],"double error")}
       }else throw Error("error between reps");
       ck(centre<3,"star");stars[centre][adj[x][z]?0:1].push(leaf);errors++;
     }
     let cost=0,upper=0;
     for(let i=0;i<3;i++){
       let masses=stars[i].map(Z=>sum(Z.map(x=>m[x])));
       ck(sum(masses)<=(1+L)*delta[i]+1e-10,"indirect leaf invoice");
       cost+=sum(masses.map(A=>F(m[b[i]],A)));
       upper+=2*F(m[b[i]],(1+L)*delta[i]/2);
     }
     ck(cost<=upper+1e-10,"star bound");budgetChecks++;
     let S=r.map(x=>sum(r.map((z,j)=>adj[x][z]?c[j]:0)));
     for(let i=0;i<r.length;i++){
       let aidx=cells[i].indexOf(r[i]);rowMean[i][aidx]+=prob*S[i];weights[i][aidx]+=prob;
       if(S[i]>y+d+1e-12){badProb[i]+=prob;ep+=prob*sum(cells[i].map(x=>pi[x]))}
       rows++;
     }
     let keep=r.map((_,i)=>i).filter(i=>S[i]<=y+d+1e-12),w=sum(keep.map(i=>c[i]));
     if(w>0)for(let i of keep)ck(sum(keep.map(j=>adj[r[i]][r[j]]?c[j]:0))/w<=(y+d)/w+1e-10,"radius");
   }
   for(let i=0;i<cells.length;i++){
     ck(badProb[i]<=beta+1e-10,"tail");
     for(let j=0;j<cells[i].length;j++){
       let x=cells[i][j];ck(rowMean[i][j]/weights[i][j]<=sum(V.filter(z=>idx(z)!==i&&adj[x][z]).map(z=>m[z]))+1e-10,"conditional mean");means++;
     }
   }
   ck(ep<=beta+1e-10,"active deletion");
   for(let [x,z] of pairs){
     let U=V.filter(v=>v!==x&&v!==z&&adj[x][v]&&!adj[z][v]);
     let D=V.filter(v=>v!==x&&v!==z&&!adj[x][v]&&adj[z][v]);
     let R=V.filter(v=>!U.includes(v)&&v!==z);
     let weights=R.map(v=>v===x?m[x]+m[z]:m[v]);
     ck(R.every(v=>sum(R.map((w,j)=>adj[v][w]?weights[j]:0))<=y+1e-10),"directed radius");
     ck(R.every(v=>v===x||(!adj[x][v]&&adj[z][v])===D.includes(v)),"star leaf set");hybrid++;
   }
 }
 for(let i=0;i<5000;i++){
   let b=1,a=Math.exp(-10+20*rnd()),s=.1*rnd();
   let low=a>=b?(1/3)*a**(1-s)*b**s:a/16;
   ck(F(b,low)<=(1-s)*F(b,a)+1e-9,"directed atom-power inverse");atomBounds++;
 }
 const result={reps,errors,rows,means,budgetChecks,hybrid,atomBounds}; if(typeof console!=='undefined') console.log(result); return result;
})()