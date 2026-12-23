// R94 finite algebra audit, not a proof of fixed-H closure.
let seed=71;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const sum=a=>a.reduce((x,y)=>x+y,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])), norm=a=>{let s=sum(a);return a.map(x=>x/s)};
const assert=(x,msg)=>{if(!x)throw Error(msg)};
let ncase=0,duals=0,rows=0,score=0,scales=0;
for(let it=0;it<800;it++){
 let n=3+Math.floor(rnd()*7),m=norm(Array.from({length:n},()=>.1+rnd())), G=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)G[i][j]=G[j][i]=+(rnd()<.6);
 let deg=G.map(row=>dot(row,m)),y=Math.max(...deg);if(!y)continue;
 let act=deg.map(d=>+(Math.abs(d-y)<1e-10)),nu0=norm(act), theta=G.map(row=>dot(row,nu0));
 let cells=Array.from({length:5},()=>{let C=Array.from({length:n},(_,i)=>i).filter(()=>rnd()<.4);if(C.length<2)C=[0,1];return {C,t:rnd()/40,c:sum(C.map(i=>m[i]))}});
 let Q=sum(cells.map(c=>c.t*c.c)),ell=Math.max(...m.map((_,i)=>sum(cells.filter(c=>c.C.includes(i)).map(c=>c.t)))),b=ell;
 function spread(A,C){let a=sum(C.C.map(i=>m[i]*A[i]))/C.c;return sum(C.C.map(i=>m[i]*Math.abs(A[i]-a)))/C.c;}
 function lower(A,C){let a=sum(C.C.map(i=>m[i]*A[i]))/C.c,rem=1,v=0;for(let i of C.C.slice().sort((i,j)=>A[i]-A[j])){let take=Math.min(rem,2*m[i]/C.c);v+=take*A[i];rem-=take;}return a-v}
 let V=sum(cells.map(C=>C.t*C.c*spread(theta,C)));
 for(let j=0;j<20;j++){
 let nu=j?norm(m.map(()=>rnd())):nu0,A=G.map(row=>dot(row,nu)),B=A.map((x,i)=>x-theta[i]),L=Math.min(...B.map(k=>dot(m,B.map(x=>Math.abs(x-k))))), obj=y-dot(nu,deg)+sum(cells.map(C=>C.t*C.c*lower(A,C)))+b*L;
 assert(obj+1e-10>=V/2,'dual lower');if(!j)assert(obj<=V+1e-10,'dual upper');duals++;
 }
 let raw=m.map(()=>2*rnd()-1),mean=dot(m,raw),f=raw.map(x=>b*(x-mean)/2),mp=m.map((x,i)=>x*(1+f[i])),t0=dot(theta,mp)-y;
 assert(Math.abs(sum(mp)-1)<1e-10,'tilt'); let D=dot(mp,mp.map((x,i)=>Math.log(x/m[i])));assert(D<=b*b+1e-10,'relative entropy');
 let q=cells.map(C=>norm(C.C.map(i=>m[i]*(1+.2*rnd()))));
 for(let z=0;z<n;z++){
 let d=deg[z]+dot(G[z],mp.map((x,i)=>x-m[i])),shift=d;
 for(let j=0;j<cells.length;j++){let C=cells[j],avg=dot(q[j],C.C.map(i=>G[z][i]));d+=C.t*(C.c*avg-sum(C.C.map(i=>m[i]*G[z][i])));shift+=C.t*(sum(C.C.map(i=>mp[i]))*avg-sum(C.C.map(i=>mp[i]*G[z][i])));}
 assert(Math.abs(d-shift)<=2*b*Q+1e-10,'cross term');rows++;
 }
 let s=.03,xi=.2,eta=.04,piv=m.map((x,i)=>x*theta[i]/y),piP=piv.map((x,i)=>x*(1+f[i])),rho=y*(.8+.4*rnd()),L=eta+xi*(t0/y+Math.log(y/rho))-s*D;
 for(let j=0;j<12;j++){let R=m.map(()=>rnd()<.3),r=sum(mp.filter((_,i)=>R[i])),w=1-r;if(w<1e-12)continue;
 let dres=sum(mp.map((x,i)=>R[i]?0:x*Math.log(x/m[i]))),pir=sum(piP.filter((_,i)=>R[i]));
 let exact=w*eta+xi*w*Math.log(y/rho)-xi*w+xi*(1+t0/y-pir)+(s+xi)*w*Math.log(w)-s*dres;
 let lower=w*L-(s+xi*b+s*b*b+2*s*b)*r-xi*pir;
 assert(exact+1e-10>=lower,'deletion score');score++;}
 ncase++;
}
for(let j=0;j<100;j++){let p=Math.exp(12+j/4),s=.002/(j+1),aLog=-Math.log(p)/s*(2+j/10),A=2,d=4,A0=1;
 let logell=A*Math.log(p)+(.75-d*s-2/Math.log(p))*aLog,logQ=-A0*Math.log(p)+(.75+s)*aLog;
 if(Math.log(p)>4)assert(2*logell-logQ<0,'grade square');scales++;
}
console.log({ncase,duals,rows,score,scales});
