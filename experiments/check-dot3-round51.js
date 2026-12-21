/* Round 51 finite checks: exact piecewise radial integrals and physical cut matrices. */
(() => {
 let seed=5100,cases=0,radial=0,worst=1;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 const check=(x,m)=>{if(!x)throw Error(m)};
 // For h=1/3 and d=1/96, integrate finite ratio exactly on radial intervals.
 const h=1/3,d=1/96,l=h/6,r=h/3,k=12*d/h;
 for(let i=0;i<550;i++){
   const C=Array.from({length:10},(_,j)=>[j===0?0:((rng()>>>20)%80)/288,1+((rng()>>>20)%31)]);
   const total=C.reduce((s,x)=>s+x[1],0),W=x=>C.reduce((s,[z,v])=>s+(z<=x?v:0),0)/total;
   const breaks=[l,r,...C.flatMap(([p])=>[p-d,p+d]).filter(x=>x>l&&x<r)].sort((a,b)=>a-b);
   let integral=0,ilog=0;
   for(let j=1;j<breaks.length;j++){let a=breaks[j-1],b=breaks[j],t=(a+b)/2;if(a===b)continue;let ratio=W(t-d)/W(t+d);integral+=(b-a)*ratio;ilog+=(b-a)*Math.log(ratio);radial++}
   const bound=Math.pow(W(d),k);
   check(integral/(r-l)+1e-12>=Math.exp(ilog/(r-l)) && Math.exp(ilog/(r-l))+1e-12>=bound,'padding integral');
   cases++;worst=Math.min(worst,(integral/(r-l))/bound);
 }
 const plus=new Set([1,3,4,9,10,12]),adj=(a,b)=>plus.has((a-b+13)%13);
 let edges=0,diamonds=0,k4=0;
 for(let a=0;a<13;a++)for(let c=0;c<13;c++)if(adj(a,c)){
   edges++;let D=[];
   for(let x=0;x<13;x++)if(adj(a,x)&&adj(c,x))D.push(x);
   diamonds+=D.length*(D.length-1);
   for(const b of D)for(const d of D)if(adj(b,d))k4++;
 }check(edges===78&&diamonds===156&&k4===0,'Paley fixture');
 const res={weightedRaces:{cases,radial,minRatioToLowerBound:worst},Paley13:{edges,diamonds,k4}};
 console.log(JSON.stringify(res));return res
})()
