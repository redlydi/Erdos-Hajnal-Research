// Toy exact witness for prime prism-free marker lemma; no dependencies.
// Run: node c6-prime-marker-audit.mjs
function audit(s) {
  const N=6*s, E=[];
  const cliques=Array.from({length:6},(_,i)=>Array.from({length:s},(_,j)=>i*s+j));
  for (const C of cliques) for (let i=0;i<s;i++) for(let j=i+1;j<s;j++) E.push([C[i],C[j]]);
  for (let a=0;a<2*s;a++) for (let b=2*s;b<4*s;b++) E.push([a,b]);
  for (let z=4*s;z<N;z++) for (const a of [...cliques[0],...cliques[2]]) E.push([a,z]);
  const ell=Math.ceil(Math.log2(s));
  for(let v=0;v<N;v++) for(let k=0;k<ell;k++)
    E.push([v,N+2*(Math.floor(v/s)*ell+k)+((v%s)>>k&1)]);
  const n=N+12*ell;
  const adj=Array.from({length:n},()=>new Uint8Array(n));
  for (const [a,b] of E) adj[a][b]=adj[b][a]=1;
  let subsets=0,prisms=0;
  const S=new Uint8Array(6), deg=new Uint8Array(6);
  function rec(d,j){
    if(d<6){
      for(let i=j;i<=n-(6-d);i++){S[d]=i;rec(d+1,i+1);}
      return;
    }
    subsets++;deg.fill(0);
    for(let i=0;i<6;i++) for(let j=i+1;j<6;j++) if(!adj[S[i]][S[j]]){
      if(++deg[i]>2||++deg[j]>2)return;
    }
    if(deg.some(x=>x!==2))return;
    // Once 2-regular on six vertices, disconnection is exactly two triangles.
    for(let j=1;j<6;j++) if(!adj[S[0]][S[j]])
      for(let k=j+1;k<6;k++) if(!adj[S[0]][S[k]]&&!adj[S[j]][S[k]])return;
    prisms++;
  }
  rec(0,0);
  let pairChecks=0,nonprime=0;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
    pairChecks++;
    const M=new Set([a,b]);
    let added=true;
    while(added){
      added=false;
      for(let x=0;x<n;x++) if(!M.has(x)){
        const cnt=[...M].filter(m=>adj[x][m]).length;
        if(cnt!==0&&cnt!==M.size){M.add(x);added=true;}
      }
    }
    if(M.size<n)nonprime++;
  }
  if(prisms!==0||nonprime!==0)throw new Error(JSON.stringify({prisms,nonprime}));
  console.log(JSON.stringify({cliqueWidth:s,vertices:n,edges:E.length,subsets,prisms,pairChecks,nonprime}));
}
for (const s of [2,3]) audit(s);

