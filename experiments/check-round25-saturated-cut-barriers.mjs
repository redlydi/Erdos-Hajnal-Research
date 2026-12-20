// Round 25 independent finite checks. No external dependencies.
// Actual C5-free graph with a literal P4 and every proper trace projection.
function checkWordFixture() {
  const N=14, E=Array.from({length:N},()=>Array(N).fill(false));
  const edge=(a,b)=>{E[a][b]=E[b][a]=true};
  edge(0,1);edge(1,2);edge(2,3);
  for(let i=4;i<9;i++)for(let j=i+1;j<9;j++)edge(i,j);
  for(let i=0;i<5;i++)for(let r=0;r<4;r++)if(i===4||r!==i)edge(4+i,r);
  for(let i=0;i<4;i++)edge(9+i,i);
  const words=Array.from({length:10},(_,i)=>i+4).map(v=>[0,1,2,3].reduce((w,r)=>w+((E[v][r]?1:0)<<r),0));
  for(let r=0;r<4;r++){let mask=15^(1<<r),p=new Set(words.map(w=>w&mask));if(p.size!==8)throw Error('missing proper projection')}
  if(words.includes(9))throw Error('unexpected target');
  let tested=0;
  for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)for(let d=c+1;d<N;d++)for(let e=d+1;e<N;e++){
    let S=[a,b,c,d,e];tested++;
    if(S.every(x=>S.filter(y=>E[x][y]).length===2))throw Error('induced C5');
  }
  return {N,tested,words:words.sort((a,b)=>a-b),target:9};
}
// P(41) vertex transitive: uniform optimal matched law with u=v=1/5,
// by translating a maximum stable/clique witness uniformly.
function checkPaley(n=41) {
  const sq=new Set(Array.from({length:(n-1)/2},(_,i)=>(i+1)*(i+1)%n));
  const adj=(x,y)=>x!==y&&sq.has((x-y+n)%n);let out=[];
  for(let sg=0;sg<2;sg++){
    let max=0,sets=[];
    function rec(S,avail){
      if(S.length+avail.length<max)return;
      if(S.length>max){max=S.length;sets=[]}
      if(S.length===max)sets.push(S);
      for(let j=0;j<avail.length;j++){
        let v=avail[j];rec([...S,v],avail.slice(j+1).filter(w=>+adj(v,w)===sg));
      }
    }
    rec([],Array.from({length:n},(_,i)=>i));
    let min=Infinity,missing=[],bad=0,cutTests=0;
    for(let S of sets){
      let hit=Array.from({length:n},(_,i)=>i).filter(i=>!S.includes(i)).map(x=>S.reduce((m,y,i)=>m+(+adj(x,y)===1-sg?(1<<i):0),0));
      if(!hit.includes((1<<max)-1))missing.push(S);
      for(let m=1;m<(1<<max)-1;m++){
        let z=m.toString(2).replaceAll("0","").length;
        let N=hit.filter(v=>(v&m)&&(v&((1<<max)-1-m))).length;
        const ratio=(N/n)/(Math.min(z,max-z)/max);
        min=Math.min(min,ratio);cutTests++;
        if(N*max<n*Math.min(z,max-z))bad++;
      }
    }
    if(max!==5||sets.length!==205||missing.length!==205||bad!==0)throw Error("Paley check failed");
    out.push({sg,max,count:sets.length,minCutRatio:min,cutTests,noFullWord:missing.length,example:missing[0],bad});
  }
  return out;
}
console.log(JSON.stringify({wordFixture:checkWordFixture(),paley:checkPaley()},null,2));
