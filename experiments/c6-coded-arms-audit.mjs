// Exponential exact arm patterns in the complement orientation.
// Node: node experiments/c6-coded-arms-audit.mjs
function check(k, overlap, adaptive=false) {
  const P=Array.from({length:k},(_,i)=>overlap?[2*i,2*k,2*k+1,2*i+1]:[4*i,4*i+1,4*i+2,4*i+3]);
  const words=adaptive?[[0,0,-1],[0,1,-1],[1,-1,0],[1,-1,1]]:
    Array.from({length:2**k},(_,i)=>Array.from({length:k},(_,j)=>(i>>j)&1));
  const m=overlap?2*k+2:4*k, n=m+words.length;
  const g=Array.from({length:n},()=>new Uint8Array(n));
  const edge=(x,y)=>{ if(x===y) throw Error("loop"); g[x][y]=g[y][x]=1; };
  for(const [a,b,c,d] of P){ edge(a,b);edge(b,c);edge(c,d); }
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)
    for(const a of overlap?[P[i][0],P[i][3]]:P[i])
      for(const b of overlap?[P[j][0],P[j][3]]:P[j])edge(a,b);
  for(let i=0;i<words.length;i++)for(let j=0;j<k;j++){
    const bit=words[i][j]; if(bit<0)for(const a of P[j])edge(m+i,a);
    else edge(m+i,P[j][bit?3:0]);
  }
  let paths=0;
  for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++){
    const k0=words[i].findIndex((a,k)=>a>=0&&words[j][k]>=0&&a!==words[j][k]);
    if(k0<0)throw Error("no guard slot");
    const L=words[i][k0]?[...P[k0]].reverse():P[k0];
    const S=[m+i,...L,m+j];
    for(let i0=0;i0<6;i0++)for(let j0=i0+1;j0<6;j0++)
      if(g[S[i0]][S[j0]]!==+(j0===i0+1))throw Error("witness is not an induced path");
    paths++;
  }
  let subsets=0,cycles=0;
  const S=new Int32Array(6),d=new Uint8Array(6);
  function visit(next,h){
    if(h<6){for(let i=next;i<=n-6+h;i++){S[h]=i;visit(i+1,h+1);}return;}
    subsets++;d.fill(0);
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)
      if(g[S[i]][S[j]] && (++d[i]>2||++d[j]>2))return;
    if(d.some(x=>x!==2))return;
    // The only other 2-regular graph on 6 vertices has two triangles.
    const u=[];for(let i=1;i<6;i++)if(g[S[0]][S[i]])u.push(S[i]);
    if(!g[u[0]][u[1]])cycles++;
  }
  visit(0,0);
  if(cycles)throw Error(JSON.stringify({k,overlap,adaptive,cycles}));
  console.log(JSON.stringify({k,overlap,adaptive,roots:m,arms:words.length,paths,subsets,cycles}));
}
for(const k of [2,3,4])for(const overlap of [false,true])check(k,overlap);
check(3,false,true);
