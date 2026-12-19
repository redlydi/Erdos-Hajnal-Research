"use strict";
const out = [];
const check = (v, m) => {if(!v) throw Error(m||"check");};
const pair=(u,v)=>u<v?u+":"+v:v+":"+u;
const H=(u,v)=>u!==v && Math.abs(u-v)!==1;
const J=(b,u,v)=> b===1 && pair(u,v)==="0:1" ? true :
                    b===0 && pair(u,v)==="0:2" ? false : H(u,v);
const n=4+6*4;
const F=Array.from({length:n},()=>new Uint8Array(n));
const put=(u,v)=>{F[u][v]=F[v][u]=1;};
const frames=[];
let offset=4;
for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){
 const b=+(v===u+1), ends=b?[0,1]:[0,2];
 const map=Array(6);map[ends[0]]=u;map[ends[1]]=v;
 for(let j=0;j<6;j++)if(map[j]===undefined)map[j]=offset++;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(J(b,i,j))put(map[i],map[j]);
 frames.push([b,map]);
}
check(offset===n);
for(const [b,map] of frames)
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)check(!!F[map[i]][map[j]]===J(b,i,j));
for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)check(!!F[u][v]===(v===u+1));
let nsets=0;
function choose(prefix,next){
 if(prefix.length===6){
  nsets++;
  const g=prefix.map(x=>prefix.filter(y=>x!==y&&!F[x][y]));
  const deg=g.map(a=>a.length).sort();
  if(deg.join("")!=="112222")return;
  const seen=new Set([prefix[0]]);
  for(const x of seen)for(const y of g[prefix.indexOf(x)])seen.add(y);
  check(seen.size!==6,"induced complement P6 found");
  return;
 }
 for(let j=next;j<=n-(6-prefix.length);j++)choose([...prefix,j],j+1);
}
choose([],0);
console.log({seedSize:n,ports:4,designatedRepairCores:frames.length,sixSets:nsets,inducedTarget:0});
