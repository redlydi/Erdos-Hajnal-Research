// Petersen[C6]: exact nested induced C6 powers and equal-bank purity audit.
// Run: node c6-nested-purity-audit.mjs
const labels=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)labels.push(1<<i|1<<j);
const n=labels.length, W=6, test=(a,b)=>a!==b&&!(labels[a]&labels[b]);
const cycle=(a,b)=>Math.min(Math.abs(a-b),W-Math.abs(a-b))===1;
const adj=(a,b)=>{
  const i=Math.floor(a/W),j=Math.floor(b/W);
  return i===j?cycle(a%W,b%W):test(i,j);
};
function pop(m){let k=0;while(m){m&=m-1;k++;}return k;}
function inducedCycles(){
  let c6=0;
  for(let m=1;m<(1<<n);m++)if(pop(m)===6){
    const I=labels.map((_,i)=>i).filter(i=>m>>i&1);
    if(I.some(i=>I.filter(j=>test(i,j)).length!==2))continue;
    const seen=new Set(),stack=[I[0]];
    while(stack.length){const a=stack.pop();if(!seen.has(a)){seen.add(a);stack.push(...I.filter(j=>test(a,j)));}}
    if(seen.size===6)c6++;
  }
  return c6;
}
function pureWidth(color,substitute){
  const inner=[];
  for(let a=1;a<(1<<W);a++)for(let b=1;b<(1<<W);b++)if(!(a&b)){
    let valid=true;
    for(let i=0;i<W;i++)for(let j=0;j<W;j++)
      if((a>>i&1)&&(b>>j&1)&&+cycle(i,j)!==color)valid=false;
    if(valid)inner.push([pop(a),pop(b)]);
  }
  let best=0;
  const N=(1<<n)-1;
  for(let a=1;a<=N;a++){
    let allowed=N;
    for(let i=0;i<n;i++)if(a>>i&1)for(let j=0;j<n;j++)
      if((i===j&&!substitute)||(i!==j&&+test(i,j)!==color))allowed&=~(1<<j);
    for(let b=allowed;b;b=(b-1)&allowed){
      if(!substitute){best=Math.max(best,Math.min(pop(a),pop(b)));continue;}
      let sums=[[pop(a&~b)*W,pop(b&~a)*W]];
      for(let k=0;k<pop(a&b);k++){
        const nxt=new Set();
        for(const [x,y] of sums)for(const [u,v] of inner)nxt.add((x+u)*100+y+v);
        sums=[...nxt].map(z=>[Math.floor(z/100),z%100]);
      }
      for(const [x,y] of sums)best=Math.max(best,Math.min(x,y));
    }
  }
  return best;
}
const triples=[];
for(let a=0;a<n*W;a++)for(let b=a+1;b<n*W;b++)if(adj(a,b))
for(let c=b+1;c<n*W;c++)if(adj(a,c)&&adj(b,c))triples.push([a,b,c]);
let pairs=0,prisms=0;
for(let i=0;i<triples.length;i++)for(let j=i+1;j<triples.length;j++){
  const A=triples[i],B=triples[j];
  if(A.some(a=>B.includes(a)))continue;
  pairs++;
  if(A.every(a=>B.filter(b=>adj(a,b)).length===1)&&
     B.every(b=>A.filter(a=>adj(a,b)).length===1))prisms++;
}
const base=[pureWidth(0,false),pureWidth(1,false)];
const sub=[pureWidth(0,true),pureWidth(1,true)];
const c6=inducedCycles();
if(prisms||c6!==10||base[0]!==2||base[1]!==1||
   sub.some((x,i)=>x<base[i]*W||x>=(base[i]+1)*W))
  throw new Error(JSON.stringify({prisms,c6,base,sub}));
console.log(JSON.stringify({vertices:n*W,baseC6:c6,canonicalNestedC6:c6,
  basePureWidths:base,subPureWidths:sub,triangles:triples.length,trianglePairs:pairs,prisms}));

