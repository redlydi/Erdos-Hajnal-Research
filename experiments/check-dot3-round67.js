// R67: finite arithmetic/physical checks, not hard optimizer instances.
let seed=672026;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const ass=x=>{if(!x)throw Error("R67 failed")};
const norm=x=>{let s=x.reduce((a,b)=>a+b);return x.map(a=>a/s)};
let score=0,cover=0,repair=0,costs=0;
for(let t=0;t<5000;t++){
 const n=7,X=[0,1],Y=[2,3],Z=[4,5,6],G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)G[x][y]=G[y][x]=+(r()<.5);
 const e=+(r()<.5),sets=V=>Array.from({length:2**V.length},(_,mask)=>V.filter((x,i)=>(mask>>i)&1)).filter(S=>S.every(x=>S.every(y=>x===y||G[x][y]===e)));
 let all=sets([...X,...Y,...Z]),w=Array.from({length:n},()=>.01+r()),mx=Math.max(...all.map(S=>S.reduce((a,x)=>a+w[x],0)));w=w.map(x=>x/mx);
 const WX=S=>S.reduce((a,x)=>a+w[x],0);
 let Kset=sets([...X,...Z]),Lset=sets([...Y,...Z]);
 let P=norm(Kset.map(()=>.001+r())),Q=norm(Lset.map(()=>.001+r()));
 const pi=norm(Array.from({length:n},()=>.001+r())),m=norm(Array.from({length:n},()=>.001+r())),c=[m[0]+m[2],m[1]+m[3]],q=c[0]+c[1],sig=c.map(x=>x/q);
 let d=.001+r()*2,RR=.1+10*r();
 const s=.01+.1*r(),xi=r()*.4,eta=.05*r(),y=.1+r()*.5,yX=.1+r()*.5,yY=.1+r()*.5,
 loguv=m.map((a,i)=>eta+xi*Math.log(y)-xi+s*Math.log(a)+xi*pi[i]/a);
 function val(V,Yrad){return V.reduce((a,x)=>{let p=x<4?c[x%2]:m[x];return a+p*(loguv[x]-s*Math.log(p))},0)-xi*Math.log(Yrad)}
 let J=.5*c.reduce((a,b,i)=>a+b*Math.log(b*b/(m[i]*m[i+2])),0),A=Z.reduce((a,x)=>a+pi[x],0)+.5*c.reduce((a,b,i)=>a+b*(pi[i]/m[i]+pi[i+2]/m[i+2]),0);
 ass(Math.abs((val([...X,...Z],yX)+val([...Y,...Z],yY))/2-(eta-s*J+xi*(A-1)-xi*.5*Math.log(yX*yY/y**2)))<1e-10);score++;
 // Condition on literal exterior patterns and construct independent traces with a coupling of cores.
 const make=(S,F,V)=>{let M=new Map();for(let i=0;i<S.length;i++){let key=S[i].filter(x=>Z.includes(x)).join();if(!M.has(key))M.set(key,{core:S[i].filter(x=>Z.includes(x)),p:0,arr:[]});let C=M.get(key);C.p+=F[i];C.arr.push([S[i],F[i]])}for(let C of M.values()){C.a=V.map(x=>w[x]*C.arr.reduce((a,[S,p])=>a+(S.includes(x)?p:0),0)/C.p)}return [...M.values()]};
 let C=make(Kset,P,X),D=make(Lset,Q,Y);
 const arc=(i,j)=>G[X[i]][Y[j]]!==e;
 let min=Infinity,cut=null;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  let unary=sig.reduce((z,p,i)=>z+p*((a>>i)&1)+p*((b>>i)&1),0),cost=0;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(!((a>>i)&1)&&!((b>>j)&1)&&arc(i,j))cost+=sig[i]*sig[j]/Math.max(w[X[i]],w[Y[j]]);
  if(unary+cost<min){min=unary+cost;cut=[a,b,unary,cost]}
 }
 const [a,b,uc,tc]=cut;
 let ext=0,over=0,unary=0,edges=0,lb=0;
 for(let U of C)for(let V of D){
   let mass=U.p*V.p,alpha=U.a.map((p,i)=>Math.min(p,RR*q*sig[i])),beta=V.a.map((p,i)=>Math.min(p,RR*q*sig[i]));
   ext+=mass*WX(Z.filter(x=>U.core.includes(x)!==V.core.includes(x)));
   over+=mass*(U.a.reduce((z,p,i)=>z+p-alpha[i],0)+V.a.reduce((z,p,i)=>z+p-beta[i],0));
   unary+=mass*(alpha.reduce((z,p,i)=>z+p*((a>>i)&1),0)+beta.reduce((z,p,i)=>z+p*((b>>i)&1),0));
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(!((a>>i)&1)&&!((b>>j)&1)&&arc(i,j))edges+=mass*alpha[i]*beta[j]/Math.max(w[X[i]],w[Y[j]]);
   // explicit repair for unthinned traces; physical union of packets after actual deletions
   for(let [K,pk] of U.arr)for(let [L,pl] of V.arr){
     let S=[...new Set([...K,...L])],cost=Infinity;
     for(let V0 of all)if(V0.every(x=>S.includes(x)))cost=Math.min(cost,WX(S)-WX(V0));
     ass(cost>=.5*(WX(K.filter(x=>X.includes(x)))+WX(L.filter(x=>Y.includes(x)))-2+WX(K)+WX(L))-1e-10);cover++;
     let N=new Set([...K.filter(x=>X.includes(x)),...L.filter(x=>Y.includes(x)),...Z.filter(x=>K.includes(x)&&L.includes(x))]);
     for(let x of X)for(let y of Y)if(N.has(x)&&N.has(y)&&G[x][y]!==e)N.delete(w[x]<=w[y]?x:y);
     ass([...N].every(x=>[...N].every(y=>x===y||G[x][y]===e)));repair++;
     lb+=pk*pl*.5*(WX(K.filter(x=>X.includes(x)))+WX(L.filter(x=>Y.includes(x)))-2+WX(K)+WX(L));
   }
 }
 ass(unary<=RR*q*uc+1e-10);ass(edges<=RR**2*q*q*tc+1e-10);
 // Since the constructed random thinning and cover repair leave an old homogeneous packet,
 // its expected paid cost dominates the averaged lower bound.
 ass(ext+over+unary+edges>=lb-1e-9);costs++;
}
console.log(JSON.stringify({score,cover,repair,costs}));
let fixture=0,localCliqueChecks=0,localStableChecks=0,coreChecks=0;
for(let r0=3;r0<=7;r0++){
 const even=[],odd=[];for(let i=0;i<2**r0;i++){let p=Array.from({length:r0},(_,j)=>(i>>j)&1).reduce((a,b)=>a+b,0)%2;(p?odd:even).push(i)}
 const n=even.length,q0=1/(r0+1);let V=Array.from({length:2*r0+2*n},(_,i)=>i),Z=V.slice(0,2*r0),X=V.slice(2*r0,2*r0+n),Y=V.slice(2*r0+n);
 const bit=(code,j)=>(code>>j)&1,code=x=>X.includes(x)?even[x-2*r0]:odd[x-2*r0-n],mate=x=>X.includes(x)?x+n:x-n;
 function edge(x,y){if(x===y)return false;if(Z.includes(x)&&Z.includes(y))return (x>>1)===(y>>1);if(Z.includes(y)&&!Z.includes(x))return edge(y,x);if(Z.includes(x))return (x%2)!==bit(code(y),x>>1);
 return (X.includes(x)===X.includes(y))||mate(x)===y}
 const u=x=>q0,v=x=>Z.includes(x)?.5:1/n;
 for(let x of X)for(let y of Y){ass(edge(x,y)===(mate(x)===y));let diff=0;for(let j=0;j<r0;j++)diff+=bit(code(x),j)!==bit(code(y),j);ass(diff>=1);if(!edge(x,y))ass((2+r0-diff)*q0<=1+1e-10);localStableChecks++;coreChecks++}
 for(let z of Z){for(let S of [X,Y]){let K=S.filter(x=>edge(z,x));ass(K.length===n/2);ass(K.reduce((a,x)=>a+v(x),v(z))<=1+1e-10);localCliqueChecks++}}
 for(let x of [...X,...Y]){let K=Z.filter(z=>!edge(x,z));ass(K.length===r0);ass((1+K.length)*u(x)<=1+1e-10);ass(K.every(z=>K.every(w=>!edge(z,w))));localStableChecks++}
 // Exact incidence of each bank's explicit old saturated stable/clique laws.
 for(let S of [X,Y])for(let x of [...Z,...S]){
   let a=S.reduce((t,y)=>t+((x===y||Z.includes(x)&&!edge(x,y))?u(x)/n:0),0);
   let b=Z.includes(x)?(1-q0)/r0*v(x):q0*v(x);
   let rho=Z.includes(x)?(1-q0)/(2*r0):q0/n;
   ass(Math.abs(a-rho)<1e-10&&Math.abs(b-rho)<1e-10);fixture++;
 }
}
console.log(JSON.stringify({fixture,localCliqueChecks,localStableChecks,coreChecks}));