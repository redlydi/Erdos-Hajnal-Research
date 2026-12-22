(() => {
 let seed=63001; const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function ck(x,msg){if(!x)throw Error(msg)}
 const n=3,V=[0,1,2],E0=V.flatMap(x=>V.map(y=>[x,y]));
 let tests=0,estimates=0,arrays=0,fixtures=0;
 for(let t=0;t<2000;t++){
   let edge=E0.map(([x,y])=>t%3===0?(x===y||(t%2===0&&x===0&&y===1)):rnd()<(t%3===1?.27:.6));
   let es=E0.filter((_,i)=>edge[i]);if(!es.length)continue;
   let q=es.map(([x,y])=>t%3===0?(x===y?.8+.2*rnd():.001):.01+rnd()),g0=q.reduce((a,b)=>a+b,0);q=q.map(x=>x/g0*(t%3===0?1:.1+.8*rnd()));
   // rescale to common total <=1
   let total=q.reduce((a,b)=>a+b,0);if(total>1)q=q.map(x=>x/total);
   const g=q.reduce((a,b)=>a+b,0);
   let sigma=V.map(x=>q.reduce((s,z,i)=>s+(es[i][0]===x?z:0),0));
   let tau=V.map(y=>q.reduce((s,z,i)=>s+(es[i][1]===y?z:0),0));
   // allow unused unary mass
   sigma=sigma.map(x=>x+(1-g)/3);tau=tau.map(y=>y+(1-g)/3);
   let w=V.map(()=>t%3===0?.95+.05*rnd():.05+.95*rnd()),v=V.map(()=>t%3===0?.95+.05*rnd():.05+.95*rnd()),lambda=1+9*rnd();
   const cap=(x,y)=>sigma[x]*tau[y]/Math.max(w[x],v[y]),l=es.map(([x,y])=>Math.max(w[x],v[y])/lambda*(1+rnd()));
   const conflict=(i,j)=>{let [x,y]=es[i],[a,b]=es[j];return edge[3*x+b]||edge[3*a+y]};
   let M=0;
   for(let b=0;b<(1<<es.length);b++){
     let I=es.map((_,i)=>i).filter(i=>b&(1<<i));
     if(I.some((i,a)=>I.slice(a+1).some(j=>conflict(i,j))))continue;
     M=Math.max(M,I.reduce((s,i)=>s+l[i],0));arrays++;
   }
   let m=Infinity,bx=0,by=0,C=0;
   for(let X=0;X<8;X++)for(let Y=0;Y<8;Y++){
     let u=V.filter(x=>!(X&(1<<x))).reduce((s,x)=>s+sigma[x],0)+V.filter(y=>!(Y&(1<<y))).reduce((s,y)=>s+tau[y],0);
     let c=es.filter(([x,y])=>(X&(1<<x))&&(Y&(1<<y))).reduce((s,[x,y])=>s+cap(x,y),0);
     if(u+c<m){m=u+c;bx=X;by=Y;C=c}
   }
   ck(m+1e-10>=Math.min(g/2,g*g/(32*lambda*M)),"matching inverse");
   if(m<g/2){
     let I=es.map((_,i)=>i).filter(i=>(bx&(1<<es[i][0]))&&(by&(1<<es[i][1])));
     let gp=I.reduce((s,i)=>s+q[i],0),N=gp/(4*lambda*C);
     let probs=I.map(i=>Math.min(1,N*q[i]/l[i]));
     let gross=I.reduce((s,i,a)=>s+l[i]*probs[a],0),loss=0;
     for(let [a,i] of I.entries()) for(let [b,j] of I.entries())if(a<b&&conflict(i,j))loss+=probs[a]*probs[b]*Math.min(l[i],l[j]);
     ck(gross-loss+1e-10>=gp*gp/(8*lambda*C),"alteration estimate");
     ck(M+1e-10>=gross-loss,"max mark");estimates++;
   }
   tests++;
 }
 // Check the concrete 8-vertex matching-immune target from R41.
 let H=["02","04","05","07","13","14","15","17","23","36","37","46","47"];
 let has=(a,b)=>H.includes(String(Math.min(a,b))+String(Math.max(a,b)));
 for(let mask=1;mask<255;mask++){
   let A=Array.from({length:8},(_,i)=>i).filter(i=>mask&(1<<i)),B=Array.from({length:8},(_,i)=>i).filter(i=>!(mask&(1<<i)));
   ck(A.some(x=>B.filter(y=>has(x,y)).length>=2)||B.some(y=>A.filter(x=>has(x,y)).length>=2),"matching cut");fixtures++;
 }
 const result={tests,estimates,arrays,fixtures}; if(typeof console!=='undefined') console.log(result); return result;
})()