// Run: node experiments/check-two-root-profiles.mjs
const types=[];
for(let i=0;i<4;i++)for(let j=i;j<4;j++)types.push([i,j]);
const counts=[];
for(let bit=0;bit<=1;bit++){
 let cases=0,modular=0,leafDual=0,both=0,hard=[];
 for(let i=0;i<types.length;i++)for(let j=i;j<types.length;j++){
  const A=Array.from({length:6},()=>Array(6).fill(false));
  const edge=(x,y)=>{A[x][y]=A[y][x]=true};
  if(bit)edge(0,1);edge(2,3);edge(4,5);
  [...types[i],...types[j]].forEach((w,p)=>{for(let r=0;r<2;r++)if(w>>r&1)edge(r,2+p)});
  let degrees=A.map(row=>row.filter(Boolean).length);
  let md=false;
  for(let m=1;m<63;m++){
   let S=[0,1,2,3,4,5].filter(x=>m>>x&1);
   if(S.length<2)continue;
   if([0,1,2,3,4,5].filter(x=>!(m>>x&1)).every(x=>S.every(y=>A[x][y]===A[x][S[0]]))){md=true;break;}
  }
  let ld=degrees.includes(1)&&degrees.includes(4);
  cases++;if(md)modular++;if(ld)leafDual++;if(md&&ld)both++;
  if(!md&&!ld)hard.push({roles:[types[i],types[j]],degrees});
 }
 counts.push({bit,cases,modular,leafDual,both,certified:modular+leafDual-both,hard});
}
console.log(JSON.stringify(counts));
