
const assert=(x)=>{if(!x)throw Error('assert');};
function fixture(d,M){
 const rows=[],all=[],edge=new Set(),cols=Array.from({length:d},()=>[]);
 const add=(a,b)=>{edge.add(Math.min(a,b)+','+Math.max(a,b))};
 for(let word=0;word<1<<d;word++)for(let copy=0;copy<M;copy++){
  const R=Array.from({length:4},()=>all.push(0)-1);rows.push([word,R]);for(let i=0;i<3;i++)add(R[i],R[i+1]);
  for(let j=0;j<d;j++)if(word>>j&1){const y=all.push(0)-1;cols[j].push(y);for(const x of R)add(x,y);}
 }
 const e=(a,b)=>edge.has(Math.min(a,b)+','+Math.max(a,b));let tested=0;
 for(let a=0;a<all.length;a++)for(let b=a+1;b<all.length;b++)for(let c=b+1;c<all.length;c++)for(let d=c+1;d<all.length;d++)for(let f=d+1;f<all.length;f++){
  const S=[a,b,c,d,f];assert(!S.every(x=>S.filter(y=>e(x,y)).length===2));tested++;
 }
 const hit=new Set(rows.flatMap(([p,R])=>R.map(x=>cols.map(T=>+T.some(y=>e(x,y))).join(''))));
 assert(hit.size===1<<d);
 let reps=0;const visit=(a)=>{if(a.length===d){reps++;assert(new Set(rows.flatMap(([_,R])=>R.map(x=>a.map(y=>+e(x,y)).join('')))).size<=d+1);return;}for(const y of cols[a.length])visit([...a,y]);};visit([]);
 return {tested,reps};
}
let partitions=0;
for(let mask=0;mask<1024;mask++){
 const n=5,N=(1<<n)-1,E=Array.from({length:n},()=>Array(n).fill(0));
 let l=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E[i][j]=E[j][i]=mask>>l++&1;
 for(const bit of [0,1]){
 const ok=Array(1<<n).fill(0),co=ok.slice(),ar=ok.slice();
 ok[0]=1;for(let S=1;S<=N;S++){const V=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);ok[S]=+V.every((x,j)=>V.slice(j+1).every(y=>E[x][y]===bit));
 co[S]=n;for(let T=S;T;T=(T-1)&S){if(ok[T]){co[S]=Math.min(co[S],1+co[S^T]);ar[S]=Math.max(ar[S],T.toString(2).replaceAll('0','').length);}}}
 for(let f=0;f<3**n;f++){
  const b=[0,0,0],idx=[];let z=f;for(let i=0;i<n;i++){idx[i]=z%3;z=Math.floor(z/3);b[idx[i]]|=1<<i;}
  let q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(idx[i]!==idx[j]&&E[i][j]!==bit)q++;
  assert(2*ar[N]*q>=n*(n-ar[N]*Math.max(...b.map(x=>co[x]))));partitions++;
 }
 }
}
let parity=0;
for(let l=7;l<=151;l+=2)for(let r=1;4*r+2<l;r++){
 assert(Math.floor(l/2)<l/2);
 const dist=(i,j)=>Math.min(Math.abs(i-j),l-Math.abs(i-j));
 for(let d=0;d<l;d++){const v=Array.from({length:l},(_,i)=>i).filter(x=>dist(x,0)<=r&&dist(x,d)<=r);
 assert(v.length===0||v.every(x=>((dist(x,0)+dist(x,d))&1)===((dist(v[0],0)+dist(v[0],d))&1)));parity++;}
}
const result={fixture:fixture(2,2),partitions,parity};

console.log(JSON.stringify(result));
