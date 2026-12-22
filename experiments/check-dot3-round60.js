// Small integer-capacity exhaustive test of the Hall deficit and extension.
(() => {
 let cases=0, cutChecks=0, fixtureChecks=0;
 function check(c,msg){if(!c)throw Error(msg)}
 // unit capacities represented in integer thirds; partial matching from a permutation
 for(let mask=0;mask<512;mask++){
  let E=Array.from({length:3},(_,x)=>Array.from({length:3},(_,y)=>!!(mask&(1<<(3*x+y)))));
  let perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  if(!perms.some(p=>p.every((y,x)=>E[x][y])))continue;
  // Every feasible integral F (partial matching) including the empty matching.
  function visit(x,used,F){
   if(x<3){visit(x+1,used,F);for(let y=0;y<3;y++)if(E[x][y]&&!(used&(1<<y)))visit(x+1,used|(1<<y),F.concat([[x,y]]));return}
   let D=0;
   for(let U=0;U<8;U++){
    let N=0;for(let i=0;i<3;i++)if(U&(1<<i))for(let j=0;j<3;j++)if(E[i][j])N|=1<<j;
    let size=n=>[0,1,2].filter(i=>n&(1<<i)).length;
    let slack=size(N)-size(U);
    let cross=F.filter(([i,j])=>!(U&(1<<i))&&(N&(1<<j))).length;
    D=Math.max(D,cross-slack);cutChecks++;
   }
   let best=0;
   function rem(i,seen,b){
    if(i===3){best=Math.max(best,b);return}
    rem(i+1,seen,b);
    if(F.some(([a])=>a===i))return;
    for(let j=0;j<3;j++)if(E[i][j]&&!(seen&(1<<j)))rem(i+1,seen|(1<<j),b+1);
   }
   rem(0,used,0);check(F.length+best===3-D,"deficit");cases++;
  }
  visit(0,0,[]);
 }
 for(let k=1;k<=4;k++)for(let r=2;r<=4;r++){
  let n=k*r;
  const edge=(a,b)=>{if(a===b)return false;if(a>=n&&b<n)[a,b]=[b,a];if(a<n&&b>=n)return a<=b-n;return a%n%k===b%n%k};
  // Every induced P3 spans shores. No two such triples can be anticomplete.
  let triples=[];
  for(let a=0;a<2*n;a++)for(let b=a+1;b<2*n;b++)for(let c=b+1;c<2*n;c++)if(+edge(a,b)+ +edge(a,c)+ +edge(b,c)===2)triples.push([a,b,c]);
  for(let A of triples)for(let B of triples)if(A.every(x=>!B.includes(x))){check(A.some(x=>B.some(y=>edge(x,y))),"2P3");fixtureChecks++}
 }
 const result={cases,cutChecks,fixtureChecks}; if(typeof console!=='undefined') console.log(result); return result;
})()