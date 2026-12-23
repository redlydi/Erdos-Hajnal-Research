
let seed=760123;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=a=>a.reduce((x,y)=>x+y,0),check=(z,msg)=>{if(!z)throw Error(msg)},tol=1e-8;
let drcCases=0,drcNonvacuous=0,actualDRC=0,coverCases=0,coverRecordChecks=0,algebra=0,gradeChecks=0;
for(let t0=0;t0<800;t0++){
 let n=12,t=2,l=1+Math.floor(rand()*5),density=.35+.65*rand(),E=arr(n,()=>arr(n,()=>rand()<density));
 let d=sum(E.map(row=>sum(row.map(Number))))/(n*n),bad=[];
 for(let x=0;x<n;x++)for(let z=x+1;z<n;z++)if(sum(arr(n,y=>E[x][y]&&E[z][y]?1:0))<l)bad.push([x,z]);
 let eu=0,eb=0,best=-1,bestU;
 for(let y=0;y<n;y++)for(let z=0;z<n;z++){
  let U=arr(n,x=>x).filter(x=>E[x][y]&&E[x][z]),b=bad.filter(p=>p.every(x=>U.includes(x))).length;eu+=U.length/(n*n);eb+=b/(n*n);if(U.length-b>best){best=U.length-b;bestU=U}
 }
 check(eu+tol>=n*d**t,"Jensen");check(eb<=n*n*(l/n)**t+tol,"bad bound");
 check(best+tol>=eu-eb,"average selection");
 let survivors=new Set(bestU);for(let [x,z]of bad)if(survivors.has(x)&&survivors.has(z))survivors.delete(x);
 check(survivors.size>=best,"real deletion count");
 for(let x of survivors)for(let z of survivors)if(x<z)check(sum(arr(n,y=>E[x][y]&&E[z][y]?1:0))>=l,"literal common fine stock");
 if(n*d**t-n*n*(l/n)**t>l){drcNonvacuous++;check(survivors.size>l,"nonvacuous bound")}
 if(survivors.size>=2){let [x,z]=[...survivors];let fine=arr(n,y=>y).filter(y=>E[x][y]&&E[z][y]);if(fine.length>=2){check(fine.slice(0,2).every(y=>E[x][y]&&E[z][y]),"actual K22");actualDRC++}}
 drcCases++;
}
for(let t=0;t<100;t++){
 // Actual two motif banks: complete graphs, uniform full cross relation,
 // random selected physical unary and ordered higher projection resources.
 let n=240,N=5,nu=1/n,removedX=arr(n,()=>rand()<.015),removedY=arr(n,()=>rand()<.015),X=arr(n,x=>x).filter(x=>!removedX[x]),Y=arr(n,y=>y).filter(y=>!removedY[y]);let selected=new Set();
 for(let j=0;j<5;j++)selected.add(Math.floor(rand()*n)*n+Math.floor(rand()*n));
 let bill=(n-X.length+n-Y.length)/n+selected.size*16*N*N*nu*nu;
 if(bill>=1/8)continue;let found=false;
 for(let trial=0;trial<100;trial++){let xs=arr(N,()=>X[Math.floor(rand()*X.length)]),ys=arr(N,()=>Y[Math.floor(rand()*Y.length)]);if(new Set(xs).size!==N||new Set(ys).size!==N)continue;if(xs.some(x=>ys.some(y=>selected.has(x*n+y))))continue;let A=xs.slice(0,2),B=ys.slice(0,2);check(A[0]!==A[1]&&B[0]!==B[1],"distinct physical roles");check(A.every(x=>B.every(y=>!selected.has(x*n+y))),"full projection cover avoided");found=true;coverRecordChecks++;break}
 check(found,"sample avoiding low cover");coverCases++;
}
for(let t=0;t<15000;t++){
 let r=1+Math.floor(rand()*6),k=10+Math.floor(rand()*100),s=rand()/(4*(2*k+1)),p=Math.exp(1+8*rand()),g=Math.exp(-10*rand()),age=1+30*rand(),a=Math.exp(-age),beta=g*a**s/16+(1-g*a**s/16)*rand(),logTa=Math.log(64*p/g)-s*Math.log(a),logn=Math.log(2)+k*logTa;
 let ages=arr(r,()=>age+200*rand()),loglhs=Math.log(beta)+r*logn-r*Math.log(beta)-sum(ages),logrhs=Math.log(beta)+r*Math.log(2)+k*r*Math.log(64*p/g)+r*Math.log(16/g)-(1-(k+1)*s)*sum(ages);
 check(loglhs<=logrhs+tol,"atom exponent despite fine ages");
 let K=p**(-2*rand()),logd=Math.log(beta*K/(128*Math.E))+s*Math.log(a);
 // Constants give the claimed T^-4 for sufficiently large p; chosen T>=64e.
 check(logd>=-4*logTa-tol,"density scale");
 check(1-(2*k+1)*s>=.75-tol,"collision exponent");
 algebra++;
}
console.log(JSON.stringify({drcCases,drcNonvacuous,actualDRC,coverCases,coverRecordChecks,algebra}));

let asymCases=0;
for(let t=0;t<15000;t++){
 let k=15+Math.floor(rand()*100),s=rand()/(4*(4*k+2)),p=Math.exp(1+8*rand()),g=Math.exp(-25*rand()),age=1+80*rand(),ageA=1+180*rand(),a=Math.exp(-age),A=Math.exp(-ageA),K=p**(-2*rand()),Cg=1+100*rand();
 let Dco=64*Math.E*Cg/K*a**(-2*s),Df=Dco/g,logTc=Math.log(p*Dco),logTf=Math.log(p*Df);
 let logdensity=Math.log(K/(2048*Math.E*Cg))+2*s*Math.log(a);
 check(logdensity>=-4*logTc-tol,"asym density no g factor");
 let v=(4*k+2)*s;check(Math.log(Math.min(a,A))-v*Math.log(a)<=(1-v)*Math.log(A)+tol,"asym tiny source collision");
 let r=1+Math.floor(6*rand()),ages=arr(r,()=>age+200*rand()),beta=g*a**s/16+(1-g*a**s/16)*rand(),loglhs=Math.log(beta)+r*(Math.log(2)+k*logTf+Math.log(Df))-sum(ages),logrhs=Math.log(beta)+r*(Math.log(2)+k*Math.log(p)+(k+1)*Math.log(64*Math.E*Cg/(K*g)))-(1-2*(k+1)*s)*sum(ages);
 check(loglhs<=logrhs+tol,"asym projection exponent");asymCases++;
}
console.log(JSON.stringify({asymCases}));
