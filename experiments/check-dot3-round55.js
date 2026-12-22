// Finite sanity checks of the combinatorial lemmas, not an EH optimizer simulation.
let seed=17351;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function run(trials=1200){
let union=0,tax=0,pairs=0,diagonal=0,eps=1e-9;
const add=(a,b)=>a+b;
for(let it=0;it<trials;it++){
 const n=3+Math.floor(rnd()*3), sign=rnd()<.5?1:0;
 const adj=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=0;y<x;y++)adj[x][y]=adj[y][x]=rnd()<.5?1:0;
 const vertices=(mask)=>Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1);
 const good=Array.from({length:1<<n},(_,mask)=>mask).filter(mask=>{let a=vertices(mask);return a.every((x,j)=>a.slice(0,j).every(y=>adj[x][y]!==sign))});
 const raw=Array.from({length:n},()=>.02+rnd()), scale=Math.max(...good.map(mask=>vertices(mask).map(x=>raw[x]).reduce(add,0)));
 const w=raw.map(x=>x/scale),R=1+3*rnd(),k=2+Math.floor(rnd()*4),colors=[];
 for(let i=0;i<k;i++){
  const T=1+Math.floor(rnd()*((1<<n)-1));
  const allowed=good.filter(mask=>(mask&T)===mask),alpha=Math.max(...allowed.map(mask=>vertices(mask).length));
  const sat=allowed.filter(mask=>vertices(mask).length===alpha),mix=sat.map(()=>.01+rnd()),s=mix.reduce(add,0);
  const pi=Array(n).fill(0);
  for(let j=0;j<sat.length;j++)for(const x of vertices(sat[j]))pi[x]+=mix[j]/(s*alpha);
  let a=0,g=0;
  for(let x=0;x<n;x++)if(pi[x]){a+=pi[x]*Math.min(w[x]*alpha,R);g+=pi[x]*Math.log(1/(alpha*w[x]));}
  if(-Math.log(a)>g+1/(Math.E*R)+eps||g<-eps||a>1+eps)throw Error('clipped packet');
  colors.push({pi,a,g});
 }
 function cut(A,B,augmented){
  let ans=1;
  for(let i=0;i<1<<n;i++)for(let j=0;j<1<<n;j++){
    const S=vertices(i),T=vertices(j);
    let z=2-S.map(x=>A[x]).reduce(add,0)-T.map(x=>B[x]).reduce(add,0);
    for(const x of S)for(const y of T)if(x===y?augmented:adj[x][y]===sign)z+=A[x]*B[y]/Math.max(w[x],w[y]);
    ans=Math.min(ans,z);
  }
  return ans;
 }
 let cost=0;
 for(let a=0;a<k;a++)for(let b=0;b<a;b++){
    const A=colors[a],B=colors[b],m=cut(A.pi,B.pi,false),M=cut(A.pi,B.pi,true),d=A.pi.map((p,x)=>p*B.pi[x]/w[x]).reduce(add,0);
    if(M+eps<m||M>m+d+eps||A.a+B.a>1+R*R*M+eps)throw Error('mincut pair or equality correction');
    cost+=M;pairs++;
 }
 if(colors.map(x=>x.a).reduce(add,0)>1+R*R*cost+eps)throw Error('union group');
 union++;
 let B=colors.map(x=>x.g).reduce(add,0)/k;
 if(Math.log(k)-B>1/(Math.E*R)+Math.log1p(R*R*cost)+eps)throw Error('group tax');
 tax++;
 // Repeat the same physical prior in a separate tagged slot.
 const A=colors[0];if(2*A.a>1+R*R*cut(A.pi,A.pi,true)+eps)throw Error('repeated slot');diagonal++;
}
return {trials,union,tax,pairs,diagonal};
}
if(typeof module!=='undefined'){module.exports=run;if(require.main===module)console.log(JSON.stringify(run()));}else return run();
