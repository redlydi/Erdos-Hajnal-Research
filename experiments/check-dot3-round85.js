const audit=(()=>{
 let seed=5058123,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const F=(a,b)=>a===0||b===0?0:a*Math.log1p(b/a)+b*Math.log1p(a/b);
 const check=(v,msg)=>{if(!v)throw Error(msg)};
 let stats={cases:0,representatives:0,physicalDistinctions:0,resourceCaps:0,tagCaps:0,receiverCaps:0,roundingChecks:0,closureChecks:0,lossChecks:0};
 for(let it=0;it<1100;it++){
   let sizes=[1+Math.floor(rand()*3),1+Math.floor(rand()*3),1+Math.floor(rand()*3)];
   let n=sizes.reduce((a,b)=>a+b),cells=[],at=0,cellOf=[];
   for(let z of sizes){let j=cells.length;cells.push(Array.from({length:z},()=>{cellOf[at]=j;return at++}))}
   let m=Array.from({length:n},()=>Math.exp(-25*rand()));let sum=m.reduce((a,b)=>a+b);m=m.map(v=>v/sum);
   let pi=Array.from({length:n},()=>rand());sum=pi.reduce((a,b)=>a+b);pi=pi.map(v=>v/sum);
   let s=.03+.3*rand(),xi=.1*rand(),T=m.map((v,x)=>s*v+xi*pi[x]);
   let G=Array.from({length:n},()=>Array(n).fill(false));for(let i=0;i<n;i++)for(let j=0;j<i;j++)G[i][j]=G[j][i]=rand()<.42;
   let c=cells.map(C=>C.reduce((a,i)=>a+m[i],0));
   let enth=C=>{let b=C.reduce((a,x)=>a+m[x],0);return C.reduce((s,x)=>s+m[x]*Math.log(b/m[x]),0)};
   let gain=cells.map(C=>(1-s)*enth(C)),tc=cells.map(C=>C.reduce((a,x)=>a+T[x],0));
   let inc=m.map((v,x)=>(2-s)*v*(1+Math.log(c[cellOf[x]]/v)));
   let data=[];
   function generate(rep,p){if(rep.length===cells.length){data.push({rep:rep.slice(),p});return}let k=rep.length;for(let x of cells[k])generate([...rep,x],p*m[x]/c[k])}
   generate([],1);
   let tagged=new Map(),receiver=Array(n).fill(0),source=new Map();
   for(let {rep,p} of data){
      let k=m.map((v,x)=>x===rep[cellOf[x]]?tc[cellOf[x]]+gain[cellOf[x]]:T[x]+inc[x]);
      let edges=[],resources=new Map();
      for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++)for(let a of cells[i])for(let b of cells[j]){
        if(G[a][b]===G[rep[i]][rep[j]])continue;
        let direct=G[a][b]!==G[rep[i]][b],x=direct?a:b,z=direct?b:rep[i],r=rep[cellOf[x]];
        check(x!==r&&cellOf[x]!==cellOf[z]&&G[x][z]!==G[r][z],'true distinguishing record');stats.physicalDistinctions++;
        let id=direct?'d'+x+','+z:'i'+x+','+i;
        if(!resources.has(id))resources.set(id,{cap:direct?F(m[x],m[z]):F(m[x],c[i]),edges:[]});
        let e={a,b,x,z,r,id};edges.push(e);resources.get(id).edges.push(e)
      }
      let rem=k.slice(),fused=new Map([...resources].map(([id,R])=>[id,R.cap])),flow=edges.map(e=>{let f=Math.min(rem[e.a],rem[e.b],fused.get(e.id))*rand();rem[e.a]-=f;rem[e.b]-=f;fused.set(e.id,fused.get(e.id)-f);return f});
      for(let [id,R] of resources){let sum=edges.reduce((s,e,i)=>s+(e.id===id?flow[i]:0),0);check(sum<=R.cap+1e-10,'resource');stats.resourceCaps++}
      for(let i=0;i<edges.length;i++){
          let {x,z,r}=edges[i],f=p*flow[i],key=[r,x,z].join(','),sx=[r,x].join(',');
          tagged.set(key,(tagged.get(key)||0)+f);source.set(sx,(source.get(sx)||0)+f);receiver[z]+=f;
      }
      // Fractional cover safety: any feasible dual, then round >=1/3 and retain only actual cells.
      let alpha=m.map(()=>rand()*.7),beta=new Map();
      for(let [id,R] of resources)beta.set(id,Math.max(0,...R.edges.map(e=>1-alpha[e.a]-alpha[e.b])));
      let S=new Set(alpha.map((a,x)=>a>=1/3?x:-1).filter(x=>x>=0)),selected=new Set([...beta].filter(([id,v])=>v>=1/3-1e-14).map(([id])=>id));
      let deleted=new Set(S);
      for(let i=0;i<cells.length;i++)if(S.has(rep[i]))for(let x of cells[i])deleted.add(x);
      for(let e of edges)if(!deleted.has(e.a)&&!deleted.has(e.b)){check(selected.has(e.id),'rounding coverage');stats.roundingChecks++}
      let old=0,newVal=0;
      for(let i=0;i<cells.length;i++){
         let C=cells[i],rem=C.filter(x=>!deleted.has(x)),g0=gain[i],g1=(1-s)*enth(rem);
         let deletedPrice=C.filter(x=>deleted.has(x)).reduce((sum,x)=>sum+T[x],0),budget=C.filter(x=>S.has(x)).reduce((sum,x)=>sum+k[x],0);
         check(deletedPrice+g0-g1<=budget+1e-9,'cell closure loss');stats.lossChecks++;
         if(rem.length)check(rem.includes(rep[i]),'removed retained rep');stats.closureChecks++;
      }
      let chosenCost=[...S].reduce((a,x)=>a+k[x],0)+[...selected].reduce((a,id)=>a+resources.get(id).cap,0),dual=alpha.reduce((a,v,x)=>a+v*k[x],0)+[...beta].reduce((a,[id,v])=>a+v*resources.get(id).cap,0);
      check(chosenCost<=3*dual+1e-9,'dual rounding');stats.representatives++;
   }
   for(let [key,f] of tagged){let [r,x,z]=key.split(',').map(Number);check(f<=m[r]/c[cellOf[x]]*F(m[x],m[z])+1e-10,'tag pair entropy cap');stats.tagCaps++}
   for(let [key,f] of source){let [r,x]=key.split(',').map(Number);check(f<=m[r]/c[cellOf[x]]*(T[x]+inc[x])+1e-10,'tag source cap');stats.tagCaps++}
   for(let z=0;z<n;z++){
      let i=cellOf[z],C=cells[i],bound=C.length===1?T[z]:T[z]+inc[z]+m[z]/c[i]*(2*tc[i]+gain[i]+(2-s)*(c[i]+enth(C)));
      check(receiver[z]<=bound+1e-10,'receiver cap');stats.receiverCaps++;
   }
   stats.cases++;
 }
 return stats;
})();if(typeof console!=='undefined')console.log(JSON.stringify(audit));audit;