"use strict";
const A=require("node:assert/strict");
const g=n=>Array.from({length:n},()=>new Uint8Array(n));
const put=(G,a,b)=>{G[a][b]=G[b][a]=1;};
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const key=(a,b)=>a<b?a+":"+b:b+":"+a;
const sig=["01","04","12","23","34"];
function allRepairs(G){
 const H=new Set(sig), pos=new Set([...sig,"14"]), neg=new Set(sig.filter(e=>e!=="04"));
 const n=G.length;
 function mapCounts(T,u,v){
  let count=0;const actual=new Set();const S=[];
  function go(i,used){
   if(i===5){count++;if(u>=0)actual.add(key(S[u],S[v]));return;}
   for(let j=0;j<n;j++)if(!(used>>j&1)&&S.every((k,a)=>!!G[k][j]===T.has(""+a+i))){
    S.push(j);go(i+1,used|(1<<j));S.pop();
   }
  }
  go(0,0);return {count,actual};
 }
 return [mapCounts(H,-1,-1),mapCounts(neg,0,4),mapCounts(pos,1,4)];
}
const G=g(8);
for(const [a,b] of [[0,1],[1,2],[2,3],[3,4],[3,5],[3,6],[1,5],[1,6],[0,6],[4,6],[5,6],[0,7],[2,7],[4,7],[6,7]])put(G,a,b);
const [h8,n8,p8]=allRepairs(G);
A.equal(h8.count,0);A.equal(n8.count,18);A.equal(p8.count,12);
A.deepEqual([...n8.actual].sort(),["0:4","0:5","1:3","1:7","3:7","4:5"]);
A.deepEqual([...p8.actual].sort(),["1:6","3:6","6:7"]);
const G18=g(18);
for(const [a,b] of pairs(18))if([1,3,5,6,7,11,12,13,15,17].includes(b-a))put(G18,a,b);
const [h18,n18,p18]=allRepairs(G18);
A.equal(h18.count,0);A.equal(n18.count,324);A.equal(p18.count,2376);
for(const [a,b] of pairs(18)){
 const d=b-a;
 A.equal(n18.actual.has(key(a,b)),d%2===0&&d%6!==0);
 A.equal(p18.actual.has(key(a,b)),d===6||d===12||(d%2===1&&d%6!==3));
}
function conn(S,E){
 let now=S&-S;
 while(true){
  let next=now;
  for(const z of E){const [a,b]=z.split(":").map(Number);
    if((S>>a&1)&&(S>>b&1)){if(now>>a&1)next|=1<<b;if(now>>b&1)next|=1<<a;}
  }
  if(now===next)return now===S;
  now=next;
 }
}
let scopes=0;
for(const [n,neg,pos] of [[8,n8.actual,p8.actual],[18,n18.actual,p18.actual]]){
 const negArray=[...neg].map(s=>s.split(":").map(Number));
 const posArray=[...pos].map(s=>s.split(":").map(Number));
 function f(S,E){let M=S&-S;while(true){let T=M;for(const [a,b] of E)if((S>>a&1)&&(S>>b&1)){
 if(M>>a&1)T|=1<<b;if(M>>b&1)T|=1<<a;
 }if(T===M)return M===S;M=T;}}
 for(let S=1;S<1<<n;S++)if(S&(S-1)){A(!(f(S,negArray)&&f(S,posArray)));scopes++;}
}
let checks=0;
const patterns=[[0,1],[1,2],[2,3]];
for(let mask=0;mask<1024;mask++){
 const D=g(5),Es=pairs(5);Es.forEach(([a,b],i)=>{if(mask>>i&1)put(D,a,b);});
 const deg=Math.max(...D.map(r=>r.reduce((a,b)=>a+b,0)));
 const n=5;const walk2=(a,b)=>Array.from({length:n},(_,x)=>D[a][x]*D[x][b]).reduce((a,b)=>a+b,0);
 const walk3=(a,b)=>Array.from({length:n},(_,x)=>D[a][x]*walk2(x,b)).reduce((a,b)=>a+b,0);
 const P=[];
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let d=0;d<n;d++){
   if(new Set([a,b,c,d]).size===4&&D[a][b]&&D[b][c]&&D[c][d]&&!D[a][c]&&!D[b][d]&&!D[a][d])P.push([a,b,c,d]);
 }
 for(let sample=0;sample<12;sample++){
   const gray=new Set(Es.filter((_,k)=>((mask*6637+sample*3571)>>(k%13))&1).map(([a,b])=>key(a,b)));
   let W1=0,W2=0,W3=0;
   for(const [a,b] of Es)if(gray.has(key(a,b))){
     if(D[a][b])W1+=2;else{W2+=2*walk2(a,b);W3+=2*walk3(a,b);}
   }
   const burden=P.filter(x=>pairs(4).some(([a,b])=>gray.has(key(x[a],x[b])))).length;
   A(burden<=3*deg*deg*W1+2*deg*W2+W3);checks++;
 }
}
console.log({counts8:[h8.count,n8.count,p8.count],counts18:[h18.count,n18.count,p18.count],certifiedScopes:scopes,grayChargeChecks:checks});
