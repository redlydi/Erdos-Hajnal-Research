// Finite regressions for the nongrid mechanisms. Run with Node.js.
'use strict';
const assert=require('node:assert/strict');
const bit=i=>1<<i;
function graph(n,code){
 const g=Array(n).fill(0);let k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(code&bit(k)){g[i]|=bit(j);g[j]|=bit(i);}
 return g;
}
function masks(n,k){
 const ans=[];function go(i,a){if(a.length===k){ans.push(a);return;}for(let j=i;j<=n-k+a.length;j++)go(j+1,a.concat(j));}
 go(0,[]);return ans;
}
function perm(a,p=[],out=[]){if(!a.length){out.push(p);return out;}for(const x of a)perm(a.filter(y=>y!==x),p.concat(x),out);return out;}
function adj(g,i,j){return (g[i]&bit(j))!==0;}
const hP4=graph(4,1+8+32), hC4=graph(4,1+4+8+32), perms4=perm([0,1,2,3]);
function isomorphic4(g,U,H){
 return perms4.some(p=>{for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(adj(g,U[p[i]],U[p[j]])!==adj(H,i,j))return false;return true;});
}
function extend(g,row){return g.map((a,i)=>a|((row&bit(i))?bit(g.length):0)).concat(row);}
function free4(g,H){return masks(g.length,4).every(S=>!isomorphic4(g,S,H));}
function choices(x){const a=[];for(let i=0;i<32;i++)if(x&bit(i))a.push(i);return a;}
let pairs=0, switches=0, nestedMoments=0;
for(const H of [hP4,hC4])for(let n=3;n<=5;n++)for(let code=0;code<2**(n*(n-1)/2);code++){
 const g=graph(n,code);if(!free4(g,H))continue;
 const old=masks(n,3), legal=[], clauses=[];
 for(const S of old){const scope=S.reduce((a,b)=>a|bit(b),0);
   for(let b=scope;;b=(b-1)&scope){if(isomorphic4(extend(g,b),S.concat(n),H))clauses.push([scope,b]);if(!b)break;}
 }
 const q=[];
 for(let row=0;row<2**n;row++) {
   if(!clauses.some(([S,b])=>(row&S)===b))legal.push(row);
   const f=extend(g,row);q[row]=old.filter(S=>{
      const sig=adj(f,n,S[0]),X=S.concat(n);
      for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)if(adj(f,X[u],X[v])!==sig)return false;
      return true;
   }).length;
 }
 const legalSet=new Set(legal);
 for(let i=0;i<legal.length;i++)for(let j=i+1;j<legal.length;j++){
  const a=legal[i],b=legal[j],D=a^b;
  let comp=choices(D).map(bit);
  for(const [scope,want] of clauses){const m=scope&D;if(((a^want)&scope&~D)!==0)continue;
     assert(choices(m).length>=2);let fused=0;
     comp=comp.filter(c=>{if(c&m){fused|=c;return false;}return true;});comp.push(fused);
  }
  let sum=0;
  for(let m=0;m<2**comp.length;m++){
    let row=a;for(let k=0;k<comp.length;k++)if(m&bit(k))row^=comp[k];
    assert(legalSet.has(row));switches++;sum+=q[row];
  }
  if((a&b)===a){assert(2*sum<=2**comp.length*(q[a]+q[b]));nestedMoments++;}
  pairs++;
 }
}
console.log(JSON.stringify({legalRootPairs:pairs,legalSwitches:switches,nestedMomentChecks:nestedMoments}));

function crossChoices(A,B) {
 const out=[];
 function go(i,used,E) {
   if(i===A.length){out.push(new Set(E));return;}
   go(i+1,used,E);
   for(let j=0;j<B.length;j++)if(!(used&bit(j))){
      const p=8*Math.min(A[i],B[j])+Math.max(A[i],B[j]);go(i+1,used|bit(j),E.concat(p));
   }
 }
 go(0,0,[]);return out;
}
function isPrime(g) {
 const n=g.length,full=bit(n)-1;
 for(let M=1;M<full;M++)if((M&(M-1))!==0){
  let ok=true;for(let i=0;i<n;i++)if(!(M&bit(i))){const a=g[i]&M;if(a!==0&&a!==M){ok=false;break;}}
  if(ok)return false;
 }return true;
}
let configs=0, primeConfigs=0;
const byOrder={};
for(let shape=0;shape<16;shape++){
 let offset=0,C=[];for(let i=0;i<4;i++){const m=1+((shape>>i)&1);C.push(Array.from({length:m},()=>offset++));}
 const A=C[0].concat(C[1]), B=C[2].concat(C[3]), X=C[0].concat(C[2]), Y=C[1].concat(C[3]);
 const a=new Set(A), c=new Set(X), free=[];
 for(let i=0;i<offset;i++)for(let j=i+1;j<offset;j++)if(a.has(i)===a.has(j)&&c.has(i)===c.has(j))free.push([i,j]);
 for(const M of crossChoices(A,B))for(const N of crossChoices(X,Y)){
   let ok=true;const g=Array(offset).fill(0);
   for(let i=0;i<offset;i++)for(let j=i+1;j<offset;j++){
     const ca=a.has(i)!==a.has(j),cb=c.has(i)!==c.has(j),id=8*i+j;
     if(ca&&cb&&(M.has(id)===N.has(id)))ok=false;
     if((ca&&M.has(id))||(!ca&&cb&&!N.has(id))){g[i]|=bit(j);g[j]|=bit(i);}
   }
   if(!ok)continue;
   for(let k=0;k<2**free.length;k++){
     const h=g.slice();for(let i=0;i<free.length;i++)if(k&bit(i)){const [v,w]=free[i];h[v]|=bit(w);h[w]|=bit(v);}
     configs++;
     if(isPrime(h)){primeConfigs++;byOrder[offset]=(byOrder[offset]||0)+1;}
   }
 }
}
console.log(JSON.stringify({fourCellLabeledCutConfigs:configs,primeConfigs,byOrder}));

let connectedHosts=0;
for(let n=3;n<=5;n++)for(let code=0;code<2**(n*(n-1)/2);code++){
 const g=graph(n,code);let S=1;for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(S&bit(i))S|=g[i];
 if(S!==bit(n)-1)continue;
 const lift=g.map((d,i)=>d|bit(n+i)).concat(g.map((d,i)=>(d<<n)|bit(i)));
 assert(isPrime(lift));connectedHosts++;
}
console.log(JSON.stringify({primePrismChecks:connectedHosts}));
