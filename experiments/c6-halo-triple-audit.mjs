// Pairwise but not triple common halo in a prism-free anchoring fixture.
// Run: node c6-halo-triple-audit.mjs
function audit(k,anchor,anchorSeedMask=0) {
  const b=3*k,n=b+5+(anchor?4:0);
  const N=Array.from({length:n},()=>new Uint8Array(n));
  const edge=(a,b)=>{N[a][b]=N[b][a]=1;};
  for(let i=0;i<k;i++)for(let a=0;a<3;a++)for(let c=a+1;c<3;c++)edge(3*i+a,3*i+c);
  for(let x=b;x<b+3;x++)for(let y=b+3;y<b+5;y++)edge(x,y);
  const T=[[0,3],[0,1,4],[2,3,4]];
  for(let i=0;i<b;i++)for(const t of T[i%3])edge(i,b+t);
  if(anchor){
    const R=[b+5,b+6,b+7,b+8];
    for(let i=0;i<3;i++)edge(R[i],R[i+1]);
    for(let s=0;s<5;s++)for(let i=0;i<4;i++)if(i!==(s<3?1:2))edge(b+s,R[i]);
    for(let j=0;j<b;j++)for(let i=0;i<4;i++)if(anchorSeedMask>>i&1)edge(j,R[i]);
  }
  let subsets=0,prisms=0,first=null;
  const S=new Uint8Array(6),d=new Uint8Array(6);
  function visit(j,r){
    if(r<6){for(let u=j;u<=n-6+r;u++){S[r]=u;visit(u+1,r+1);}return;}
    subsets++;d.fill(0);
    for(let a=0;a<6;a++)for(let c=a+1;c<6;c++)if(!N[S[a]][S[c]]){
      if(++d[a]>2||++d[c]>2)return;
    }
    if(d.some(x=>x!==2))return;
    for(let a=1;a<6;a++)if(!N[S[0]][S[a]])
      for(let c=a+1;c<6;c++)if(!N[S[0]][S[c]]&&!N[S[a]][S[c]])return;
    prisms++;first??=[...S];
  }
  visit(0,0);
  return {k,anchor,anchorSeedMask,n,subsets,prisms,first};
}
for(const k of [1,2,4,8])for(const anchor of [false,true]){
  const result=audit(k,anchor);if(result.prisms)throw new Error(JSON.stringify(result));
  console.log(JSON.stringify(result));
}


