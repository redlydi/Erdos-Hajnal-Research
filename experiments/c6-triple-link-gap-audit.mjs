// Exact three marked coP6 links versus the triple common link.
// Run: node c6-triple-link-gap-audit.mjs
function audit(alphaTarget,wW,wD) {
  const B=[];let n=3;
  for(let i=0;i<3;i++){
    B.push(Array.from({length:6},(_,j)=>{
      const w=j%2===0?wD:wW;
      return Array.from({length:w},()=>n++);
    }));
  }
  const A=Array.from({length:n},()=>new Uint8Array(n)); // A is complement of J
  const edge=(u,v)=>{A[u][v]=A[v][u]=1;};
  for(let i=0;i<3;i++)for(let j=0;j<6;j++){
    if(alphaTarget===3||j%2===1)for(const x of B[i][j])edge(i,x);
    if(j<5)for(const x of B[i][j])for(const y of B[i][j+1])edge(x,y);
  }
  let omega=0;
  function extend(S,next){
    omega=Math.max(omega,S.length);
    for(let i=next;i<n;i++)if(S.every(j=>A[i][j]))extend([...S,i],i+1);
  }
  extend([],0);
  const W=Array.from({length:4},()=>new Set());
  for(let v=3;v<n;v++){
    for(let i=0;i<3;i++)if([0,1,2].every(j=>j===i||!A[v][j]))W[i].add(v);
    if([0,1,2].every(j=>!A[v][j]))W[3].add(v);
  }
  let subsets=0,c6=0;
  const p6=[0,0,0,0], d=new Uint8Array(6),S=new Uint8Array(6);
  function visit(j,r) {
    if(r<6){for(let u=j;u<=n-6+r;u++){S[r]=u;visit(u+1,r+1);}return;}
    subsets++;d.fill(0);
    for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(A[S[a]][S[b]]){
      if(++d[a]>2||++d[b]>2)return;
    }
    const ends=d.reduce((s,x)=>s+(x===1),0);
    if(d.some(x=>x===0)||!(ends===0||ends===2))return;
    const seen=new Set(),stack=[S[0]];
    while(stack.length){const a=stack.pop();if(!seen.has(a)){seen.add(a);for(const b of S)if(A[a][b])stack.push(b);}}
    if(seen.size!==6)return;
    if(ends===0)c6++;else for(let i=0;i<4;i++)if(S.every(v=>W[i].has(v)))p6[i]++;
  }
  visit(0,0);
  const expected=wW**3*wD**3;
  if(c6||omega!==alphaTarget||p6.slice(0,3).some(x=>x!==expected)||p6[3]||
      W[3].size!==(alphaTarget===2?9*wD:0))throw new Error(JSON.stringify({c6,omega,p6,triple:W[3].size}));
  console.log(JSON.stringify({n,alphaJ:omega,subsets,prismsJ:c6,markedPairCoP6:p6.slice(0,3),
    tripleWidth:W[3].size,tripleCoP6:p6[3]}));
}
for(const a of [2,3])for(const w of [1,2,3])audit(a,w,1);

