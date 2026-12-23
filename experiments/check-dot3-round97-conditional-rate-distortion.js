// R97 finite row-ball and mutual-information audit.
let seed=983;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
let cases=0,balls=0,entropy=0,turan=0;const sum=a=>a.reduce((x,y)=>x+y,0);function ok(x,msg){if(!x)throw Error(msg)}
for(let it=0;it<800;it++){
 const n=3+Math.floor(rnd()*8),G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=0;y<x;y++)G[x][y]=G[y][x]=+(rnd()<.5);
 let mu=Array.from({length:n},()=>.02+rnd()),z=sum(mu);mu=mu.map(x=>x/z);
 let L=1;for(let mask=1;mask<(1<<n);mask++){let ids=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);if(ids.length<=L)continue;for(let b=0;b<2;b++)if(ids.every((x,i)=>ids.slice(i+1).every(y=>G[x][y]===b)))L=ids.length;}
 let amax=Math.max(...mu),j=2+Math.floor(rnd()*4),words=Array.from({length:j},()=>mu.map(()=>+(rnd()<.5))),dist=G.map(row=>words.map(w=>sum(mu.map((m,y)=>m*(row[y]!==w[y])))));
 let eps=rnd()*.5;
 for(let c=0;c<j;c++){let ball=sum(mu.filter((_,x)=>dist[x][c]<=eps));ok(ball<=2*L*(eps+amax)+1e-10,'row ball');balls++;}
 // independently verify weighted clique inequality in each sign
 for(let b=0;b<2;b++){let wrong=sum(mu.map((m,x)=>m*sum(mu.filter((_,y)=>x===y||G[x][y]!==b))));ok(wrong+1e-10>=1/L,'turan');turan++;}
 let K=mu.map(()=>{let a=words.map(()=>rnd()+.01),s=sum(a);return a.map(v=>v/s)});
 let lam=words.map((_,c)=>sum(mu.map((m,x)=>m*K[x][c])));
 let I=sum(mu.map((m,x)=>m*sum(K[x].map((r,c)=>r*Math.log(r/lam[c])))));
 let e=sum(mu.map((m,x)=>m*sum(K[x].map((r,c)=>r*dist[x][c]))));
 let success=sum(mu.map((m,x)=>m*sum(K[x].filter((_,c)=>dist[x][c]<=eps))));
 let base=sum(mu.map((m,x)=>m*sum(lam.filter((_,c)=>dist[x][c]<=eps))));
 const beta=Math.min(1,2*L*(eps+amax));
 ok(base<=beta+1e-10,'product ball cap');
 ok(I+Math.log(2)+1e-10>=success*Math.log(1/beta),'information');
 ok(I+Math.log(2)+1e-10>=Math.max(0,1-e/Math.max(eps,1e-12))*Math.log(1/beta),'distortion');
 entropy++;cases++;
}
console.log({cases,balls,turan,entropy});
