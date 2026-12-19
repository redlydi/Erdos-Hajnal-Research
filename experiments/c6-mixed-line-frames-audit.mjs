// Affine line-graph fixture: mixed directed frame roots but no external switches.
// Run: node c6-mixed-line-frames-audit.mjs
function audit(p,k) {
  const N=p*p*k, mod=(x)=>(x%p+p)%p;
  const V=Array.from({length:N},(_,i)=>{
    const t=i%k, x=Math.floor(i/(p*k)), y=Math.floor(i/k)%p;
    return {i,t,x,y,pid:p*x+y,line:p*t+mod(y-t*x)};
  });
  const point=Array.from({length:p*p},()=>[]),line=Array.from({length:p*k},()=>[]);
  for(const u of V){point[u.pid].push(u.i);line[u.line].push(u.i);}
  const A=Array.from({length:N},()=>new Uint8Array(N));
  const degree=Array(N).fill(0);
  for(const cells of [point,line])for(const cell of cells)
    for(let i=0;i<cell.length;i++)for(let j=i+1;j<cell.length;j++){
      const a=cell[i],b=cell[j];A[a][b]=A[b][a]=1;degree[a]++;degree[b]++;
    }
  for(const u of V){
    const In=new Set(),Out=new Set();
    for(const i of line[u.line])if(i!==u.i){
      const v=V[i], dist=mod(v.x-u.x);
      (dist<=(p-1)/2?Out:In).add(v.pid);
    }
    if(In.size!==(p-1)/2||Out.size!==(p-1)/2||[...In].some(x=>Out.has(x)))
      throw new Error('orienting the remote contacts failed');
  }
  let trianglePairs=0,prisms=0;
  const tri=[];
  for(const cells of [point,line])for(const a of cells)
    for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let l=j+1;l<a.length;l++)
      tri.push([a[i],a[j],a[l]]);
  for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++){
    const L=tri[i],R=tri[j];
    if(L.some(a=>R.includes(a)))continue;
    trianglePairs++;
    if(L.every(a=>R.reduce((d,b)=>d+A[a][b],0)===1)&&
       R.every(a=>L.reduce((d,b)=>d+A[a][b],0)===1))prisms++;
  }
  const pairs=C=>C.flatMap((x,i)=>C.slice(i+1).map(y=>[x,y]));
  let sourceEdges=0,rootedPairs=0,switches=0;
  for(const C of point)for(const x of C.slice(0,k/2))for(const y of C.slice(k/2)){
    sourceEdges++;
    const L=line[V[x].line].filter(v=>v!==x), R=line[V[y].line].filter(v=>v!==y);
    const labels=new Set(L.map(v=>V[v].pid));
    if(R.some(v=>labels.has(V[v].pid)))throw new Error('private target union overlap');
    for(const [a,b] of pairs(L))for(const [c,d] of pairs(R)){
      rootedPairs++;
      if((A[a][c]&&A[b][d]&&!A[a][d]&&!A[b][c])||
         (A[a][d]&&A[b][c]&&!A[a][c]&&!A[b][d]))switches++;
    }
  }
  if(prisms||switches||Math.max(...degree)!==p+k-2)throw new Error(JSON.stringify({prisms,switches,degree}));
  console.log(JSON.stringify({p,k,vertices:N,frames:point.length,mixedRoots:N,
    incomingHeavyEach:(p-1)/2,outgoingHeavyEach:(p-1)/2,sourceEdges,rootedPairs,switches,
    triangles:tri.length,trianglePairs,prisms}));
}
for(const p of [5,7])audit(p,4);

