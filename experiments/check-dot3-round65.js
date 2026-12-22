// R65: threshold and shared deletion identity, no optimizer or EH assumption.
let seed=652026,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
let cases=0,thresholds=0,checks=0,rows=0,subsets=0;
function assert(x){if(!x)throw Error("R65 check failed");}
for(let trial=0;trial<2000;trial++){
 const n=8, cells=[[0,1],[2,3],[4],[5],[6],[7]],rep=cells.map(c=>c[0]),id=[0,0,1,1,2,3,4,5];
 let m=Array.from({length:n},()=>.1+rand()),sum=m.reduce((a,b)=>a+b);m=m.map(x=>x/sum);
 const c=cells.map(C=>C.reduce((a,x)=>a+m[x],0)),G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)G[x][z]=G[z][x]=+(rand()<.4);
 const N=[1,3],R=rep, err=[[],[]], deg=rep.map((x,i)=>rep.reduce((a,z,j)=>a+(i!==j?c[j]*G[x][z]:0),0));
 const y=Math.max(...m,...G.map(row=>row.reduce((a,b,j)=>a+b*m[j],0)),...c);
 const d=Math.max(0,deg[0]-y,deg[1]-y)+.02*rand();
 const B=new Set(cells.flatMap((C,i)=>deg[i]>y+d+1e-12?C:[]));
 assert(!B.has(0)&&!B.has(2));
 for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)if(id[x]!==id[z]&&!B.has(x)&&!B.has(z)&&G[x][z]!==G[rep[id[x]]][rep[id[z]]])err[G[x][z]].push([x,z]);
 const theta=Array.from({length:2},()=>Object.fromEntries(N.map(x=>[x,.05+.9*rand()])));
 let L=Array(n).fill(0),Cbill=0;
 for(let e=0;e<2;e++){
   const mx=Object.fromEntries(R.filter(x=>!B.has(x)).map(z=>[z,Math.max(0,...err[e].filter(E=>E.includes(z)).map(E=>theta[e][E.find(x=>x!==z)]))]));
   const internal=err[e].some(E=>E.every(x=>N.includes(x)));
   const a=Object.fromEntries(N.map(x=>[x,theta[e][x]*(internal?.5:1)]));
   const cuts=[0,1,...N.map(x=>theta[e][x]),...Object.values(mx)].sort((a,b)=>a-b);
   const p=Array(n).fill(0);
   for(let j=1;j<cuts.length;j++){let t=(cuts[j-1]+cuts[j])/2,dt=cuts[j]-cuts[j-1];if(dt===0)continue;
     for(let k=0;k<(internal?2:1);k++){
       const S=new Set([...N.filter((x,i)=>t<=theta[e][x]&&(!internal||i===k)),...R.filter(z=>!B.has(z)&&t>mx[z])]);
       for(const E of err[e])assert(!E.every(x=>S.has(x)));
       for(const x of S)p[x]+=dt/(internal?2:1);
       thresholds++;
     }
   }
   for(let x of N){assert(Math.abs(p[x]-a[x])<1e-9);Cbill-=m[x]*Math.log(p[x]);checks++;}
   for(let z of R.filter(x=>!B.has(x))){assert(Math.abs(p[z]-(1-mx[z]))<1e-9);L[z]-=m[z]*Math.log(p[z]);checks++;}
 }
 const pi=Array.from({length:n},()=>rand());const ps=pi.reduce((a,b)=>a+b);for(let x=0;x<n;x++)pi[x]/=ps;
 const s=.01+rand()*.1,xi=.1*rand(),eta=.05*rand(),h=xi*Math.log1p(d/y)-eta;
 let tax=m.map((a,x)=>s*a+xi*pi[x]-h*a),opt=R.filter(x=>x>=4&&!B.has(x));
 const forced=[...B].reduce((a,x)=>a+tax[x],0);
 const base=Cbill+L[0]+L[2]+forced+h;
 const direct=base+opt.reduce((a,z)=>a+Math.min(tax[z],L[z]),0);
 let brute=Infinity;
 for(let mask=0;mask<2**opt.length;mask++){
   let D=new Set([...B,...opt.filter((z,i)=>(mask>>i)&1)]), val=base+opt.reduce((a,z)=>a+(D.has(z)?tax[z]:L[z]),0);brute=Math.min(brute,val);
   const live=rep.filter(x=>!D.has(x)),w=live.reduce((a,x)=>a+c[id[x]],0);
   for(const x of live){let deg2=live.reduce((a,z)=>a+c[id[z]]*G[x][z],0)/w;assert(deg2<=(y+d)/w+1e-9);assert(c[id[x]]/w<=(y+d)/w+1e-9);rows++;}
   subsets++;
 }
 assert(Math.abs(brute-direct)<1e-9);cases++;
}
console.log(JSON.stringify({cases,thresholds,checks,rows,subsets}));
console.log('R65 finite audit completed');
