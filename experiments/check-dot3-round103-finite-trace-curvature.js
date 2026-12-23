// R103 finite cutoff and score-algebra checks. Not a full-optimum simulation.
let seed=103;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
const assert=(x,s)=>{if(!x)throw Error(s)};
let cases=0,packetChecks=0,rowChecks=0,entropyChecks=0,scoreChecks=0;
for(let it=0;it<1400;it++){
 const n=7,e=it%2,full=127,A=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)A[x][y]=A[y][x]=+(rnd()<.45);
 const mem=S=>Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
 const hom=S=>{for(let x of mem(S))for(let y of mem(S))if(x<y&&A[x][y]===e)return false;return true};
 const inds=Array.from({length:full+1},(_,i)=>i).filter(hom);
 let w=Array.from({length:n},()=>.01+rnd()),max=Math.max(...inds.map(S=>mem(S).reduce((a,x)=>a+w[x],0)));w=w.map(v=>v/max);
 let m=Array.from({length:n},()=>.01+rnd()),total=m.reduce((a,b)=>a+b);m=m.map(v=>v/total);
 let f=m.map(()=>2*rnd()-1),mean=m.reduce((s,v,i)=>s+v*f[i],0);f=f.map(v=>(v-mean)/2);let t=.01+.49*rnd();
 const rows=[...A,...Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)))],deg=rows.map(r=>r.reduce((s,v,i)=>s+v*m[i],0)),y=Math.max(...deg),p=1/y;
 let act=deg.map((v,i)=>Math.abs(v-y)<1e-14?i:-1).filter(i=>i>=0),R=Array(n).fill(0);
 for(let i of act)rows[i].forEach((v,z)=>R[z]+=p*v/act.length);
 const hR=m.reduce((s,v,i)=>s+v*f[i]*R[i],0),rv=rows.map((r,j)=>t*p*r.reduce((s,v,i)=>s+v*m[i]*f[i],0)-(1-p*deg[j]));
 let ychange=Math.max(...rv),near=Math.max(...rows.filter((r,j)=>1-p*deg[j]<=2*t+1e-12).map(r=>p*r.reduce((s,v,i)=>s+v*m[i]*f[i],0)-hR),0);
 assert(ychange-t*hR<=t*near+1e-12,"near row cutoff");rowChecks++;
 let old=inds.map(S=>mem(S).reduce((s,z)=>s+w[z],0)),dir=inds.map(S=>mem(S).reduce((s,z)=>s+w[z]*f[z],0)),sup=Math.max(...old.map((v,i)=>v+t*dir[i])),cut=Math.max(0,...dir.filter((v,i)=>old[i]>=1-t-1e-12));
 // Original arbitrary m is not KKT for w here; max(0,...) upper proof independent of it.
 assert(Math.log(sup)<=t*cut+1e-12,"near packet cutoff");packetChecks++;
 let rho=m.map((v,i)=>v*(1+t*f[i])),KL=rho.reduce((s,v,i)=>s+v*Math.log(v/m[i]),0),varh=m.reduce((s,v,i)=>s+v*f[i]*f[i],0);
 assert(KL>=t*t*varh/(2*(1+t))-1e-12,"entropy curvature");entropyChecks++;
 // Synthetic stationarity product, algebra only; no feasibility or full-optimum claim.
 const s=.03,xi=.09,eta=.005,lv=m.map((v,i)=>s*Math.log(v)+eta+xi*Math.log(y)-xi+xi*R[i]),entropy=q=>-q.reduce((s,v)=>s+v*Math.log(v),0);
 const oldscore=s*entropy(m)+m.reduce((s,v,i)=>s+v*lv[i],0)-xi*Math.log(y);
 for(let j of [1,2]){let lnorm=j*Math.log(sup),score=s*entropy(rho)+rho.reduce((s,v,i)=>s+v*(lv[i]+j*Math.log(1+t*f[i])),0)-lnorm-xi*Math.log(y*(1+ychange));
 assert(Math.abs(score-oldscore-((j-s)*KL-lnorm+xi*(t*hR-Math.log(1+ychange))))<1e-10,"exact score ledger");scoreChecks++}
 cases++;
}
let traceChecks=0;
// Algebraic variance support -> approximate trace-shift constant; test the scalar bound.
for(let i=0;i<10000;i++){let gamma=.001+rnd(),e=.001+rnd(),v=rnd();assert(e*Math.sqrt(v)-gamma*v<=e*e/(4*gamma)+1e-12,"quadratic separation");traceChecks++}
const report=JSON.stringify({cases,packetChecks,rowChecks,entropyChecks,scoreChecks,traceChecks});if(typeof console!=="undefined")console.log(report);report;