// R100 finite checks: actual scope-lift feasibility, original mincut/anchor/radius bills.
// Not an optimizer-existence test or a universal EH proof.
let seed=2026;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
const assert=(x,msg)=>{if(!x)throw Error(msg)};
let cases=0,trialChecks=0,cutChecks=0,anchorChecks=0,debitChecks=0,radiusChecks=0;
for(let it=0;it<1600;it++){
 const n=7, X=7,Y=120,full=127;const A=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)A[x][y]=A[y][x]=+(rnd()<.35);
 const m=Array.from({length:n},()=>.05+rnd()), sum=m.reduce((a,b)=>a+b);m.forEach((v,i)=>m[i]=v/sum);
 const mass=(S,w=m)=>w.reduce((a,v,i)=>a+((S>>i&1)?v:0),0);
 const hom=(S,e)=>{for(let x=0;x<n;x++)if(S>>x&1)for(let y=x+1;y<n;y++)if((S>>y&1)&&A[x][y]===e)return false;return true};
 const members=S=>Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
 const weights=[0,1].map(e=>{let w=Array.from({length:n},()=>.01+rnd()),r=0;for(let S=1;S<=full;S++)if(hom(S,e))r=Math.max(r,mass(S,w));return w.map(v=>v/r)});
 const rad=S=>Math.max(...members(S).map(x=>Math.max(m[x],members(S).reduce((a,z)=>a+A[x][z]*m[z],0))));
 const yS=rad(full),xmass=mass(X),ymass=mass(Y);
 for(let e=0;e<2;e++){
 let best=Infinity, U=0,V=0;const w=weights[e];
 const arc=(a,b)=>m[a]*m[b]/(xmass*ymass*Math.max(w[a],w[b]));
 for(let i=0;i<=X;i++)for(let j=0;j<=Y;j++)if(!(i&~X)&&!(j&~Y)){
 let cost=mass(i)/xmass+mass(j)/ymass;for(let a of members(X^i))for(let b of members(Y^j))if(A[a][b]===e)cost+=arc(a,b);
 if(cost<best){best=cost;U=i;V=j;}cutChecks++;
 }
 if(best>.5)continue;
 const XX=X^U,YY=Y^V,c=mass(XX);assert(c>=xmass*(1-best)-1e-10,"source retention");
 let a=members(XX).reduce((a,b)=>{let d=z=>members(YY).reduce((s,w)=>s+(A[z][w]===e?m[w]:0),0);return d(a)<=d(b)?a:b});
 let Y2=YY;for(let z of members(YY))if(A[a][z]===e)Y2^=1<<z;
 assert(mass(YY^Y2)<=ymass*best/(1-best)+1e-10,"anchor delete");anchorChecks++;
 const actualErr=members(XX).reduce((s,b)=>s+members(Y2).reduce((t,z)=>t+(A[b][z]===e?m[b]*m[z]/Math.max(w[b],w[z]):0),0),0);
 assert(actualErr<=xmass*ymass*best+1e-10,"native error cap");
 for(let sign=0;sign<2;sign++){
 let ww=weights[sign],packets=[];for(let I=0;I<=XX;I++)if(!(I&~XX)&&hom(I,sign))packets.push(I);
 let D=2,prob=packets.map(()=>rnd()+.01),ps=prob.reduce((a,b)=>a+b);prob=prob.map(v=>v/ps);
 let inc=Array(n).fill(0);packets.forEach((I,i)=>members(I).forEach(b=>inc[b]+=prob[i]));
 const clip=inc.map((f,b)=>f?Math.min(1,D*m[b]/(c*f*ww[b])):0);
 inc=inc.map((v,b)=>v*clip[b]);
 let t=inc.reduce((s,v,b)=>s+v*ww[b],0);const deb=Array(n).fill(0);
 for(let z of members(Y2))if(A[a][z]!==sign)deb[z]=Math.min(1,members(XX).reduce((s,b)=>s+(A[b][z]===sign?inc[b]*Math.min(ww[b],ww[z])/ww[z]:0),0));
 let actual=deb.reduce((s,v,z)=>s+v*m[z],0);assert(actual<=D*actualErr/c+1e-10,"debit");debitChecks++;
 let Q=(1<<a)|Y2, trial=ww.map((v,z)=>z===a?t:v*(1-deb[z]));
 for(let I=0;I<=full;I++)if(!(I&~Q)&&hom(I,sign)){assert(mass(I,trial)<=1+1e-10,"quotient trial not feasible");trialChecks++}
 }
 let b=Math.max(yS,xmass),d=.13,Zbad=0;for(let z of members(Y2)){let infl=e===0?members(XX).reduce((s,w)=>s+(A[w][z]===0?m[w]:0),0):0;if(infl>d*c)Zbad|=1<<z;}
 assert(mass(Zbad)<=actualErr/(d*c)+1e-10,"radius deletion");
 let Q=(1<<a)|(Y2^Zbad),q=m.slice();q[a]=c;let rq=Math.max(...members(Q).map(z=>Math.max(q[z],members(Q).reduce((s,w)=>s+q[w]*A[z][w],0))));
 assert(rq<=b+d*c+1e-10,"radius");radiusChecks++;cases++;
 }
}
let ledgerChecks=0;
for(let it=0;it<800;it++){
 const n=7, m=Array.from({length:n},()=>.02+rnd());let norm=m.reduce((s,v)=>s+v);m.forEach((v,i)=>m[i]=v/norm);
 const R=Array.from({length:n},()=>rnd()+.1);norm=R.reduce((s,v,i)=>s+m[i]*v,0);R.forEach((v,i)=>R[i]=v/norm);
 const s=.03,xi=.09,eta=.005,y=.22;
 const lw=m.map((v,z)=>s*Math.log(v)+eta+xi*Math.log(y)-xi+xi*R[z]);
 let fam=Array.from({length:6},()=>1+Math.floor(rnd()*126)),lamb=fam.map(()=>rnd()+.01);norm=lamb.reduce((s,v)=>s+v);lamb=lamb.map(v=>v/norm);
 let rho=Array(n).fill(0),delt=0,cost=0,ElogP=0,ElogB=0;
 fam.forEach((S,h)=>{let c=m.reduce((a,v,z)=>a+((S>>z&1)?v:0),0),q=m.map((v,z)=>(S>>z&1)?v/c:0),pval=.03+.9*rnd(),b=.3+.65*rnd();let ent=-q.reduce((a,v)=>a+(v>0?v*Math.log(v):0),0),th=Math.log(pval)-s*ent-q.reduce((a,v,z)=>a+v*lw[z],0);
 delt+=lamb[h]*(th+xi*Math.log(b));cost+=lamb[h]*Math.log(1/c);ElogP+=lamb[h]*Math.log(pval);ElogB+=lamb[h]*Math.log(b);rho=rho.map((v,z)=>v+lamb[h]*q[z]);});
 let rhs=-eta+xi*(Math.log(1/y)+1-rho.reduce((a,v,z)=>a+v*R[z],0))+s*cost+ElogP+xi*ElogB;
 assert(Math.abs(delt-rhs)<1e-10,"scope deficit identity");ledgerChecks++;
}
const report=JSON.stringify({cases,cutChecks,anchorChecks,debitChecks,trialChecks,radiusChecks,ledgerChecks});if(typeof console!=="undefined")console.log(report);report;