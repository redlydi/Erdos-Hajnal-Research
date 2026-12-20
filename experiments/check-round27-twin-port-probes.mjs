// Exact sign assembly for the generalized twin-miss gate, not a proof of universal extraction.
let count=0,relations=0,nontrivial=0;
for(let f=2;f<=5;f++){
 const ps=[];for(let i=0;i<f;i++)for(let j=i+1;j<f;j++)ps.push([i,j]);
 for(let mask=0;mask<2**ps.length;mask++){
  const J=Array.from({length:f},()=>Array(f).fill(0));
  ps.forEach(([i,j],k)=>J[i][j]=J[j][i]=(mask>>k)&1);
  for(let m=1;m<(1<<f);m++){
   const S=Array.from({length:f},(_,i)=>i).filter(i=>(m>>i)&1);
   if(S.some((i,a)=>S.slice(a+1).some(j=>J[i][j])))continue;
   const opts=[...new Set(Array.from({length:f},(_,j)=>S.reduce((a,i)=>a+(J[i][j]<<i),0)).filter(a=>a))];
   if(opts.some((a,i)=>opts.slice(i+1).some(b=>a&b)))continue;
   let groups=opts.map(o=>S.filter(i=>(o>>i)&1)),free=S.filter(i=>!groups.some(g=>g.includes(i)));if(free.length)groups.push(free);
   const gi=i=>groups.findIndex(g=>g.includes(i))+1,q=groups.length;
   const X={kind:"donor",i:-1,g:0},Y=S.map(i=>({kind:"donor",i,g:gi(i)}));
   const B=Array.from({length:f},(_,j)=>Array.from({length:q+2},(_,g)=>({kind:"bank",j,g})));
   function edge(a,b){
    if(a===b)return 0;
    if(a.kind==="bank"&&b.kind==="bank")return a.j===b.j?0:J[a.j][b.j];
    if(a.kind==="donor"&&b.kind==="donor")return a.i===-1||b.i===-1?1:((a.i+b.i)&1);
    if(a.kind==="donor")[a,b]=[b,a];return Number(!S.includes(a.j)&&a.g===b.g)
   }
   const z=[],b=[];
   for(let j=0;j<f;j++){
    const i=S.find(h=>J[h][j]);z.push(i===undefined?B[j][q+1]:B[j][gi(i)]);
    b.push(S.includes(j)?Y[S.indexOf(j)]:B[j][0]);
   }
   if(new Set([X,...z,...b]).size!==2*f+1)throw Error("collision");
   for(let i=0;i<f;i++){
    if(edge(X,z[i])!==0||edge(X,b[i])!==1)throw Error("apex");
    for(let j=0;j<f;j++)if(i!==j){if(edge(z[i],z[j])!==J[i][j]||edge(z[i],b[j])!==J[i][j])throw Error("foreign bit");relations+=2;}
   }
   count++;if(opts.some(o=>(o&(o-1))!==0))nontrivial++;
  }
 }
}
console.log(JSON.stringify({cases:count,overlappingTwinCases:nontrivial,relations,status:"all sign tests passed"}));