let seed=338171;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const sum=a=>a.reduce((x,y)=>x+y,0);const norm=a=>{let s=sum(a);return a.map(x=>x/s);};
const entropy=x=>x<=0||x>=1?0:-x*Math.log(x)-(1-x)*Math.log(1-x);
function run(trials=1200){
let records=0,projections=0,checks=0,info=0,aligned=0;const eps=1e-8;
for(let it=0;it<trials;it++){
 const k=2+Math.floor(rnd()*3),h=1+Math.floor(rnd()*7),n=3;
 const l=norm(Array.from({length:h},()=>Math.exp(-20*rnd())));
 const sig=Array.from({length:h},()=>Array.from({length:k},()=>{let a=Array.from({length:n},()=>rnd()<.15?0:.01+rnd());if(!sum(a))a[0]=1;return norm(a)}));
 const T=Array.from({length:k},(_,j)=>Array.from({length:n},(_,a)=>sum(l.map((p,i)=>p*sig[i][j][a]))));
 let xs=[[]];for(let j=0;j<k;j++)xs=xs.flatMap(x=>Array.from({length:n},(_,a)=>[...x,a]));
 let P=norm(xs.map(()=>.01+rnd()));for(let j=0;j<k;j++)for(let a=0;a<n;a++){const z=sum(P.filter((p,t)=>xs[t][j]===a));if(z>T[j][a])P=P.map((p,t)=>xs[t][j]===a?p*T[j][a]/z:p);}
 const faces=Array.from({length:(1<<k)-1},(_,i)=>Array.from({length:k},(_,j)=>j).filter(j=>((i+1)>>j)&1));
 const tabs=faces.map(S=>{let m=new Map();for(let t=0;t<P.length;t++)if(P[t]>0){let a=S.map(j=>xs[t][j]),key=a.join(',');if(!m.has(key))m.set(key,{a,p:0,w:S.length===1?1:Math.exp(14*rnd()-7),f:Array(h).fill(0)});m.get(key).p+=P[t];}
 for(const v of m.values())v.c=v.p*v.w/S.reduce((prod,j,jj)=>prod*T[j][v.a[jj]],1);return m;});
 let mass=0,L=0,E=0,EE=0,Inf=0;for(let t=0;t<P.length;t++)if(P[t]>0){const x=xs[t],p=P[t];
  let d=0,z=0,e=0,J=0;
  for(let i=0;i<h;i++){const r=x.map((a,j)=>l[i]*sig[i][j][a]/T[j][a]),b=Math.min(...r);J+=sum(r.map(rr=>rr>0?rr*Math.log(rr/l[i]):0))/k;d+=b;if(!b)continue;let v=b,maxe=0;
   for(let q=0;q<faces.length;q++){let S=faces[q],u=tabs[q].get(S.map(j=>x[j]).join(',')),prod=S.reduce((pr,j)=>pr*r[j],1),cap=prod/(Math.pow(l[i],S.length-1)*u.c);
    v=Math.min(v,cap);maxe=Math.max(maxe,u.c*Math.pow(l[i],S.length-1)*b*b/prod-b,0);}
   if(Math.abs(v-b*b/(b+maxe))>eps)throw Error('pointwise equality');
   z+=v;e+=maxe;for(let q=0;q<faces.length;q++){let S=faces[q];tabs[q].get(S.map(j=>x[j]).join(',')).f[i]+=p*v;}
  }
  if(z>d+eps||(d>0&&z+eps<d*d/(d+e)))throw Error('local bound');
  if(J+eps<Math.log(k)-entropy(d/k)-(1-d/k)*Math.log(k-1))throw Error('information');
  mass+=p*z;L+=p*d;E+=p*e;Inf+=p*J;records++;info++;
 }
 for(let q=0;q<faces.length;q++){let S=faces[q];for(const u of tabs[q].values()){projections++;for(let i=0;i<h;i++){let cap=l[i]*S.reduce((a,j,jj)=>a*sig[i][j][u.a[jj]],1)/u.w;if(u.f[i]>cap+eps)throw Error('projection cap');checks++;
 const r=S.map((j,jj)=>l[i]*sig[i][j][u.a[jj]]/T[j][u.a[jj]]),b=Math.min(...r);if(b>0)EE+=u.p*Math.max(0,u.c*Math.pow(l[i],S.length-1)*b*b/r.reduce((a,b)=>a*b,1)-b);
 }}}
 if(E>EE+eps||(L>0&&(mass+eps<L*L/(L+E)||mass+eps<L*L/(L+EE))))throw Error('global bound');
 const m=sum(P),g=m*Math.log(k/(k-1))-Inf;if(g>0&&mass+eps<k*k*g**4/(16*m*m*(m+EE)))throw Error('global information bound');
}
// Every physical role identifies the same rare history; all projection caps are just paid.
for(let k=2;k<=8;k++)for(let N of [2,17,100,10000,1e9]){
 const l=1/N;for(let sz=1;sz<=k;sz++){let c=N**(sz-1),effective=c*l**(sz-1);if(Math.abs(effective-1)>eps)throw Error('rare aligned');aligned++;}
}
return {trials,records,projections,checks,info,aligned};
}
if(typeof module!=='undefined'){module.exports=run;if(require.main===module)console.log(JSON.stringify(run()));}else return run();
