// R71 analytic gadget certificates: all physical signs, fixed-prior replay, exterior debt.
let seed=712026;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const ass=x=>{if(!x)throw Error("R71 failed")};
const Z=Array.from({length:9},(_,i)=>i),X=9,Y=10,N=(a,z)=>z%3===(a===X?0:1);
function E(a,b){if(a===b)return false;if(a<9&&b<9)return (Math.abs(a-b)===1||Math.abs(a-b)===8);if(a>=9&&b>=9)return true;if(a>=9)return N(a,b);return N(b,a)}
let localSets=0,maxS=0,maxC=0;
for(let mask=0;mask<2**11;mask++){let S=Array.from({length:11},(_,i)=>i).filter(i=>(mask>>i)&1);if(S.every(x=>S.every(y=>!E(x,y))))maxS=Math.max(maxS,S.length);if(S.every(x=>S.every(y=>x===y||E(x,y))))maxC=Math.max(maxC,S.length);localSets++;}
ass(maxS===4&&maxC===2);
function stable(mark,q){
 const shift=mark===X?0:1,A=[],theta0=(1+8*q)/(3*(1-4*q)),theta1=(1-10*q)/(3*(1-4*q));
 for(let b=0;b<8;b++){let S=[mark,...[0,1,2].map(j=>(shift+3*j+1+((b>>j)&1))%9)];A.push([S,4*q/8]);}
 for(let k=0;k<9;k++){const a=k%3===shift?theta0:theta1;A.push([[0,2,4,6].map(z=>(z+k)%9),(1-4*q)*a/3]);}
 return A
}
function clique(mark,q,orientation){
 let shift=mark===X?0:1,p=orientation===mark?4*q:0,A=[];
 for(let z of Z)if(N(mark,z))A.push([[mark,z],p/3]);
 for(let z of Z){let pair=[z,(z+1)%9],phi=pair.some(a=>a%3===shift)?(1-4*q)/(3*(1-2*q)):(1+2*q)/(3*(1-2*q));A.push([pair,(1-p)*phi/3]);}
 return A
}
const incl=(law,x)=>law.reduce((a,[K,p])=>a+(K.includes(x)?p:0),0);
let marginal=0,localPackets=0,discord=0,globalPackets=0,maskTests=0;
for(let k=0;k<1000;k++){
 let q=.00001+.09*r();
 for(let mark of [X,Y]){
   let S=stable(mark,q),A=clique(mark,q,X),B=clique(mark,q,Y);
   for(let [L,e,size] of [[S,0,4],[A,1,2],[B,1,2]]){
    ass(Math.abs(L.reduce((a,[_,p])=>a+p,0)-1)<1e-10);
    for(let [K,p] of L){ass(p>=0&&K.length===size&&K.every(x=>K.every(y=>x===y||E(x,y)===!!e)));localPackets++;}
   }
   for(let x of [...Z,mark]){let m=x===mark?q:(1-q)/9;ass(Math.abs(.25*incl(S,x)-m)<1e-10);ass(Math.abs(.5*(incl(A,x)+incl(B,x))/2-m)<1e-10);marginal++;}
 }
 // All possible local saturated clique pairs on distinct masks; verify discord per mark.
 let A=clique(X,q,X).map(x=>x[0]),B=clique(Y,q,Y).map(x=>x[0]);
 for(let U of A)for(let V of B){let diff=Z.filter(z=>U.includes(z)!==V.includes(z)).length;
  ass(diff>=(U.includes(X)?1:0)+(V.includes(Y)?1:0));discord++;}
}
const choose=L=>{let u=r();for(let [S,p] of L){u-=p;if(u<0)return S}return L[L.length-1][0]};
function edgeGlobal(a,b){let i=Math.floor(a/11),j=Math.floor(b/11),x=a%11,y=b%11;if(i===j)return E(x,y);if(x<9||y<9)return true;return x===y}
for(let t=0;t<4000;t++){
 let d=2+Math.floor(10*r()),q=.00001+.09*r(),mask=Array.from({length:d},()=>r()<.5?X:Y),ori=r()<.5?X:Y;
 let K=mask.flatMap((which,i)=>choose(clique(which,q,ori)).map(z=>11*i+z));
 ass(K.length===2*d&&K.every(x=>K.every(y=>x===y||edgeGlobal(x,y))));globalPackets++;
 let i=Math.floor(d*r()),S=choose(stable(mask[i],q)).map(z=>11*i+z);ass(S.length===4&&S.every(x=>S.every(y=>!edgeGlobal(x,y))));globalPackets++;
 // Actual normalized priors from analytic laws, on every retained physical label.
 for(let i=0;i<d;i++)for(let z of [...Z,mask[i]]){
   const sig=z===mask[i]?q/d:(1-q)/(9*d);
   ass(Math.abs(incl(stable(mask[i],q),z)/(4*d)-sig)<1e-10);
   ass(Math.abs((incl(clique(mask[i],q,X),z)+incl(clique(mask[i],q,Y),z))/(4*d)-sig)<1e-10);maskTests++;
 }
}
console.log(JSON.stringify({localSets,localPackets,marginal,discord,globalPackets,maskTests}));