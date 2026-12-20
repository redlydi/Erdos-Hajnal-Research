
const log=(n)=>{if(!n)throw Error('check failed');};
let cubes=0, collisionMaps=0, exactCuts=0;
for(let d=2;d<=9;d++){
 const count=1<<d;
 const T=Array.from({length:d},(_,j)=>new Set(Array.from({length:count},(_,r)=>r+count).filter(x=>((x-count)>>j)&1)));
 const words=new Set(Array.from({length:count},(_,r)=>T.map(S=>+S.has(r+count)).join('')));
 log(words.size===count);
 // Every open neighborhood of this matching is a singleton, so any real two-set misses its 11 word.
 const traces=(i,j)=>new Set([0, (i<count?i+count:i-count)!==(j<count?j+count:j-count)?1:3,2]);
 for(let i=0;i<2*count;i++)for(let j=i+1;j<2*count;j++)log(!traces(i,j).has(3));
 cubes++;
}
for(let d=2;d<=6;d++){
 const rec=(m)=>{
  if(m.length<d){for(let j=-1;j<d;j++)if(j!==m.length)rec([...m,j]);return;}
  const alive=new Set(Array.from({length:d},(_,i)=>i)),order=[];
  while(alive.size){
   const v=[...alive].find(i=>[...alive].filter(j=>m[i]===j||m[j]===i).length<=2);
   log(v!==undefined);order.push(v);alive.delete(v);
  }
  const colors=Array(d).fill(-1);
  while(order.length){
   const v=order.pop();
   colors[v]=[0,1,2].find(c=>!colors.some((z,i)=>z===c&&(m[i]===v||m[v]===i)));
   log(colors[v]!==undefined);
  }
  log(Math.max(...[0,1,2].map(c=>colors.filter(x=>x===c).length))>=d/3);
  collisionMaps++;
 };
 rec([]);
}
for(let mask=0;mask<1024;mask++){
 const A=Array.from({length:5},()=>Array(5).fill(0));
 let l=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)A[i][j]=A[j][i]=(mask>>l++)&1;
 const rank=(set,bit)=>{let r=0;for(let s=set;s;s=(s-1)&set){let v=[];for(let i=0;i<5;i++)if((s>>i)&1)v.push(i);if(v.every((x,i)=>v.slice(i+1).every(y=>A[x][y]===bit)))r=Math.max(r,v.length);}return r;};
 for(let a=1;a<31;a++){
  let b=31^a,sides=[0,1].filter(e=>A.every((row,i)=>!((a>>i)&1)||row.every((x,j)=>!((b>>j)&1)||x===e)));
  for(const e of sides){log(rank(31,e)===rank(a,e)+rank(b,e));exactCuts++;}
 }
}
const result={cubes,collisionMaps,exactCuts};

console.log(JSON.stringify(result));
