"use strict";
let seed=6418969;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
let checked=0,maxRatio=0;
for(let trial=0;trial<8192;trial++){
 const k=2+trial%4,n=2*k,c=Array.from({length:n},()=>1+Math.floor(4*rand()));
 const E=[], A=Array.from({length:n},()=>Array(n).fill(false));
 const D=[.08,.22,.52,.78][Math.floor(trial/4)%4];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i>>1)!==(j>>1)&&rand()<D){E.push([i,j]);A[i][j]=A[j][i]=true;}
 let cover=Infinity;
 for(let m=0;m<(1<<n);m++)if(E.every(([i,j])=>m>>i&1||m>>j&1)){
  let w=0;for(let i=0;i<n;i++)if(m>>i&1)w+=c[i];cover=Math.min(cover,w);
 }
 let r=0;
 function go(pos,z,banks){
   r=Math.max(r,z.length);
   for(let i=pos;i<E.length;i++){
    const [a,b]=E[i], f=(1<<(a>>1))|(1<<(b>>1));
    if((f&banks)||z.some(([v,w])=>A[a][v]||A[a][w]||A[b][v]||A[b][w]))continue;
    go(i+1,[...z,E[i]],banks|f);
   }
 }
 go(0,[],0);
 const energy=E.reduce((v,[a,b])=>v+c[a]*c[b],0);
 let squares=0;for(let j=0;j<k;j++)squares+=(c[2*j]+c[2*j+1])**2;
 const rhs=4*r*(2*energy+squares);
 if(cover*cover>rhs||(!r&&E.length))throw Error(JSON.stringify({trial,c,E,cover,r,energy,squares}));
 if(rhs)maxRatio=Math.max(maxRatio,cover*cover/rhs);
 checked++;
}
const result={checked,maxRatio,failures:0};
console.log(JSON.stringify(result));
