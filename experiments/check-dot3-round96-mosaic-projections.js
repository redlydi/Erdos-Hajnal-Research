// R96 algebra audit: attach physical records at actual pivot labels.
// Test the mixed-factor inequality; not a WR existence solver.
let seed=679;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const sum=a=>a.reduce((x,y)=>x+y,0);function ok(x,msg){if(!x)throw Error(msg)}
let cases=0,heavy=0,light=0,obs=0,monotone=0,collisions=0;
for(let it=0;it<1100;it++){
 const n=3+Math.floor(rnd()*4),k=2+Math.floor(rnd()*3);
 let w=Array.from({length:n},()=>.01+.9*rnd()),nu=Array.from({length:n},()=>.05+rnd()),total=sum(nu);nu=nu.map(x=>x/total);
 // Each block's actual observed proper-face probabilities given pivot.
 let rows=Array.from({length:k},()=>Array.from({length:n},()=>rnd()));
 let H=rows.map(R=>Math.min(...w.filter((_,z)=>R[z]>0))*(.2+.8*rnd()));
 let beta=Math.min(...nu.map((x,z)=>x/w[z]));
 let marg=rows.map(R=>sum(R.map((x,z)=>x*nu[z]))),bound=Math.min(...H)/H.reduce((a,b)=>a*b,1);
 let join=sum(nu.map((x,z)=>x*rows.reduce((v,R)=>v*R[z],1)));
 ok(join<=beta**(1-k)*bound*marg.reduce((a,b)=>a*b,1)+1e-10,'heavy cap');heavy++;
 let L=1.5,joinL=0;
 function rec(zs){if(zs.length===k){if(new Set(zs).size<k)return;let W=zs.map(z=>w[z]),p=zs.map(z=>nu[z]),val=Math.min(p.reduce((a,b)=>a*b,1),L*Math.min(...W)*p.reduce((a,b,i)=>a*b/W[i],1))*(.2+.8*rnd());joinL+=val*zs.reduce((a,z,i)=>a*rows[i][z],1);obs++;return}for(let z=0;z<n;z++)rec([...zs,z]);}
 rec([]);
 ok(joinL<=L*bound*marg.reduce((a,b)=>a*b,1)+1e-10,'light cap');light++;
 let v=H.map((x,i)=>x*(1+4*rnd()));ok(Math.min(...v)/v.reduce((a,b)=>a*b,1)<=bound+1e-10,'monotone omission factor');monotone++;
 // foreign pivot collision: one actual attached label for each pivot
 let attach=Array.from({length:n},()=>Math.floor(rnd()*n)),hit=0;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b&&attach[b]===a){hit+=L*nu[a]*nu[b]/Math.max(w[a],w[b]);collisions++;}
 ok(hit<=L*Math.max(...nu.map((x,z)=>x/w[z]))+1e-10,'foreign collision');cases++;
}
console.log({cases,heavy,light,obs,monotone,collisions});
