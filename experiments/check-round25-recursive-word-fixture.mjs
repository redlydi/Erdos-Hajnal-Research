// Literal recursion fixture; only h=1,2 exhaustively checked here.
function fixture(h){
 const nodes=[],term=[];
 function rec(p){if(p.length===h){term.push({p,type:"t"});return}nodes.push(p);for(let i=0;i<4;i++)rec([...p,i])}
 rec([]);
 const donors=nodes.flatMap(p=>Array.from({length:16},(_,m)=>m).filter(m=>m!==9).map(m=>({p,m,type:"d"})));
 const X={type:"x",p:[]},V=[...term,...donors,X];
 const pref=(p,q)=>p.every((x,i)=>q[i]===x);
 function rel(p,q){let i=0;while(i<p.length&&i<q.length&&p[i]===q[i])i++;return i}
 function edge(a,b){
  if(a===b)return false;
  if(a.type==="x"||b.type==="x")return (a.type==="x"?b:a).type==="d";
  if(a.type==="t"&&b.type==="t"){let i=rel(a.p,b.p);return Math.abs(a.p[i]-b.p[i])===1}
  if(a.type==="t")[a,b]=[b,a];
  if(b.type==="t"){let i=rel(a.p,b.p);if(i===a.p.length)return !!(a.m&(1<<b.p[i]));return Math.abs(a.p[i]-b.p[i])===1}
  let i=rel(a.p,b.p);
  if(i===a.p.length&&i===b.p.length){let x=Math.min(a.m,b.m),y=Math.max(a.m,b.m);return !((x===1&&(y===4||y===12))||((x===2||x===3)&&y===8))}
  if(i===b.p.length)[a,b]=[b,a];
  if(pref(a.p,b.p)&&((a.m===1&&b.p[a.p.length]===3)||(a.m===8&&b.p[a.p.length]===0)))return false;
  return true;
 }
 const n=V.length,M=V.map(a=>V.map(b=>edge(a,b)?1:0));let checked=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){
  checked++;
  if(M[a][b]+M[a][c]+M[a][d]+M[a][e]!==2)continue;
  if(M[b][a]+M[b][c]+M[b][d]+M[b][e]!==2)continue;
  if(M[c][a]+M[c][b]+M[c][d]+M[c][e]!==2)continue;
  if(M[d][a]+M[d][b]+M[d][c]+M[d][e]!==2)continue;
  if(M[e][a]+M[e][b]+M[e][c]+M[e][d]===2)throw Error("C5 found");
 }
 let cores=0;
 // Every induced P4 from terminal set, oriented by its path, has exact
 // 15 allowable words among the positive neighbors of the SAME apex.
 const T=term.length;
 for(let a=0;a<T;a++)for(let b=a+1;b<T;b++)for(let c=b+1;c<T;c++)for(let d=c+1;d<T;d++){
  const S=[a,b,c,d],deg=S.map(x=>S.reduce((n,y)=>n+M[x][y],0));
  if(deg.slice().sort((a,b)=>a-b).join()!=="1,1,2,2")continue;
  let v=S[deg.indexOf(1)],order=[v];
  while(order.length<4){let p=order.at(-1),q=S.find(i=>!order.includes(i)&&M[p][i]);if(q===undefined)throw Error("not P4");order.push(q)}
  const words=new Set(donors.map((_,j)=>order.reduce((w,i,r)=>w+((M[T+j][i]?1:0)<<r),0)));
  if(words.size!==15||words.has(9))throw Error("wrong full projection");
  cores++;
 }
 return {h,n,checked,C5:0,P4cores:cores};
}
console.log(JSON.stringify([fixture(1),fixture(2)],null,2));
