// R88 actual subfamily/whole-star/receiver cut checks, not a full-optimizer model.
'use strict';
let seed=817223;
let rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let ck=(b,s)=>{if(!b)throw Error(s)};
let sum=(a)=>a.reduce((x,y)=>x+y,0), F=(a,b)=>a&&b?a*Math.log1p(b/a)+b*Math.log1p(a/b):0;
let graphs=0,policies=0,errors=0,unsafe=0,star=0,rankIdent=0,gainCut=0;
for(let it=0;it<1000;it++){
 const h=2+Math.floor(rnd()*2), cells=[];let pos=0;for(let j=0;j<h;j++){const h0=2+Math.floor(rnd()*2);cells.push(Array.from({length:h0},()=>pos++))}const n=pos+3;
 for(let z=pos;z<n;z++)cells.push([z]);
 const ix=Array(n);cells.forEach((C,j)=>C.forEach(z=>ix[z]=j));
 const reps=cells.map(C=>C[Math.floor(rnd()*C.length)]), w0=Array.from({length:n},()=>Math.exp(-10*rnd())), tot=sum(w0), w=w0.map(a=>a/tot), c=cells.map(C=>sum(C.map(z=>w[z])));
 const G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)G[x][z]=G[z][x]=+(rnd()<.45);
 const old=w.map((_,x)=>sum(w.map((m,z)=>m*G[x][z]))), y=Math.max(...w,...old);
 if(c.some(a=>a>y+1e-12)||y>=1)continue;
 const s=.01+.3*rnd(), xi=.1*rnd(), pi=Array(n).fill(0);pi[old.indexOf(Math.max(...old))]=1;
 // For triple cells g below is an arbitrary positive test budget; the experiment does not assert optimizer gain.
 const T=w.map((m,z)=>s*m+xi*pi[z]), g=cells.map(C=>C.length===1?0:(1-s)*sum(C.map(z=>w[z]*Math.log(sum(C.map(v=>w[v]))/w[z]))));
 const k=w.map((m,z)=>z===reps[ix[z]]?sum(cells[ix[z]].map(x=>T[x]))+g[ix[z]]:T[z]+(2-s)*m*(1+Math.log(c[ix[z]]/m)));
 const tilde=w.map((m,z)=>z===reps[ix[z]]?c[ix[z]]:m);
 const Dstar=w.map((_,z)=>old[z]+sum(cells.map((C,j)=>j===ix[z]?0:Math.max(0,c[j]*G[reps[j]][z]-sum(C.map(x=>w[x]*G[x][z]))))));
 const danger=Dstar.map(d=>d>y+1e-12);
 const src=cells.slice(0,h).flatMap((C,j)=>C.filter(x=>x!==reps[j]));
 const kind=(x,z)=>ix[x]===ix[z]||G[x][z]===G[reps[ix[x]]][z]?-1:G[x][z]===0&&danger[z]?2:G[x][z];
 const q=(x,mask)=>{
   let mass=[0,0];for(let z=0;z<n;z++)if((mask>>z)&1){let e=kind(x,z);if(e===2)return k[x];if(e>=0)mass[e]+=tilde[z]}
   return Math.min(k[x],F(w[x],mass[0])+F(w[x],mass[1]));
 };
 const all=(1<<n)-1;
 for(let trial=0;trial<65;trial++){
  const S=1+Math.floor(rnd()*((1<<h)-1)), Z=Math.floor(rnd()*(1<<n)), X=src.filter(x=>(S>>ix[x])&1), marked=new Set(w.map((_,z)=>z).filter(z=>(Z>>z)&1));
  for(let x of X)if(q(x,all^Z)>=k[x]-1e-13)marked.add(x);
  const removed=new Set(marked);
  for(let j=0;j<h;j++)if((S>>j)&1&&marked.has(reps[j]))for(let z of cells[j])removed.add(z);
  const chosen=z=>ix[z]<h&&((S>>ix[z])&1)?reps[ix[z]]:z;
  const live=w.map((_,i)=>i).filter(z=>!removed.has(z)), survivors=live.filter(z=>chosen(z)===z);
  for(let z of survivors){
    const row=sum(live.map(a=>chosen(a)!==z?w[a]*G[z][chosen(a)]:0));
    ck(row<=y+1e-10,'old radius not preserved');
  }
  const leaves=Array.from({length:n},()=>[[],[]]);
  for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){
    const a=live[i],b=live[j],ra=chosen(a),rb=chosen(b);
    if(ra===rb||G[a][b]===G[ra][rb])continue;
    let x,z,leaf;
    if(G[a][b]!==G[ra][b]){x=a;z=b;leaf=b}
    else{x=b;z=ra;leaf=a}
    ck(X.includes(x)&&!removed.has(x)&&!removed.has(z),'real center/tester');
    ck(G[x][z]!==G[reps[ix[x]]][z]&&G[x][z]===G[a][b],'actual distinction sign');
    ck(kind(x,z)!==2,'unsafe error survives');
    leaves[x][G[x][z]].push(leaf);
    errors++;if(G[x][z]===0)unsafe++;
  }
  for(let x of X)if(!removed.has(x)){
   const price=F(w[x],sum(leaves[x][0].map(z=>w[z])))+F(w[x],sum(leaves[x][1].map(z=>w[z])));
   ck(price<=q(x,all^Z)+1e-10,'whole star cost');star++;
  }
  policies++;
 }
 // For each receiver cut, exact equivalence between row-supply truncation
 // and minimum over every source subfamily. No assumed optimizer.
 for(let trial=0;trial<10;trial++){
  const Z=Math.floor(rnd()*(1<<n)), b=sum(w.map((_,z)=>((Z>>z)&1)?k[z]:0)), rr=cells.slice(0,h).map((C,j)=>sum(C.filter(x=>x!==reps[j]).map(x=>q(x,all^Z)))), deficits=g.slice(0,h).map((v,j)=>v-rr[j]);
  const lhs=b+sum(g.slice(0,h).map((v,j)=>Math.min(v,rr[j])))-sum(g.slice(0,h));
  let rhs=Infinity;for(let S=0;S<(1<<h);S++)rhs=Math.min(rhs,b-sum(deficits.map((v,j)=>((S>>j)&1)?v:0)));
  ck(Math.abs(lhs-rhs)<1e-10,'exact supply cut equivalence');rankIdent++;
 }
 graphs++;
}
console.log(JSON.stringify({graphs,policies,errors,safeUpwardErrors:unsafe,star,rankIdent}));
