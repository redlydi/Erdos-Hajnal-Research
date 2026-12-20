/* Finite sanity checks; not an asymptotic proof. */
let laminar=0, zeroL=0, conditional=0;
function assert(x,s){if(!x)throw Error(s)}
for(let mask=0;mask<65536;mask++){
 const r=Array.from({length:4},(_,i)=>(mask>>(4*i))&15);
 const zeroT=r.every(x=>r.every(y=>!(x&y)||!(x&~y)||!(y&~x)));
 const zL=r.every(x=>r.every(y=>!(x&y)||x===y));
 if(zeroT){let rem=r.slice(), D=15;while(rem.length){let d=rem.reduce((a,b)=>a.toString(2).replaceAll('0','').length>=b.toString(2).replaceAll('0','').length?a:b,0)&D;if(!d)break;const assigned=rem.filter(x=>x&d);assert(assigned.every(x=>!(x&~d)),'zero T block');rem=rem.filter(x=>!(x&d));D&=~d;}laminar++;}
 if(zL){assert(zeroT,'zero L implies laminar');zeroL++;}
}
for(let n=1;n<=5;n++){
 const ep=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ep.push([i,j]);
 const all=(1<<n)-1,pop=x=>x.toString(2).replaceAll('0','').length;
 for(let mask=0;mask<2**ep.length;mask++){
  const adj=Array(n).fill(0);for(let i=0;i<ep.length;i++)if(mask>>i&1){let [x,y]=ep[i];adj[x]|=1<<y;adj[y]|=1<<x;}
  const alpha=(V,skip=-1)=>{let a=0;for(let T=V;;T=(T-1)&V){if(pop(T)>a&&ep.every(([x,y],i)=>i===skip||!(mask>>i&1)||!(T>>x&1)||!(T>>y&1)))a=pop(T);if(!T)break;}return a};
  const A=alpha(all);
  for(let S=0;S<=all;S++)if(pop(S)===A&&alpha(S)===A)
   for(let J=S;;J=(J-1)&S){
    const keep=S&~J;let U=0;for(let x=0;x<n;x++)if(!((adj[x]|(1<<x))&keep))U|=1<<x;
    for(let i=0;i<ep.length;i++)if(mask>>i&1){const [x,y]=ep[i];if(!(U>>x&1)||!(U>>y&1))continue;
     const loc=alpha(U,i)===pop(J)+1;
     let glob=false;for(let T=0;T<=all;T++)if((T&keep)===keep&&pop(T)===A+1&&alpha(T,i)===A+1)glob=true;
     assert(loc===glob,"conditional swap");conditional++;
    }
    if(!J)break;
   }
 }
}
console.log(JSON.stringify({laminar,zeroL,conditional}));