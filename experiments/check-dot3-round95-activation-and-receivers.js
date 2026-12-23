// R95 audit: deterministic inequalities on actual labelled row families.
let seed=618;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const sum=a=>a.reduce((x,y)=>x+y,0);function ok(x,msg){if(!x)throw Error(msg)}
let families=0,loads=0,cellCosts=0,scales=0,receivers=0;
for(let it=0;it<1400;it++){
 const h=2+Math.floor(rnd()*3),n=3+Math.floor(rnd()*4),s=.19,d=1+Math.floor(rnd()*3),p=20,A=1,kappa=p**-4;
 const m=Array.from({length:h*n},()=>Math.exp(-1-20*rnd()));let sm=sum(m);for(let i=0;i<m.length;i++)m[i]/=(1e7*sm);
 const atoms=m.map((_,i)=>i);
 let records=Array.from({length:25},()=>{let C=Array.from({length:h},(_,j)=>j*n+Math.floor(rnd()*n)),c=sum(C.map(x=>m[x]));return {C,c,P:rnd()}});
 // keep actual multiplicities as tagged rows; scale to unary ceiling
 let rsum=sum(records.map(r=>r.P)),dens=Math.max(1,...atoms.map(z=>sum(records.filter(r=>r.C.includes(z)).map(r=>r.P))/(p**A*m[z]**(1-d*s))));
 const fac=Math.max(rsum,dens);for(let r of records)r.P/=fac;
 let M=h*Math.max(...m),groups=new Map();
 for(let r of records){let j=Math.max(0,Math.floor(s*Math.log(M/r.c)));if(!groups.has(j))groups.set(j,[]);groups.get(j).push(r)}
 let a0=sum(records.map(r=>r.P)),T=m.map(x=>p*x),out=m.map(()=>0),extras=m.map(()=>0),fine=m.map(()=>0);
 for(let [j,stock] of groups){
  let a=M*Math.exp(-j/s),ga=sum(stock.map(r=>r.P));if(ga<a0*a**s)continue;
  const D=Math.exp(d)*p**A*a**(-d*s),Z=kappa*ga/D**2,b=Z*D,Q=Z*ga;
  ok(Math.abs(b*b/(kappa*Q)-1)<1e-10,'balance activation');
  for(let z of atoms){
   let ell=sum(stock.filter(r=>r.C.includes(z)).map(r=>Z*r.P/r.c));
   ok(ell<=b+1e-13,'improved load');loads++;
   if(m[z]<=a)fine[z]+=T[z]/Z;
  }
  for(let r of stock)for(let z of r.C){
   let t=Z*r.P/r.c,scale=t/Z;
   let tilt=1+b*(2*rnd()-1),mz=m[z]*tilt,cp=r.c*(1+b);
   let extra=2*mz*(1+Math.log(cp/mz))*scale;
   ok(extra<=6*r.P+1e-12,'nonrep extra');cellCosts++;
   extras[z]+=extra+10*p*m[z]*scale;
  }
 }
 for(let z of atoms){
  let U=p**A*m[z]**(1-d*s);
  ok(extras[z]<=(6+10*p)*U+1e-10,'aggregate cell extras');
  let bound=kappa**-1*Math.exp(2*d)*p**(2*A)/a0*m[z]**(-(2*d+1)*s)/(1-Math.exp(-(2*d+1)));
  ok(fine[z]<=T[z]*bound+1e-10,'fine receiver geom');receivers++;
 }
 families++;
}
for(let j=0;j<100;j++){
 let lp=12+j/5,s=.001/(j+1),la=-lp*(1+j/10)/s,d=3,A=2,A0=2,B=4,lk=-(2*B+6)*lp;
 let lD=d+A*lp-d*s*la,lg=-A0*lp+s*la,lZ=lk+lg-2*lD,lQ=lZ+lg,lb=lZ+lD;
 ok(Math.abs(2*lb-lk-lQ)<1e-6,'scale balance');ok(lQ-la>=-.5*la,'large Q/a');ok(lb<=lk,'tiny load');scales++;
}
console.log({families,loads,cellCosts,receivers,scales});
