/* Finite checks only: row symmetrization, exact trace-rank, and cap example. */
let rowChecks = 0, traceChecks = 0, capChecks = 0;
const A=(M,i,j)=>M[i][j];
function assert(v,msg){if(!v)throw new Error(msg)}
for(let n=1;n<=5;n++){
 const ep=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ep.push([i,j]);
 for(let mask=0;mask<2**ep.length;mask++){
  const M=Array.from({length:n},()=>Array(n).fill(0));
  ep.forEach(([i,j],b)=>M[i][j]=M[j][i]=(mask>>b)&1);
  const alpha=(V)=>{let a=0;for(let U=V;;U=(U-1)&V){let good=true;for(const [i,j] of ep)if(((U>>i)&1)&&((U>>j)&1)&&M[i][j])good=false;if(good)a=Math.max(a,U.toString(2).replace(/0/g,'').length);if(U===0)break;}return a};
  const W=(1<<n)-1, m=alpha(W);
  for(let S=0;S<=W;S++)if(alpha(S)===m&&S.toString(2).replace(/0/g,'').length===m)
   for(let J=S;;J=(J-1)&S){
    let U=0;for(let x=0;x<n;x++){let T=(1<<x)&S;for(let y=0;y<n;y++)if(M[x][y]&&((S>>y)&1))T|=1<<y;if(!(T&~J))U|=1<<x;}
    assert(alpha(U)===J.toString(2).replace(/0/g,'').length,'trace-rank');
    traceChecks++;
    if(J===0)break;
   }
  const sets=[];
  function rec(i,g){if(i===n){sets.push(g.map(a=>a.slice()));return}for(let j=0;j<=g.length;j++){if(j===g.length){g.push([i]);rec(i+1,g);g.pop();break}g[j].push(i);rec(i+1,g);g[j].pop();}}
  rec(0,[]);
  for(const g of sets){
   let one=0,two=0;
   for(const C of g)for(let y=0;y<n;y++){let p=0;for(const x of C)p+=A(M,x,y);one+=Math.min(p,C.length-p)}
   for(const C of g)for(const D of g){let p=0;for(const x of C)for(const y of D)p+=A(M,x,y);two+=Math.min(p,C.length*D.length-p)}
   assert(two<=4*one,'symmetrization');rowChecks++;
  }
 }
}
for(const k of [3,5,7,11,13,17,19,23,29,31]){
 const mod=(a)=>(a%k+k)%k;
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)
  for(let x=0;x<k;x++)for(let y=0;y<k;y++){
   let c=0;for(let h=0;h<k;h++)if(h!==i&&h!==j&&mod(i*h-x)===mod(j*h-y))c++;
   assert(c<=1,'foreign common banks');capChecks++;
  }
}

let maxChecks=0, fieldChecks=0;
for(let mask=0;mask<32768;mask++){
 const n=6,A=Array.from({length:n},()=>Array(n).fill(0));
 let q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,q++)A[i][j]=A[j][i]=(mask>>q)&1;
 const reps=Array.from({length:8},(_,w)=>[w&1,2+((w>>1)&1),4+((w>>2)&1)]);
 const score=r=>A[r[0]][r[1]]+A[r[0]][r[2]]+A[r[1]][r[2]];
 const goal=Math.max(...reps.map(score));
 for(const r of reps){
  const gap=goal-score(r), C=r.map((_,i)=>[2*i,2*i+1].filter(x=>r.every((y,j)=>j===i||A[x][y]===A[r[i]][y])));
  for(let U=1;U<8;U++){
   const ix=[0,1,2].filter(i=>(U>>i)&1);
   if(ix.some(i=>ix.some(j=>A[r[i]][r[j]])))continue;
   const visit=(i,arr)=>{
    if(i===ix.length){const rr=r.slice();ix.forEach((v,j)=>rr[v]=arr[j]);assert(score(rr)-score(r)<=gap,'representative deficit');return}
    for(const x of C[ix[i]])visit(i+1,arr.concat(x));
   };
   visit(0,[]);maxChecks++;
  }
 }
}
for(const k of [3,5,7,11]){
 const mod=(a)=>(a%k+k)%k;
 for(let i=0;i<k;i++)for(let j=0;j<k;j++)
 for(let x=0;x<k;x++)for(let y=0;y<k;y++){
  let h0=0;for(let h=0;h<k;h++)if(mod(i*h-x)===mod(j*h-y))h0++;
  assert(h0===(i!==j?1:x===y?k:0),'field matrix square');
  fieldChecks++;
 }
}
console.log(JSON.stringify({rowChecks,traceChecks,capChecks,maxChecks,fieldChecks}));