/* Finite audit of actual negative P5-lift exclusion; analytic proof covers field sizes.
   Run: node experiments/check-round46-polarity-lift.js */
'use strict';
function check(q){
 const D=[],R=new Map(),C=new Map(),V=[];
 const add=(type,a=0,b=0)=>(V.push({type,a,b})-1);
 for(let a=1;a<q;a++)for(let b=0;b<q;b++)D.push(add('D',a,b));
 for(let a=1;a<q;a++)R.set(a,add('R',a));
 for(let b=0;b<q;b++)C.set(b,add('C',0,b));
 const z=[add('S',1),add('S',2),add('S',3)], n=V.length;
 const adj=Array.from({length:n},()=>new Uint8Array(n));
 const edge=(x,y)=>{adj[x][y]=adj[y][x]=1;};
 for(const a of R.values()){edge(a,z[0]);edge(a,z[1]);}
 for(const a of C.values()){edge(a,z[1]);edge(a,z[2]);}
 for(const x of D){edge(x,R.get(V[x].a));edge(x,C.get(V[x].b));}
 for(const x of D)for(const y of D)if(x<y&&V[x].a!==V[y].a&&V[x].b!==V[y].b&&(V[x].b+V[y].b)%q===V[x].a*V[y].a%q)edge(x,y);
 const N=adj.map(row=>Array.from(row.keys()).filter(i=>row[i]));
 const points=new Set(D), triangles=[];
 for(let i=0;i<n;i++)for(const j of N[i])if(i<j)for(const k of N[j])if(j<k&&adj[i][k]){
  if([i,j,k].some(t=>!points.has(t)))throw Error('triangle outside D');
  triangles.push([i,j,k]);
 }
 for(const i of D)for(const j of D)if(i<j&&N[i].filter(k=>points.has(k)&&adj[j][k]).length>1)throw Error('D has C4');
 let candidates=0;
 for(let a=0;a<n;a++){
  const path=[];
  function pathStep(){
   if(path.length===5){
    if(path[0]>path[4])return;
    candidates++;
    const lists=path.map((_,i)=>N[a].filter(y=>path.every((z,j)=>j===i||adj[y][z]===+(Math.abs(i-j)===1))));
    const order=Array.from({length:5},(_,i)=>i).sort((i,j)=>lists[i].length-lists[j].length),used=new Set();
    function lift(i){
     if(i===5)throw Error('lift found '+JSON.stringify([q,a,path,[...used]]));
     for(const y of lists[order[i]])if(!used.has(y)){used.add(y);lift(i+1);used.delete(y);}
    }
    lift(0);return;
   }
   for(const v of (path.length?N[path.at(-1)]:V.keys()))if(v!==a&&!adj[a][v]&&!path.includes(v)&&!path.slice(0,-1).some(x=>adj[x][v])){
    path.push(v);pathStep();path.pop();
   }
  }
  pathStep();
 }
 return {q,labels:n,defaultPathsUpToReversal:candidates,triangles:triangles.length,negativeP5Lifts:0};
}
console.log(JSON.stringify([3,5,7].map(check)));
