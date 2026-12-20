"use strict";
// This certificate checks finite fixtures, not the asymptotic statements.
const check=(x,s)=>{if(!x)throw Error(s)};
function subsets(n,k,f,a=[],l=0){
  if(k===0){f(a);return}
  for(let i=l;i<=n-k;i++)subsets(n,k-1,f,[...a,i],i+1);
}
function examine(n,edge) {
  const P=new Set(),B=new Set();let counts=[0,0,0],total=0;
  const key=(a,b)=>Math.min(a,b)*n+Math.max(a,b);
  function path(S,flip) {
    const A=S.map(x=>S.map(y=>+(x!==y && (edge(x,y)^flip)===1)));
    const deg=A.map(L=>L.reduce((x,y)=>x+y,0));
    if(deg.some(d=>d!==1&&d!==2)||deg.filter(d=>d===1).length!==2)return null;
    const ends=deg.map((d,i)=>d===1?i:-1).filter(i=>i>=0);
    const seen=new Set([ends[0]]);for(const i of seen)for(let j=0;j<5;j++)if(A[i][j])seen.add(j);
    return seen.size===5?ends:null;
  }
  subsets(n,5,S=>{
    total++;
    const deg=S.map(x=>S.filter(y=>edge(x,y)).length);
    if(deg.every(x=>x===2))counts[0]++;
    const p=path(S,0);if(p){P.add(key(...p.map(i=>S[i])));counts[1]++}
    if(path(S,1)){
      counts[2]++;
      let squares=0;
      for(let skip=0;skip<5;skip++){
        const V=S.filter((_,i)=>i!==skip);
        if(!V.every(x=>V.filter(y=>edge(x,y)).length===2))continue;
        squares++;
        for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!edge(V[i],V[j]))B.add(key(V[i],V[j]));
      }
      check(squares===1,"house has a unique square");
    }
  });
  check(counts[0]===0,"C5");
  check(![...P].some(e=>B.has(e)),"supports overlap");
  return {n,total,counts,red:P.size,blue:B.size};
}
const cayley=(a,b)=>a!==b&&[1,6,12,17].includes((a-b+18)%18)?1:0;
const dot=(a,b)=>((a&b).toString(2).replaceAll("0","").length)%2;
const fano=(a,b)=>{
  if(a===b)return 0;
  const x=Math.floor(a/3),y=Math.floor(b/3),s=a%3,t=b%3;
  return +(x===y||(s===t&&(x<7)!==(y<7)&&dot(x%7+1,y%7+1)===0));
};
function shield(f) {
 const n=2*f+1;
 const edge=(x,y)=>(x!==y&&(x<f&&y<f&&Math.abs(x-y)===1 ||
     (x<f&&y===2*f)||(y<f&&x===2*f)||Math.abs(x-y)===f&&Math.min(x,y)<f&&Math.max(x,y)<2*f));
 const masks=Array.from({length:f+1},(_,j)=>Array.from({length:f},(_,i)=>+edge(j+f,i)).reduce((a,b,i)=>a+(b<<i),0));
 check(masks.slice(0,f).every((x,i)=>x===(1<<i)),"exact full rank");
 check(!masks.includes(1|(1<<(f-1))),"target trace absent");
 for(const k of [5,6])subsets(n,k,S=>check(!S.every(x=>S.filter(y=>edge(x,y)).length===2)||
    (k===6&&components(S,edge)>1),"induced hole"));
 subsets(n,6,S=>{
  if(S.every(x=>S.filter(y=>edge(x,y)).length===3)){
    let a=0;subsets(6,3,I=>{if(I.every(i=>I.filter(j=>edge(S[i],S[j])).length===2))a++});
    check(a!==2,"triangular prism");
  }
 });
 return {n,masks};
}
function components(S,edge) {
 const visited=new Set();let c=0;
 for(const x of S)if(!visited.has(x)){
  c++;const L=new Set([x]);for(const y of L){visited.add(y);for(const z of S)if(edge(y,z))L.add(z)}
 }
 return c;
}
console.log(JSON.stringify({cayley:examine(18,cayley),fano:examine(42,fano),traces:[4,5].map(shield)}));