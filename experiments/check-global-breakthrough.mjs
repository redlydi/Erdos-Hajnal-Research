import assert from "node:assert/strict";
let cloneCases=0, orderedTupleChecks=0, moduleCases=0, switchCases=0;
function monotone(G, labels) {
  let yes=true,no=true;
  for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){
    const bit=G[labels[i]][labels[j]];
    yes&&=bit===1;no&&=bit===0;
  }
  return (yes?1:0)+(no?1:0);
}
function tupleCount(n,k,fn,prefix=[]){
 if(prefix.length===k) return fn(prefix);
 let s=0;for(let i=0;i<n;i++)s+=tupleCount(n,k,fn,[...prefix,i]); return s;
}
const choose=(n,k)=>{let b=1;for(let j=1;j<=k;j++)b=b*(n-j+1)/j;return b;};
for(let mask=0;mask<64;mask++){
 const G=Array.from({length:3},()=>Array(3).fill(0));
 let l=0; for(let i=0;i<3;i++)for(let j=i;j<3;j++){G[i][j]=G[j][i]=(mask>>l)&1;l++;}
 for(let k=2;k<=5;k++)for(let a=0;a<3;a++)for(let t=0;t<2;t++){
   const L=G.map(row=>[...row]); for(let i=0;i<3;i++)L[i].push(G[i][a]);L.push([...G[a],t]);
   const actual=tupleCount(4,k,B=>{orderedTupleChecks++;return monotone(L,B);});
   let pred=0;
   for(let j=0;j<=k;j++)pred+=choose(k,j)*tupleCount(3,k-j,B=>monotone(L,[...B,...Array(j).fill(3)]));
   const clonePair=tupleCount(3,k-2,B=>monotone(L,[...B,3,3]));
   const colorRoot=tupleCount(3,k-2,B=>{
      const rows=[...B,a];for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)
       if(G[rows[i]][rows[j]]!==t)return 0;return 1;
   });
   assert.equal(actual,pred);assert.equal(clonePair,colorRoot);cloneCases++;
 }
}
const pop=i=>{let s=0;for(;i;i&=i-1)s++;return s;};
function forbiddenP4(G){
 const bad=[];let n=G.length;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 const V=[a,b,c,d],degs=V.map(i=>V.reduce((s,j)=>s+G[i][j],0)).sort();
 if(degs.join()==="1,1,2,2")bad.push(V.reduce((s,v)=>s|(1<<v),0));
 }return bad;
}
const widths=[1,2,2,3], unit=[0,1,1,2,2,3,3,3], sums=Array.from({length:16},(_,s)=>widths.reduce((p,w,i)=>p+(((s>>i)&1)*w),0));
for(let mask=0;mask<64;mask++){
 const Q=Array.from({length:4},()=>Array(4).fill(0));let l=0;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){Q[i][j]=Q[j][i]=(mask>>l)&1;l++;}
 const qb=forbiddenP4(Q);
 const expect=Math.max(...sums.filter((_,s)=>!qb.some(d=>(s&d)===d)));
 for(let c=0;c<32;c++){
 const G=unit.map((I,i)=>unit.map((J,j)=>I===J?0:Q[I][J]));let b=0;
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(unit[i]===unit[j]){G[i][j]=G[j][i]=(c>>b)&1;b++;}
 const gb=forbiddenP4(G);
 let found=0; for(let s=0;s<256;s++)if(!gb.some(d=>(s&d)===d))found=Math.max(found,pop(s));
 assert.equal(found,expect);moduleCases++;
 }
}
for(let n=0;n<=8;n++)for(let a=0;a<(1<<n);a++)for(let b=0;b<(1<<n);b++){
 let toggled=0;for(let j=0;j<n;j++)toggled^=(a>>j)&(b>>j)&1;
 assert.equal(toggled,pop(a&b)%2);switchCases++;
}
console.log(JSON.stringify({cloneCases,orderedTupleChecks,moduleCases,switchCases}));
