// R89 finite combinatorial audit. Not an optimizer test.
'use strict';
let seed=193871,rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),ck=(b,s)=>{if(!b)throw Error(s)};
let graphs=0,legalPairs=0,retags=0,components=0,classes=0,noIneligible=0,volumes=0;
function audit(G,X,Y,e){
 const n=G.length, bx=new Set(X),by=new Set(Y), V=Array.from({length:n},(_,i)=>i);
 const other=z=>bx.has(z)?Y:X, own=z=>bx.has(z)?X:Y, prof=z=>other(z).filter(y=>G[z][y]===e), key=z=>prof(z).join(',');
 const pairs=X.flatMap(x=>Y.filter(y=>G[x][y]===e).map(y=>[x,y]));
 if(!pairs.length)return;
 const inel=(a,b,z)=>G[z][a]!==G[z][b]&&((!bx.has(z)&&!by.has(z))||(bx.has(z)?G[z][b]!==e:G[z][a]!==e));
 let no=true;
 for(let [a,b] of pairs)for(let z of V)if(z!==a&&z!==b){legalPairs++;if(inel(a,b,z))no=false}
 const seen=new Set();
 for(let side of [X,Y])for(let x of side){
  const k=(side===X?'X':'Y')+key(x);if(seen.has(k)||!prof(x).length)continue;seen.add(k);
  let C=side.filter(z=>key(z)===key(x));classes++;
  for(let r of C)for(let u of C)if(r!==u)for(let z of V)if(!C.includes(z)&&G[u][z]!==G[r][z]){
   ck(!other(x).includes(z),'opposite tester impossible');
   let a,b,t;
   if(!bx.has(z)&&!by.has(z)){
     b=prof(x)[0];a=G[u][z]!==G[b][z]?u:r;t=z;
   }else{
     let U=G[u][z]===e?u:r;
     let y=prof(U).find(y=>!prof(z).includes(y));
     if(y!==undefined){a=U;b=y;t=z;}else{b=prof(z).find(y=>!prof(U).includes(y));a=z;t=U;}
   }
   if(!bx.has(a))[a,b]=[b,a];
   ck(bx.has(a)&&by.has(b)&&G[a][b]===e&&t!==a&&t!==b&&inel(a,b,t),'literal ineligible retag');retags++;
  }
 }
 if(no){
  noIneligible++;
  let rem=new Set([...X,...Y]);
  while(rem.size){
   let a=[...rem][0],C=[a];rem.delete(a);
   for(let j=0;j<C.length;j++)for(let z of other(C[j]))if(rem.has(z)&&G[z][C[j]]===e){C.push(z);rem.delete(z)}
   if(C.length>1){
    ck(V.filter(z=>!C.includes(z)).every(z=>C.every(x=>G[z][x]===G[z][C[0]])),'true component module');components++;
   }
  }
  for(let side of [X,Y])for(let x of side)for(let z of side)if(x!==z&&G[x][z]===e)ck(key(x)===key(z),'same-side e-edge different profile');
 }
 // Direct one-slot cap and class-volume bound with true finite normalized atoms.
 let m0=V.map(()=>Math.exp(-10*rnd())), tot=m0.reduce((a,b)=>a+b), m=m0.map(a=>a/tot), s=.08,D=2, W=m.map(a=>a**(1-D*s)), P=1/pairs.length;
 let marg=V.map(z=>by.has(z)?pairs.filter(pair=>pair[1]===z).length*P:0);
 let B=Math.max(1,...Y.map(y=>marg[y]/W[y]));
 let VY=y=>prof(y).reduce((a,z)=>a+W[z],0), VX=x=>own(x).filter(z=>key(z)===key(x)).reduce((a,z)=>a+W[z],0);
 let outX=X.map(x=>Y.reduce((a,y)=>a+(G[x][y]===e?marg[y]*W[x]/Math.max(1,VY(y)):0),0));
 ck(outX.every((a,i)=>a<=W[X[i]]+1e-11),'one-slot unary');
 let mass=Y.reduce((a,y)=>a+marg[y]*Math.min(1,VY(y)),0), tau=.1;
 let bad=pairs.filter(([x,y])=>VX(x)>tau).length*P;
 ck(bad<=mass/tau+1e-10,'class volume tail');
 for(let [x,y] of pairs){ck(marg[y]*W[x]/Math.max(1,VY(y))<=B*W[x]*W[y]+1e-12,'full cap');volumes++}
 graphs++;
}
for(let n=4;n<=5;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let mask=0;mask<(1<<E.length);mask++){
  let G=Array.from({length:n},()=>Array(n).fill(0));E.forEach(([a,b],j)=>G[a][b]=G[b][a]=(mask>>j)&1);
  audit(G,[0,1],[2,3],0);audit(G,[0,1],[2,3],1);
  if(n===5){audit(G,[0,1],[2,3,4],0);audit(G,[0,1],[2,3,4],1)}
 }
}
for(let it=0;it<2400;it++){
 let n=7+Math.floor(rnd()*4),G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)G[x][z]=G[z][x]=+(rnd()<.4);
 audit(G,[0,1,2],[3,4,5],+(rnd()<.5));
}
console.log(JSON.stringify({graphs,legalPairs,retags,components,classes,noIneligible,volumes}));
