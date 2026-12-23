// R99 audit: finite combinatorial overlap and layer bookkeeping, not EH.
let seed=1729;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
const assert=(x,msg)=>{if(!x)throw Error(msg)};
let unionChecks=0,coverChecks=0,layerChecks=0,loadChecks=0,tagChecks=0;
for(let it=0;it<1300;it++){
 const n=7, full=(1<<n)-1, m=Array.from({length:n},()=>.01+rnd()); const sum=m.reduce((a,b)=>a+b);m.forEach((v,i)=>m[i]=v/sum);
 const mass=S=>m.reduce((a,v,i)=>a+((S>>i&1)?v:0),0);
 const A=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++) A[x][y]=A[y][x]=+(rnd()<.35);
 const E=1+Math.floor(rnd()*(full-1)), R=full^E;
 const mod=(C,R)=>{for(let z=0;z<n;z++)if((R>>z&1)&&!(C>>z&1)){let b=-1;for(let x=0;x<n;x++)if(C>>x&1){if(b>=0&&b!==A[z][x])return false;b=A[z][x]}}return true};
 const mods=[];for(let C=1;C<=full;C++)if(!(C&~R)&&mod(C,R))mods.push(C);
 const classes=Array.from({length:3+Math.floor(rnd()*8)},()=>mods[Math.floor(rnd()*mods.length)]|(E&Math.floor(rnd()*(full+1))));
 const t=classes.map(()=>rnd());let L=Math.max(1,...m.map((_,x)=>classes.reduce((s,C,i)=>s+((C>>x&1)?t[i]:0),0)));t.forEach((v,i)=>t[i]=v/L);
 const good=classes.map(C=>mass(C&R)>=mass(C)/2-1e-14);
 let comp=classes.filter((C,i)=>good[i]).map(C=>C&R);let changed=true;
 while(changed){changed=false;loop:for(let i=0;i<comp.length;i++)for(let j=i+1;j<comp.length;j++)if(comp[i]&comp[j]){comp[i]|=comp[j];comp.splice(j,1);changed=true;break loop;}}
 comp.forEach((C,i)=>{assert(mod(C,R),"union not module");for(let j=0;j<i;j++)assert(!(C&comp[j]),"components overlap");unionChecks++});
 const union=comp.reduce((a,b)=>a|b,0), lhs=classes.reduce((s,C,i)=>s+t[i]*mass(C),0);
 assert(lhs<=mass(union)+2*mass(E)+1e-12,"fractional cover bill");coverChecks++;
 for(let i=0;i<n;i++){assert(classes.reduce((s,C,j)=>s+((C>>i&1)?t[j]:0),0)<=1+1e-12,"load");loadChecks++}
 const k=3+Math.floor(rnd()*10), joint=m.map(v=>{let b=Array.from({length:k},()=>rnd()+.001),d=b.reduce((a,c)=>a+c);return b.map(c=>v*c/d)});
 const lam=Array.from({length:k},(_,i)=>joint.reduce((s,r)=>s+r[i],0));
 const T=1.1+3*rnd(), delta=.03+.17*rnd(), D=1, Rcap=T*D; let alloc=Array(n).fill(0), total=0, keep=0, I=0;
 for(let i=0;i<k;i++){let vals=m.map((v,x)=>joint[x][i]/lam[i]/v);for(let x=0;x<n;x++)I+=joint[x][i]*Math.log(vals[x]);vals=vals.map(v=>v<=T?v:0);
 let breaks=[0,...new Set(vals.filter(v=>v>0))].sort((a,b)=>a-b), original=vals.reduce((s,v,x)=>s+v*m[x],0), actual=0;
 keep+=lam[i]*original;
 for(let j=1;j<breaks.length;j++){let C=0;for(let x=0;x<n;x++)if(vals[x]>=breaks[j]-1e-13)C|=1<<x;let c=mass(C), dt=breaks[j]-breaks[j-1];if(c<delta/Rcap)continue;actual+=dt*c;for(let x=0;x<n;x++)if(C>>x&1)alloc[x]+=lam[i]*dt/D;layerChecks++}
 assert(actual>=original-delta-1e-10,"per-tag layer loss");tagChecks++;total+=lam[i]*actual;
 }
 assert(total>=keep-delta-1e-10,"aggregate layer loss");assert(keep>=1-(I+1/Math.E)/Math.log(T)-1e-10,"likelihood tail");
 alloc.forEach(x=>{assert(x<=1+1e-10,"stochastic fractional load");loadChecks++});
}
const report=JSON.stringify({cases:1300,unionChecks,coverChecks,layerChecks,loadChecks,tagChecks});
if(typeof console!=="undefined")console.log(report);
report;