// Exact affine-rail spectrum identity and prism/no-prism switch.
// Run: node c6-affine-rail-audit.mjs
function rails(p){
  const n=p*p;
  const M=Array.from({length:2},()=>Array.from({length:n},()=>new Uint8Array(n)));
  const mod=x=>(x%p+p)%p;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const [x,y,t,b]=[Math.floor(i/p),i%p,Math.floor(j/p),j%p];
    for(let s=0;s<2;s++)M[s][i][j]=+(mod(y-t*x+s)===b);
    if(M[0][i][j]+M[1][i][j]>1)throw new Error('overlap');
  }
  for(const A of M){
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const gram=A[i].reduce((z,x,k)=>z+x*A[j][k],0);
      if(gram!== (i===j?p:0)+1-(Math.floor(i/p)===Math.floor(j/p)?1:0))
        throw new Error('incorrect Gram identity');
    }
    for(let i=0;i<n;i++)if(A[i].reduce((a,b)=>a+b,0)!==p||A.reduce((z,r)=>z+r[i],0)!==p)
      throw new Error('incorrect degree');
  }
  return M;
}
function audit(p,overlap){
  const M=rails(p), label=2*p*p, n=2*label+2, x=n-2,y=n-1;
  const N=Array.from({length:n},()=>new Uint8Array(n));
  const edge=(a,b)=>{N[a][b]=N[b][a]=1;};
  for(let i=0;i<label;i++){
    edge(i,label+i);edge(x,i);edge(y,label+i);
  }
  edge(x,y);
  for(let s=0;s<2;s++)for(let i=0;i<p*p;i++)for(let j=0;j<p*p;j++)
    if(M[s][i][j])edge(s*label+i,s*label+p*p+j);
  if(overlap)edge(label,label+p*p);
  let subsets=0,prisms=0;
  const S=new Uint8Array(6),d=new Uint8Array(6);
  function visit(j,r){
    if(r<6){for(let u=j;u<=n-6+r;u++){S[r]=u;visit(u+1,r+1);}return;}
    subsets++;d.fill(0);
    for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(!N[S[a]][S[b]]){
      if(++d[a]>2||++d[b]>2)return;
    }
    if(d.some(x=>x!==2))return;
    // A disconnected 2-regular graph on 6 vertices consists of two triangles.
    for(let a=1;a<6;a++)if(!N[S[0]][S[a]])
      for(let b=a+1;b<6;b++)if(!N[S[0]][S[b]]&&!N[S[a]][S[b]])return;
    prisms++;
  }
  visit(0,0);
  if(prisms!==+overlap)throw new Error(JSON.stringify({p,overlap,prisms}));
  console.log(JSON.stringify({p,overlap,n,subsets,prisms,gramEntries:2*p**4}));
}
for(const p of [2,3])for(const overlap of [false,true])audit(p,overlap);

