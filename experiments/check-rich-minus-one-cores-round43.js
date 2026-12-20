"use strict";
function specimen(h,rootEdges,missing,guestEdges){
 const f=h-1, words=Array.from({length:1<<f},(_,i)=>i).filter(w=>w!==missing), n=f+words.length;
 const A=Array.from({length:n},()=>new Uint8Array(n));
 const e=(a,b)=>{A[a][b]=A[b][a]=1;};
 for(const [a,b] of rootEdges)e(a,b);
 for(let j=0;j<words.length;j++)for(let i=0;i<f;i++)if(words[j]>>i&1)e(i,f+j);
 for(const [a,b] of guestEdges)e(f+words.indexOf(a),f+words.indexOf(b));
 const S=[];let total=0,bad=0;
 function check(i){
  if(S.length===h){
   total++;
   for(const a of S){let d=0;for(const b of S)if(a!==b)d+=h===5?A[a][b]:1-A[a][b];if(d!==2)return;}
   const q=[S[0]],v=new Set(q);for(let z=0;z<q.length;z++)for(const b of S)if(q[z]!==b&&(h===5?A[q[z]][b]:1-A[q[z]][b])&&!v.has(b))v.add(b),q.push(b);
   if(v.size===h)bad++;return;
  }
  for(let j=i;j<=n-(h-S.length);j++){S.push(j);check(j+1);S.pop();}
 }
 check(0);
 for(let k=0;k<f;k++){let found=new Set();for(const w of words)found.add((w&((1<<k)-1))|((w>>(k+1))<<k));if(found.size!==(1<<(f-1)))throw Error("projection");}
 if(bad)throw Error(JSON.stringify({h,n,total,bad}));
 return {n,total,bad,properProjections:f,words:words.length};
}
const c5=specimen(5,[[0,1],[1,2],[2,3]],9,[[5,11],[7,11],[10,13],[13,14]]);
const prism=specimen(6,[[0,1],[1,2],[0,2],[3,4],[0,3],[1,4]],28,[[14,29],[15,29],[21,30],[23,30]]);
const result={c5,prism,complementC6Freeness:"literal complement of verified prism-free graph"};
console.log(JSON.stringify(result));
