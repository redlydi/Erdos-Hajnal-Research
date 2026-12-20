// Node.js or plain V8.  Exact finite checks of signed blocks and physical fixtures.
"use strict";
function choose(n,k,f){const a=[];function go(i){if(a.length===k){f(a.slice());return;}
for(;i<=n-(k-a.length);++i){a.push(i);go(i+1);a.pop();}}go(0);}
function isCycle(A,S,flip=false){
 const e=(x,y)=>Boolean(A[x][y])!==flip;
 if(S.some(x=>S.filter(y=>x!==y&&e(x,y)).length!==2))return false;
 const seen=new Set([S[0]]),stack=[S[0]];
 for(let i=0;i<stack.length;++i)for(const y of S)if(y!==stack[i]&&e(stack[i],y)&&!seen.has(y)){seen.add(y);stack.push(y);}
 return seen.size===S.length;
}
function graph(n){const A=Array.from({length:n},()=>Array(n).fill(false));return [A,(a,b)=>{A[a][b]=A[b][a]=true;}];}
let blocks=0,fills=0;
for(let code=0;code<3**9;++code){
 const a=Array.from({length:9},(_,i)=>Math.floor(code/3**i)%3);
 const mono=x=>new Set(x.filter(Boolean)).size<=1;
 if(![0,1,2].every(i=>mono(a.slice(3*i,3*i+3))&&mono([a[i],a[i+3],a[i+6]])))continue;
 const r=a.filter(x=>x===0).length,b=a.filter(x=>x===1).length,c=9-r-b;
 if(2*Math.min(b,c)>r)throw Error("minority certificate bound");
 for(let j=0;j<=r;++j){if(Math.min(b+j,c+r-j)*2>3*r)throw Error("table bound");++fills;}
 ++blocks;
}
const [S,add]=graph(19), map=new Map();
for(let x=0,i=4;x<16;++x)if(x!==9)map.set(x,i++);
for(let i=0;i<3;++i)add(i,i+1);
for(const [m,v] of map)for(let i=0;i<4;++i)if((m>>i)&1)add(v,i);
for(const [a,b] of [[5,11],[7,11],[10,13],[13,14],[2,4],[0,2],[0,4]])add(map.get(a),map.get(b));
let c5=0,c6=0,prism=0;
choose(S.length,5,X=>{if(isCycle(S,X))++c5;});
choose(S.length,6,X=>{if(isCycle(S,X))++c6;if(isCycle(S,X,true))++prism;});
const w=map.get(0),y=map.get(2),z=map.get(4);
if(c5||c6||prism!==9||!S[w][y]||!S[w][z]||!S[y][z]||[0,1,2,3].some(i=>S[w][i]))throw Error("wrong shell");
for(let v=0;v<S.length;++v)if(![1,2,y,w].includes(v)&&S[v][2]&&!S[v][1]&&!S[v][y]&&S[w][v])throw Error("unexpected last-role repair");
for(let v=0;v<S.length;++v)if(![1,2,z,w].includes(v)&&S[v][1]&&!S[v][2]&&!S[v][z]&&S[w][v])throw Error("unexpected first-role repair");
const [A,push]=graph(23), jobs=[], row=[];
for(let i=0;i<3;++i){const b=2+7*i, zz=b+1,t=b+2,D=[b+3,b+4],R=[b+5,b+6]; push(0,1);push(1,b);push(b,zz);push(zz,t);D.forEach(v=>{push(v,1);push(v,zz);R.forEach(r=>push(v,r));});jobs.push([0,1,b,zz,t]);row.push(R);}
function replacement(job,x){return !job.slice(1).includes(x)&&job.slice(1).every((v,i)=>A[x][v]===(i===0));}
for(let j=0;j<3;++j)for(let r=0;r<3;++r)for(const x of row[r]){
 const hit=A[x].some((e,v)=>e&&replacement(jobs[j],v));if(hit!==(r!==j)||jobs[j].some(v=>A[x][v]))throw Error("miss certificate");
}
let other5=0,other6=0,otherPrism=0;
choose(A.length,5,X=>{if(isCycle(A,X))++other5;});
choose(A.length,6,X=>{if(isCycle(A,X))++other6;if(isCycle(A,X,true))++otherPrism;});
if(other5||other6||otherPrism)throw Error("unexpected target in same-core fixture");
console.log(JSON.stringify({blocks,fills,shell:{n:19,c5,c6,prism},sameCore:{n:23,c5:other5,c6:other6,prism:otherPrism}}));
