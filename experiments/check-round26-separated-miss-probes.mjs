// Finite sanity check of the actual sign assembly in Round26 §1.
// This checks the construction, not the general rank/entropy proof.
let cases=0,relations=0;
for(let f=2;f<=5;f++){
 const pairs=[];for(let i=0;i<f;i++)for(let j=i+1;j<f;j++)pairs.push([i,j]);
 for(let mask=0;mask<2**pairs.length;mask++){
  const J=Array.from({length:f},()=>Array(f).fill(0));
  pairs.forEach(([i,j],k)=>J[i][j]=J[j][i]=(mask>>k)&1);
  for(let m=1;m<(1<<f);m++){
   const S=Array.from({length:f},(_,i)=>i).filter(i=>(m>>i)&1);
   if(S.some((i,a)=>S.slice(a+1).some(j=>J[i][j]||J[i].some((b,k)=>b&&J[j][k])))) continue;
   const r=S.length, X={kind:"donor",i:0}, Y=S.map((_,i)=>({kind:"donor",i:i+1}));
   const B=Array.from({length:f},(_,j)=>Array.from({length:r+2},(_,i)=>({kind:"bank",j,i})));
   function edge(a,b){
    if(a===b)return 0;
    if(a.kind==="bank"&&b.kind==="bank")return a.j===b.j?0:J[a.j][b.j];
    if(a.kind==="donor"&&b.kind==="donor")return a.i===0||b.i===0?1:((a.i+b.i)&1);
    if(a.kind==="donor")[a,b]=[b,a];
    return S.includes(a.j)?0:Number(a.i===b.i);
   }
   const z=[],b=[];
   for(let j=0;j<f;j++){
    const i=S.findIndex(h=>J[h][j]);
    z.push(S.includes(j)||i<0?B[j][r+1]:B[j][i+1]);
    b.push(S.includes(j)?Y[S.indexOf(j)]:B[j][0]);
   }
   if(new Set([X,...z,...b]).size!==2*f+1)throw Error("collision");
   for(let i=0;i<f;i++){
    if(edge(X,z[i])!==0||edge(X,b[i])!==1)throw Error("apex");
    for(let j=0;j<f;j++)if(i!==j){
      if(edge(z[i],z[j])!==J[i][j]||edge(z[i],b[j])!==J[i][j])throw Error("foreign sign");
      relations+=2;
    }
   } cases++;
  }
 }
}
console.log(JSON.stringify({cases,relations,status:"all sign tests passed"}));