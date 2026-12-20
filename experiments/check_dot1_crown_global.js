
const path=(n)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(Math.abs(i-j)===1)));
const comp=(A)=>A.map((row,i)=>row.map((x,j)=>+(i!==j&&!x)));
const sub=(A,S)=>S.map(i=>S.map(j=>A[i][j]));
const cycle=(n)=>{const a=path(n);a[0][n-1]=a[n-1][0]=1;return a;};
function comb(n,k,fn,S=[],i=0){if(!k){fn(S);return;}for(let x=i;x<=n-k;x++)comb(n,k-1,fn,[...S,x],x+1);}
const checkCycle=(G)=>{let calls=0,bad=0;comb(G.length,5,S=>{calls++;if(S.every(v=>S.reduce((a,w)=>a+G[v][w],0)===2))bad++;});if(bad)throw Error('cycle');return calls;};
function bip(t,mask){let n=4*t+2,g=Array.from({length:n},()=>Array(n).fill(0));
 const edge=(x,y)=>{g[x][y]=g[y][x]=1};
 for(let i=0;i<t;i++){for(let j=0;j<3;j++)edge(4*i+j,4*i+j+1);edge(n-2,4*i+3);edge(n-1,4*i);}
 let bit=0;for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(i!==j){if(mask&(1<<bit))edge(4*i,4*j+3);bit++;}
 return g;
}
function blockerRows(A,r,requested){
 for(let i=0;i<r.length;i++)for(let j=0;j<requested.length;j++)
 if((A[r[i]][j]===requested[j])===(i===j))return false;
 return true;
}
let tests=0;
for(let mask=0;mask<64;mask++){const a=bip(3,mask);tests+=checkCycle(a);for(let i=0;i<3;i++){const p=sub(a,[4*i,4*i+3,12,13]);if(!blockerRows(p,[2,3],[1,1]))throw Error('bad crown');}}
let largeTarget=comp(cycle(20)), host=comp(path(21)), fixtureChecks=0;
const wanted=largeTarget[0].slice(1), ext=[0,20];
for(let r=0;r<2;r++)for(let j=0;j<19;j++){if((host[ext[r]][j+1]===wanted[j])!==(j!==(r===0?18:0)))throw Error('bad complement crown');}
comb(21,20,S=>{fixtureChecks++;if(S.every(x=>S.reduce((s,y)=>s+(x!==y&&!host[x][y]),0)===2))throw Error('bad quotient');});
let primeChecks=0;
for(let mask=1;mask<(1<<20)-1;mask++){
 if((mask&(mask-1))===0)continue;
 const G=largeTarget;let mixed=false;
 for(let x=0;x<20&&!mixed;x++)if(!(mask&(1<<x))){
  let seen=0;for(let y=0;y<20;y++)if(mask&(1<<y))seen|=(1<<G[x][y]);
  if(seen===3)mixed=true;
 }
 if(!mixed)throw Error('module');primeChecks++;
}
const out={directedTables:64,C5FiveSets:tests,longTargetQuotient:fixtureChecks,primeModuleChecks:primeChecks};

console.log(JSON.stringify(out));
