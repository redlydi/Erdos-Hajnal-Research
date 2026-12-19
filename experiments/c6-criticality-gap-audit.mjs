// Exact subset/pair audit of the chorded odd-cycle criticality separation.
// Run: node c6-criticality-gap-audit.mjs
function audit(n) {
  const N=Array(n).fill(0);
  const edge=(a,b)=>{N[a]|=1<<b;N[b]|=1<<a;};
  for(let i=0;i<n;i++)edge(i,(i+1)%n);
  edge(0,3);
  const all=(1<<n)-1, pop=new Uint8Array(all+1);
  const alpha=new Uint8Array(all+1),omega=new Uint8Array(all+1);
  let pr=0,largeDeletionFails=0;
  const bad=[];
  for(let S=1;S<=all;S++) {
    const bit=S&-S,i=31-Math.clz32(bit),R=S^bit;
    const k=pop[S]=1+pop[R];
    alpha[S]=Math.max(alpha[R],1+alpha[R&~N[i]]);
    omega[S]=Math.max(omega[R],1+omega[R&N[i]]);
    if(alpha[S]*omega[S]<k && S!==all)bad.push(S);
    if(k===n-1 && alpha[S]*omega[S]!==n-1)largeDeletionFails++;
  }
  if(omega[all]>=3)throw new Error('triangle');
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
    let M=1<<a|1<<b,prev;
    do{
      prev=M;
      for(let x=0;x<n;x++) if(!(M>>x&1)){
        const d=N[x]&M;
        if(d && d!==M)M|=1<<x;
      }
    }while(M!==prev);
    if(M!==all)pr++;
  }
  if(bad.length!==1||bad[0]!==all-6||pr||largeDeletionFails||alpha[all]*omega[all]!==n-1)
    throw new Error(JSON.stringify({n,bad,pr,largeDeletionFails}));
  console.log(JSON.stringify({n,edges:n+1,subsets:all,properFailures:bad.length,
    excludedFromFailure:[1,2],prismFree:true,pairClosures:n*(n-1)/2,nonprime:pr}));
}
for(const n of [7,9,11,13,15,17,19])audit(n);

