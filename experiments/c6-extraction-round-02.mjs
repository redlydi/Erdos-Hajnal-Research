/* node experiments/c6-extraction-round-02.mjs */
const assert=(x,s)=>{if(!x)throw Error(s);};
const choices=(xs,k)=>{
  const out=[],s=[];
  const go=start=>{if(s.length===k){out.push(s.slice());return;}
    for(let i=start;i<=xs.length-k+s.length;i++){s.push(xs[i]);go(i+1);s.pop();}};
  go(0);return out;
};
const set=n=>Array.from({length:n},(_,i)=>i);
const matrix=n=>set(n).map(()=>new Uint8Array(n));
const link=(a,i,j)=>{a[i][j]=a[j][i]=1;};
const isCycle=(a,s)=>{
  if(s.some(i=>s.reduce((d,j)=>d+a[i][j],0)!==2))return false;
  const seen=new Set([s[0]]);for(const i of seen)for(const j of s)if(a[i][j])seen.add(j);
  return seen.size===6;
};

const identity=[0,1,2], fixing=[0,2,1];
const moving=[[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const hist={}, six=choices(set(15),6);
for(const u of moving)for(const v of moving)for(const w of moving){
  const a=matrix(15);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)for(let k=j+1;k<3;k++) link(a,3*i+j,3*i+k);
  const match=(i,j,p)=>{for(let k=0;k<3;k++)link(a,3*i+k,3*j+p[k]);};
  for(let i=1;i<5;i++)match(0,i,identity);
  match(1,2,fixing); match(2,3,fixing); match(3,4,fixing);
  match(1,3,u); match(1,4,v); match(2,4,w);
  const count=six.filter(s=>isCycle(a,s)).length;
  assert(count>0,"P4 bench failed to force a C6");
  hist[count]=(hist[count]??0)+1;
}
assert(Object.values(hist).reduce((a,b)=>a+b,0)===64,"expected all pack patterns");
console.log("Anchored pack cycle histogram:",JSON.stringify(hist));

const masks=[355,6,22,56,60,504,200,320,400],a=matrix(18),L=set(9),R=L.map(i=>i+9);
for(const S of [L,R])for(const [i,j] of choices(S,2)) link(a,i,j);
for(const i of L)for(const j of R)if((masks[i]>>(j-9))&1)link(a,i,j);
let prisms=0;
for(const X of choices(L,3))for(const Y of choices(R,3))
  if(X.every(x=>Y.reduce((s,y)=>s+a[x][y],0)===1)&&
     Y.every(y=>X.reduce((s,x)=>s+a[x][y],0)===1))prisms++;
let grids=0;
const toMask=S=>S.reduce((m,i)=>m|(1<<i),0);
for(const six of choices(L,6)){
  const all=toMask(six);
  for(const z of six.slice(1)){
    const U=[six[0],z],tail=six.filter(x=>!U.includes(x));
    for(const z2 of tail.slice(1)){
      const V=[tail[0],z2],W=tail.filter(x=>!V.includes(x));
      const targets=[U,V,W].map(toMask), col=R.map(y=>toMask(L.filter(x=>a[x][y]))&all);
      if(targets.every(t=>col.filter(x=>x===t).length>=2))grids++;
    }
  }
}
let pairclosures=0;
for(const [i,j] of choices(set(18),2)){
  const seen=new Set([i,j]);for(const k of seen)for(let l=0;l<18;l++)
    if(!seen.has(l)&&a[l][k]!==a[l][i])seen.add(l);
  assert(seen.size===18,"module found");pairclosures++;
}
const shatters=[];
for(let s=0;s<=4;s++)shatters[s]=choices(set(18),s)
  .filter(X=>new Set(a.map(row=>X.map(x=>row[x]).join(""))).size===2**s).length;
const cycles=choices(set(18),6).filter(s=>isCycle(a,s)).length;
assert(prisms===177&&grids===0&&cycles===0&&shatters[3]>0&&shatters[4]===0,"benchmark mismatch");
console.log("Co-bipartite example:",JSON.stringify({prisms,grids,cycles,pairclosures,shatters}));

const m=[594,165,330,660,297,1042,1029,1034,1044,1033,992],full=(1<<m.length)-1;
const wt=[3,3,3,3,3,2,2,2,2,2,4];
const I=new Uint8Array(full+1), W=I.slice(), Iw=I.slice(), worst=Array(12).fill(Infinity);
let properModules=0;
for(let mask=1;mask<=full;mask++){
  const bit=mask&-mask,i=Math.log2(bit),rest=mask^bit;
  I[mask]=Math.max(I[rest],1+I[rest&~m[i]]);
  W[mask]=Math.max(W[rest],1+W[rest&m[i]]);
  Iw[mask]=Math.max(Iw[rest],wt[i]+Iw[rest&~m[i]]);
  const s=mask.toString(2).replaceAll("0","").length,product=I[mask]*W[mask];
  worst[s]=Math.min(worst[s],product);
  assert(BigInt(product)**7n>=BigInt(s)**6n,"unweighted product failed");
  if(s>1&&mask<full&&m.every((r,j)=>(mask>>j)&1||!(r&mask)||(r&mask)===mask))properModules++;
}
assert(W[full]===2&&Iw[full]===10&&properModules===0,"Mycielski weight or prime check failed");
for(const [x,y] of [[3,109],[2,68],[4,152]])
  assert(BigInt(x)**7n*1000n**6n>20n**7n*BigInt(y)**6n,"weighted rational bound failed");
console.log("Mycielski complement:",JSON.stringify({checked:full,minProduct:worst.slice(1),cliqueOfMycielskiBase:W[full],weightedStableOfBase:Iw[full],properModules,weightedSumLower:1.037}));

const core=matrix(7);
for(const [i,j] of [[0,3],[1,3],[2,3],[0,4],[1,4],[1,5],[2,5],[2,6],[0,6],[4,5]])link(core,i,j);
const d4=choices(set(7),4).filter(S=>choices(S,2).reduce((s,[x,y])=>s+core[x][y],0)===5).length;
const c6core=choices(set(7),6).filter(S=>isCycle(core,S)).length;
assert(!d4&&!c6core,"diamond VC lower example mismatch");
const match2=[0,1,2,4,8,6,9];
let noCrossTriangles=0;
for(const A of match2)for(const B of match2)for(const C of match2){
  let triangle=false,stable=false;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){
    const bits=[(A>>(2*i+j))&1,(B>>(2*i+k))&1,(C>>(2*j+k))&1];
    triangle||=bits.every(Boolean);stable||=bits.every(x=>!x);
  }
  if(!triangle){noCrossTriangles++;assert(stable,"no stable transversal");}
}
console.log("Diamond test:",JSON.stringify({d4,c6core,triples:Number(match2.length)**3,noCrossTriangles}));
