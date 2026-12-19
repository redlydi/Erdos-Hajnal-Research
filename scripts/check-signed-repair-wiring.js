"use strict";
const assert=require("node:assert/strict");
const g=n=>Array.from({length:n},()=>new Uint8Array(n));
const put=(G,a,b)=>{G[a][b]=G[b][a]=1;};
const pairs=n=>Array.from({length:n},(_,a)=>Array.from({length:n-a-1},(_,b)=>[a,a+b+1])).flat();
const key=(a,b)=>a<b?a+":"+b:b+":"+a;
let wired=0, flips=0, oneSign=0;
for(let h=3;h<=5;h++){
 const E=pairs(h);
 for(let mask=1;mask<(1<<E.length)-1;mask++){
  const H=g(h);let r=[null,null];
  E.forEach(([a,b],k)=>{const s=(mask>>k)&1;if(s)put(H,a,b);r[1-s]??=[a,b];});
  const anchors=[];
  E.forEach(([i,j])=>{
    const want=H[i][j],[a,b]=r[want];const roleTo=[...Array(h).keys()].map(v=>v===a?i:v===b?j:h+anchors.length*(h-2)+Array.from({length:v},(_,q)=>q).filter(q=>q!==a&&q!==b).length);
    assert.equal(new Set(roleTo).size,h);
    anchors.push({i,j,a,b,want,roleTo});
  });
  const G=g(h+(h-2)*E.length);
  for(const {a,b,roleTo} of anchors) for(const [u,v] of E) if(key(u,v)!==key(a,b)&&H[u][v]) put(G,roleTo[u],roleTo[v]);
  for(const [u,v] of E) if(H[u][v])put(G,u,v);
  for(const {i,j,a,b,want,roleTo} of anchors){
    assert(E.every(([u,v])=> G[roleTo[u]][roleTo[v]] === (key(u,v)===key(a,b)?want:H[u][v])));
    G[i][j]=G[j][i]=1-want;
    assert(E.every(([u,v])=>G[roleTo[u]][roleTo[v]]===H[u][v]));flips++;
    G[i][j]=G[j][i]=want;
  }
  wired++;
  for(const beta of [0,1]){
    const requested=E.filter(([i,j])=>H[i][j]!==beta);
    const values=Array.from({length:h},(_,i)=>requested.map(([a,b])=>i===b?a:i));
    for(const [i,j] of E) assert.equal(values[i].filter((x,t)=>x===values[j][t]).length, +(H[i][j]!==beta));
    oneSign++;
  }
 }
}
const levels=[[0,0,0,1,2,3],[0,1,2,3,3,3],[0,1,2,0,3,4],[0,2,3,1,2,4],[0,1,4,2,3,4]];
let prism=0;
for(let mask=0;mask<32;mask++) for(const [u,v] of pairs(6)){
 const rows=levels.map((a,j)=>((mask>>j)&1)?a.map(x=>4-x):a);
 const edge=u%3===v%3||Math.floor(u/3)===Math.floor(v/3);
 assert.equal(rows.filter(row=>row[u]===row[v]).length,+edge);
 if(edge) rows.forEach((row,j)=>assert((mask>>j)&1?row[u]>=row[v]:row[u]<=row[v]));
 prism++;
}
const host=g(96);
const torus=(a,b)=>{const x=a%4,y=a>>2,z=b%4,w=b>>2;return (x===z&&((y-w+4)%2===1))||(y===w&&((x-z+4)%2===1));};
for(const [a,b] of pairs(96)){
 const x=Math.floor(a/6),y=Math.floor(b/6),i=a%6,j=b%6;
 if(x===y ? j-i!==1&&j-i!==5 : torus(x,y)) put(host,a,b);
}
const lists=host.map(row=>[...row.keys()].filter(j=>row[j]));
const cubes={};let forbidden=0, frames=0;
// A named anchor is the induced path (t,z,4,3); y must touch 3 and miss 4.
for(let t=0;t<96;t++) for(const z of lists[t]) for(const q of lists[z]) if(q!==t&&!host[t][q])
 for(const b of lists[q]) if(b!==z&&b!==t&&!host[z][b]&&!host[t][b]){
  let corners=0;
  for(const y of lists[b]) if(y!==t&&y!==z&&y!==q&&!host[y][q]){
   const k=2*host[y][t]+host[y][z];corners|=1<<k;if(k===2)forbidden++;
  }
  cubes[corners]=(cubes[corners]||0)+1;frames++;
 }
assert.equal(forbidden,0);assert.equal(cubes[3],497664);assert.equal(cubes[8],192);
console.log({wired,flips,oneSign,prism,frames,cubes,forbidden});
