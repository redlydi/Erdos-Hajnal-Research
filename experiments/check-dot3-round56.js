let seed=549827;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function run(ntrials=3000){
 const eps=1e-8; let cells=0,zeros=0,checks=0;
 const norm=a=>{const s=a.reduce((x,y)=>x+y,0);return a.map(x=>x/s);};
 for(let trial=0;trial<ntrials;trial++){
  const n=2+Math.floor(rnd()*8),k=1+Math.floor(rnd()*10);
  const l=norm(Array.from({length:k},()=>.02+rnd())),s=[],t=[];
  for(let i=0;i<k;i++){let b=Array.from({length:n},()=>rnd()<.5);if(b.every(x=>x)||b.every(x=>!x))b[0]=!b[0];
    s.push(norm(b.map(x=>x?.01+rnd():0)));t.push(norm(b.map(x=>!x?.01+rnd():0)));
  }
  const S=Array.from({length:n},(_,a)=>l.reduce((v,p,i)=>v+p*s[i][a],0)), T=Array.from({length:n},(_,z)=>l.reduce((v,p,i)=>v+p*t[i][z],0));
  const w=Array.from({length:n},()=>.01+rnd());
  const P=Array.from({length:n},(_,a)=>Array.from({length:n},(_,z)=>a!==z&&rnd()<.5?rnd():0));
  for(let a=0;a<n;a++){const f=P[a].reduce((x,y)=>x+y,0);if(f>S[a])P[a]=P[a].map(x=>x*S[a]/f);}
  for(let z=0;z<n;z++){const f=P.reduce((x,row)=>x+row[z],0);if(f>T[z])for(let a=0;a<n;a++)P[a][z]*=T[z]/f;}
  const rows=Array.from({length:k},()=>Array(n).fill(0)),cols=Array.from({length:k},()=>Array(n).fill(0));let mass=0,bill=0,dd=0,energy=0;
  for(let a=0;a<n;a++)for(let z=0;z<n;z++)if(P[a][z]>0){
    const p=P[a][z],c=p*Math.max(w[a],w[z])/(S[a]*T[z]);let d=0,sum=0,J=0;
    for(let i=0;i<k;i++){const r=l[i]*s[i][a]/S[a],q=l[i]*t[i][z]/T[z],F=p*Math.min(r,q,r*q/(l[i]*c));d+=Math.min(r,q);J+=(r===0?0:r*Math.log(r/l[i]))/2+(q===0?0:q*Math.log(q/l[i]))/2;sum+=F;rows[i][a]+=F;cols[i][z]+=F;if(F>l[i]*s[i][a]*t[i][z]/Math.max(w[a],w[z])+eps)throw Error('arc');}
    const h=x=>x<=0||x>=1?0:-x*Math.log(x)-(1-x)*Math.log(1-x);if(J+eps<Math.log(2)-h(d/2))throw Error('information');if(sum>p+eps||sum+eps<p*d*d/(c+d))throw Error('local overlap');cells++;if(d===0)zeros++;mass+=sum;bill+=p*d*d/(c+d);dd+=p*d;energy+=p*c;
  }
  for(let i=0;i<k;i++)for(let a=0;a<n;a++){if(rows[i][a]>l[i]*s[i][a]+eps||cols[i][a]>l[i]*t[i][a]+eps)throw Error('unary');checks++;}
  if(mass+eps<bill||(dd>0&&mass+eps<dd*dd/(energy+dd)))throw Error('global bound');
 }
 return {ntrials,cells,zeros,checks};
}
if(typeof module!=='undefined'){module.exports=run;if(require.main===module)console.log(JSON.stringify(run()));}else return run();
