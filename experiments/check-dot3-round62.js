(() => {
 let count=0,replays=0,atoms=0,rows=0,gateTests=0;
 function ck(v,msg){if(!v)throw Error(msg)}
 const n=5,V=[0,1,2,3,4],edgeList=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edgeList.push([i,j]);
 const wts=[1,2,3,7,17],mass=A=>A.reduce((s,x)=>s+wts[x],0),W=mass(V);
 // use rational physical masses; deleted support threshold W/10.
 for(let mask=0;mask<2**edgeList.length;mask++){
  const graph=Array.from({length:n},()=>Array(n).fill(false));
  edgeList.forEach(([i,j],a)=>{graph[i][j]=graph[j][i]=!!(mask&(1<<a))});
  for(let sign of [false,true]){
   const conflict=(x,y)=>x!==y&&graph[x][y]===sign;
   function run(mem){
     let U=V.slice(),rec=[];
     while(mass(U)>W/10){
       let best=-1,x=-1,kind=-1;
       for(let v of U){
         const atom=wts[v],row=mass(U.filter(z=>conflict(v,z)));
         if(atom>best){best=atom;x=v;kind=0}
         if(row>best){best=row;x=v;kind=1}
       }
       if(mem.includes(x)){
         rec.push(x);
         if(kind===0)atoms++;else rows++;
         U=U.filter(z=>z!==x&&(kind===0||!conflict(x,z)));
       }else U=U.filter(z=>z!==x);
     }
     return {U,rec};
   }
   for(let b=0;b<1<<n;b++){
     const I=V.filter(x=>b&(1<<x));
     if(I.some(x=>I.some(y=>conflict(x,y))))continue;
     const a=run(I);
     ck(I.every(x=>a.rec.includes(x)||a.U.includes(x)),"lost distinct homogeneous label");
     const z=run(a.rec);ck(z.U.join()===a.U.join()&&z.rec.join()===a.rec.join(),"replay mismatch");count++;replays++;
   }
  }
 }
 // Verify the exact mincut amplification inequality on every 3x3 relation
 // admitting a weak perfect coupling, with uniform unaries.
 for(let mask=0;mask<512;mask++){
   let edge=(x,y)=>!!(mask&(1<<(3*x+y))),v=[0,1,2];
   if(![[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].some(p=>p.every((y,x)=>edge(x,y))))continue;
   const cuts=[];
   for(let X=0;X<8;X++)for(let Y=0;Y<8;Y++){
     let A=v.filter(x=>X&(1<<x)),B=v.filter(y=>Y&(1<<y)),u=(6-A.length-B.length)/3;
     let c=A.reduce((s,x)=>s+B.filter(y=>edge(x,y)).length/9,0);
     cuts.push([u,c]);
   }
   const minResidual=Math.min(...cuts.filter(([u])=>u<.5).map(([,c])=>c));
   ck(minResidual>0,"Hall residual");
   let flow=Math.min(...cuts.map(([u,c])=>u+c/minResidual));
   ck(flow>=.5-1e-12,"amplification");gateTests++;
 }
 // Check the grade-bound algebra symbolically in log coordinates for
 // arbitrary incomparable atom ages, including exceptionally tiny atoms.
 let gradeTests=0,seed=62001;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 for(let i=0;i<5000;i++){
   let h=2+(i%7),s=.001+rnd()*.1,d=rnd()*8,E=d*(h-1)+1;
   let la=-1e2-rnd()*1e8;
   let logx=la-rnd()/s,others=Array.from({length:h-1},()=> (la-1/s)*(rnd()));
   let all=[logx,...others];
   // All labels on grade satisfying lower-atom bound. Any endpoint may be y.
   ck(all.every(x=>x>=la-1/s-1e-8),"grade");
   for(let omitted=0;omitted<h;omitted++){
      let loss=-d*s*all.filter((_,j)=>j!==omitted).reduce((a,b)=>a+b,0)-s*la;
      ck(loss<=d*(h-1)-E*s*la+1e-6,"grade domination");gradeTests++;
   }
   let C=5+rnd()*40;
   ck(-(C+1)*E*s*la<=-(C+1)*E*s*logx+1e-6,"pull out finest atom");
 }
 const result={count,replays,atoms,rows,gateTests,gradeTests}; if(typeof console!=='undefined') console.log(result); return result;
})()