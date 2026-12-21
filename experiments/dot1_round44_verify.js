// Literal signs, weighted finite energy, grouped deletion, and scalar covariance checks.
const check=(x,s)=>{if(!x)throw Error(s)};
const P=(x,y)=>[1,3,4,9,10,12].includes((x-y+13)%13);
function enumerate(roles,at=0,q=[]){if(at===roles.length)return[q];return roles[at].flatMap(x=>enumerate(roles,at+1,q.concat(x)))}
const ring=[[0,1],[1,2],[2,3],[3,0]], pairs=ring.concat([[0,2],[1,3]]);
let records=0,parity=0,costs=0,numericalEnergy=0,clipEnvelope=0,covariance=0,qGap=0;
const A=[[0,1],[2,3],[4,11],[5,12]];
for(let k=0;k<4;k++){const [i,j]=ring[k];check(A[i].every(x=>A[j].filter(y=>P(x,y)).length===1)&&A[j].every(y=>A[i].filter(x=>P(x,y)).length===1),'parity rail matching');parity++;}
check(!enumerate(A).some(q=>ring.every(([i,j])=>P(q[i],q[j]))),'no genuine Paley positive square');
const B=[[0,1],[2,3],[5,6],[10,11]], signs=[true,true,false,true,false,false];
const literal=(q,k)=>P(q[pairs[k][0]],q[pairs[k][1]])===signs[k];
check(!enumerate(B).some(q=>pairs.every((_,i)=>literal(q,i))),'no genuine two diagonal square');
for(let k=0;k<6;k++){check(enumerate(B).some(q=>pairs.every((_,i)=>k===i||literal(q,i))),'each actual test necessary');records++;}
let seed=17;const R=(n)=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n};
for(let n=2;n<=4;n++){
 const ps=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ps.push([i,j]);
 for(let e=0;e<1<<ps.length;e++)for(let it=0;it<32;it++){
  const w=Array.from({length:n},()=>1+R(13)),p=Array.from({length:n},()=>1+R(13));
  const A=Array.from({length:n},()=>Array(n).fill(false));ps.forEach(([i,j],k)=>A[i][j]=A[j][i]=Boolean(e>>k&1));
  let al=0;for(let S=1;S<1<<n;S++){let W=0,ok=true;for(let i=0;i<n;i++)if(S>>i&1){W+=w[i];for(let j=i+1;j<n;j++)if(S>>j&1&&A[i][j])ok=false;}if(ok)al=Math.max(al,W)}
  let E=0,s=0;for(let i=0;i<n;i++){s+=p[i];for(let j=0;j<n;j++)if(i===j||A[i][j])E+=p[i]*p[j]/Math.max(w[i],w[j]);}
  check(al*E+1e-8>=s*s,'weighted true sign energy');numericalEnergy++;
 }
}
for(let c=0;c<4096;c++){
 const z=1+R(999)/1000,C=Array.from({length:5},()=>R(300)/10-15),a=C.map(()=>1+R(40)),m=a.reduce((s,x)=>s+x,0),p=a.map(x=>x/m),r=2+z;
 let W=0;for(let f of C)W=Math.max(W,Math.exp(f/r)*C.reduce((s,x,i)=>s+p[i]*Math.min(1,Math.exp((x-f)/z)),0));
 check(C.reduce((s,x,i)=>s+x*p[i],0)<=2+r*Math.log(W)+1e-10,'optimized clipped energy envelope');clipEnvelope++;
}
const D=(q,a)=>(q? q*Math.log(q/a):0)+(q<1?(1-q)*Math.log((1-q)/(1-a)):0);
for(let i=1;i<100;i+=2)for(let j=1;j<100;j+=2){
 const a=i/100,b=j/100;if(a+b<=1)continue;
 const L=Math.sqrt((1-a)*b),M=Math.sqrt(a*(1-b)),q=L/(L+M);
 check(q>=1-a&&q<=b,'interior KL optimum');
 check(Math.abs(D(q,1-a)+D(1-q,1-b)+2*Math.log(L+M))<1e-12,'mixed covariance scalar optimum');covariance++;
}
for(let m=0;m<1024;m++){
 let l=Array.from({length:4},()=>Array.from({length:3},()=>R(100)/100));
 const z=(1+R(98))/100,tuples=enumerate(Array.from({length:4},()=>[0,1,2])),legal=tuples.filter(q=>q.reduce((s,i,j)=>s+l[j][i],0)>=1);
 for(const q of legal){check(l[0][q[0]]+l[1][q[1]]>=z-1e-12||l[2][q[2]]+l[3][q[3]]>=1-z-1e-12,'every actual record hits high group');costs++;}
}
// The sharper native density bound obtained by optimizing R.
for(let m=0;m<4096;m++){const c=(1+R(999))/10000,L=2+c*10;const R0=1/Math.sqrt(Math.E*(c+2/L));
 const y=1/(Math.E*R0)+Math.log1p(R0*(c+2/L));check(y<=2*Math.sqrt((c+2/L)/Math.E)+1e-12,'quadratic slack bound');qGap++;}
console.log(JSON.stringify({records,parity,costs,numericalEnergy,clipEnvelope,covariance,qGap}));
