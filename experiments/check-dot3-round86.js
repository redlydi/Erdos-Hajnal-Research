const audit=(()=>{
 let seed=80732719,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),stats={clipping:0,interpolation:0,arrays:0,edgeChecks:0,caps:0,asymptoticChecks:0};
 const F=(a,b)=>a*Math.log1p(b/a)+b*Math.log1p(a/b),check=(v,msg)=>{if(!v)throw Error(msg)};
 for(let it=0;it<30000;it++){
   let c=Math.exp(-100*rand()),x=c*Math.exp(-300*rand()),z=Math.exp(-400*rand()),s=.003+.48*rand(),D=4*rand(),pU=Math.exp(12*rand()),f=F(x,z);
   let amount=f/c*rand(),a=Math.min(1,pU*c*z**(1-D*s)/f);
   check(amount*a<=pU*z**(1-D*s)*(1+1e-10)+1e-300,'clipped conditional cap');stats.clipping++;
   let cap=(1/s+1/(1-s))*Math.min(x**(1-s)*z**s,x**s*z**(1-s));
   check(f<=cap*(1+1e-9)+1e-300,'interpolated entropy');stats.interpolation++;
 }
 for(let n=2;n<=8;n++){
    let p=32,s=.1,mu= s/(8*p*n),zmu=1/(8*p*n),c=2*mu,t=.37,Z=n*t*c**(2*s);
    // Each index: absent, representative x_i, representative y_i. Test exact expectation over ternary choices.
    let recv=Array(n).fill(0),law=Array(n).fill(0),total=0,prob=0;
    for(let k=0;k<3**n;k++){
      let i0=k,pr=1,count=0;
      for(let i=0;i<n;i++){let state=i0%3;i0=Math.floor(i0/3);pr*=state===0?1-t:t/2;if(!state)continue;
        count++;let r=state===1?'x':'y',x=state===1?'y':'x';
        // only actual positive edges per component: x_i-y_i and z_i-y_i
        let isEdge=(a,b)=>new Set([a,b]).size===2&&((a==='y'&&(b==='x'||b==='z'))||(b==='y'&&(a==='x'||a==='z')));
        check(isEdge(x,'z')!==isEdge(r,'z'),'literal distinguisher');check(isEdge('z','y'),'eligible substitution');stats.edgeChecks++;
        let f=mu/4;check(f<=F(mu,zmu)&&f<=s*zmu&&f<=(2-s)*mu*(1+Math.log(2))+s*mu,'actual caps');stats.caps++;
        // accumulate after probability is complete below
      }
      prob+=pr;stats.arrays++;
      i0=k;for(let i=0;i<n;i++){let state=i0%3;i0=Math.floor(i0/3);if(state){let mass=pr*(mu/4)*c**(2*s)/(Z*c);recv[i]+=mass;law[i]+=pr*c**(2*s)/Z;total+=mass}}
    }
    check(Math.abs(prob-1)<1e-8,'probability');
    check(Math.abs(total-1/8)<1e-8,'aggregate');
    for(let i=0;i<n;i++){check(Math.abs(law[i]-1/n)<1e-8,'retained old master');check(Math.abs(recv[i]-1/(8*n))<1e-8,'diffuse tester law');stats.caps++}
 }
 // Compute exact logarithmic rate along p0=2^(k^2), n=2^(k^4), s=1/k.
 for(let k=25;k<200;k++){
   let D=3,A=5,K=2,U=4,l2=Math.log(2),logp=(k*k+2)*l2,logn=k**4*l2,s=1/k;
   let logz= -k*k*l2-Math.log(8)-logn,logm=logz+Math.log(s),logc=Math.log(2)+logm;
   let logWidthBound=Math.log(2)+logn+A*logp+(1-D*s)*(logm+logz);
   check(logWidthBound < -K*logp,'cold full cap');check(-logc>U*logp-D*s*logz,'not sufficiently fine');stats.asymptoticChecks+=2;
 }
 return stats;
})();if(typeof console!=='undefined')console.log(JSON.stringify(audit));audit;