const results = (() => {
 let cases=0, splits=0, moments=0;
 const r=(n,m,sg,w)=>{let b=0; for(let S=1;S<(1<<n);S++){let bit=0,ok=true,a=0;for(let i=0;i<n;i++){if((S>>i)&1)a+=w[i];for(let j=i+1;j<n;j++,bit++)if(((S>>i)&1)&&((S>>j)&1)&&((m>>bit)&1)!==sg)ok=false;}if(ok)b=Math.max(b,a);}return b;};
 for(let n=2;n<=5;n++)for(let m=0;m<(1<<(n*(n-1)/2));m++) {
  for(let k=1;k<=5;k++){const a=Array.from({length:n},(_,i)=>1+(i*k+m)%7),b=Array.from({length:n},(_,i)=>1+(m*3+i*k)%5);
  const K=r(n,m,0,a)*r(n,m,1,b); const masses=a.map((x,i)=>x*b[i]/K).sort((x,y)=>y-x);
  for(let i=1;i<n;i++)if(masses[0]+masses[i]>1+1e-12)throw 'pair price';
  const uni=Array(n).fill(1); let d=1;
  for(let S=1;S<(1<<n);S++){const w=uni.map((_,i)=>(S>>i)&1); const j=w.reduce((x,y)=>x+y,0); if(j>1)d=Math.max(d,Math.log(j)/Math.log(Math.max(r(n,m,0,w),r(n,m,1,w))));}
  if(masses.reduce((x,y)=>x+y**(2*d+2),0)>1+1e-12)throw 'pruning probabilities';
  if(m===1&&n===3&&a.reduce((s,x,i)=>s+x*b[i],0)>K)throw 'mixed split';
  cases++;}
 }
 for(let p=2;p<11;p++)for(let q=1;q<=12;q++) {let B=1; for(let i=0;i<q;i++)B=2*B+3; if(B!==4*2**q-3)throw 'affine recursion';splits++;}
 for(let k=2;k<=10;k++)for(let j=1;j<=20;j++){const h=k*j;const retained=h/k;const p=1/k;
 if(Math.abs(Math.log(h)-Math.log(retained)-Math.log(1/p))>1e-12)throw 'entropy example';moments++;}
 if(Math.max(0.4+0.4,0.4+0.4)>=1||3*0.4<=1)throw 'mixed certificate';
 return {weightedQuotients:cases,depthRecurrences:splits,balancedDebits:moments};
})()
console.log(JSON.stringify(results));
